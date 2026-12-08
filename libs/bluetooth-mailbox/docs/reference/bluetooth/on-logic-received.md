# on logic received

Run code when a logic (`true` or `false`) value arrives in the specified Bluetooth mailbox.

```sig
bluetooth.onLogicReceived("mailbox1", function (receivedLogic) {
    
})
```

## Parameters

* **mailbox**: a [string](/types/string) naming the mailbox to listen on (e.g. `"mailbox1"`).
* **handler**: code to run when a logic value arrives; **receivedLogic** holds the received [boolean](/types/boolean).

## Example

Turn the status light green when `"active"` receives `true`, or orange when it receives `false`.

```blocks
bluetooth.onLogicReceived("active", function (receivedLogic) {
    if (receivedLogic) {
        brick.setStatusLight(StatusLight.Green)
    } else {
        brick.setStatusLight(StatusLight.Orange)
    }
})
```

## See also

[send logic](/reference/bluetooth/send-logic-message),
[read logic](/reference/bluetooth/read-logic-message),
[on text received](/reference/bluetooth/on-text-received),
[on number received](/reference/bluetooth/on-number-received)

```package
bluetooth-mailbox
```
