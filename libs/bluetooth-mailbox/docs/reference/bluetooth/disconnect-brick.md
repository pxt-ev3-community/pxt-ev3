# disconnect from brick

Close the Bluetooth connection to a specific @boardname@ brick.

```sig
bluetooth.disconnectBrick("EV3")
```

## Parameters

* **brickName**: a [string](/types/string) with the Bluetooth name of the brick to disconnect from (case-insensitive).

## Example

Connect to `"EV3"`, send a message, and then disconnect.

```blocks
bluetooth.connectToBrick("EV3")
bluetooth.sendTextMessage("mailbox1", "bye")
pause(500)
bluetooth.disconnectBrick("EV3")
```

## See also

[connect to brick](/reference/bluetooth/connect-to-brick),
[bluetooth connected to](/reference/bluetooth/is-connected),
[set bluetooth](/reference/bluetooth/set-enabled)

```package
bluetooth-mailbox
```
