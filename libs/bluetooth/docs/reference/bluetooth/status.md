# bluetooth status

Get the latest Bluetooth status or diagnostic message as text.

```sig
bluetooth.status()
```

Useful for checking whether the Bluetooth server started, whether a brick connection succeeded, or whether Bluetooth is `"disabled"`.

## Returns

* a [string](/types/string) describing the current or last Bluetooth operation status.

## Example

Display the current Bluetooth status on line 1 of the screen.

```blocks
forever(function () {
    brick.clearScreen()
    brick.showString(bluetooth.status(), 1)
    pause(500)
})
```

## See also

[set bluetooth](/reference/bluetooth/set-enabled),
[connect to brick](/reference/bluetooth/connect-to-brick),
[bluetooth connected to](/reference/bluetooth/is-connected)

```package
bluetooth
```
