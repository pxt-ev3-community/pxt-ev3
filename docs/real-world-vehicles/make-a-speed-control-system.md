# Make a Speed Control System

## Step 1 - Design brief @unplugged

Design a cruise control system that changes a vehicle's speed with the touch of a button. Set measurable criteria for speed changes and response time, and define repeatable trials.

**Duration:** 120+ min. · **Level:** Intermediate · **Grades:** 9–12 (ages 14–18)

## Step 2 - Official lesson overview @unplugged

<a href="https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/speed-control-system/" target="_blank" rel="noopener"><img src="/static/real-world-vehicles/make-a-speed-control-system/cover.jpg" alt="Official LEGO Education lesson illustration" /></a>

[Open the official lesson](https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/speed-control-system/)

LEGO does not provide an intro video on this lesson page, so this step links to its official illustration and lesson.

## Step 3 - Build the vehicle @unplugged

Build the Robot Educator Driving Base with the official [EV3 Touch Sensor Driving Base instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt360aa0d330311108/5ec6621356542b5199dba9df/ev3-touch-sensor-driving-base.pdf?locale=en-us). Use two touch sensors as the increase and decrease controls. Motors are B (left) and C (right); sensors are S1 and S2. Check that the sensors release cleanly and that the wheels turn freely.

## Step 4 - Plan the speed control

Start at speed 0. Plan how each sensor updates the requested speed and how the motor command follows it. Set a test table for input, requested speed, observed movement, and display. The three EV3 Lab versions and three MicroPython-derived versions below are separate, verified alternatives.

## Step 5 - Program and compare

### EV3 Lab adaptations

The LEGO Lab material uses a Bumped touch event. BrickCode handles the completed press with ButtonEvent.Released; PXT's Bumped timing differs, so this is an explicit adaptation. Version 1 increases by 10; version 2 adds a decrease control; version 3 separates the actions into functions and shows the requested value.

### EV3 Lab — Increase Speed with Variable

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

### EV3 Lab — Increase and Decrease Speed with Variable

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

### EV3 Lab — Increase and Decrease Speed with Variable and Display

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

### MicroPython adaptations

The original MicroPython examples poll every 200 ms and describe speed in mm/s. These PXT translations use a starting calibration of 489 mm/s at 100% for a 56 mm wheel; measure the built base and adjust ullSpeedMmPerSecond. PXT limits motor power to ±100%, while the displayed/requested speed value is not clamped. A held sensor can be sampled repeatedly.

### MicroPython adaptation — Increase Speed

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

### MicroPython adaptation — Increase and Decrease Speed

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

### MicroPython adaptation — Increase and Decrease Speed with Display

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

## Step 6 - Test and improve

Test each control with short and long presses. Confirm that S1 and S2 change the speed in the expected direction, the vehicle stops safely, and the display agrees with the requested value. Adjust the calibration using measurements from the assembled base.

## Step 7 - Check your full program

Before downloading, inspect the complete selected version. Check motor ports B/C, sensor ports S1/S2, event behavior, speed calibration, and the test conditions. Then download and test on the EV3 model.

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Make a Speed Control System](https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/speed-control-system/).