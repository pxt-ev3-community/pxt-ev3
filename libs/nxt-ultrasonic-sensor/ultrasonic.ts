enum NXTUltrasonicUnit {
    //% block="cm"
    Centimeters = 0,
    //% block="in"
    Inches = 1
}

namespace sensors {

    const enum NXTUltrasonicMode {
        Continuous = 0x02,
        SingleShot = 0x01,
        EventCapture = 0x03,
        Off = 0x00
    }

    const NXT_ULTRASONIC_ADDRESS = 0x01; // 7-bit I2C address (8-bit address is 0x02)
    const REG_COMMAND = 0x41; // Command / measurement mode register
    const REG_DISTANCE = 0x42; // Measurement byte 0 register (distance in cm, 0..255)
    const CMD_WARM_RESET = 0x04; // Command value written to REG_COMMAND to request a warm reset
    const POLL_INTERVAL = 50; // Kernel continuous I2C polling interval (ms)
    const WARM_RESET_DELAY = 250; // Wait for NXT ultrasonic warm reset to finish rebooting (ms)
    const SIGNAL_HOLD_MS = 300; // Keep presence() true for this window after each change in 0x42 (ms)

    /**
     * LEGO MINDSTORMS NXT Ultrasonic Sensor.
     */
    //% fixedInstances
    export class NXTUltrasonicSensor extends internal.I2cSensor {

        private measurementMode: number;
        private unit: NXTUltrasonicUnit;
        private polling: boolean; // True once continuous polling of REG_DISTANCE (0x42) is active and settled
        private modeSeq: number; // Monotonic counter to cancel stale continuations across overlapping mode switches
        private lastCaptureRaw: number; // Last 0x42 byte observed in EventCapture (0x03) to detect incoming changes
        private lastSignalTime: number; // Timestamp (ms) of the last 0x42 change observed in EventCapture (0x03)

        constructor(port: number) {
            super(port);
            this.measurementMode = NXTUltrasonicMode.Continuous;
            this.unit = NXTUltrasonicUnit.Centimeters;
            this.polling = false;
            this.modeSeq = 0;
            this.lastCaptureRaw = 255;
            this.lastSignalTime = 0;
        }

        _i2cId(): string {
            return "LEGOSonar";
        }

        _deviceType(): number {
            return DAL.DEVICE_TYPE_NXT_ULTRASONIC;
        }

        _activated() {
            super._activated();
            if (this.mode !== 0) {
                pause(25);
            }
            this.applyMeasurementMode();
        }

        _query(): number[] {
            if (!this.isActive() || !this.polling) return [255];
            const buf = this.getBytes();
            return [buf.length > 0 ? buf[0] : 255];
        }

        _info(): string[] {
            if (this.measurementMode === NXTUltrasonicMode.Off) return ["off"];
            if (this.measurementMode === NXTUltrasonicMode.EventCapture) {
                return [this.isExternalSignal() ? "det" : "none"];
            }
            const val = this._query()[0];
            const suffix = this.unit === NXTUltrasonicUnit.Inches ? "in" : "cm";
            return [`${this.convertUnit(val, this.unit)}${suffix}`];
        }

        private isExternalSignal(): boolean {
            if (!this.isActive() || !this.polling) return false;
            const val = this._query()[0];
            if (val !== this.lastCaptureRaw) {
                this.lastCaptureRaw = val;
                this.lastSignalTime = control.millis();
            }
            return this.lastSignalTime > 0 && (control.millis() - this.lastSignalTime) < SIGNAL_HOLD_MS;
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
                pause(WARM_RESET_DELAY);
                if (this.isActive() && seq === this.modeSeq) {
                    this.measurementMode = NXTUltrasonicMode.Continuous;
                    this.transaction(NXT_ULTRASONIC_ADDRESS, [REG_COMMAND, NXTUltrasonicMode.Continuous], 0, 1, 0);
                    pause(25);
                    if (this.isActive() && seq === this.modeSeq) {
                        this.transaction(NXT_ULTRASONIC_ADDRESS, [REG_DISTANCE], 1, 0, POLL_INTERVAL);
                        pause(POLL_INTERVAL + 20);
                        if (this.isActive() && seq === this.modeSeq) {
                            this.polling = true;
                        }
                    }
                }
                return;
            }
            if (mode !== NXTUltrasonicMode.Off) {
                if (mode === NXTUltrasonicMode.EventCapture || mode === NXTUltrasonicMode.Continuous) {
                    // Verify REG_COMMAND (0x41) actually latched because the NXT ultrasonic sensor
                    // can occasionally drop/NACK a mode write when busy pinging or right after startup.
                    for (let attempt = 0; attempt < 3; attempt++) {
                        pause(25);
                        if (!this.isActive() || seq !== this.modeSeq) return;
                        this.transaction(NXT_ULTRASONIC_ADDRESS, [REG_COMMAND], 1, 0, POLL_INTERVAL);
                        pause(POLL_INTERVAL + 20);
                        if (!this.isActive() || seq !== this.modeSeq) return;
                        const check = this.getBytes();
                        if (check.length > 0 && check[0] === mode) break;
                        this.transaction(NXT_ULTRASONIC_ADDRESS, [REG_COMMAND, mode], 0, 1, 0);
                    }
                } else {
                    pause(50);
                }
                if (this.isActive() && seq === this.modeSeq) {
                    this.transaction(NXT_ULTRASONIC_ADDRESS, [REG_DISTANCE], 1, 0, POLL_INTERVAL);
                    pause(POLL_INTERVAL + 20);
                    if (this.isActive() && seq === this.modeSeq) {
                        if (mode === NXTUltrasonicMode.EventCapture) {
                            // Seed the previous 0x42 value left over from the prior mode so presence()
                            // triggers only on subsequent changes caused by external ultrasonic pulses.
                            const buf = this.getBytes();
                            this.lastCaptureRaw = buf.length > 0 ? buf[0] : 255;
                            this.lastSignalTime = 0;
                        }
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
            const modeChanged = this.isActive() && this.realMode !== unit;
            this._setMode(unit);
            if (!this.isActive()) return this.convertUnit(255, unit);
            if (modeChanged || (this.measurementMode !== NXTUltrasonicMode.Continuous && this.measurementMode !== NXTUltrasonicMode.SingleShot)) {
                if (modeChanged) pause(25);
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
            const modeChanged = this.isActive() && this.realMode !== unit;
            this._setMode(unit);
            if (!this.isActive()) return this.convertUnit(255, unit);
            if (modeChanged) pause(25);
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
            if (!this.isActive()) {
                this.measurementMode = NXTUltrasonicMode.EventCapture;
                return false;
            }
            if (this.measurementMode !== NXTUltrasonicMode.EventCapture) {
                this.setMode(NXTUltrasonicMode.EventCapture);
                pause(25);
            }
            this.poke();
            return this.isExternalSignal();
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
         * Updates the internal measurement mode and applies it to the sensor.
         */
        private setMode(mode: NXTUltrasonicMode) {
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
