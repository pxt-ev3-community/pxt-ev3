# read logic

Read the most recent logic (`true` or `false`) value received in the specified Bluetooth mailbox.

```sig
bluetooth.readLogicMessage("mailbox1")
```

If no logic value has been received yet in that mailbox, this returns `false`.

## Parameters

* **mailbox**: a [string](/types/string) naming the mailbox to read from (e.g. `"mailbox1"`).

## Returns

* a [boolean](/types/boolean) holding the latest logic value received in the mailbox, or `false` if empty.

## Example

Move motors A and B while the latest `"drive"` mailbox value is `true`.

```blocks
forever(function () {
    if (bluetooth.readLogicMessage("drive")) {
        motors.largeAB.run(50)
    } else {
        motors.largeAB.stop()
    }
    pause(100)
})
```

## See also

[on logic received](/reference/bluetooth/on-logic-received),
[send logic](/reference/bluetooth/send-logic-message),
[read text](/reference/bluetooth/read-text-message),
[read number](/reference/bluetooth/read-number-message)

```package
bluetooth-mailbox
```
