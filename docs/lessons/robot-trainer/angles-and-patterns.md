# Angles and Patterns

### @explicitHints true

## Step 1 - Your challenge @unplugged

How can the Driving Base make the same turn even when the wheels slip?

**Duration:** 45-90 min. · **Level:** Intermediate · **Grades:** 6-8 (ages 11-14)

![Angles and Patterns](/static/lessons/robot-trainer/angles-and-patterns/cover.jpg)

## Step 2 - Watch the lesson video @unplugged

[![Watch Angles and Patterns](/static/lessons/robot-trainer/angles-and-patterns/video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=d52b0f6a8d68f2a3db237f8066959073&source=embed&photo%5fid=55847242&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?token=d52b0f6a8d68f2a3db237f8066959073&source=embed&photo%5fid=55847242&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Step 3 - Build the robot

Build the [Driving Base](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltdb0d9e7188f73df5/5ec7bfb29b2ffb61d5c8091a/ev3-rem-driving-base.pdf) with the left motor on **B** and the right motor on **C**. Connect the [Gyro Sensor](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt51ab0df04cfb5661/5ec7c14c1df2000f9ba978ef/ev3-gyro-sensor-driving-base.pdf) to **2**. Keep the robot still at startup and during each gyro reset.

#### ~ tutorialhint

![Driving Base for Angles and Patterns](/static/lessons/robot-trainer/angles-and-patterns/build.png)

## Step 4 - Measure a pivot

Use ``||brick:on button left pressed||`` for a 45° pivot at 40% followed by one wheel rotation. Use ``||sensors:reset gyro||`` before the turn and the absolute ``||sensors:gyro angle||`` so either sensor orientation works.

#### ~ tutorialhint

```blocks
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    sensors.gyro2.reset()
    motors.largeBC.steer(100, 40)
    while (Math.abs(sensors.gyro2.angle()) <= 45) {
        pause(10)
    }
    motors.largeBC.stop()
    motors.largeBC.run(50, 1, MoveUnit.Rotations)
})
```

## Step 5 - Try a pattern

Create a ``||functions:pattern||`` function and call it from ``||brick:on button right pressed||``. Download and compare the two runs. Can you change the first turn to 90° and run the pattern after it?

#### ~ tutorialhint

```blocks
function pattern() {
    for (let index = 0; index < 3; index++) {
        motors.largeBC.run(50, 2, MoveUnit.Rotations)
        sensors.gyro2.reset()
        motors.largeBC.steer(200, 10)
        while (Math.abs(sensors.gyro2.angle()) <= 120) {
            pause(10)
        }
        motors.largeBC.stop()
    }
}
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    pattern()
})
```

## Step 6 - Build a reusable segment

Replace the experiments with one ``||functions:segment||`` function that takes an angle. Drive two rotations at 50% with ``||motors:run||``, then spin with ``||motors:steer motors||`` at 10%. Stop two degrees early to allow for coasting.

#### ~ tutorialhint

```blocks
function segment(angle: number) {
    motors.largeBC.run(50, 2, MoveUnit.Rotations)
    sensors.gyro2.reset()
    motors.largeBC.steer(200, 10)
    while (Math.abs(sensors.gyro2.angle()) <= angle - 2) {
        pause(10)
    }
    motors.largeBC.stop()
}
```

## Step 7 - Define the polygons

Call ``||functions:segment||`` four times for a square and three times for a triangle using repeat loops. Why is the outside turn of the triangle 120°?

The hint includes the segment function from the previous step. Keep that definition and add only square and triangle.

#### ~ tutorialhint

```blocks
function segment(angle: number) {
    motors.largeBC.run(50, 2, MoveUnit.Rotations)
    sensors.gyro2.reset()
    motors.largeBC.steer(200, 10)
    while (Math.abs(sensors.gyro2.angle()) <= angle - 2) {
        pause(10)
    }
    motors.largeBC.stop()
}
function square() {
    for (let index = 0; index < 4; index++) {
        segment(90)
    }
}
function triangle() {
    for (let index = 0; index < 3; index++) {
        segment(120)
    }
}
```

## Step 8 - Order the calls

In ``||basic:on start||``, put the ``||functions:square||`` call in a repeat loop. Add a single ``||functions:triangle||`` call below the loop, outside it.

## Step 9 - Check your full program

Compare your blocks with the complete challenge program.

#### ~ tutorialhint

```blocks
function segment(angle: number) {
    motors.largeBC.run(50, 2, MoveUnit.Rotations)
    sensors.gyro2.reset()
    motors.largeBC.steer(200, 10)
    while (Math.abs(sensors.gyro2.angle()) <= angle - 2) {
        pause(10)
    }
    motors.largeBC.stop()
}
function square() {
    for (let index = 0; index < 4; index++) {
        segment(90)
    }
}
function triangle() {
    for (let index = 0; index < 3; index++) {
        segment(120)
    }
}
for (let index = 0; index < 3; index++) {
    square()
}
triangle()
```

## Step 10 - Download and test

**Download** to the EV3 Brick. Leave space for both shapes. Mark the first corner and count three square laps before the triangle. Adjust the two-degree allowance if the corners drift.

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Angles and Patterns](https://education.lego.com/en-us/lessons/ev3-robot-trainer/5-angles-and-patterns/).
