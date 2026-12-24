# Make It Smarter and Healthier

## Step 1 - Mission briefing @unplugged

Build a creature that senses food and moves to get it. Use a red food marker, mouth distance, and gentle hand movement to make the feeding and resting states visible.

**Duration:** 90–120 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

## Step 2 - Watch the lesson video @unplugged

[![Watch the official LEGO Education video](/static/lessons/design-engineering/make-it-smarter-and-healthier.png)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857974&showDescriptions=0&source=embed&token=9c28ef84dabfa71d008ceefe4c52965e)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857974&showDescriptions=0&source=embed&token=9c28ef84dabfa71d008ceefe4c52965e)

## Step 3 - Build the system

Build the Anglerfish mouth on Medium motor A. Aim Color 2 at the red food token and Ultrasonic 3 into the mouth so it can detect the food's arrival. Mount Gyro 4 securely to sense when the hand-held fish stops moving.

**Connections:** Use Medium motor **A** for the jaw, Color sensor **input 2** for red food, Ultrasonic sensor **input 3** inside the mouth, and Gyro sensor **input 4** to detect movement.

[View Building Instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltdd4432eda451bdd1/5ec7f0faf8b8c35280dbd096/anglerfish-bi.pdf?locale=en-us)

## Step 4 - Program the behavior

Anglerfish checks for red food once per second. On red, it opens A, waits until food is within 4 cm, closes the jaw, crunches, and pauses. Without red, it shows orange pulse. When gyro rate reaches zero, the fish shows Knocked Out, flashes red, plays Blip 3, and stops.

## Step 5 - Measure the gyro rate

Use ``||sensors:reset gyro||`` while the model is still, then ``||brick:show value||`` with ``||sensors:gyro rate||`` to check the rate while still and while gently rocking the model.

```blocks
sensors.gyro4.reset()
forever(function () {
    brick.printValue("deg/s", sensors.gyro4.rate(), 1)
    pause(200)
})
```

## Step 6 - Test the mouth sensor

Use ``||loops:pause until||`` to test red detection with ``||sensors:color sensor color||`` on Color 2 and the under-4 cm mouth condition with ``||sensors:ultrasonic distance||`` on Ultrasonic 3.

```blocks
pauseUntil(() => sensors.color2.color() == ColorSensorColor.Red)
brick.setStatusLight(StatusLight.Green)
pauseUntil(() => sensors.ultrasonic3.distance() < 4)
brick.setStatusLight(StatusLight.OrangePulse)
```

## Step 7 - Check your full program

Compare the block connections and parameters with this complete program before downloading.

```blocks
let jaw = motors.mediumA
jaw.setBrake(true)
music.setVolume(100)
sensors.gyro4.reset()
jaw.clearCounts()
let moving = true
while (moving) {
    pause(1000)
    if (sensors.color2.color() == ColorSensorColor.Red) {
        brick.setStatusLight(StatusLight.Green)
        jaw.run(-50, 1000, MoveUnit.MilliSeconds)
        pauseUntil(() => sensors.ultrasonic3.distance() < 4)
        jaw.run(50, 1000, MoveUnit.MilliSeconds)
        music.playSoundEffectUntilDone(sounds.expressionsCrunching)
        pause(1000)
    } else {
        brick.setStatusLight(StatusLight.OrangePulse)
    }
    moving = sensors.gyro4.rate() != 0
}
brick.clearScreen()
brick.drawImage(images.screenImage(), images.eyesKnockedOut)
brick.setStatusLight(StatusLight.Red)
music.playSoundEffectUntilDone(sounds.mechanicalBlip3)
pause(1000)
brick.setStatusLight(StatusLight.Off)
```

## Step 8 - Download and test

Click **Download** and load the program on the EV3 Brick. Test on a clear surface. Record the result, make one design change, and repeat under the same conditions.

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Make It Smarter and Healthier](https://education.lego.com/en-us/lessons/ev3-dep/make-it-smarter-and-healthier/).

Official EV3 Lab sample archive: [Download the LEGO sample program](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltd83f43415622edc8/5ec7f0be6b04f304666349c9/and-healthier.ev3?locale=en-us).
