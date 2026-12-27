# Moves and Turns

### @explicitHints true

## Step 1 - Your challenge @unplugged

How can the factory team predict where the robot will stop? Compare time, wheel angle and rotations.

**Duration:** 45-90 min. · **Level:** Beginner · **Grades:** 6-8 (ages 11-14)

![Moves and Turns](/static/lessons/robot-trainer/moves-and-turns/cover.jpg)

## Step 2 - Watch the lesson video @unplugged

[![Watch Moves and Turns](/static/lessons/robot-trainer/moves-and-turns/video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=c391b6e90e5718cda079a427a4114c20&source=embed&photo%5fid=55847236&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?token=c391b6e90e5718cda079a427a4114c20&source=embed&photo%5fid=55847236&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0) or explore the [Robot Trainer introduction](https://legoeducation.23video.com/v.ihtml/player.html?token=0d0731b2e57df3e0477fecfe11d9ba6c&source=embed&photo%5fid=55846976&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0).

## Step 3 - Build the robot

Build the [Driving Base](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltdb0d9e7188f73df5/5ec7bfb29b2ffb61d5c8091a/ev3-rem-driving-base.pdf) with the left motor on **B** and the right motor on **C**. Mark the front axle position on a clear floor.

#### ~ tutorialhint

![Driving Base for Moves and Turns](/static/lessons/robot-trainer/moves-and-turns/build.png)

## Step 4 - Compare distances

In ``||brick:on button left pressed||``, add three ``||motors:run||`` blocks with one-second pauses. Which two runs cancel each other?

#### ~ tutorialhint

```blocks
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.run(50, 2, MoveUnit.Rotations)
    pause(1000)
    motors.largeBC.run(-50, 720, MoveUnit.Degrees)
    pause(1000)
    motors.largeBC.run(50, 1, MoveUnit.Seconds)
})
```

## Step 5 - Spin, pivot and arc

Add a ``||brick:on button right pressed||`` event. BrickCode uses twice the Classroom steering value. In ``||motors:steer motors||``, try 200 for a spin, 100 for a pivot and 50 for an arc. Download and try each button separately.

#### ~ tutorialhint

```blocks
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    motors.largeBC.steer(200, 50, 685, MoveUnit.Degrees)
    pause(1000)
    motors.largeBC.steer(100, 50, 1380, MoveUnit.Degrees)
    pause(1000)
    motors.largeBC.steer(50, 50, 2, MoveUnit.Rotations)
})
```

## Step 6 - Plan a delivery

Write a three-move route in words, then rearrange the ``||motors:run||`` blocks to try it. For the final challenge, remove the button events. Divide 84 cm by the distance rolled in one wheel turn (about 17.5 cm).

## Step 7 - Check your full program

Compare your blocks with the complete challenge program.

#### ~ tutorialhint

```blocks
motors.largeBC.run(50, 4.8, MoveUnit.Rotations)
```

## Step 8 - Download and test

**Download** to the EV3 Brick. Start on the mark and measure the axle displacement. If the robot misses 84 cm, multiply 4.8 by 84 and divide by the measured distance in cm. Repeat the test.

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Moves and Turns](https://education.lego.com/en-us/lessons/ev3-robot-trainer/1-moves-and-turns/).
