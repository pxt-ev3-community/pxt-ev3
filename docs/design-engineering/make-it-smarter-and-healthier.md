# Make It Smarter and Healthier

## Step 1 - Mission briefing @unplugged

Treat green as food and track a simple energy value. Test whether the creature can find food before its counter reaches zero. Sketch the mechanism, define a measurable success condition, and record each trial.

![EV3 mission](/static/lessons/design-engineering/sensing.jpg)

## Step 2 - Watch the lesson video @unplugged

[![Watch the official LEGO Education video](/static/lessons/design-engineering/sensing.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19855913&showDescriptions=0&source=embed&token=65a44c75821b65e40c95b6e68b523cb8)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19855913&showDescriptions=0&source=embed&token=65a44c75821b65e40c95b6e68b523cb8)

## Step 3 - Build the system

Build a stable frame and the mechanism for this challenge. Refer to the [official LEGO building instructions](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/jaw-ee93e8f3243e4d30cd34b0c337c33653.pdf). Connect drive motors to **B+C**, a sensor to port **3** when used, and an attachment motor to **A**. Keep cables clear of moving parts.

## Step 4 - Program the behavior

Start with the complete sample. Adjust the values to match your build. Change one value at a time and note what happened.

## Step 5 - Check your full program

Compare your blocks with this complete program before downloading.

```blocks
let drive = motors.largeBC
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
let energy = 3
forever(function () {
    if (sensors.color3.color() == ColorSensorColor.Green) {
        energy = 3
        drive.steer(0, 35, 180, MoveUnit.Degrees)
    } else {
        energy += -1
        drive.steer(0, 20, 90, MoveUnit.Degrees)
    }
    brick.printValue("Energy", energy, 1)
    if (energy <= 0) {
        drive.stop()
        brick.printString("Rest", 2)
        brick.exitProgram()
    }
})
```

## Step 6 - Download and test

Click **Download** and load the program on the EV3 Brick. Test on a clear surface. Record the result, make one design change, and repeat under the same conditions.

### Source: Adapted from the LEGO® Education MINDSTORMS® EV3 lesson *Make It Smarter and Healthier*.
