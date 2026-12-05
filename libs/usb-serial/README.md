# USB Serial

Userspace USB Host Serial extension for LEGO® MINDSTORMS® EV3 (`pxt-ev3`).

Automatically discovers and connects (with hot-plug reconnect) to USB Serial devices plugged into the EV3's side **USB-A Host** port via Linux `usbfs` / `devio` (`/dev/bus/usb`, `/proc/bus/usb`, or `/sys/bus/usb/devices`), without requiring kernel modules (`cdc-acm`, `cp210x`, `ch341`).

## Supported USB protocols
- **USB CDC ACM**: OpenMV Cam (`pyb.USB_VCP()`), Arduino native USB, Raspberry Pi Pico, STM32 VCP, ESP32-S2/S3
- **CP210x**: Silicon Labs USB-UART bridges
- **CH340 / CH341**: WCH USB-UART bridges
- **FTDI**: FT232 / FT2232 USB-UART bridges

## Example (OpenMV)

On OpenMV:
```python
import pyb, time
usb = pyb.USB_VCP()
while True:
    if usb.isconnected():
        usb.send("120,80\n")
    time.sleep_ms(50)
```

In BrickCode / MakeCode:
```blocks
usbSerial.connect(UsbSerialBaudRate.Baud115200)
usbSerial.onDataReceived(usbSerial.delimiters(UsbSerialDelimiters.NewLine), function () {
    brick.showString(usbSerial.readLine(), 1)
})
```
