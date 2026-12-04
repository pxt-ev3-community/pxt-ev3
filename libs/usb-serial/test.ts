// Verify statusValue identity helper for all UsbSerialStatus values
control.assert(usbSerial.statusValue(UsbSerialStatus.Disconnected) == UsbSerialStatus.Disconnected, 1)
control.assert(usbSerial.statusValue(UsbSerialStatus.Searching) == UsbSerialStatus.Searching, 2)
control.assert(usbSerial.statusValue(UsbSerialStatus.Connected) == UsbSerialStatus.Connected, 3)
control.assert(usbSerial.statusValue(UsbSerialStatus.Error) == UsbSerialStatus.Error, 4)

let lastLine = ""

usbSerial.onLineReceived(function (line) {
    lastLine = line
    console.log(line)
})

let connected = usbSerial.connect(UsbSerialBaudRate.Baud115200)
let st = usbSerial.status()
let info = usbSerial.deviceInfo()
let avail = usbSerial.available()
let polled = usbSerial.readLine()
let rawUntil = usbSerial.readUntil(",")
let rawStr = usbSerial.readString()
let rawBuf = usbSerial.readBuffer()

usbSerial.setBaudRate(UsbSerialBaudRate.Baud9600)
usbSerial.writeLine("hello")
usbSerial.writeString("raw")
usbSerial.writeBuffer(control.createBuffer(4))
usbSerial.clearBuffer()
usbSerial.disconnect()
