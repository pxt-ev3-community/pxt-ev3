// Verify statusValue identity helper for all BluetoothStatus enum values
control.assert(bluetooth.statusValue(BluetoothStatus.Disabled) == BluetoothStatus.Disabled, 1)
control.assert(bluetooth.statusValue(BluetoothStatus.Ready) == BluetoothStatus.Ready, 2)
control.assert(bluetooth.statusValue(BluetoothStatus.Connecting) == BluetoothStatus.Connecting, 3)
control.assert(bluetooth.statusValue(BluetoothStatus.Connected) == BluetoothStatus.Connected, 4)
control.assert(bluetooth.statusValue(BluetoothStatus.Error) == BluetoothStatus.Error, 5)

const slaveName = "EV3-Slave"
let seq = 0
let logicState = false

// Enable Bluetooth and initiate connection to slave brick
bluetooth.setEnabled(true)
bluetooth.connectToBrick(slaveName)

// Query connection state and diagnostic status
let initialConnected = bluetooth.isConnected(slaveName)
let currentStatus = bluetooth.status()
let diagStatus = bluetooth.debugStatus()

// Poll initial mailbox values before any messages arrive
let initialText = bluetooth.readTextMessage("mb_text")
let initialNumber = bluetooth.readNumberMessage("mb_num")
let initialLogic = bluetooth.readLogicMessage("mb_logic")

// Slave-side event handlers for all mailbox data types
bluetooth.onTextReceived("mb_text", function (receivedText) {
    bluetooth.sendTextMessage("mb_ack", "ack:" + receivedText)
})

bluetooth.onNumberReceived("mb_num", function (receivedNumber) {
    motors.largeAB.run(receivedNumber)
})

bluetooth.onLogicReceived("mb_logic", function (receivedLogic) {
    brick.setStatusLight(receivedLogic ? StatusLight.Green : StatusLight.Orange)
})

// Manual connection control buttons for hardware testing
brick.buttonUp.onEvent(ButtonEvent.Bumped, function () {
    bluetooth.setEnabled(true)
    bluetooth.connectToBrick(slaveName)
})

brick.buttonRight.onEvent(ButtonEvent.Bumped, function () {
    bluetooth.disconnectBrick(slaveName)
})

brick.buttonDown.onEvent(ButtonEvent.Bumped, function () {
    bluetooth.setEnabled(false)
})

// Periodic master-side transmission of text, number, and logic messages
loops.forever(function () {
    seq += 1
    logicState = !logicState

    bluetooth.sendTextMessage("mb_text", "msg#" + seq)
    bluetooth.sendNumberMessage("mb_num", logicState ? 50 : -50)
    bluetooth.sendLogicMessage("mb_logic", logicState)

    pause(1000)
})
