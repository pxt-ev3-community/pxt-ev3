# ultrasonic detected

Switches the NXT Ultrasonic Sensor to event capture mode and checks whether another ultrasonic sensor is emitting nearby.

```sig
sensors.nxtUltrasonic1.presence()
```

## Returns

* a [boolean](/types/boolean) that is `true` if another ultrasonic signal is detected, or `false` otherwise.

## Example

Display whether another ultrasonic sensor is detected nearby.

```blocks
forever(function () {
    if (sensors.nxtUltrasonic1.presence()) {
        brick.showString("Ultrasonic detected", 1)
    } else {
        brick.showString("Quiet", 1)
    }
    pause(50)
})
```

## See Also

[distance](/reference/sensors/nxt-ultrasonic-sensor/distance),
[single-shot](/reference/sensors/nxt-ultrasonic-sensor/single-shot),
[set mode](/reference/sensors/nxt-ultrasonic-sensor/set-mode),
[turn off](/reference/sensors/nxt-ultrasonic-sensor/turn-off),
[reset](/reference/sensors/nxt-ultrasonic-sensor/reset)

```package
nxt-ultrasonic-sensor
```
