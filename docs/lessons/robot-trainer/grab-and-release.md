# Grab and Release

### @explicitHints true

## Step 1 - Your challenge @unplugged

How can the robot bring back a box when its starting distance changes?

**Duration:** 45-90 min. · **Level:** Beginner · **Grades:** 6-8 (ages 11-14)

![Grab and Release](/static/lessons/robot-trainer/grab-and-release/cover.jpg)

## Step 2 - Watch the lesson video @unplugged

[![Watch Grab and Release](/static/lessons/robot-trainer/grab-and-release/video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=964414968792568b1a38aa1edbc8476c&source=embed&photo%5fid=55847237&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?token=964414968792568b1a38aa1edbc8476c&source=embed&photo%5fid=55847237&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Step 3 - Build the robot

Build the [Driving Base](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltdb0d9e7188f73df5/5ec7bfb29b2ffb61d5c8091a/ev3-rem-driving-base.pdf) with the left motor on **B** and the right motor on **C**. Fit the [Medium Motor](https://education.lego.com/v3/assets/blt293eea581807678a/blt5c3aa94ebe1a56ac/5ec7c08df1de13036f79abf7/ev3-medium-motor-driving-base.pdf) on **A** and the [Ultrasonic Sensor](https://education.lego.com/v3/assets/blt293eea581807678a/bltedef29b6f889ec04/5ec7bfe42de1237ddb71fd6a/ev3-ultrasonic-sensor-driving-base.pdf) on **4**. Build the [Cuboid](https://education.lego.com/v3/assets/blt293eea581807678a/blte4254820c190a5cb/5ec7bfe8bda9fc0fb1cde3fd/ev3-cuboid.pdf) and begin with the arm raised.

#### ~ tutorialhint

![Driving Base for Grab and Release](/static/lessons/robot-trainer/grab-and-release/build.png)

## Step 4 - Test the arm

Use a ``||brick:on button||`` event for Left to lower the arm, pivot backward one rotation and lift it with ``||motors:run||`` on the medium motor. Use Right to drive for one second before grabbing. Test each event with room to move.

#### ~ tutorialhint

```blocks
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    motors.mediumA.run(-30, 100, MoveUnit.Degrees)
    motors.largeBC.steer(100, -50, 1, MoveUnit.Rotations)
    motors.mediumA.run(30, 100, MoveUnit.Degrees)
})
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.run(50, 1, MoveUnit.Seconds)
    motors.mediumA.run(-30, 100, MoveUnit.Degrees)
    pause(1000)
    motors.mediumA.run(30, 100, MoveUnit.Degrees)
})
```

## Step 5 - Plan a return trip

Try grabbing, driving forward, releasing and reversing the same number of rotations. Now remove both events. For an unknown distance, use ``||motors:clear counters||`` on motor B before driving. The ``||sensors:ultrasonic distance||`` sensor reports whole cm, so the first reading below 3.8 is 3 or less.

#### ~ tutorialhint

```blocks
motors.largeB.clearCounts()
motors.largeBC.run(20)
while (sensors.ultrasonic4.distance() >= 3.8) {
    pause(10)
}
motors.largeBC.stop()
motors.mediumA.run(-30, 100, MoveUnit.Degrees)
```

## Step 6 - Read the wheel angle

Store the ``||motors:motor angle||`` of B in a variable. Use ``||logic:if||`` to reverse with ``||motors:run||`` only if the angle is greater than zero. A zero angle means no return movement is needed; if the count is negative, check the motor direction before trying again. Lift the arm after the return movement or when it is skipped.

#### ~ tutorialhint

```blocks
let returnAngle = motors.largeB.angle()
if (returnAngle > 0) {
    motors.largeBC.run(-50, returnAngle, MoveUnit.Degrees)
}
motors.mediumA.run(30, 100, MoveUnit.Degrees)
```

## Step 7 - Check your full program

Compare your blocks with the complete challenge program.

#### ~ tutorialhint

```blocks
motors.largeB.clearCounts()
motors.largeBC.run(20)
while (sensors.ultrasonic4.distance() >= 3.8) {
    pause(10)
}
motors.largeBC.stop()
motors.mediumA.run(-30, 100, MoveUnit.Degrees)
let returnAngle = motors.largeB.angle()
if (returnAngle > 0) {
    motors.largeBC.run(-50, returnAngle, MoveUnit.Degrees)
}
motors.mediumA.run(30, 100, MoveUnit.Degrees)
```

## Step 8 - Download and test

**Download** to the EV3 Brick. Mark the axle position. Run twice with different box positions. Measure the return error each time. If the arm misses, check the sensor height and arm starting angle.

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Grab and Release](https://education.lego.com/en-us/lessons/ev3-robot-trainer/3-grab-and-release/).
