# send text

Send a text message to a named mailbox on all connected @boardname@ bricks.

```sig
bluetooth.sendTextMessage("mailbox1", "hello")
```

Uses the EV3 `WRITEMAILBOX` packet format over the MakeCode/BrickCode RFCOMM channel (channel 2), so messages work between MakeCode/BrickCode programs (not with EV3-G programs).

## Parameters

* **mailbox**: a [string](/types/string) naming the destination mailbox (up to `248` characters, e.g. `"mailbox1"`).
* **value**: the [string](/types/string) text message to send (e.g. `"hello"`).

## Example

Connect to `"EV3"` and send `"go"` to the `"command"` mailbox when the Enter button is pressed.

```blocks
bluetooth.connectToBrick("EV3")
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    bluetooth.sendTextMessage("command", "go")
})
```

## See also

[on text received](/reference/bluetooth/on-text-received),
[read text](/reference/bluetooth/read-text-message),
[send number](/reference/bluetooth/send-number-message),
[send logic](/reference/bluetooth/send-logic-message)

```package
bluetooth-mailbox
```
