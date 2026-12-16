# Bluetooth

Send and receive mailbox messages between LEGO MINDSTORMS EV3 bricks over Bluetooth Classic (RFCOMM).

```cards
bluetooth.setEnabled(true)
bluetooth.connectToBrick("EV3")
bluetooth.sendTextMessage("mailbox1", "hello")
bluetooth.onTextReceived("mailbox1", function (receivedText) {
    brick.showString(receivedText, 1)
})
```

## Setup

1. Pair the bricks first in the EV3 menu (**Settings → Bluetooth → Search**).
2. Start a MakeCode/BrickCode program on the receiving brick so it listens with ``||bluetooth:on text received||``, ``||bluetooth:on number received||``, or ``||bluetooth:on logic received||``.
3. The initiator brick calls ``||bluetooth:connect to brick||``.

### ~ hint

#### Compatibility

This package communicates **only between MakeCode/BrickCode programs** (using RFCOMM channel 2). It cannot exchange messages with EV3-G or other programs using standard RFCOMM channel 1, and ``||bluetooth:connect to brick||`` will fail if no MakeCode/BrickCode program is running on the target brick.

### ~

## Limits

* Up to `7` simultaneous Bluetooth connections.
* Mailbox names up to `248` characters.
* Message payload up to `1024` bytes.

## See also

[set bluetooth](/reference/bluetooth/set-enabled),
[connect to brick](/reference/bluetooth/connect-to-brick),
[bluetooth connected to](/reference/bluetooth/is-connected),
[disconnect from brick](/reference/bluetooth/disconnect-brick),
[bluetooth status](/reference/bluetooth/status),
[bluetooth debug status](/reference/bluetooth/debug-status),
[send text](/reference/bluetooth/send-text-message),
[send number](/reference/bluetooth/send-number-message),
[send logic](/reference/bluetooth/send-logic-message),
[on text received](/reference/bluetooth/on-text-received),
[on number received](/reference/bluetooth/on-number-received),
[on logic received](/reference/bluetooth/on-logic-received),
[read text](/reference/bluetooth/read-text-message),
[read number](/reference/bluetooth/read-number-message),
[read logic](/reference/bluetooth/read-logic-message)

```package
bluetooth-mailbox
```
