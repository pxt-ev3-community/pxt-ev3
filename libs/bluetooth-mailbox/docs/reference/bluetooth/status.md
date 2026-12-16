# bluetooth status

Get the current connection state of the Bluetooth module as a `BluetoothStatus` value.

```sig
bluetooth.status()
```

## Returns

* a `BluetoothStatus` value:
  * `disabled` (`0`): Bluetooth is turned off.
  * `ready` (`1`): Bluetooth is on and waiting for a connection.
  * `connecting` (`2`): currently searching for or connecting to a brick.
  * `connected` (`3`): at least one brick is connected.
  * `error` (`4`): the last Bluetooth operation failed.

## Example

Show the green status light when a brick is connected, or orange otherwise.

```blocks
forever(function () {
    if (bluetooth.status() == BluetoothStatus.Connected) {
        brick.setStatusLight(StatusLight.Green)
    } else {
        brick.setStatusLight(StatusLight.Orange)
    }
    pause(200)
})
```

## See also

[bluetooth debug status](/reference/bluetooth/debug-status),
[set bluetooth](/reference/bluetooth/set-enabled),
[connect to brick](/reference/bluetooth/connect-to-brick),
[bluetooth connected to](/reference/bluetooth/is-connected)

```package
bluetooth-mailbox
```
