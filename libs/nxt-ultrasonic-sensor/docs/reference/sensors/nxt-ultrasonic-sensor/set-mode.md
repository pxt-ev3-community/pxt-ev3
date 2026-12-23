# set mode

Sets the measurement mode of the NXT Ultrasonic Sensor.

```sig
sensors.nxtUltrasonic1.setMode(NXTUltrasonicMode.Continuous)
```

## Parameters

* **mode**: the hardware mode to set.
  * `continuous` (`0x02`): continuously measures distance (default).
  * `single-shot` (`0x01`): takes a single measurement and stops.
  * `event capture` (`0x03`): passively listens for other ultrasonic sensors.
  * `off` (`0x00`): disables ultrasonic pings.

## Example

Turn off the ultrasonic sensor on port 1 when not in use.

```blocks
sensors.nxtUltrasonic1.setMode(NXTUltrasonicMode.Off)
```

## See Also

[distance](/reference/sensors/nxt-ultrasonic-sensor/distance),
[single-shot](/reference/sensors/nxt-ultrasonic-sensor/single-shot),
[ultrasonic detected](/reference/sensors/nxt-ultrasonic-sensor/presence),
[reset](/reference/sensors/nxt-ultrasonic-sensor/reset)

```package
nxt-ultrasonic-sensor
```
