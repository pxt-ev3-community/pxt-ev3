# Make It Move Up An Incline

## Step 1 - Mission briefing @unplugged

Find the steepest incline the Gear Bot can climb repeatably. Change one coding or gearing choice at a time and record the greatest successful angle.

**Duration:** 90–120 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

![LEGO Education lesson illustration](/static/lessons/design-engineering/make-it-move-up-an-incline.png)

## Step 2 - Watch the lesson video @unplugged

[![Watch the official LEGO Education video](/static/lessons/design-engineering/make-it-move-up-an-incline-video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857959&showDescriptions=0&source=embed&token=208975f69cf2d06f07f958f56b856dcb)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857959&showDescriptions=0&source=embed&token=208975f69cf2d06f07f958f56b856dcb)

## Step 3 - Build the system

Build the Gear Bot with Large motors on B and C. Check that positive drive runs forward on level ground before testing a ramp. The geared drive is about 3:1 by input and output rotation.

**Connections:** Use Large motors **B and C** as the paired drive; no sensors are used.

[View Building Instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltd0e9708db63579aa/5ec7ef040482bd7de69481e8/gear-bot-bi.pdf?locale=en-us)

## Step 4 - Program the behavior

Gear Bot drives B+C straight at +100% for 13 rotations with braking. Although the lesson text mentions seconds, the archived EV3 Lab program specifies rotations.

## Step 5 - Check the drive direction

Use ``||motors:run||`` to check the forward direction with one slow rotation on level ground.

```blocks
let drive = motors.largeBC
drive.run(35, 1, MoveUnit.Rotations)
```

## Step 6 - Compare climbing and braking

Add ``||motors:set brake||`` and compare a short climb with level movement before increasing the speed.

```blocks
let drive = motors.largeBC
drive.setBrake(true)
drive.run(60, 2, MoveUnit.Rotations)
```

## Step 7 - Check your full program

Compare the block connections and parameters with this complete program before downloading.

```blocks
let drive = motors.largeBC
drive.setBrake(true)
drive.run(100, 13, MoveUnit.Rotations)
```

## Step 8 - Download and test

Click **Download** and load the program on the EV3 Brick. Test on a clear surface. Record the result, make one design change, and repeat under the same conditions.

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Make It Move Up An Incline](https://education.lego.com/en-us/lessons/ev3-dep/make-it-move-up-an-incline/).

Official EV3 Lab sample archive: [Download the LEGO sample program](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltbb1838cfd9d21cb4/5ec7eef57c56c17cfc08a76a/up-an-incline.ev3?locale=en-us).
