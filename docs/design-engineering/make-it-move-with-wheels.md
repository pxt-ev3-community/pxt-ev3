# Make It Move With Wheels

## Step 1 - Mission briefing @unplugged

Build the Bevel Bot to travel about 100 cm. Measure its actual path and compare it with the fixed `100 CM` display. Tune the gear relationship or drive value only after recording a baseline.

**Duration:** 90–120 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

## Step 2 - Watch the lesson video @unplugged

[![Watch the official LEGO Education video](/static/lessons/design-engineering/make-it-move-with-wheels.png)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=18793399&showDescriptions=0&source=embed&token=5a8519914e29fed4001c1cd81fa34b96)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=18793399&showDescriptions=0&source=embed&token=5a8519914e29fed4001c1cd81fa34b96)

## Step 3 - Build the system

Build and check the Bevel Bot with its medium motor on A. Keep the large wheels free to roll as supports. Mark a one-metre lane so the display can be compared with the measured result.

**Connections:** Use the **Medium motor on A** for the Bevel Bot. Its large wheels are supports, not driven wheels. The archived sample uses a 20:12 gear relationship, so about 10.6 wheel turns become 17.7 motor turns.

[View Building Instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltb8fcea24f884776e/5ec7ee057c56c17cfc08a73d/bevel-bot-bi.pdf?locale=en-us)

## Step 4 - Program the behavior

The Bevel Bot drives motor A at −100% for 17.7 rotations with braking, shows `100 CM` in large text, and waits three seconds. This value follows the original gear calculation; it is a target, not a sensor measurement.

## Step 5 - Check the wheel direction

Use ``||motors:run||`` for one motor revolution at the verified negative speed, then check the wheel direction.

```blocks
let drive = motors.mediumA
drive.setBrake(true)
drive.run(-100, 1, MoveUnit.Rotations)
```

## Step 6 - Display the target distance

After the drive stops, use ``||brick:clear screen||`` and ``||brick:show string||`` for the target distance. Leave time to read it with ``||basic:pause||``.

```blocks
brick.clearScreen()
brick.printString("100 CM", 3, 3, FontSize.Large)
pause(3000)
```

## Step 7 - Check your full program

Compare the block connections and parameters with this complete program before downloading.

```blocks
let drive = motors.mediumA
drive.setBrake(true)
drive.run(-100, 17.7, MoveUnit.Rotations)
brick.clearScreen()
brick.printString("100 CM", 3, 3, FontSize.Large)
pause(3000)
```

## Step 8 - Download and test

Click **Download** and load the program on the EV3 Brick. Test on a clear surface. Record the result, make one design change, and repeat under the same conditions.

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Make It Move With Wheels](https://education.lego.com/en-us/lessons/ev3-dep/make-it-move-with-wheels/).

Official EV3 Lab sample archive: [Download the LEGO sample program](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blta4aeec52aed5ffeb/5ec7edf7e014445192ea61e0/with-wheels.ev3?locale=en-us).
