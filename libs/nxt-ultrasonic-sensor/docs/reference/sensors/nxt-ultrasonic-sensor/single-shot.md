# single-shot

Triggers a single ultrasonic measurement and returns the distance in centimeters or inches.

```sig
sensors.nxtUltrasonic1.singleShot(NXTUltrasonicUnit.Centimeters)
```

## Parameters

* **unit**: the unit of measurement to return.
  * `cm`: centimeters (`0` to `255`).
  * `in`: inches (`0` to `100`).

## Returns

* a [number](/types/number) representing the measured distance (`0`–`255` cm or `0`–`100` in). Returns `255` cm (`100` in) when no reading is available or the sensor is inactive.

## Example

Measure distance once every second without continuous pinging.

```blocks
forever(function () {
    brick.showValue("Shot", sensors.nxtUltrasonic1.singleShot(NXTUltrasonicUnit.Centimeters), 1)
    pause(1000)
})
```

## See Also

[distance](/reference/sensors/nxt-ultrasonic-sensor/distance),
[ultrasonic detected](/reference/sensors/nxt-ultrasonic-sensor/presence),
[set mode](/reference/sensors/nxt-ultrasonic-sensor/set-mode),
[turn off](/reference/sensors/nxt-ultrasonic-sensor/turn-off),
[reset](/reference/sensors/nxt-ultrasonic-sensor/reset)

```package
nxt-ultrasonic-sensor
```
