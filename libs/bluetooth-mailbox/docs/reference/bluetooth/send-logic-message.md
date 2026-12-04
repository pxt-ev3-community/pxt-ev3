# send logic

Send a boolean (`true` or `false`) value to a named mailbox on all connected @boardname@ bricks.

```sig
bluetooth.sendLogicMessage("mailbox1", true)
```

Logic values are encoded as a single byte (`1` for `true`, `0` for `false`) in the EV3 `WRITEMAILBOX` packet format over the MakeCode/BrickCode RFCOMM channel (channel 2, not compatible with EV3-G programs).

## Parameters

* **mailbox**: a [string](/types/string) naming the destination mailbox (up to `248` characters, e.g. `"mailbox1"`).
* **value**: the [boolean](/types/boolean) logic value (`true` or `false`) to send.

## Example

Connect to `"EV3"` and send whether the touch sensor on port 1 is pressed.

```blocks
bluetooth.connectToBrick("EV3")
sensors.touch1.onEvent(ButtonEvent.Pressed, function () {
    bluetooth.sendLogicMessage("bumper", true)
})
sensors.touch1.onEvent(ButtonEvent.Released, function () {
    bluetooth.sendLogicMessage("bumper", false)
})
```

## See also

[on logic received](/reference/bluetooth/on-logic-received),
[read logic](/reference/bluetooth/read-logic-message),
[send text](/reference/bluetooth/send-text-message),
[send number](/reference/bluetooth/send-number-message)

```package
bluetooth-mailbox
```
