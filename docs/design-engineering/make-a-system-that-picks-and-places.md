# Make a System That Picks and Places

## Step 1 - Mission briefing @unplugged

Build a gripper for a cuboid. Tune open, carry, and release positions and mark the pickup and drop-off stations. Sketch the mechanism, define a measurable success condition, and record each trial.

![EV3 mission](/static/lessons/design-engineering/systems.jpg)

## Step 2 - Watch the lesson video @unplugged

[![Watch the official LEGO Education video](/static/lessons/design-engineering/systems.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19202908&showDescriptions=0&source=embed&token=18979b33fc6d247c52e6cb36e079ab77)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19202908&showDescriptions=0&source=embed&token=18979b33fc6d247c52e6cb36e079ab77)

## Step 3 - Build the system

Build a stable frame and the mechanism for this challenge. Refer to the [official LEGO building instructions](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/jaw-ee93e8f3243e4d30cd34b0c337c33653.pdf). Connect drive motors to **B+C**, a sensor to port **3** when used, and an attachment motor to **A**. Keep cables clear of moving parts.

## Step 4 - Program the behavior

Start with the complete sample. Adjust the values to match your build. Change one value at a time and note what happened.

## Step 5 - Check your full program

Compare your blocks with this complete program before downloading.

```blocks
let drive = motors.largeBC
let gripper = motors.mediumA
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
gripper.run(-30, 180, MoveUnit.Degrees)
drive.steer(0, 25, 360, MoveUnit.Degrees)
gripper.run(30, 180, MoveUnit.Degrees)
drive.steer(0, 25, 360, MoveUnit.Degrees)
brick.printString("Place complete", 1)
```

## Step 6 - Download and test

Click **Download** and load the program on the EV3 Brick. Test on a clear surface. Record the result, make one design change, and repeat under the same conditions.

### Source: Adapted from the LEGO® Education MINDSTORMS® EV3 lesson *Make a System That Picks and Places*.
