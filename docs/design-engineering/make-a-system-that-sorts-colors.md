# Make a System That Sorts Colors

## Step 1 - Mission briefing @unplugged

Design a system that identifies at least three LEGO element colors and sorts them to separate locations. Use the distance sensor to place each color in its own bin.

**Duration:** 90–120 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

## Step 2 - Watch the lesson video @unplugged

[![Watch the official LEGO Education video](/static/lessons/design-engineering/make-a-system-that-sorts-colors.png)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857972&showDescriptions=0&source=embed&token=76c227cc29ae2dcc3d7e6a302a3e71dc)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857972&showDescriptions=0&source=embed&token=76c227cc29ae2dcc3d7e6a302a3e71dc)

## Step 3 - Build the system

Build the sorter with the pusher on A and the drive on B/C. Mount Color 3 over the tile and Ultrasonic 4 toward the wall so the three sorting distances can be measured. Keep the pusher clear of the drive wheels.

**Connections:** Use Large motors **B and C** for travel, Medium motor **A** for the pusher, Color sensor **input 3**, and Ultrasonic sensor **input 4** for distance to the wall.

[View Building Instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltf4e8fd4e006765fa/5ec7f3141df2000f9ba9804a/sorter-bot-bi.pdf?locale=en-us)

## Step 4 - Program the behavior

Sorter Bot checks up to five tiles. Blue travels to 35 cm, yellow to 20 cm, and red to 50 cm before the pusher advances 360° and the robot returns to 10 cm. Green stays in place; no tile shows Stop 1 and exits. The XML uses ±20% travel for all three routes.

## Step 5 - Measure wall distance

Use ``||brick:show value||`` with ``||sensors:ultrasonic distance||`` on Ultrasonic 4 near the wall and mark the 10, 20, 35, and 50 cm positions.

```blocks
forever(function () {
    brick.printValue("cm", sensors.ultrasonic4.distance(), 1)
    pause(200)
})
```

## Step 6 - Test the pusher

Use ``||motors:run||`` for one 360° pusher stroke on motor A independently of the drive.

```blocks
let pusher = motors.mediumA
pusher.setBrake(true)
pusher.run(50, 360, MoveUnit.Degrees)
```

## Step 7 - Check your full program

Compare the block connections and parameters with this complete program before downloading.

```blocks
let drive = motors.largeBC
let pusher = motors.mediumA

function deliver(distance: number) {
    drive.tank(20, -20)
    pauseUntil(() => sensors.ultrasonic4.distance() >= distance)
    drive.stop()
    pusher.run(50, 360, MoveUnit.Degrees)
    drive.tank(-20, 20)
    pauseUntil(() => sensors.ultrasonic4.distance() <= 10)
    drive.stop()
}

drive.setBrake(true)
pusher.setBrake(true)
brick.clearScreen()
brick.drawImage(images.screenImage(), images.progressHourglass0, 0, 20)
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
brick.clearScreen()
for (let item = 0; item < 5; item++) {
    let color = sensors.color3.color()
    if (color == ColorSensorColor.None) {
        brick.clearScreen()
        brick.drawImage(images.screenImage(), images.informationStop1, 0, 20)
        pause(2000)
        brick.clearScreen()
        break
    } else if (color == ColorSensorColor.Yellow) {
        music.setVolume(100)
        music.playSoundEffectUntilDone(sounds.colorsYellow)
        deliver(20)
    } else if (color == ColorSensorColor.Red) {
        music.setVolume(100)
        music.playSoundEffectUntilDone(sounds.colorsRed)
        deliver(50)
    } else if (color == ColorSensorColor.Green) {
        music.setVolume(20)
        music.playSoundEffectUntilDone(sounds.communicationSorry)
        pause(3000)
        pusher.run(50, 360, MoveUnit.Degrees)
    } else {
        music.setVolume(100)
        music.playSoundEffectUntilDone(sounds.colorsBlue)
        deliver(35)
    }
}
```

## Step 8 - Download and test

Click **Download** and load the program on the EV3 Brick. Test on a clear surface. Record the result, make one design change, and repeat under the same conditions.

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Make a System That Sorts Colors](https://education.lego.com/en-us/lessons/ev3-dep/make-a-system-that-sorts-colors/).

Official EV3 Lab sample archive: [Download the LEGO sample program](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blta4ba81fee7212534/5ec7f2da6b04f30466634a23/that-sorts-colors.ev3?locale=en-us).
