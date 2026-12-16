# set bluetooth

Turn the Bluetooth radio on or off on the @boardname@ brick.

```sig
bluetooth.setEnabled(true)
```

When turned off (`false`), all active Bluetooth mailbox connections are closed, the RFCOMM server stops listening, and the local Bluetooth adapter is powered down. When turned back on (`true`), the adapter powers up, restores the brick's Bluetooth name and visibility, and restarts the mailbox server.

## Parameters

* **enabled**: a [boolean](/types/boolean) value: `true` (`ON`) to turn Bluetooth on, or `false` (`OFF`) to turn Bluetooth off.

## Example

Use the Up and Down buttons on the brick to toggle Bluetooth and display its status.

```blocks
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    bluetooth.setEnabled(true)
    brick.setStatusLight(StatusLight.Green)
})
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    bluetooth.setEnabled(false)
    brick.setStatusLight(StatusLight.Off)
})
```

## See also

[bluetooth status](/reference/bluetooth/status),
[connect to brick](/reference/bluetooth/connect-to-brick),
[disconnect from brick](/reference/bluetooth/disconnect-brick)

```package
bluetooth-mailbox
```
