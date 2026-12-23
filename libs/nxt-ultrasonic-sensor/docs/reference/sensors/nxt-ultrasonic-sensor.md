# NXT Ultrasonic Sensor

The NXT Ultrasonic Sensor measures distance to objects in centimeters or inches using ultrasonic sound waves over I2C.

Supported hardware modes:
* **Continuous (`0x02`)**: Continuously measures distance (default).
* **Single-shot (`0x01`)**: Performs one measurement on demand and stops pinging.
* **Event capture (`0x03`)**: Passively listens for ultrasonic pulses from another sensor without emitting its own.
* **Off (`0x00`)**: Turns off ultrasonic pings to save power or avoid interfering with nearby sensors.
* **Warm reset (`0x04`)**: Resets the sensor and restores continuous mode.

```cards
sensors.nxtUltrasonic1.distance(NXTUltrasonicUnit.Centimeters)
sensors.nxtUltrasonic1.singleShot(NXTUltrasonicUnit.Centimeters)
sensors.nxtUltrasonic1.presence()
sensors.nxtUltrasonic1.setMode(NXTUltrasonicMode.Continuous)
sensors.nxtUltrasonic1.reset()
```

## See Also

[distance](/reference/sensors/nxt-ultrasonic-sensor/distance),
[single-shot](/reference/sensors/nxt-ultrasonic-sensor/single-shot),
[ultrasonic detected](/reference/sensors/nxt-ultrasonic-sensor/presence),
[set mode](/reference/sensors/nxt-ultrasonic-sensor/set-mode),
[reset](/reference/sensors/nxt-ultrasonic-sensor/reset)

```package
nxt-ultrasonic-sensor
```
