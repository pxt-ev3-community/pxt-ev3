# Make a System That Sorts Colors

## Step 1 - Mission briefing @unplugged

Read a test piece under consistent light and route red, blue, and other colors to separate destinations. Sketch the mechanism, define a measurable success condition, and record each trial.

![EV3 mission](/static/lessons/design-engineering/systems.jpg)

## Step 2 - Watch the lesson video @unplugged

[![Watch the official LEGO Education video](/static/lessons/design-engineering/systems.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19202908&showDescriptions=0&source=embed&token=18979b33fc6d247c52e6cb36e079ab77)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19202908&showDescriptions=0&source=embed&token=18979b33fc6d247c52e6cb36e079ab77)

## Step 3 - Build the system

Build a stable frame and the mechanism for this challenge. Refer to the [official LEGO building instructions](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/color%20sensor_v1-16a7231bdc187cd88a8da120c68f58d5.pdf). Connect drive motors to **B+C**, a sensor to port **3** when used, and an attachment motor to **A**. Keep cables clear of moving parts.

## Step 4 - Program the behavior

Start with the complete sample. Adjust the values to match your build. Change one value at a time and note what happened.

## Step 5 - Check your full program

Compare your blocks with this complete program before downloading.

```blocks
let gate = motors.mediumA
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
let color = sensors.color3.color()
if (color == ColorSensorColor.Red) {
    gate.run(-30, 90, MoveUnit.Degrees)
    brick.printString("Red bin", 1)
} else if (color == ColorSensorColor.Blue) {
    gate.run(30, 90, MoveUnit.Degrees)
    brick.printString("Blue bin", 1)
} else {
    gate.run(0, 90, MoveUnit.Degrees)
    brick.printString("Other bin", 1)
}
```

## Step 6 - Download and test

Click **Download** and load the program on the EV3 Brick. Test on a clear surface. Record the result, make one design change, and repeat under the same conditions.

### Source: Adapted from the LEGO® Education MINDSTORMS® EV3 lesson *Make a System That Sorts Colors*.
