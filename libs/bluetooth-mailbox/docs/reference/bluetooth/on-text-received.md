# on text received

Run code when a text message arrives in the specified Bluetooth mailbox.

```sig
bluetooth.onTextReceived("mailbox1", function (receivedText) {
    
})
```

## Parameters

* **mailbox**: a [string](/types/string) naming the mailbox to listen on (e.g. `"mailbox1"`).
* **handler**: code to run when a text message arrives; **receivedText** holds the received [string](/types/string).

## Example

Display every incoming text message from `"command"` on line 1 of the screen.

```blocks
bluetooth.onTextReceived("command", function (receivedText) {
    brick.clearScreen()
    brick.showString(receivedText, 1)
})
```

## See also

[send text](/reference/bluetooth/send-text-message),
[read text](/reference/bluetooth/read-text-message),
[on number received](/reference/bluetooth/on-number-received),
[on logic received](/reference/bluetooth/on-logic-received)

```package
bluetooth-mailbox
```
