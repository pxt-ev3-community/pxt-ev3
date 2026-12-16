# EV3 Bluetooth Brick-to-Brick Messaging

Send and receive messages between two (or more) EV3 bricks over Bluetooth using Mailboxes.

## Setup

1. **Pair the bricks** using the EV3 on-brick Bluetooth menu (Settings → Bluetooth → Search). Do this before running any program.
2. Start a MakeCode / BrickCode program on the receiving brick first so it listens for incoming connections on RFCOMM channel 2.
3. The master brick calls `connectToBrick`.

> **Compatibility note:** Brick-to-brick messaging works **only between MakeCode / BrickCode programs** (RFCOMM channel 2) and cannot communicate with EV3-G or standard LEGO firmware (`lms2012`) programs on channel 1. If the target brick does not have a MakeCode / BrickCode program running, `connectToBrick` will report an error.

## Blocks

### Connect & Status

```typescript
bluetooth.setEnabled(true)
bluetooth.connectToBrick("EV3")
if (bluetooth.status() == BluetoothStatus.Connected) {
    brick.showString("Connected", 1)
} else {
    brick.showString(bluetooth.debugStatus(), 1)
}
```

### Send a number

```typescript
bluetooth.sendNumberMessage("speed", 75)
```

### Receive a number

```typescript
bluetooth.onNumberReceived("speed", function (receivedNumber) {
    motors.largeAB.run(receivedNumber)
})
```

### Read last received value

```typescript
let currentSpeed = bluetooth.readNumberMessage("speed")
```

## Mailbox types

| Type   | Description |
|--------|-------------|
| text   | Text string |
| number | 32-bit IEEE 754 float |
| logic  | Boolean (`true` / `false`) |

## Limits

- Up to **7** simultaneous connections (Bluetooth piconet limit)
- Mailbox name length: up to 248 characters
- Message size: up to 1024 bytes

## License

MIT
