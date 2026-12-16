# read text

Read the most recent text message received in the specified Bluetooth mailbox.

```sig
bluetooth.readTextMessage("mailbox1")
```

If no text message has been received yet in that mailbox, this returns an empty string (`""`).

## Parameters

* **mailbox**: a [string](/types/string) naming the mailbox to read from (e.g. `"mailbox1"`).

## Returns

* a [string](/types/string) containing the latest text message received in the mailbox, or `""` if empty.

## Example

Poll the `"command"` mailbox in a loop and show its latest text value on line 1.

```blocks
forever(function () {
    brick.showString(bluetooth.readTextMessage("command"), 1)
    pause(200)
})
```

## See also

[on text received](/reference/bluetooth/on-text-received),
[send text](/reference/bluetooth/send-text-message),
[read number](/reference/bluetooth/read-number-message),
[read logic](/reference/bluetooth/read-logic-message)

```package
bluetooth-mailbox
```
