# Make a System That Manufactures

## Step 1 - Mission briefing @unplugged

Design a system that draws a pattern accurately and repeats the task. Test whether it can return to the same start, draw the same lines and spaces, and avoid marking the final return.

**Duration:** 90–120 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

![LEGO Education lesson illustration](/static/lessons/design-engineering/make-a-system-that-manufactures.png)

## Step 2 - Watch the lesson video @unplugged

[![Watch the official LEGO Education video](/static/lessons/design-engineering/make-a-system-that-manufactures-video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857953&showDescriptions=0&source=embed&token=3b94869494fcdf0b030c80f5e940a3b5)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857953&showDescriptions=0&source=embed&token=3b94869494fcdf0b030c80f5e940a3b5)

## Step 3 - Build the system

Use the official [Pen Arm building instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt86f188fa17e7a1e2/5ec7f28fab6c6a270bffe91e/pen-arm-bi.pdf?locale=en-us). The [turntable](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/turntable-5b8d008f3462db1c4d967dcb44a834ea.pdf) turns the pen arm; the [seesaw](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/seesaw-a043221c3dae01ca265c3e975a89dc18.pdf) raises the pen. Mount Color 3 over the paper and Touch 4 at the start position.

**Connections:** Use Large motor **B** for the turntable, Large motor **C** for the pen arm, Gyro sensor **input 2**, Color sensor **input 3**, and Touch sensor **input 4** as the pass start.

## Step 4 - Program the behavior

Pen Arm checks for blue or white paper, waits for Touch 4, resets Gyro 2, then makes four 15° turns with pen movements between them to draw the pattern. It finishes with a −90° relative return turn while the pen is raised.

## Step 5 - Check the paper sensor

Use ``||loops:pause until||`` with ``||sensors:color sensor color||`` on Color 3 to wait for blue or white paper, then use ``||brick:set status light||`` for the green ready state.

```blocks
pauseUntil(() => sensors.color3.color() == ColorSensorColor.Blue || sensors.color3.color() == ColorSensorColor.White)
brick.setStatusLight(StatusLight.Green)
```

## Step 6 - Test the gyro turn

With the pen lifted, use ``||sensors:reset gyro||`` on Gyro 2 and ``||sensors:gyro angle||`` to test one 15° relative turn. Run and stop the turntable as shown.

```blocks
let turntable = motors.largeB
turntable.setBrake(true)
sensors.gyro2.reset()
turntable.run(30)
let startAngle = sensors.gyro2.angle()
pauseUntil(() => Math.abs(sensors.gyro2.angle() - startAngle) >= 15)
turntable.stop()
```

## Step 7 - Check your full program

Compare the block connections and parameters with this complete program before downloading.

```blocks
let turntable = motors.largeB
let pen = motors.largeC

function turnBy(speed: number, degrees: number) {
    turntable.run(speed)
    let startAngle = sensors.gyro2.angle()
    pauseUntil(() => Math.abs(sensors.gyro2.angle() - startAngle) >= degrees)
    turntable.stop()
}

turntable.setBrake(true)
pen.setBrake(true)
brick.setStatusLight(StatusLight.RedPulse)
pen.run(25, 30, MoveUnit.Degrees)
pen.stop()
pause(1000)

forever(function () {
    brick.clearScreen()
    brick.drawImage(images.screenImage(), images.informationThumbsDown)
    pauseUntil(() => sensors.color3.color() == ColorSensorColor.White || sensors.color3.color() == ColorSensorColor.Blue)
    brick.setStatusLight(StatusLight.Green)
    brick.clearScreen()
    brick.drawImage(images.screenImage(), images.informationThumbsUp)
    pauseUntil(() => sensors.touch4.isPressed())
    sensors.gyro2.reset()
    turnBy(30, 15)
    pause(1000)
    pen.run(-15, 15, MoveUnit.Degrees)
    pause(1000)
    turnBy(30, 15)
    pause(1000)
    pen.run(15, 25, MoveUnit.Degrees)
    pause(1000)
    turnBy(30, 15)
    pause(1000)
    pen.run(-15, 25, MoveUnit.Degrees)
    pause(1000)
    turnBy(30, 15)
    pause(1000)
    pen.run(25, 25, MoveUnit.Degrees)
    pause(1000)
    turnBy(-30, 90)
})
```

## Step 8 - Download and test

Click **Download** and load the program on the EV3 Brick. Test on a clear surface. Record the result, make one design change, and repeat under the same conditions.

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Make a System That Manufactures](https://education.lego.com/en-us/lessons/ev3-dep/make-a-system-that-manufactures/).

Official EV3 Lab sample archive: [Download the LEGO sample program](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt1a9f49e955bea5c1/5ec7f248694dd13eb3ff896c/that-manufactures.ev3?locale=en-us).
