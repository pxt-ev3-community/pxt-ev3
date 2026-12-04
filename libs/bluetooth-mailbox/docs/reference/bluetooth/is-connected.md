# bluetooth connected to

Check whether this brick currently has an active Bluetooth connection to the specified brick.

```sig
bluetooth.isConnected("EV3")
```

If an empty string (`""`) is passed as **brickName**, this returns `true` when connected to any brick.

## Parameters

* **brickName**: a [string](/types/string) with the Bluetooth name of the brick to check (case-insensitive), or `""` to check for any active connection.

## Returns

* a [boolean](/types/boolean) that is `true` if the connection is active and Bluetooth is enabled, or `false` otherwise.

## Example

Connect to `"EV3"` and show `"Online"` on the screen once connected.

```blocks
bluetooth.connectToBrick("EV3")
forever(function () {
    if (bluetooth.isConnected("EV3")) {
        brick.showString("Online", 1)
    } else {
        brick.showString("Offline", 1)
    }
    pause(500)
})
```

## See also

[connect to brick](/reference/bluetooth/connect-to-brick),
[disconnect from brick](/reference/bluetooth/disconnect-brick),
[bluetooth status](/reference/bluetooth/status)

```package
bluetooth-mailbox
```
