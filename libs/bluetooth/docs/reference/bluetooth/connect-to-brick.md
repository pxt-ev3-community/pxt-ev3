# connect to brick

Connect to another paired @boardname@ brick by its Bluetooth name.

```sig
bluetooth.connectToBrick("EV3")
```

The target brick must already be paired with this brick in the EV3 Bluetooth menu. Up to `7` simultaneous brick connections are supported.

## Parameters

* **brickName**: a [string](/types/string) containing the Bluetooth name of the target brick (for example, `"EV3"`).

## Example

Connect to a brick named `"EV3-Slave"` and show the connection status on line 1.

```blocks
bluetooth.connectToBrick("EV3-Slave")
brick.showString(bluetooth.status(), 1)
```

## See also

[bluetooth connected to](/reference/bluetooth/is-connected),
[disconnect from brick](/reference/bluetooth/disconnect-brick),
[bluetooth status](/reference/bluetooth/status),
[set bluetooth](/reference/bluetooth/set-enabled)

```package
bluetooth
```
