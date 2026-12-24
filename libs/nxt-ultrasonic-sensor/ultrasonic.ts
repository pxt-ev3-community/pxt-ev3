enum NXTUltrasonicUnit {
    //% block="cm"
    Centimeters = 0,
    //% block="in"
    Inches = 1
}

enum NXTUltrasonicMode {
    //% block="continuous"
    Continuous = 0x02,
    //% block="single-shot"
    SingleShot = 0x01,
    //% block="event capture"
    EventCapture = 0x03,
    //% block="off"
    Off = 0x00
}

namespace sensors {

    const NXT_ULTRASONIC_ADDRESS = 0x01; // 7-bit I2C address (8-bit address is 0x02)
    const REG_COMMAND = 0x41; // Command / measurement mode register
    const REG_DISTANCE = 0x42; // Measurement byte 0 register (distance in cm, 0..255)
    const CMD_WARM_RESET = 0x04; // Command value written to REG_COMMAND to request a warm reset
    const POLL_INTERVAL = 50; // Kernel continuous I2C polling interval (ms)

    /**
     * LEGO MINDSTORMS NXT Ultrasonic Sensor.
     */
    //% fixedInstances
    export class NXTUltrasonicSensor extends internal.I2cSensor {
        private measurementMode: number;
        private unit: NXTUltrasonicUnit;
        private polling: boolean;
        private modeSeq: number;

        constructor(port: number) {
            super(port);
            this.measurementMode = NXTUltrasonicMode.Continuous;
            this.unit = NXTUltrasonicUnit.Centimeters;
            this.polling = false;
            this.modeSeq = 0;
        }

        _i2cId(): string {
            return "LEGOSonar";
        }

        _deviceType(): number {
            return DAL.DEVICE_TYPE_NXT_ULTRASONIC;
        }

        _activated() {
            super._activated();
            this.applyMeasurementMode();
        }

        _query(): number[] {
            if (!this.isActive() || !this.polling) return [255];
            const buf = this.getBytes();
            return [buf.length > 0 ? buf[0] : 255];
        }

        _info(): string[] {
            if (this.measurementMode === NXTUltrasonicMode.Off) return ["off"];
            const val = this._query()[0];
            if (this.measurementMode === NXTUltrasonicMode.EventCapture) {
                return [val !== 0 && val !== 255 ? "det" : "none"];
            }
            const suffix = this.unit === NXTUltrasonicUnit.Inches ? "in" : "cm";
            return [`${this.convertUnit(val, this.unit)}${suffix}`];
        }

        /**
         * Converts a raw distance reading in centimeters (0..255) to the requested unit.
         * Inches are rounded to the nearest integer (0..100).
         */
        private convertUnit(cm: number, unit: NXTUltrasonicUnit): number {
            return unit === NXTUltrasonicUnit.Inches ? Math.round(cm / 2.54) : cm;
        }

        /**
         * Writes the current command/mode byte to REG_COMMAND (0x41) via a single-shot I2C write,
         * then starts continuous polling of REG_DISTANCE (0x42) unless the sensor is off.
         * For warm reset (0x04), waits for the sensor to restart and restores continuous mode.
         * Uses `modeSeq` to ignore stale continuations if another mode change occurs during a pause.
         */
        private applyMeasurementMode() {
            if (!this.isActive()) return;
            const seq = ++this.modeSeq;
            const mode = this.measurementMode;
            this.polling = false;
            this.transaction(NXT_ULTRASONIC_ADDRESS, [REG_COMMAND, mode], 0, 1, 0);
            if (mode === CMD_WARM_RESET) {
                pause(50);
                if (this.isActive() && seq === this.modeSeq) {
                    this.measurementMode = NXTUltrasonicMode.Continuous;
                    this.transaction(NXT_ULTRASONIC_ADDRESS, [REG_COMMAND, NXTUltrasonicMode.Continuous], 0, 1, 0);
                    pause(25);
                    if (this.isActive() && seq === this.modeSeq) {
                        this.transaction(NXT_ULTRASONIC_ADDRESS, [REG_DISTANCE], 1, 0, POLL_INTERVAL);
                        pause(25);
                        if (this.isActive() && seq === this.modeSeq) {
                            this.polling = true;
                        }
                    }
                }
                return;
            }
            if (mode !== NXTUltrasonicMode.Off) {
                pause(mode === NXTUltrasonicMode.SingleShot ? 50 : 25);
                if (this.isActive() && seq === this.modeSeq) {
                    this.transaction(NXT_ULTRASONIC_ADDRESS, [REG_DISTANCE], 1, 0, POLL_INTERVAL);
                    pause(25);
                    if (this.isActive() && seq === this.modeSeq) {
                        this.polling = true;
                    }
                }
            }
        }

        /**
         * Reads the distance in centimeters (0..255) or inches (0..100).
         * Switches to continuous mode automatically if the sensor was off or in event capture mode.
         * @param unit the unit of measurement (cm or in), eg: NXTUltrasonicUnit.Centimeters
         */
        //% blockId=nxtUltrasonicDistance
        //% block="**nxt ultrasonic** $this|distance $unit"
        //% blockNamespace=sensors
        //% weight=99
        //% blockGap=8
        //% subcategory=NXT
        //% group="Ultrasonic Sensor"
        //% parts=nxt-ultrasonic-sensor
        //% unit.defl=NXTUltrasonicUnit.Centimeters
        //% this.fieldEditor="images"
        //% this.fieldOptions.columns=4
        //% this.fieldOptions.width=300
        //% help=sensors/nxt-ultrasonic-sensor/distance
        distance(unit: NXTUltrasonicUnit = NXTUltrasonicUnit.Centimeters): number {
            this.unit = unit;
            if (control.deviceDalVersion() == "sim" && this.measurementMode === NXTUltrasonicMode.Continuous) {
                this._setMode(unit);
            }
            if (!this.isActive()) return this.convertUnit(255, unit);
            if (this.measurementMode !== NXTUltrasonicMode.Continuous && this.measurementMode !== NXTUltrasonicMode.SingleShot) {
                this.setMode(NXTUltrasonicMode.Continuous);
                pause(25);
            }
            this.poke();
            return this.convertUnit(this._query()[0], unit);
        }

        /**
         * Triggers a single ultrasonic measurement and returns the distance in centimeters (0..255) or inches (0..100).
         * @param unit the unit of measurement (cm or in), eg: NXTUltrasonicUnit.Centimeters
         */
        //% blockId=nxtUltrasonicSingleShot
        //% block="**nxt ultrasonic** $this|single-shot $unit"
        //% blockNamespace=sensors
        //% weight=98
        //% blockGap=8
        //% subcategory=NXT
        //% group="Ultrasonic Sensor"
        //% parts=nxt-ultrasonic-sensor
        //% unit.defl=NXTUltrasonicUnit.Centimeters
        //% this.fieldEditor="images"
        //% this.fieldOptions.columns=4
        //% this.fieldOptions.width=300
        //% help=sensors/nxt-ultrasonic-sensor/single-shot
        singleShot(unit: NXTUltrasonicUnit = NXTUltrasonicUnit.Centimeters): number {
            this.unit = unit;
            if (!this.isActive()) {
                if (control.deviceDalVersion() == "sim") {
                    this._setMode(unit);
                }
                return this.convertUnit(255, unit);
            }
            this.setMode(NXTUltrasonicMode.SingleShot);
            pause(25);
            this.poke();
            return this.convertUnit(this._query()[0], unit);
        }

        /**
         * Listens for ultrasonic signals from another sensor without emitting pulses (event capture mode).
         * Returns true if another ultrasonic source is detected.
         */
        //% blockId=nxtUltrasonicPresence
        //% block="**nxt ultrasonic** $this|ultrasonic detected"
        //% blockNamespace=sensors
        //% weight=97
        //% blockGap=8
        //% subcategory=NXT
        //% group="Ultrasonic Sensor"
        //% parts=nxt-ultrasonic-sensor
        //% this.fieldEditor="images"
        //% this.fieldOptions.columns=4
        //% this.fieldOptions.width=300
        //% help=sensors/nxt-ultrasonic-sensor/presence
        presence(): boolean {
            if (!this.isActive()) return false;
            if (this.measurementMode !== NXTUltrasonicMode.EventCapture) {
                this.setMode(NXTUltrasonicMode.EventCapture);
                pause(25);
            }
            this.poke();
            const val = this._query()[0];
            return val !== 0 && val !== 255;
        }

        /**
         * Turns off the sensor so it stops emitting ultrasonic pulses.
         */
        //% blockId=nxtUltrasonicTurnOff
        //% block="**nxt ultrasonic** $this|turn off"
        //% blockNamespace=sensors
        //% weight=89
        //% blockGap=8
        //% subcategory=NXT
        //% group="Ultrasonic Sensor"
        //% parts=nxt-ultrasonic-sensor
        //% this.fieldEditor="images"
        //% this.fieldOptions.columns=4
        //% this.fieldOptions.width=300
        //% help=sensors/nxt-ultrasonic-sensor/turn-off
        turnOff() {
            this.setMode(NXTUltrasonicMode.Off);
        }

        /**
         * Sets measurement mode: off (0x00), single-shot (0x01), continuous (0x02), or event capture (0x03).
         * @param mode the measurement mode, eg: NXTUltrasonicMode.Continuous
         */
        //% blockId=nxtUltrasonicSetMode
        //% block="**nxt ultrasonic** $this|set mode $mode"
        //% blockHidden=true
        //% blockNamespace=sensors
        //% weight=87
        //% blockGap=8
        //% subcategory=NXT
        //% group="Ultrasonic Sensor"
        //% parts=nxt-ultrasonic-sensor
        //% mode.defl=NXTUltrasonicMode.Continuous
        //% this.fieldEditor="images"
        //% this.fieldOptions.columns=4
        //% this.fieldOptions.width=300
        //% help=sensors/nxt-ultrasonic-sensor/set-mode
        setMode(mode: NXTUltrasonicMode) {
            this.measurementMode = mode & 0xFF;
            this.applyMeasurementMode();
        }

        /**
         * Performs a warm reset of the sensor and restores continuous measurement mode.
         */
        //% blockId=nxtUltrasonicReset
        //% block="**nxt ultrasonic** $this|reset"
        //% blockNamespace=sensors
        //% weight=88
        //% blockGap=8
        //% subcategory=NXT
        //% group="Ultrasonic Sensor"
        //% parts=nxt-ultrasonic-sensor
        //% this.fieldEditor="images"
        //% this.fieldOptions.columns=4
        //% this.fieldOptions.width=300
        //% help=sensors/nxt-ultrasonic-sensor/reset
        reset() {
            if (!this.isActive()) {
                this.measurementMode = NXTUltrasonicMode.Continuous;
                return;
            }
            this.measurementMode = CMD_WARM_RESET;
            this.applyMeasurementMode();
        }
    }

    //% whenUsed block="1" weight=95 fixedInstance jres=icons.port1
    export const nxtUltrasonic1 = new NXTUltrasonicSensor(1);

    //% whenUsed block="2" weight=90 fixedInstance jres=icons.port2
    export const nxtUltrasonic2 = new NXTUltrasonicSensor(2);

    //% whenUsed block="3" weight=90 fixedInstance jres=icons.port3
    export const nxtUltrasonic3 = new NXTUltrasonicSensor(3);

    //% whenUsed block="4" weight=90 fixedInstance jres=icons.port4
    export const nxtUltrasonic4 = new NXTUltrasonicSensor(4);
}
