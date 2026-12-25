# Make It Smarter With a Sensor

## Step 1 - Mission briefing @unplugged

Make Turtle sense its orientation and respond with different sounds, eyes, and status lights. Test angles on both sides of zero and at the ±45° boundaries.

**Duration:** 90–120 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

![LEGO Education lesson illustration](/static/lessons/design-engineering/make-it-smarter-with-a-sensor.png)

## Step 2 - Watch the lesson video @unplugged

[![Watch the official LEGO Education video](/static/lessons/design-engineering/make-it-smarter-with-a-sensor-video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857971&showDescriptions=0&source=embed&token=f863c793eaa847b4986dc8bddc49f98b)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857971&showDescriptions=0&source=embed&token=f863c793eaa847b4986dc8bddc49f98b)

## Step 3 - Build the system

Build the Turtle sensor model with the Gyro on input 2. Keep the model still while the gyro resets, then rotate it around the sensor's intended axis to test both positive and negative angles.

**Connections:** Use **Gyro sensor on input 2**. The program does not control motors.

[View Building Instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt5b9c83c465c513c1/5ec7efb15988715279424878/turtle-bi.pdf?locale=en-us)

## Step 4 - Program the behavior

Turtle snores until the first turn. It then checks the gyro every second. Above 45° it shows awake eyes and green. Above 0° through 45° it shows love eyes and pulsing green. From −45° to 0° it shows awake eyes and orange. Below −45° it shows dizzy eyes and pulsing red.

## Step 5 - Check the gyro angle

Use ``||sensors:reset gyro||`` while still and ``||brick:show value||`` with ``||sensors:gyro angle||`` to watch the sign during a slow turn.

```blocks
sensors.gyro2.reset()
forever(function () {
    brick.printValue("deg", sensors.gyro2.angle(), 1)
    pause(250)
})
```

## Step 6 - Test the wake response

Add the sleeping state, then use ``||loops:pause until||`` with ``||sensors:gyro angle||`` to wait for the first nonzero angle before showing the wake response.

```blocks
sensors.gyro2.reset()
brick.setStatusLight(StatusLight.Green)
brick.drawImage(images.screenImage(), images.eyesSleeping)
pauseUntil(() => sensors.gyro2.angle() != 0)
brick.setStatusLight(StatusLight.Orange)
```

## Step 7 - Check your full program

Compare the block connections and parameters with this complete program before downloading.

```blocks
sensors.gyro2.reset()
music.setVolume(100)
brick.setStatusLight(StatusLight.Green)
brick.clearScreen()
brick.drawImage(images.screenImage(), images.eyesSleeping)
music.playSoundEffectUntilDone(sounds.expressionsSnoring)
while (sensors.gyro2.angle() == 0) {
    music.playSoundEffectUntilDone(sounds.expressionsSnoring)
}
pause(250)
forever(function () {
    let angle = sensors.gyro2.angle()
    if (angle > 45) {
        brick.setStatusLight(StatusLight.Green)
        brick.clearScreen()
        brick.drawImage(images.screenImage(), images.eyesAwake)
    } else if (angle > 0) {
        brick.setStatusLight(StatusLight.GreenPulse)
        brick.clearScreen()
        brick.drawImage(images.screenImage(), images.eyesLove)
    } else if (angle < -45) {
        brick.setStatusLight(StatusLight.RedPulse)
        brick.clearScreen()
        brick.drawImage(images.screenImage(), images.eyesDizzy)
    } else {
        brick.setStatusLight(StatusLight.Orange)
        brick.clearScreen()
        brick.drawImage(images.screenImage(), images.eyesAwake)
    }
    pause(1000)
})
```

## Step 8 - Download and test

Click **Download** and load the program on the EV3 Brick. Test on a clear surface. Record the result, make one design change, and repeat under the same conditions.

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Make It Smarter With a Sensor](https://education.lego.com/en-us/lessons/ev3-dep/make-it-smarter-with-a-sensor/).

Official EV3 Lab sample archive: [Download the LEGO sample program](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt7da1bfe6817e521d/5ec7ef967f28810f8452197e/with-a-sensor.ev3?locale=en-us).
