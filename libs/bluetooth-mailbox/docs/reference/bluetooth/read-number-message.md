# read number

Read the most recent numeric value received in the specified Bluetooth mailbox.

```sig
bluetooth.readNumberMessage("mailbox1")
```

If no number has been received yet in that mailbox, this returns `0`.

## Parameters

* **mailbox**: a [string](/types/string) naming the mailbox to read from (e.g. `"mailbox1"`).

## Returns

* a [number](/types/number) holding the latest numeric value received in the mailbox, or `0` if empty.

## Example

Continuously read the latest `"speed"` mailbox value and show it on screen.

```blocks
forever(function () {
    brick.showValue("Speed", bluetooth.readNumberMessage("speed"), 1)
    pause(200)
})
```

## See also

[on number received](/reference/bluetooth/on-number-received),
[send number](/reference/bluetooth/send-number-message),
[read text](/reference/bluetooth/read-text-message),
[read logic](/reference/bluetooth/read-logic-message)

```package
bluetooth-mailbox
```
