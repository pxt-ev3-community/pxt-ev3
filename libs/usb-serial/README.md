# USB Serial

Userspace USB Host Serial extension for LEGO® MINDSTORMS® EV3 (`pxt-ev3`).

Automatically discovers and connects (with hot-plug reconnect) to USB Serial devices plugged into the EV3's side **USB-A Host** port via Linux `usbfs` / `devio` (`/dev/bus/usb`, `/proc/bus/usb`, or `/sys/bus/usb/devices`), without requiring kernel modules (`cdc-acm`, `cp210x`, `ch341`).

## Supported USB protocols
- **USB CDC ACM**: native USB virtual COM port devices (OpenMV, Arduino, Raspberry Pi Pico, STM32 VCP, ESP32-S2/S3, MicroPython boards, etc.)
- **CP210x**: Silicon Labs USB-UART bridges
- **CH340 / CH341**: WCH USB-UART bridges
- **FTDI**: FT232 / FT2232 USB-UART bridges

## Example (OpenMV: Color Tracking + RGB LED Control)

On OpenMV (`main.py` saved to the camera): tracks the largest red object (no external ROMFS/cascade files needed), streams `x,y,fps\n` to EV3, and changes the onboard RGB LED color on commands from EV3 (`R`, `G`, `B`, `OFF`).

```python
import sensor, time, pyb

sensor.reset()
sensor.set_pixformat(sensor.RGB565)
sensor.set_framesize(sensor.QQVGA) # 160x120
sensor.skip_frames(time=500)

usb = pyb.USB_VCP()
leds = (pyb.LED(1), pyb.LED(2), pyb.LED(3)) # Red, Green, Blue
clock = time.clock()
RED_THRESHOLD = (30, 100, 15, 127, 15, 127)

def set_led(r, g, b):
    leds[0].on() if r else leds[0].off()
    leds[1].on() if g else leds[1].off()
    leds[2].on() if b else leds[2].off()

while True:
    clock.tick()
    img = sensor.snapshot()
    blobs = img.find_blobs([RED_THRESHOLD], pixels_threshold=40, area_threshold=40, merge=True)

    cx, cy = -1, -1
    if blobs:
        biggest = max(blobs, key=lambda b: b.pixels())
        cx, cy = biggest.cx(), biggest.cy()

    if usb.any():
        cmd = usb.readline()
        if cmd:
            if b"R" in cmd:
                set_led(1, 0, 0)
            elif b"G" in cmd:
                set_led(0, 1, 0)
            elif b"B" in cmd:
                set_led(0, 0, 1)
            elif b"OFF" in cmd:
                set_led(0, 0, 0)

    if usb.isconnected():
        usb.send("%d,%d,%d\n" % (cx, cy, int(clock.fps())))
```

In BrickCode / MakeCode:

```blocks
let lastLine = ""

usbSerial.onDataReceived(usbSerial.delimiters(UsbSerialDelimiters.NewLine), function () {
    lastLine = usbSerial.readLine()
})

usbSerial.connect(UsbSerialBaudRate.Baud115200)

brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    usbSerial.writeLine("R")
})

brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    usbSerial.writeLine("G")
})

brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    usbSerial.writeLine("B")
})

brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    usbSerial.writeLine("OFF")
})

loops.forever(function () {
    if (!usbSerial.isConnected()) {
        brick.clearLines([1, 2])
        brick.showString("Waiting for USB...", 1)
        brick.showString(usbSerial.deviceInfo(), 2)
        pause(300)
        return
    }

    let parts = lastLine.split(",")
    if (parts.length >= 3) {
        brick.clearLines([1, 2])
        brick.showString("Obj X:" + parts[0] + " Y:" + parts[1], 1)
        brick.showString("FPS:" + parts[2], 2)
    } else {
        brick.clearLines([1, 2])
        brick.showString("USB OK buf:" + usbSerial.available(), 1)
        brick.showString(usbSerial.deviceInfo(), 2)
    }
    pause(50)
})
```
