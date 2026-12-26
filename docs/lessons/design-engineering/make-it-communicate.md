# Make a System That Communicates

## Step 1 - Mission briefing @unplugged

Design a system that follows a path and communicates its position at least twice. Add green and red checkpoints that report where the Track Rover is.

![LEGO Education lesson illustration](/static/lessons/design-engineering/make-it-communicate.png)

**Duration:** 90–120 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

## Step 2 - Watch the lesson video @unplugged

The official LEGO system chapter includes a Track Rover example. This video is from that official system lesson page.

[![Open the official Track Rover lesson video](/static/lessons/design-engineering/make-it-communicate-video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857954&showDescriptions=0&source=embed&token=79c99735f906403a4dd7f2909935983d)

[Open the Track Rover lesson video](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857954&showDescriptions=0&source=embed&token=79c99735f906403a4dd7f2909935983d)

## Step 3 - Build the system

Build the Track Rover with EV3 frames, two mirrored track assemblies, and Color Sensor 2 aimed at the path. Connect the tracks to B and C and mount the sensor on input 3. Preserve the original [Track Rover assembly guide](https://le-www-live-s.legocdn.com/sc/media/lessons/mindstorms-ev3/ev3-dep/building%20instructions/track-rover-bi-6aadb1b053df0c58a0dea108b5ce0eea.pdf).

[![EV3 frames](/static/lessons/make-it-communicate/ev3-frames.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/ev3%20frames-5054ee378e624fb4cb31158d2fc8e5cf.pdf)

[![Tracks](/static/lessons/make-it-communicate/ev3-tracks.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/tracks-32d7554813af3f25cf5012d54a4bad2b.pdf)

[![Color Sensor 2](/static/lessons/make-it-communicate/ev3-color-sensor2.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/color%20sensor_v2-e7fd54b6fa3cdfe36f414c1d2510f9cb.pdf)

![Original Track Rover model](/static/lessons/make-it-communicate/ev3-track-rover2.jpg)

**Connections:** Use Large motors **B and C** for the tracks and Color sensor **input 3** to follow a line and detect green and red markers.

[View Building Instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt8253ab6c6dc4fb26/5ec7f368401560610eb7c56a/track-rover-bi.pdf?locale=en-us)

## Step 4 - Program the behavior

The Track Rover follows a path: white drives C at −100% while B stops; black and other colors drive B at −100% while C stops. At green or red it stops, plays the matching sound, waits one second, then drives until the sensor sees white or no color. The saved upstream BrickCode sample is retained as a distinct variant.

## Step 5 - Read the color sensor

Use ``||brick:show value||`` with ``||sensors:color sensor color||`` on Color 3 to check black, white, green, and red readings before moving.

```blocks
forever(function () {
    brick.printValue("color", sensors.color3.color(), 1)
    pause(150)
})
```

## Step 6 - Test edge following

Use ``||logic:if then else||`` to test white and non-white edge-following responses. On a raised stand, use ``||motors:run||`` for one track and stop the other. The archived example below uses −100%; reduce the speed magnitude for a slow driving test before adding marker sounds.

```blocks
let leftTrack = motors.largeB
let rightTrack = motors.largeC
forever(function () {
    if (sensors.color3.color() == ColorSensorColor.White) {
        rightTrack.run(-100)
        leftTrack.stop()
    } else {
        leftTrack.run(-100)
        rightTrack.stop()
    }
    pause(20)
})
```

## Step 7 - Archived LEGO EV3 Lab solution

This is the archived EV3 Lab behavior and uses the ports listed above. It is a separate version from the saved BrickCode example.

```blocks
let drive = motors.largeBC
let leftTrack = motors.largeB
let rightTrack = motors.largeC
drive.setBrake(true)
leftTrack.setBrake(true)
rightTrack.setBrake(true)
music.setVolume(100)

forever(function () {
    let color = sensors.color3.color()
    while (color != ColorSensorColor.Green && color != ColorSensorColor.Red) {
        if (color == ColorSensorColor.White) {
            rightTrack.run(-100)
            leftTrack.stop()
        } else {
            leftTrack.run(-100)
            rightTrack.stop()
        }
        pause(20)
        color = sensors.color3.color()
    }
    drive.stop()
    if (color == ColorSensorColor.Green) {
        music.playSoundEffectUntilDone(sounds.colorsGreen)
    } else {
        music.playSoundEffectUntilDone(sounds.colorsRed)
    }
    pause(1000)
    drive.run(-100)
    pauseUntil(() => sensors.color3.color() == ColorSensorColor.None || sensors.color3.color() == ColorSensorColor.White)
})
```

## Step 8 - Check your full program

Compare the block connections and parameters with this complete program before downloading.

```blocks
forever(function () {
    if (sensors.color3.color() == ColorSensorColor.Black) {
        motors.largeB.run(-50)
        motors.largeC.run(0)
    } else if (sensors.color3.color() == ColorSensorColor.White) {
        motors.largeC.run(-50)
        motors.largeB.run(0)
    } else if (sensors.color3.color() == ColorSensorColor.Green) {
        motors.stopAll()
        music.playSoundEffectUntilDone(sounds.colorsGreen)
        motors.largeBC.run(-50)
    } else if (sensors.color3.color() == ColorSensorColor.Red) {
        motors.stopAll()
        music.playSoundEffectUntilDone(sounds.colorsRed)
        motors.largeBC.run(-50)
    }
})
```

## Step 9 - Download and test

**Download** and check that the rover reports green and red. The saved version can repeat a sound while a marker remains visible. Use the Step 7 version to wait until the sensor leaves each marker. If it misses a marker, slow down or widen it. If it turns away, check motor direction.

## Step 10 - Review and communicate

Describe what each subsystem does: movement, sensing, and reporting. Record the finished rover and explain how the program communicates its position. Make a photo guide by removing the model in reverse order or share a commented image of the blocks.

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Make a System That Communicates](https://education.lego.com/en-us/lessons/ev3-dep/make-a-system-that-communicates/).

Official EV3 Lab sample archive: [Download the LEGO sample program](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltad2e0bfc8d8afc2e/5ec7f34d8f512b0f851f6d6d/that-communicates.ev3?locale=en-us).
