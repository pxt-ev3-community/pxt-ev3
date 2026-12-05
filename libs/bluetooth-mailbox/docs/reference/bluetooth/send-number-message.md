# send number

Send a numeric value to a named mailbox on all connected @boardname@ bricks.

```sig
bluetooth.sendNumberMessage("mailbox1", 0)
```

Numbers are encoded as 32-bit IEEE 754 floating-point values in the EV3 `WRITEMAILBOX` packet format over the MakeCode/BrickCode RFCOMM channel (channel 2, not compatible with EV3-G programs).

## Parameters

* **mailbox**: a [string](/types/string) naming the destination mailbox (up to `248` characters, e.g. `"mailbox1"`).
* **value**: the [number](/types/number) to send.

## Example

Connect to `"EV3"` and send a motor speed of `75` every second.

```blocks
bluetooth.connectToBrick("EV3")
forever(function () {
    bluetooth.sendNumberMessage("speed", 75)
    pause(1000)
})
```

## See also

[on number received](/reference/bluetooth/on-number-received),
[read number](/reference/bluetooth/read-number-message),
[send text](/reference/bluetooth/send-text-message),
[send logic](/reference/bluetooth/send-logic-message)

```package
bluetooth-mailbox
```
