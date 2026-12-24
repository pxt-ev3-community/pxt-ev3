# Make It Smarter With a Sensor

## Step 1 - Mission briefing @unplugged

Use the ultrasonic sensor to detect a nearby object. Show a clear status change when the creature senses it. Sketch the mechanism, define a measurable success condition, and record each trial.

![EV3 mission](/static/lessons/design-engineering/sensing.jpg)

## Step 2 - Watch the lesson video @unplugged

[![Watch the official LEGO Education video](/static/lessons/design-engineering/sensing.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19855913&showDescriptions=0&source=embed&token=65a44c75821b65e40c95b6e68b523cb8)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19855913&showDescriptions=0&source=embed&token=65a44c75821b65e40c95b6e68b523cb8)

## Step 3 - Build the system

Build a stable frame and the mechanism for this challenge. Refer to the [official LEGO building instructions](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/ultrasonic%20sensor-a56156c72e8946ed4c58c5e69f3520d3.pdf). Connect drive motors to **B+C**, a sensor to port **3** when used, and an attachment motor to **A**. Keep cables clear of moving parts.

## Step 4 - Program the behavior

Start with the complete sample. Adjust the values to match your build. Change one value at a time and note what happened.

## Step 5 - Check your full program

Compare your blocks with this complete program before downloading.

```blocks
let drive = motors.largeBC
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
forever(function () {
    if (sensors.ultrasonic4.distance() < 20) {
        drive.stop()
        brick.setStatusLight(StatusLight.Red)
        brick.printString("Obstacle", 1)
    } else {
        drive.steer(0, 25)
        brick.setStatusLight(StatusLight.Green)
    }
})
```

## Step 6 - Download and test

Click **Download** and load the program on the EV3 Brick. Test on a clear surface. Record the result, make one design change, and repeat under the same conditions.

### Source: Adapted from the LEGO® Education MINDSTORMS® EV3 lesson *Make It Smarter With a Sensor*.
