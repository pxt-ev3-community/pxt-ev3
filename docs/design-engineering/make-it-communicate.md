# Make a System That Communicates

## Step 1 - Mission briefing @unplugged

Build a path with two colored checkpoints. Stop and report position at each checkpoint before continuing. Sketch the mechanism, define a measurable success condition, and record each trial.

![EV3 mission](/static/lessons/design-engineering/systems.jpg)

## Step 2 - Watch the lesson video @unplugged

[![Watch the official LEGO Education video](/static/lessons/design-engineering/systems.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19202908&showDescriptions=0&source=embed&token=18979b33fc6d247c52e6cb36e079ab77)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19202908&showDescriptions=0&source=embed&token=18979b33fc6d247c52e6cb36e079ab77)

## Step 3 - Build the system

Build a stable frame and the mechanism for this challenge. Refer to the [official LEGO building instructions](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/tracks-32d7554813af3f25cf5012d54a4bad2b.pdf). Connect drive motors to **B+C**, a sensor to port **3** when used, and an attachment motor to **A**. Keep cables clear of moving parts.

## Step 4 - Program the behavior

Start with the complete sample. Adjust the values to match your build. Change one value at a time and note what happened.

## Step 5 - Check your full program

Compare your blocks with this complete program before downloading.

```blocks
let drive = motors.largeBC
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
while (sensors.color3.color() != ColorSensorColor.Green) {
    drive.steer(0, 25)
}
drive.stop()
brick.printString("Checkpoint 1", 1)
while (sensors.color3.color() != ColorSensorColor.Red) {
    drive.steer(0, 25)
}
drive.stop()
brick.printString("Checkpoint 2", 2)
```

## Step 6 - Download and test

Click **Download** and load the program on the EV3 Brick. Test on a clear surface. Record the result, make one design change, and repeat under the same conditions.

### Source: Adapted from the LEGO® Education MINDSTORMS® EV3 lesson *Make a System That Communicates*.
