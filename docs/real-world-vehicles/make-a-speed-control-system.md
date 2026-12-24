# Make a Speed Control System

## Step 1 - Design brief @unplugged

Design a cruise control system that changes a vehicle's speed with the touch of a button. Set measurable criteria for speed changes and response time, and define repeatable trials.

**Duration:** 120+ min. · **Level:** Intermediate · **Grades:** 9–12 (ages 14–18)

## Step 2 - Official lesson overview @unplugged

[![Open the illustrated LEGO Education lesson](/static/real-world-vehicles/make-a-speed-control-system/preview.jpg)](https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/speed-control-system/)

[Open the official lesson](https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/speed-control-system/)

Which button will increase the speed? Which will slow the vehicle down?

## Step 3 - Build the vehicle @unplugged

Build the Robot Educator Driving Base with the official [EV3 Touch Sensor Driving Base instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt21b1ad4aeb504517/5ec6621356542b5199dba9df/ev3-touch-sensor-driving-base.pdf?locale=en-us). Use two touch sensors as the increase and decrease controls. Motors are B (left) and C (right); sensors are S1 and S2. Check that the sensors release cleanly and that the wheels turn freely.

## Step 4 - Test one button

Use ``||sensors:on touch||`` on S1 with the event set to **released**. Press and release S1 once. Check that ``||brick:show number||`` displays an increase of 10 only on release.

```blocks
let speed = 0
sensors.touch1.onEvent(ButtonEvent.Released, function () {
    speed += 10
    brick.printNumber(speed, 1)
})
```

## Step 5 - Check the drive

Replace the previous test. Raise the wheels. Add ``||motors:set brake||`` and ``||motors:steer motors||``, then check that both wheels turn forward for half a second and stop.

```blocks
motors.largeBC.setBrake(true)
motors.largeBC.steer(0, 20, 500, MoveUnit.MilliSeconds)
```

## Step 6 - EV3 Lab — Increase Speed with Variable

Replace the test blocks. Choose one version at a time. Start at zero with the wheels raised. Use ``||variables:change speed by||`` so each release of S1 adds 10 percentage points. This adapts the Lab Bumped event to `ButtonEvent.Released`. Stop the program to halt this version.

```blocks
let speed = 0
let previousSpeed = 0

sensors.touch1.onEvent(ButtonEvent.Released, function () {
    speed += 10
})

forever(function () {
    if (speed != previousSpeed) {
        previousSpeed = speed
        motors.largeBC.steer(0, previousSpeed)
    }
    pause(10)
})
```

## Step 7 - EV3 Lab — Increase and Decrease Speed with Variable

Add a second ``||sensors:on touch||`` event for S2, set it to **released**, and subtract 10 from the speed. Return the request to zero to stop. Negative values reverse the drive.

```blocks
let speed = 0
let previousSpeed = 0

sensors.touch1.onEvent(ButtonEvent.Released, function () {
    speed += 10
})

sensors.touch2.onEvent(ButtonEvent.Released, function () {
    speed -= 10
})

forever(function () {
    if (speed != previousSpeed) {
        previousSpeed = speed
        motors.largeBC.steer(0, previousSpeed)
    }
    pause(10)
})
```

## Step 8 - EV3 Lab — Increase and Decrease Speed with Variable and Display

Separate the two actions into ``||functions:accelerate||`` and ``||functions:decelerate||`` functions, and display the requested percentage with ``||brick:show number||``.

```blocks
let speed = 0
let previousSpeed = 0

function accelerate() {
    speed += 10
}

function decelerate() {
    speed -= 10
}

sensors.touch1.onEvent(ButtonEvent.Released, function () {
    accelerate()
})

sensors.touch2.onEvent(ButtonEvent.Released, function () {
    decelerate()
})

brick.printString("Speed (%)", 1)
brick.printNumber(0, 2)
forever(function () {
    if (speed != previousSpeed) {
        previousSpeed = speed
        motors.largeBC.steer(0, previousSpeed)
        brick.clearLine(2)
        brick.printNumber(previousSpeed, 2)
    }
    pause(10)
})
```

## Step 9 - MicroPython — Increase Speed

For a 56 mm wheel, start with `fullSpeedMmPerSecond` set to 489. Calibrate it on your base. The motor command is limited to ±100% even if the requested speed keeps increasing.

Check ``||sensors:touch is pressed||`` in ``||basic:forever||``. Hold S1 to add 10 mm/s every 200 ms. Stop the program to halt this one-button version.

```blocks
let speed = 0
let previousSpeed = 0
let fullSpeedMmPerSecond = 489

motors.largeBC.stop()
forever(function () {
    if (sensors.touch1.isPressed()) {
        speed += 10
    }
    if (speed != previousSpeed) {
        previousSpeed = speed
        motors.largeBC.steer(0, Math.round(previousSpeed * 100 / fullSpeedMmPerSecond))
    }
    pause(200)
})
```

## Step 10 - MicroPython — Increase and Decrease Speed

Sample both buttons with ``||sensors:touch is pressed||`` and use ``||basic:pause||`` for 200 ms. Holding both should leave the request unchanged.

```blocks
let speed = 0
let previousSpeed = 0
let fullSpeedMmPerSecond = 489

motors.largeBC.stop()
forever(function () {
    if (sensors.touch1.isPressed()) {
        speed += 10
    }
    if (sensors.touch2.isPressed()) {
        speed -= 10
    }
    if (speed != previousSpeed) {
        previousSpeed = speed
        motors.largeBC.steer(0, Math.round(previousSpeed * 100 / fullSpeedMmPerSecond))
    }
    pause(200)
})
```

## Step 11 - MicroPython — Increase and Decrease Speed with Display

Use ``||brick:show number||`` to display the requested speed in mm/s, and compare it with the measured distance divided by elapsed time.

```blocks
let speed = 0
let previousSpeed = 0
let fullSpeedMmPerSecond = 489

motors.largeBC.stop()
brick.printString("Speed (mm/s)", 1)
brick.printNumber(0, 2)
forever(function () {
    if (sensors.touch1.isPressed()) {
        speed += 10
    }
    if (sensors.touch2.isPressed()) {
        speed -= 10
    }
    if (speed != previousSpeed) {
        previousSpeed = speed
        motors.largeBC.steer(0, Math.round(previousSpeed * 100 / fullSpeedMmPerSecond))
        brick.clearLine(2)
        brick.printNumber(previousSpeed, 2)
    }
    pause(200)
})
```

## Step 12 - Check your full program

Before downloading, inspect the complete selected version. Check motor ports B/C, sensor ports S1/S2, event behavior, speed calibration, and the test conditions. Then download and test on the EV3 model.

The hint shows the final MicroPython version with display. For the other versions, use their complete programs in Steps 6-10.

```blocks
let speed = 0
let previousSpeed = 0
let fullSpeedMmPerSecond = 489

motors.largeBC.stop()
brick.printString("Speed (mm/s)", 1)
brick.printNumber(0, 2)
forever(function () {
    if (sensors.touch1.isPressed()) {
        speed += 10
    }
    if (sensors.touch2.isPressed()) {
        speed -= 10
    }
    if (speed != previousSpeed) {
        previousSpeed = speed
        motors.largeBC.steer(0, Math.round(previousSpeed * 100 / fullSpeedMmPerSecond))
        brick.clearLine(2)
        brick.printNumber(previousSpeed, 2)
    }
    pause(200)
})
```

## Step 13 - Test and improve

With the wheels raised, compare short and long presses. Test S2 only in versions that use it. Check the requested value on versions with a display. Stop the program before lowering the vehicle. Adjust the calibration using measurements from the assembled base.

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Make a Speed Control System](https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/speed-control-system/).
