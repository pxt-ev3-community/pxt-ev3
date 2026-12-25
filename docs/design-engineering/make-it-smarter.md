# Make It Smarter and Faster

## Step 1 - Mission briefing @unplugged

Design a robotic creature that senses a nearby threat and responds by moving. Decide how it should wander, how close an object must be, and how you will know it has escaped.

**Duration:** 90–120 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

![LEGO Education lesson illustration](/static/lessons/design-engineering/make-it-smarter.png)

## Step 2 - Watch the lesson video @unplugged

The video below is embedded on the official LEGO Education lesson page for this challenge.

[![Open the official Insect lesson video](/static/lessons/design-engineering/make-it-smarter-video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857960&showDescriptions=0&source=embed&token=74bab756dab29eb872f0a49f84a5bddc)

[Open the official Insect lesson video](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857960&showDescriptions=0&source=embed&token=74bab756dab29eb872f0a49f84a5bddc)

## Step 3 - Build the system

Build the Insect with an EV3 frame, Leg 2, and four Leg 3 assemblies. Mirror the legs on the opposite corners. Connect the leg motors to A and D, point Ultrasonic 4 forward, and connect Touch 1 for the separate archived EV3 Lab behavior.

![EV3 and LEGO bricks from the original lesson](/static/lessons/make-it-smarter/bricks.png)

**Connections:** Use Large motors **A and D**, Ultrasonic sensor on **input 4**, and Touch sensor on **input 1**. The saved BrickCode sample below uses the ultrasonic event only; the archived EV3 Lab version also uses Touch 1.

[View Building Instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt3b9cfb09dd7d5b68/5ec7eff98f512b0f851f6c82/insect-bi.pdf?locale=en-us)

## Step 4 - Program the behavior

The saved BrickCode sample waits for an object-detected event on Ultrasonic 4, runs A and D in opposite directions for 1.5 seconds, reverses for 1.5 seconds, stops, and chirps. The archived EV3 Lab variant is separate: it wanders until distance is under 15 cm, then approaches until Touch 1 is pressed and plays the insect chirp.

## Step 5 - Measure distance

Use ``||brick:show value||`` with ``||sensors:ultrasonic distance||`` on Ultrasonic 4 and compare its reading with a ruler around the 15 cm trigger used in the archived EV3 Lab solution (Step 7). The saved BrickCode example (Step 8) detects changes in distance rather than a fixed distance.

```blocks
forever(function () {
    brick.printValue("cm", sensors.ultrasonic4.distance(), 1)
    pause(100)
})
```

## Step 6 - Test the wandering movement

On a raised stand, use ``||motors:tank motors||`` to check the first A/D wandering movement and confirm the two motor signs.

```blocks
let drive = motors.largeAD
drive.setBrake(true)
drive.tank(50, -50, 3000, MoveUnit.MilliSeconds)
pause(250)
```

## Step 7 - Archived LEGO EV3 Lab solution

This is the archived EV3 Lab behavior and uses the ports listed above. It is a separate version from the saved BrickCode example.

```blocks
let drive = motors.largeAD
let threat = false

function waitWhileClear(milliseconds: number) {
    control.timer1.reset()
    while (!threat && control.timer1.millis() < milliseconds) {
        threat = sensors.ultrasonic4.distance() < 15
        pause(20)
    }
}

drive.setBrake(true)
brick.setStatusLight(StatusLight.Green)
threat = sensors.ultrasonic4.distance() < 15
while (!threat) {
    drive.tank(50, -50)
    waitWhileClear(3000)
    drive.stop()
    waitWhileClear(250)
    if (!threat) {
        drive.tank(-50, 50)
        waitWhileClear(3000)
        drive.stop()
        waitWhileClear(250)
    }
}
brick.setStatusLight(StatusLight.OrangePulse)
drive.tank(100, 100)
pauseUntil(() => sensors.touch1.isPressed())
drive.stop()
music.setVolume(100)
music.playSoundEffectUntilDone(sounds.animalsInsectChirp)
```

## Step 8 - Check your full program

Compare the block connections and parameters with this complete program before downloading.

```blocks
forever(function () {
    brick.setStatusLight(StatusLight.Green)
    sensors.ultrasonic4.pauseUntil(UltrasonicSensorEvent.ObjectDetected)
    motors.largeAD.tank(50, -50)
    pause(1500)
    motors.largeAD.tank(-50, 50)
    pause(1500)
    motors.stopAll()
    music.playSoundEffectUntilDone(sounds.animalsInsectChirp)
})
```

## Step 9 - Download and test

Place the insect on a clear test area. Start the program, then bring a safe object in front of input 4. Record whether it detects the object, performs both pivot phases, chirps, and stops. Keep the test area clear of hands and loose cables. If the sensor does not react, confirm port 4 and check that the sensor faces forward.

## Step 10 - Review and improve

Describe one part of the design that worked and one change you made. Does the insect respond clearly when an object is detected? Try a different leg arrangement or pivot duration. For the archived EV3 Lab solution in Step 7, try changing the 15 cm trigger distance; for the saved BrickCode example in Step 8, test how changes in the measured distance trigger the event. Explain the change in a short video, a deconstruction photo guide, or a commented program image.

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Make It Smarter and Faster](https://education.lego.com/en-us/lessons/ev3-dep/make-it-smarter-and-faster/).

Official EV3 Lab sample archive: [Download the LEGO sample program](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt4149837a699b0c80/5ec7efd1bdc37e61dc296f36/and-faster.ev3?locale=en-us).
