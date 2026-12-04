/**
 * Connection status of the USB Serial host driver.
 */
const enum UsbSerialStatus {
    //% block="disconnected" blockIdentity=usbSerial.statusValue
    Disconnected = 0,
    //% block="searching" blockIdentity=usbSerial.statusValue
    Searching = 1,
    //% block="connected" blockIdentity=usbSerial.statusValue
    Connected = 2,
    //% block="error" blockIdentity=usbSerial.statusValue
    Error = 3
}

/**
 * Common baud rates for USB Serial devices.
 */
const enum UsbSerialBaudRate {
    //% block="9600"
    Baud9600 = 9600,
    //% block="19200"
    Baud19200 = 19200,
    //% block="38400"
    Baud38400 = 38400,
    //% block="57600"
    Baud57600 = 57600,
    //% block="115200"
    Baud115200 = 115200
}

/**
 * USB Host Serial communication for cameras (e.g. OpenMV) and USB-UART devices.
 */
//% color="#00695C"
//% icon="\uf287"
//% weight=10
//% advanced=true
//% groups='["Connection", "Receive", "Send"]'
namespace usbSerial {

    /**
     * Scan the EV3 USB-A Host port and connect to a USB Serial device (CDC ACM, CP210x, CH340, or FTDI).
     * @param baudRate serial baud rate, eg: UsbSerialBaudRate.Baud115200
     */
    //% blockId=usb_serial_connect
    //% block="connect USB serial at $baudRate baud"
    //% shim=usbSerial::connect
    //% weight=100
    //% group="Connection"
    //% baudRate.defl=UsbSerialBaudRate.Baud115200
    export function connect(baudRate: UsbSerialBaudRate = UsbSerialBaudRate.Baud115200): boolean {
        return false;
    }

    /**
     * Disconnect from the currently open USB Serial device.
     */
    //% blockId=usb_serial_disconnect
    //% block="disconnect USB serial"
    //% shim=usbSerial::disconnect
    //% weight=90
    //% group="Connection"
    export function disconnect(): void {
        return;
    }

    /**
     * Returns true if a USB Serial device is currently connected.
     */
    //% blockId=usb_serial_is_connected
    //% block="USB serial connected"
    //% shim=usbSerial::isConnected
    //% weight=85
    //% group="Connection"
    export function isConnected(): boolean {
        return false;
    }

    /**
     * Change the serial baud rate for the current or next USB Serial connection.
     * @param baudRate serial baud rate, eg: UsbSerialBaudRate.Baud115200
     */
    //% blockId=usb_serial_set_baud
    //% block="set USB serial baud rate to $baudRate"
    //% shim=usbSerial::setBaudRate
    //% weight=80
    //% group="Connection"
    //% baudRate.defl=UsbSerialBaudRate.Baud115200
    export function setBaudRate(baudRate: UsbSerialBaudRate): void {
        return;
    }

    /**
     * Returns the current status of the USB Serial driver.
     */
    //% blockId=usb_serial_status
    //% block="USB serial status"
    //% shim=usbSerial::status
    //% weight=75
    //% group="Connection"
    export function status(): UsbSerialStatus {
        return UsbSerialStatus.Disconnected;
    }

    /**
     * A USB Serial status value.
     * @param status the status value, eg: UsbSerialStatus.Connected
     */
    //% blockId=usb_serial_status_value
    //% block="USB serial status $status"
    //% shim=TD_ID
    //% weight=74
    //% group="Connection"
    export function statusValue(status: UsbSerialStatus): UsbSerialStatus {
        return status;
    }

    /**
     * Returns diagnostic information or VID:PID for the last USB Serial connection attempt.
     */
    //% blockId=usb_serial_device_info
    //% block="USB serial device info"
    //% shim=usbSerial::deviceInfo
    //% weight=70
    //% group="Connection"
    export function deviceInfo(): string {
        return "";
    }

    /**
     * Returns the number of unread bytes in the USB Serial receive buffer.
     */
    //% blockId=usb_serial_available
    //% block="USB serial bytes available"
    //% shim=usbSerial::available
    //% weight=100
    //% group="Receive"
    export function available(): number {
        return 0;
    }

    /**
     * Read one newline-terminated line from USB Serial without blocking (returns empty string if no complete line yet).
     */
    //% blockId=usb_serial_read_line
    //% block="USB serial read line"
    //% weight=95
    //% group="Receive"
    export function readLine(): string {
        return readUntil("\n");
    }

    /**
     * Read text from USB Serial up to the specified single-character delimiter without blocking (returns empty string if delimiter not received yet).
     * @param delimiter delimiter character, eg: ","
     */
    //% blockId=usb_serial_read_until
    //% block="USB serial read until $delimiter"
    //% shim=usbSerial::readUntil
    //% weight=90
    //% group="Receive"
    //% delimiter.defl=","
    export function readUntil(delimiter: string): string {
        return "";
    }

    /**
     * Read and remove all currently buffered bytes from USB Serial as text.
     */
    //% blockId=usb_serial_read_string
    //% block="USB serial read string"
    //% shim=usbSerial::readString
    //% weight=85
    //% group="Receive"
    export function readString(): string {
        return "";
    }

    /**
     * Read and remove all currently buffered bytes from USB Serial as a Buffer.
     */
    //% blockId=usb_serial_read_buffer
    //% block="USB serial read buffer"
    //% shim=usbSerial::readBuffer
    //% weight=80
    //% group="Receive"
    export function readBuffer(): Buffer {
        return control.createBuffer(0);
    }

    /**
     * Discard all unread bytes in the USB Serial receive buffer.
     */
    //% blockId=usb_serial_clear_buffer
    //% block="clear USB serial buffer"
    //% shim=usbSerial::clearBuffer
    //% weight=75
    //% group="Receive"
    export function clearBuffer(): void {
        return;
    }

    //% shim=usbSerial::_hasLine
    function _hasLine(): boolean {
        return false;
    }

    //% shim=usbSerial::_registerLineHandler
    function _registerLineHandler(): number {
        return -1;
    }

    /**
     * Run code whenever a newline-terminated line arrives over USB Serial.
     * @param handler code to run with the received line
     */
    //% blockId=usb_serial_on_line_received
    //% block="on USB serial line received $line"
    //% weight=98
    //% group="Receive"
    //% draggableParameters=reporter
    export function onLineReceived(handler: (line: string) => void): void {
        const evSrc = _registerLineHandler();
        if (evSrc < 0) return;
        control.onEvent(evSrc, 1, () => {
            while (_hasLine()) {
                handler(readLine());
            }
        });
    }

    /**
     * Write text to the connected USB Serial device.
     * @param text text to send, eg: "ping"
     */
    //% blockId=usb_serial_write_string
    //% block="USB serial write string $text"
    //% shim=usbSerial::writeString
    //% weight=100
    //% group="Send"
    //% text.defl="ping"
    export function writeString(text: string): void {
        return;
    }

    /**
     * Write a line of text followed by a newline character to the connected USB Serial device.
     * @param text text to send, eg: "ping"
     */
    //% blockId=usb_serial_write_line
    //% block="USB serial write line $text"
    //% weight=95
    //% group="Send"
    //% text.defl="ping"
    export function writeLine(text: string): void {
        writeString(text + "\n");
    }

    /**
     * Write raw bytes to the connected USB Serial device.
     * @param buf byte buffer to send
     */
    //% blockId=usb_serial_write_buffer
    //% block="USB serial write buffer $buf"
    //% shim=usbSerial::writeBuffer
    //% weight=85
    //% group="Send"
    export function writeBuffer(buf: Buffer): void {
        return;
    }
}
