# Make a System That Picks and Places

## Step 1 - Mission briefing @unplugged

Design a system that picks up the Cuboid from one location and places it in another. Establish a safe home position, grip the object, turn, and release it.

**Duration:** 90–120 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

![LEGO Education lesson illustration](/static/lessons/design-engineering/make-a-system-that-picks-and-places.png)

## Step 2 - Watch the lesson video @unplugged

[![Watch the official LEGO Education video](/static/lessons/design-engineering/make-a-system-that-picks-and-places-video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857963&showDescriptions=0&source=embed&token=bb4d0ae1403a4e9f33e80c2d154caaef)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857963&showDescriptions=0&source=embed&token=bb4d0ae1403a4e9f33e80c2d154caaef)

## Step 3 - Build the system

Use the official [Pick and Place building instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltc7b95d86943a2b3e/5ec7f21b2bcd084408603689/pick-and-place-bi.pdf?locale=en-us). Connect the turntable to B, grabber to C, Touch 4 at the home stop, Gyro 2 to sense turn angle, and Color 3 where the light can be covered to stop the system.

**Connections:** Use Large motor **B** for the turntable, Large motor **C** for the grabber, Gyro sensor **input 2**, Color sensor **input 3** in ambient-light mode, and Touch sensor **input 4** as the home stop.

## Step 4 - Program the behavior

Pick and Place repeatedly homes B, closes C for 500 ms, turns B until Gyro 2 reaches −45°, then opens C. In parallel, ambient light under 10% on Color 3 stops both motors and prevents another cycle.

## Step 5 - Find the home position

Without a Cuboid, use ``||motors:run||`` for the B turntable and ``||loops:pause until||`` with ``||sensors:touch is pressed||`` on Touch 4 to find its home stop.

```blocks
let turntable = motors.largeB
turntable.setBrake(true)
turntable.run(25)
pauseUntil(() => sensors.touch4.isPressed())
turntable.stop()
```

## Step 6 - Test the gyro turn

Use ``||sensors:reset gyro||`` on Gyro 2 while stationary. Test turning until ``||sensors:gyro angle||`` reaches −45°, using ``||loops:pause until||`` and then stopping the motor.

```blocks
let turntable = motors.largeB
turntable.setBrake(true)
sensors.gyro2.reset()
turntable.run(-25)
pauseUntil(() => sensors.gyro2.angle() <= -45)
turntable.stop()
```

## Step 7 - Check your full program

Compare the block connections and parameters with this complete program before downloading.

```blocks
let turntable = motors.largeB
let grabber = motors.largeC
let stopped = false
turntable.setBrake(true)
grabber.setBrake(true)

control.runInParallel(function () {
    pauseUntil(() => sensors.color3.light(LightIntensityMode.Ambient) < 10)
    stopped = true
    turntable.stop()
    grabber.stop()
})

while (!stopped) {
    turntable.run(25)
    pauseUntil(() => stopped || sensors.touch4.isPressed())
    if (stopped) {
        break
    }
    turntable.stop()
    sensors.gyro2.reset()
    if (stopped) {
        break
    }
    grabber.run(-20, 500, MoveUnit.MilliSeconds)
    pause(1000)
    if (stopped) {
        break
    }
    turntable.run(-25)
    pauseUntil(() => stopped || sensors.gyro2.angle() <= -45)
    turntable.stop()
    pause(1000)
    if (stopped) {
        break
    }
    grabber.run(20, 500, MoveUnit.MilliSeconds)
    pause(1000)
}
```

## Step 8 - Download and test

Click **Download** and load the program on the EV3 Brick. Test on a clear surface. Record the result, make one design change, and repeat under the same conditions.

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Make a System That Picks and Places](https://education.lego.com/en-us/lessons/ev3-dep/make-a-system-that-picks-and-places/).

Official EV3 Lab sample archive: [Download the LEGO sample program](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltc01a08848a8cf014/5ec7f1ca9b2ffb61d5c810d6/that-picks-and-places.ev3?locale=en-us).
