# Make a System That Moves a Ball

## Step 1 - Mission briefing @unplugged

Transfer a ball through a quarter-turn. Build a scoop or paddle and adjust the route between two marked stations. Sketch the mechanism, define a measurable success condition, and record each trial.

![EV3 mission](/static/lessons/design-engineering/systems.jpg)

## Step 2 - Watch the lesson video @unplugged

[![Watch the official LEGO Education video](/static/lessons/design-engineering/systems.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19202908&showDescriptions=0&source=embed&token=18979b33fc6d247c52e6cb36e079ab77)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19202908&showDescriptions=0&source=embed&token=18979b33fc6d247c52e6cb36e079ab77)

## Step 3 - Build the system

Build a stable frame and the mechanism for this challenge. Refer to the [official LEGO building instructions](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/ev3%20frames-5054ee378e624fb4cb31158d2fc8e5cf.pdf). Connect drive motors to **B+C**, a sensor to port **3** when used, and an attachment motor to **A**. Keep cables clear of moving parts.

## Step 4 - Program the behavior

Start with the complete sample. Adjust the values to match your build. Change one value at a time and note what happened.

## Step 5 - Check your full program

Compare your blocks with this complete program before downloading.

```blocks
let drive = motors.largeBC
let arm = motors.mediumA
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
arm.run(35, 180, MoveUnit.Degrees)
drive.steer(0, 25, 360, MoveUnit.Degrees)
arm.run(-35, 180, MoveUnit.Degrees)
drive.stop()
brick.printString("Ball moved", 1)
```

## Step 6 - Download and test

Click **Download** and load the program on the EV3 Brick. Test on a clear surface. Record the result, make one design change, and repeat under the same conditions.

### Source: Adapted from the LEGO® Education MINDSTORMS® EV3 lesson *Make a System That Moves a Ball*.
