# connect to brick

Connect to another paired @boardname@ brick by its Bluetooth name.

```sig
bluetooth.connectToBrick("EV3")
```

The target brick must already be paired with this brick in the EV3 Bluetooth menu and must be **running a MakeCode/BrickCode program** with Bluetooth enabled. Communication uses RFCOMM channel 2, so this block cannot connect to EV3-G or other programs on channel 1. Up to `7` simultaneous brick connections are supported.

## Parameters

* **brickName**: a [string](/types/string) containing the Bluetooth name of the target brick (for example, `"EV3"`).

## Example

Connect to a brick named `"EV3-Slave"` and turn the status light green if connected.

```blocks
bluetooth.connectToBrick("EV3-Slave")
if (bluetooth.status() == BluetoothStatus.Connected) {
    brick.setStatusLight(StatusLight.Green)
}
```

## See also

[bluetooth connected to](/reference/bluetooth/is-connected),
[disconnect from brick](/reference/bluetooth/disconnect-brick),
[bluetooth status](/reference/bluetooth/status),
[set bluetooth](/reference/bluetooth/set-enabled)

```package
bluetooth-mailbox
```
