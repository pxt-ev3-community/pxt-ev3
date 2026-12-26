/// <reference path="./sensor.ts"/>

namespace pxsim {

    const NXT_ULTRASONIC_REG_COMMAND = 0x41; // Command / measurement mode register
    const NXT_ULTRASONIC_REG_DISTANCE = 0x42; // Measurement byte 0 register (distance in cm, 0..255)

    export class NXTUltrasonicSensorNode extends I2CSensorNode {

        id = NodeType.NXTUltrasonicSensor;

        private distance: number = 127; // in cm
        private hwMode: number = 0x02; // continuous mode (register 0x41)
        private readRegister: number = 0;
        private readLength: number = 0;

        constructor(port: number) {
            super(port);
            this.mode = 0; // NXT-US-CM (0 = cm, 1 = in)
        }

        getDeviceType() {
            return DAL.DEVICE_TYPE_NXT_ULTRASONIC;
        }

        getFamily() {
            return DeviceFamily.NXT;
        }

        getManufacturer() {
            return "LEGO";
        }

        getSensorType() {
            return "Sonar";
        }

        setDistance(distance: number) {
            const clamped = Math.max(0, Math.min(255, Math.round(distance)));
            if (this.distance != clamped) {
                this.distance = clamped;
                this.setChangedState();
            }
        }

        getDistance() {
            return this.distance;
        }

        getValue() {
            return this.distance;
        }

        setupI2c(deviceAddress: number, writeBytes: number[], readLength: number, repeat: number) {
            if (writeBytes.length >= 2 && writeBytes[0] === NXT_ULTRASONIC_REG_COMMAND) {
                const cmd = writeBytes[1] & 0xFF;
                this.hwMode = cmd === 0x04 ? 0x02 : cmd;
                this.setChangedState();
            }
            if (readLength > 0 && writeBytes.length >= 1) {
                this.readRegister = writeBytes[0] & 0xFF;
                this.readLength = readLength;
            }
        }

        readI2cBytes(): number[] {
            if (this.readLength <= 0) {
                return [];
            }
            if (this.readRegister === NXT_ULTRASONIC_REG_COMMAND) {
                return [this.hwMode];
            }
            if (this.readRegister !== NXT_ULTRASONIC_REG_DISTANCE) {
                return [];
            }
            if (this.hwMode === 0x00) {
                return [255]; // off
            }
            if (this.hwMode === 0x03) {
                return [0]; // event capture (no external ultrasonic source in sim)
            }
            return [Math.max(0, Math.min(255, Math.round(this.distance)))];
        }
    }
}
