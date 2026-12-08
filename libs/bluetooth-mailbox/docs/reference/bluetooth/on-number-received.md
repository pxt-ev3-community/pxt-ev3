# on number received

Run code when a numeric value arrives in the specified Bluetooth mailbox.

```sig
bluetooth.onNumberReceived("mailbox1", function (receivedNumber) {
    
})
```

## Parameters

* **mailbox**: a [string](/types/string) naming the mailbox to listen on (e.g. `"mailbox1"`).
* **handler**: code to run when a number arrives; **receivedNumber** holds the received [number](/types/number).

## Example

Use incoming numbers on the `"speed"` mailbox to control large motors A and B.

```blocks
bluetooth.onNumberReceived("speed", function (receivedNumber) {
    motors.largeAB.run(receivedNumber)
})
```

## See also

[send number](/reference/bluetooth/send-number-message),
[read number](/reference/bluetooth/read-number-message),
[on text received](/reference/bluetooth/on-text-received),
[on logic received](/reference/bluetooth/on-logic-received)

```package
bluetooth-mailbox
```
