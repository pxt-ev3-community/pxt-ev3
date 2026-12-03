/**
 * Connection status of the Bluetooth module.
 */
const enum BluetoothStatus {
    //% block="disabled" blockIdentity=bluetooth.statusValue
    Disabled = 0,
    //% block="ready" blockIdentity=bluetooth.statusValue
    Ready = 1,
    //% block="connecting" blockIdentity=bluetooth.statusValue
    Connecting = 2,
    //% block="connected" blockIdentity=bluetooth.statusValue
    Connected = 3,
    //% block="error" blockIdentity=bluetooth.statusValue
    Error = 4
}

/**
 * Data type for a mailbox message
 */
const enum MailboxDataType {
    //% block="text"
    Text = 0,
    //% block="number"
    Number = 1,
    //% block="logic"
    Logic = 2
}


/**
 * Bluetooth brick-to-brick messaging using Mailbox.
 */
//% color="#0082DB"
//% icon="\uf293"
//% weight=75
//% help=bluetooth
//% groups='["Connection", "Send", "Receive", "Mailbox"]'
namespace bluetooth {

    /**
     * Turn Bluetooth on or off.
     * @param enabled true to turn on, false to turn off, eg: true
     */
    //% blockId=bt_set_enabled
    //% block="set bluetooth $enabled"
    //% shim=bluetooth::setEnabled
    //% weight=105
    //% group="Connection"
    //% enabled.shadow=toggleOnOff
    //% enabled.defl=true
    //% help=bluetooth/set-enabled
    export function setEnabled(enabled: boolean): void {
        return;
    }

    /**
     * Connect to another EV3 brick by its name over Bluetooth.
     * @param brickName name of the brick to connect to, eg: "EV3"
     */
    //% blockId=bt_connect_to_brick
    //% block="connect to brick $brickName"
    //% shim=bluetooth::connectToBrick
    //% weight=100
    //% group="Connection"
    //% brickName.defl="EV3"
    //% help=bluetooth/connect-to-brick
    export function connectToBrick(brickName: string): void {
        return;
    }

    /**
     * Returns true if connected to the specified brick.
     * @param brickName name of the brick to check, eg: "EV3"
     */
    //% blockId=bt_is_connected
    //% block="bluetooth connected to $brickName"
    //% shim=bluetooth::isConnected
    //% weight=90
    //% group="Connection"
    //% brickName.defl="EV3"
    //% help=bluetooth/is-connected
    export function isConnected(brickName: string): boolean {
        return false;
    }

    /**
     * Disconnect from a specific brick.
     * @param brickName name of the brick to disconnect, eg: "EV3"
     */
    //% blockId=bt_disconnect
    //% block="disconnect from brick $brickName"
    //% shim=bluetooth::disconnectBrick
    //% weight=80
    //% group="Connection"
    //% brickName.defl="EV3"
    //% help=bluetooth/disconnect-brick
    export function disconnectBrick(brickName: string): void {
        return;
    }

    /**
     * Returns the status of the Bluetooth connection.
     */
    //% blockId=bt_status
    //% block="bluetooth status"
    //% shim=bluetooth::status
    //% weight=75
    //% group="Connection"
    //% help=bluetooth/status
    export function status(): BluetoothStatus {
        return BluetoothStatus.Ready; // Stub for TypeScript/simulator; hardware uses C++ shim bluetooth::status
    }

    /**
     * A Bluetooth status value.
     * @param status the status value, eg: BluetoothStatus.Connected
     */
    //% blockId=bt_status_value
    //% block="status $status"
    //% shim=TD_ID
    //% weight=74
    //% group="Connection"
    //% help=bluetooth/status
    export function statusValue(status: BluetoothStatus): BluetoothStatus {
        return status;
    }

    /**
     * Returns the detailed Bluetooth diagnostic status string.
     */
    //% blockId=bt_debug_status
    //% block="bluetooth debug status"
    //% shim=bluetooth::debugStatus
    //% blockHidden=true
    //% group="Connection"
    //% help=bluetooth/debug-status
    export function debugStatus(): string {
        return "";
    }

    /**
     * Send a text message to a mailbox on all connected bricks.
     * @param mailbox the mailbox name, eg: "mailbox1"
     * @param value the text to send, eg: "hello"
     */
    //% blockId=bt_send_text
    //% block="send text $value to mailbox $mailbox"
    //% shim=bluetooth::sendTextMessage
    //% weight=100
    //% group="Send"
    //% value.defl="hello"
    //% mailbox.defl="mailbox1"
    //% help=bluetooth/send-text-message
    export function sendTextMessage(mailbox: string, value: string): void {
        return;
    }

    /**
     * Send a number to a mailbox on all connected bricks.
     * @param mailbox the mailbox name, eg: "mailbox1"
     * @param value the number to send, eg: 0
     */
    //% blockId=bt_send_number
    //% block="send number $value to mailbox $mailbox"
    //% shim=bluetooth::sendNumberMessage
    //% weight=90
    //% group="Send"
    //% value.defl=0
    //% mailbox.defl="mailbox1"
    //% help=bluetooth/send-number-message
    export function sendNumberMessage(mailbox: string, value: number): void {
        return;
    }

    /**
     * Send a logic (true/false) value to a mailbox on all connected bricks.
     * @param mailbox the mailbox name, eg: "mailbox1"
     * @param value the logic value to send
     */
    //% blockId=bt_send_logic
    //% block="send logic $value to mailbox $mailbox"
    //% shim=bluetooth::sendLogicMessage
    //% weight=80
    //% group="Send"
    //% mailbox.defl="mailbox1"
    //% help=bluetooth/send-logic-message
    export function sendLogicMessage(mailbox: string, value: boolean): void {
        return;
    }

    /**
     * Run code when a text message is received in the specified mailbox.
     * @param mailbox the mailbox name, eg: "mailbox1"
     * @param handler code to run when a message arrives
     */
    //% blockId=bt_on_text_received
    //% block="on text received $receivedText in mailbox $mailbox"
    //% weight=100
    //% group="Receive"
    //% draggableParameters=reporter
    //% mailbox.defl="mailbox1"
    //% help=bluetooth/on-text-received
    export function onTextReceived(mailbox: string, handler: (receivedText: string) => void): void {
        const evSrc = _registerMailboxHandler(mailbox, MailboxDataType.Text);
        if (evSrc < 0) return;
        control.onEvent(evSrc, 0, () => {
            const text = readTextMessage(mailbox);
            handler(text);
        });
    }

    /**
     * Run code when a number is received in the specified mailbox.
     * @param mailbox the mailbox name, eg: "mailbox1"
     * @param handler code to run when a number arrives
     */
    //% blockId=bt_on_number_received
    //% block="on number received $receivedNumber in mailbox $mailbox"
    //% weight=90
    //% group="Receive"
    //% draggableParameters=reporter
    //% mailbox.defl="mailbox1"
    //% help=bluetooth/on-number-received
    export function onNumberReceived(mailbox: string, handler: (receivedNumber: number) => void): void {
        const evSrc = _registerMailboxHandler(mailbox, MailboxDataType.Number);
        if (evSrc < 0) return;
        control.onEvent(evSrc, 0, () => {
            const num = readNumberMessage(mailbox);
            handler(num);
        });
    }

    /**
     * Run code when a logic value is received in the specified mailbox.
     * @param mailbox the mailbox name, eg: "mailbox1"
     * @param handler code to run when a logic value arrives
     */
    //% blockId=bt_on_logic_received
    //% block="on logic received $receivedLogic in mailbox $mailbox"
    //% weight=80
    //% group="Receive"
    //% draggableParameters=reporter
    //% mailbox.defl="mailbox1"
    //% help=bluetooth/on-logic-received
    export function onLogicReceived(mailbox: string, handler: (receivedLogic: boolean) => void): void {
        const evSrc = _registerMailboxHandler(mailbox, MailboxDataType.Logic);
        if (evSrc < 0) return;
        control.onEvent(evSrc, 0, () => {
            const logic = readLogicMessage(mailbox);
            handler(logic);
        });
    }

    /**
     * Read the last text message received in the specified mailbox.
     * @param mailbox the mailbox name, eg: "mailbox1"
     */
    //% blockId=bt_read_text
    //% block="read text from mailbox $mailbox"
    //% shim=bluetooth::readTextMessage
    //% weight=70
    //% group="Mailbox"
    //% mailbox.defl="mailbox1"
    //% help=bluetooth/read-text-message
    export function readTextMessage(mailbox: string): string {
        return "";
    }

    /**
     * Read the last number received in the specified mailbox.
     * @param mailbox the mailbox name, eg: "mailbox1"
     */
    //% blockId=bt_read_number
    //% block="read number from mailbox $mailbox"
    //% shim=bluetooth::readNumberMessage
    //% weight=60
    //% group="Mailbox"
    //% mailbox.defl="mailbox1"
    //% help=bluetooth/read-number-message
    export function readNumberMessage(mailbox: string): number {
        return 0;
    }

    /**
     * Read the last logic (boolean) value received in the specified mailbox.
     * @param mailbox the mailbox name, eg: "mailbox1"
     */
    //% blockId=bt_read_logic
    //% block="read logic from mailbox $mailbox"
    //% shim=bluetooth::readLogicMessage
    //% weight=50
    //% group="Mailbox"
    //% mailbox.defl="mailbox1"
    //% help=bluetooth/read-logic-message
    export function readLogicMessage(mailbox: string): boolean {
        return false;
    }

    /**
     * Internal: register a mailbox receive handler; returns the pxt event source id.
     */
    //% shim=bluetooth::_registerMailboxHandler
    //% blockHidden=true
    export function _registerMailboxHandler(mailbox: string, dataType: number): number {
        return -1;
    }
}
