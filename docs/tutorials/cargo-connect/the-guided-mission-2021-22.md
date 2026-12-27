# The Guided Mission 2021-22

### @explicitHints true

## Step 1 - Your challenge @unplugged

How can you reach the far side of the CARGO CONNECT field, release the package and return without hitting another model?

**Duration:** 45-90 min. · **Level:** Beginner · **Grades:** 6-8 (ages 11-14)

![The Guided Mission 2021-22](/static/tutorials/cargo-connect/the-guided-mission-2021-22/cover.jpg)

## Step 2 - Watch the lesson video @unplugged

[![Watch The Guided Mission 2021-22](/static/tutorials/cargo-connect/the-guided-mission-2021-22/video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=8ceac46d1dc215ce346cc28cdf225baa&source=embed&photo%5fid=68760587&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?token=8ceac46d1dc215ce346cc28cdf225baa&source=embed&photo%5fid=68760587&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Step 3 - Build the robot

Build the [Driving Base](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltdb0d9e7188f73df5/5ec7bfb29b2ffb61d5c8091a/ev3-rem-driving-base.pdf) with the left motor on **B** and the right motor on **C**. Fit [Color Sensor Down](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltf0abfd3aebba904b/5ec7c0f300455b25665ae803/ev3-rem-color-sensor-down-driving-base.pdf) on **3**. Use the 2021-22 Robot Game Rulebook to position Air Drop, secure it with Dual Lock and check the release by hand.

#### ~ tutorialhint

![Air Drop robot](/static/tutorials/cargo-connect/the-guided-mission-2021-22/robot.jpg)

![Air Drop field setup](/static/tutorials/cargo-connect/the-guided-mission-2021-22/setup.jpg)

## Step 4 - Set the starting point

Align the wheels and sensor as shown. Drive half a rotation with ``||motors:run||``, then use ``||motors:clear counters||`` on C. Both line-following loops will use this same reference.

#### ~ tutorialhint

![Air Drop starting position](/static/tutorials/cargo-connect/the-guided-mission-2021-22/start.jpg)

```blocks
motors.largeBC.run(50, 0.5, MoveUnit.Rotations)
motors.largeC.clearCounts()
```

## Step 5 - Follow the long line

Subtract 45 from ``||sensors:color sensor reflected light||``. Double the correction for BrickCode and use ``||motors:steer motors||`` at 45% until the ``||motors:motor angle||`` of C passes 2400°.

#### ~ tutorialhint

```blocks
while (motors.largeC.angle() <= 2400) {
    motors.largeBC.steer(2 * (sensors.color3.light(LightIntensityMode.Reflected) - 45), 45)
    pause(10)
}
```

## Step 6 - Slow down near the model

Keep counting from the same zero in the ``||loops:while||`` loop. Reduce speed to 30% and use 90% of the previous correction until C passes 3400°.

#### ~ tutorialhint

```blocks
while (motors.largeC.angle() <= 3400) {
    motors.largeBC.steer(1.8 * (sensors.color3.light(LightIntensityMode.Reflected) - 45), 30)
    pause(10)
}
motors.largeBC.stop()
```

## Step 7 - Release the package

Use ``||motors:steer motors||`` to turn right for 107 motor degrees. Pause for a quarter second, drive 200 degrees at 25% with ``||motors:run||`` and pause again.

#### ~ tutorialhint

```blocks
motors.largeBC.steer(90, 25, 107, MoveUnit.Degrees)
pause(250)
motors.largeBC.run(25, 200, MoveUnit.Degrees)
pause(250)
```

## Step 8 - Plan the return

Back out 1.2 rotations, spin in reverse, drive 3.5 rotations and line up for the final eight rotations using ``||motors:run||`` and ``||motors:steer motors||``. Check that the return lane is clear.

#### ~ tutorialhint

```blocks
motors.largeBC.run(-50, 1.2, MoveUnit.Rotations)
motors.largeBC.steer(-200, -30, 280, MoveUnit.Degrees)
motors.largeBC.run(30, 3.5, MoveUnit.Rotations)
motors.largeBC.steer(160, 30, 160, MoveUnit.Degrees)
motors.largeBC.run(100, 8, MoveUnit.Rotations)
```

## Step 9 - Check your full program

Compare your blocks with the complete challenge program.

#### ~ tutorialhint

```blocks
motors.largeBC.run(50, 0.5, MoveUnit.Rotations)
motors.largeC.clearCounts()
while (motors.largeC.angle() <= 2400) {
    motors.largeBC.steer(2 * (sensors.color3.light(LightIntensityMode.Reflected) - 45), 45)
    pause(10)
}
while (motors.largeC.angle() <= 3400) {
    motors.largeBC.steer(1.8 * (sensors.color3.light(LightIntensityMode.Reflected) - 45), 30)
    pause(10)
}
motors.largeBC.stop()
motors.largeBC.steer(90, 25, 107, MoveUnit.Degrees)
pause(250)
motors.largeBC.run(25, 200, MoveUnit.Degrees)
pause(250)
motors.largeBC.run(-50, 1.2, MoveUnit.Rotations)
motors.largeBC.steer(-200, -30, 280, MoveUnit.Degrees)
motors.largeBC.run(30, 3.5, MoveUnit.Rotations)
motors.largeBC.steer(160, 30, 160, MoveUnit.Degrees)
motors.largeBC.run(100, 8, MoveUnit.Rotations)
```

## Step 10 - Download and test

**Download** to the EV3 Brick. Start from the same field marks each time. Check the two line sections, the package release and the return separately. Reset the model and repeat three times. Which alignment gives the most reliable release?

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [The Guided Mission 2021-22](https://education.lego.com/en-us/lessons/ev3-robot-trainer/ev3-7-the-guided-mission/).
