# distance

Gets the distance to an object measured by the NXT Ultrasonic Sensor in centimeters or inches. Switches to continuous mode automatically if the sensor was off or in event capture mode.

```sig
sensors.nxtUltrasonic1.distance(NXTUltrasonicUnit.Centimeters)
```

## Parameters

* **unit**: the unit of measurement to return.
  * `cm`: centimeters (`0` to `255`).
  * `in`: inches (`0` to `100`).

## Returns

* a [number](/types/number) representing the measured distance (`0`–`255` cm or `0`–`100` in). Returns `255` cm (`100` in) when no reading is available or the sensor is inactive.

## Example

Show the measured distance in centimeters on the EV3 screen.

```blocks
forever(function () {
    brick.showValue("Distance", sensors.nxtUltrasonic1.distance(NXTUltrasonicUnit.Centimeters), 1)
    pause(50)
})
```

## See Also

[single-shot](/reference/sensors/nxt-ultrasonic-sensor/single-shot),
[ultrasonic detected](/reference/sensors/nxt-ultrasonic-sensor/presence),
[set mode](/reference/sensors/nxt-ultrasonic-sensor/set-mode),
[turn off](/reference/sensors/nxt-ultrasonic-sensor/turn-off),
[reset](/reference/sensors/nxt-ultrasonic-sensor/reset)

```package
nxt-ultrasonic-sensor
```
