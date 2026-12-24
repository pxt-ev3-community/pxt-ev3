# Make It Move In A Pattern

## Step 1 - Mission briefing @unplugged

Draw a repeatable three-sided pattern. Compare the completed shape with the expected triangle and note how motor angle, tyre traction, and surface grip affect the turn.

**Duration:** 90–120 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

## Step 2 - Watch the lesson video @unplugged

[![Watch the official LEGO Education video](/static/lessons/design-engineering/make-it-move-in-a-pattern.png)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857967&showDescriptions=0&source=embed&token=99c9ce0b096aa82bfc99af963cba1f31)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857967&showDescriptions=0&source=embed&token=99c9ce0b096aa82bfc99af963cba1f31)

## Step 3 - Build the system

Build Plot Bot with a pen fixed to the frame and Large motors on B and C. Raise the pen for the first direction check; lower it only after confirming negative speed moves forward.

**Connections:** Use Large motors **B and C** for the drive. Their individual encoders are cleared before the pattern. The reversed mounting makes negative speed the forward direction.

[View Building Instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blta6bf2d2516b6309c/5ec7ef635a704c3e9ae133dc/plot-bot-bi.pdf?locale=en-us)

## Step 4 - Program the behavior

Plot Bot clears both encoders and repeats three sides. Each side drives forward at −75% for one rotation, pauses 250 ms, turns with steering −200 at +100% for 270° of motor travel, and pauses again. Braking keeps each endpoint in place.

## Step 5 - Test a straight segment

Use ``||motors:run||`` to draw one straight segment, checking the drive direction without the pen first.

```blocks
let drive = motors.largeBC
drive.run(-75, 1, MoveUnit.Rotations)
```

## Step 6 - Test a motor turn

Add ``||motors:steer motors||`` for the quarter-turn motor movement and ``||loops:pause||`` for the short pauses. Remember that 270° is a motor angle, not a 270° chassis turn.

```blocks
let drive = motors.largeBC
drive.setBrake(true)
drive.run(-75, 1, MoveUnit.Rotations)
pause(250)
drive.steer(-200, 100, 270, MoveUnit.Degrees)
pause(250)
```

## Step 7 - Check your full program

Compare the block connections and parameters with this complete program before downloading.

```blocks
let drive = motors.largeBC
let leftWheel = motors.largeB
let rightWheel = motors.largeC
drive.setBrake(true)
leftWheel.clearCounts()
rightWheel.clearCounts()
for (let side = 0; side < 3; side++) {
    drive.run(-75, 1, MoveUnit.Rotations)
    pause(250)
    drive.steer(-200, 100, 270, MoveUnit.Degrees)
    pause(250)
}
```

## Step 8 - Download and test

Click **Download** and load the program on the EV3 Brick. Test on a clear surface. Record the result, make one design change, and repeat under the same conditions.

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Make It Move In A Pattern](https://education.lego.com/en-us/lessons/ev3-dep/make-it-move-in-a-pattern/).

Official EV3 Lab sample archive: [Download the LEGO sample program](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt51a10a4447fe6bb7/5ec7ef3c2238e044d39d2b10/in-a-pattern.ev3?locale=en-us).
