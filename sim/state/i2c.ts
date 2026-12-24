/// <reference path="./sensor.ts"/>
/// <reference path="./uart.ts"/>

namespace pxsim {

    enum I2cIO {
        IIC_SET_CONN = 0xc00c6902,
        IIC_READ_TYPE_INFO = 0xc03c6903,
        IIC_SETUP = 0xc04c6905,
        IIC_SET = 0xc02c6906,
    }

    enum IICOff {
        TypeData = 0, // Types[8][4]
        Repeat = 1792, // uint16[300][4]
        Raw = 4192, // int8[32][300][4]
        Actual = 42592, // uint16[4]
        LogIn = 42600, // uint16[4]
        Status = 42608, // int8[4]
        Output = 42612, // int8[32][4]
        OutputLength = 42740, // int8[4]
        Size = 42744
    }

    enum IICDat {
        Result = 0, // int32
        Port = 4, // int8
        Repeat = 5, // int8
        Time = 6, // int16
        WrLng = 8, // int8
        WrData = 9, // int8[32]
        RdLng = 41, // int8
        RdData = 42, // int8[32]
        Size = 76
    }

    enum IICStr {
        Port = 0, // int8
        Time = 2, // int16
        Type = 4, // int8
        Mode = 5, // int8
        Manufacturer = 6, // int8[9]
        SensorType = 15, // int8[9]
        SetupLng = 24, // int8
        SetupString = 28, // ulong
        PollLng = 32, // int8
        PollString = 36, // ulong
        ReadLng = 40, // int8
        Size = 44
    }

    function writeAscii(target: Uint8Array, offset: number, maxLen: number, value: string) {
        for (let i = 0; i < maxLen; i++) {
            target[offset + i] = i < value.length ? value.charCodeAt(i) & 0x7F : 0;
        }
        target[offset + maxLen] = 0;
    }

    export class EV3I2cState {

        // Tracks per-port finite (repeat > 0) IIC_SETUP transfers awaiting the second ioctl poll
        // that drains completion (OK -> STOP), matching EV3 kernel d_iic.c semantics so
        // transactionI2c() runs identically on hardware and simulator.
        private pendingSetupDone: boolean[] = [false, false, false, false];

        constructor() {
            const data = new Uint8Array(IICOff.Size);
            MMapMethods.register("/dev/lms_iic", {
                data,
                beforeMemRead: () => {
                    const inputNodes = ev3board().getInputNodes();
                    for (let port = 0; port < DAL.NUM_INPUTS; port++) {
                        const node = inputNodes[port];
                        if (node && node.getInterface() === DeviceInterface.I2C) {
                            this.writePortData(data, port, node as I2CSensorNode);
                        }
                    }
                },
                read: buf => {
                    return buf.data.length;
                },
                write: buf => {
                    return 2;
                },
                ioctl: (id, buf) => {
                    switch (id) {
                        case I2cIO.IIC_READ_TYPE_INFO: {
                            const port = buf.data[IICStr.Port];
                            const node = ev3board().getInputNodes()[port];
                            if (node && node.getInterface() === DeviceInterface.I2C) {
                                const i2cNode = node as I2CSensorNode;
                                buf.data[IICStr.Type] = i2cNode.getDeviceType();
                                buf.data[IICStr.Mode] = i2cNode.getMode();
                                writeAscii(buf.data, IICStr.Manufacturer, 8, i2cNode.getManufacturer());
                                writeAscii(buf.data, IICStr.SensorType, 8, i2cNode.getSensorType());
                            }
                            return 0;
                        }
                        case I2cIO.IIC_SET_CONN: {
                            for (let port = 0; port < DAL.NUM_INPUTS; port++) {
                                this.pendingSetupDone[port] = false;
                                const connection = buf.data[DevConOff.Connection + port];
                                const mode = buf.data[DevConOff.Mode + port];
                                const node = ev3board().getInputNodes()[port];
                                if (connection === DAL.CONN_NXT_IIC && node && node.getInterface() === DeviceInterface.I2C) {
                                    node.setMode(mode);
                                }
                            }
                            return 0;
                        }
                        case I2cIO.IIC_SETUP: {
                            const port = buf.data[IICDat.Port];
                            const repeat = buf.data[IICDat.Repeat];
                            const wrLng = buf.data[IICDat.WrLng];
                            const rdLng = buf.data[IICDat.RdLng];
                            // Second ioctl for a finite (repeat > 0) transfer: report OK (0) and return port to STOP.
                            if (port >= 0 && port < DAL.NUM_INPUTS && this.pendingSetupDone[port]) {
                                this.pendingSetupDone[port] = false;
                                buf.data[IICDat.Result] = 0;
                                buf.data[IICDat.Result + 1] = 0;
                                buf.data[IICDat.Result + 2] = 0;
                                buf.data[IICDat.Result + 3] = 0;
                                return 0;
                            }
                            const node = ev3board().getInputNodes()[port];
                            if (node && node.getInterface() === DeviceInterface.I2C && wrLng >= 1) {
                                const deviceAddress = buf.data[IICDat.WrData];
                                const writeBytes: number[] = [];
                                const maxWr = Math.min(wrLng, 32);
                                for (let i = 1; i < maxWr; i++) {
                                    writeBytes.push(buf.data[IICDat.WrData + i]);
                                }
                                const clampedRd = Math.max(0, Math.min(rdLng, DAL.MAX_DEVICE_DATALENGTH));
                                const i2cNode = node as I2CSensorNode;
                                i2cNode.setupI2c(deviceAddress, writeBytes, clampedRd, repeat);
                                this.writePortData(data, port, i2cNode);
                            }
                            // Keep caller's Result = BUSY (1) on initial submission; repeat == 0 stays
                            // queued for continuous polling while repeat > 0 completes on the next poll.
                            if (port >= 0 && port < DAL.NUM_INPUTS && repeat > 0) {
                                this.pendingSetupDone[port] = true;
                            }
                            return 0;
                        }
                    }
                    return 0;
                }
            });
        }

        private writePortData(data: Uint8Array, port: number, node: I2CSensorNode) {
            const bytes = node.readI2cBytes();
            const len = Math.min(bytes.length, DAL.MAX_DEVICE_DATALENGTH);
            const base = IICOff.Raw + DAL.MAX_DEVICE_DATALENGTH * 300 * port;
            // Store reversed to match lms2012 d_iic ring buffer / getI2cBytes()
            for (let i = 0; i < len; i++) {
                data[base + i] = bytes[len - 1 - i] & 0xFF;
            }
        }
    }
}
