# bluetooth debug status

Get the latest detailed Bluetooth diagnostic status message as text.

```sig
bluetooth.debugStatus()
```

Useful for debugging RFCOMM channel binding, adapter flags, resolved MAC tails, connection file descriptors, or received mailbox sizes.

## Returns

* a [string](/types/string) containing the last diagnostic Bluetooth status message.

## Example

Display the detailed diagnostic Bluetooth status on line 1 of the screen.

```blocks
forever(function () {
    brick.clearScreen()
    brick.showString(bluetooth.debugStatus(), 1)
    pause(500)
})
```

## See also

[bluetooth status](/reference/bluetooth/status),
[set bluetooth](/reference/bluetooth/set-enabled),
[connect to brick](/reference/bluetooth/connect-to-brick)

```package
bluetooth-mailbox
```
