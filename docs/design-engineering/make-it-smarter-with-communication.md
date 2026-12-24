# Make It Smarter With Communication

## Step 1 - Mission briefing @unplugged

Design a creature that interprets different signals and responds with different behaviors. Use proximity, touch, and a yellow marker as separate messages, and make each response easy to recognize.

**Duration:** 90–120 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

## Step 2 - Watch the lesson video @unplugged

[![Watch the official LEGO Education video](/static/lessons/design-engineering/make-it-smarter-with-communication.png)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857961&showDescriptions=0&source=embed&token=d77a67cdcac07daded7b3982fed64833)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857961&showDescriptions=0&source=embed&token=d77a67cdcac07daded7b3982fed64833)

## Step 3 - Build the system

Build the Gorilla with two arms driven by A and D. Point Ultrasonic 4 toward the approaching hand, place Touch 1 where the hand can bump it, and aim Color 3 at the yellow floor marker that ends the gesture.

**Connections:** Use Large motors **A and D**, Touch sensor **input 1**, Color sensor **input 3**, and Ultrasonic sensor **input 4**. The EV3 Lab version uses all four; the saved BrickCode example uses ultrasonic and color.

[View Building Instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt3b89ca62aa7580f7/5ec7f0a459887152794248b2/gorilla-bi.pdf?locale=en-us)

## Step 4 - Program the behavior

Gorilla snores while waiting for a hand closer than 4 cm, raises arm A, waits for Touch 1, roars, and lowers A. It performs two arm/hand motion beats, waits for yellow on Color 3, then moves D down and A through two waves. The saved BrickCode path-following example is kept separately from this archived EV3 Lab interaction.

## Step 5 - Test the ultrasonic trigger

Use ``||loops:pause until||`` with ``||sensors:ultrasonic distance||`` on Ultrasonic 4 to wait until a hand is close, then ``||motors:run||`` to raise arm A.

```blocks
let armA = motors.largeA
pauseUntil(() => sensors.ultrasonic4.distance() < 4)
armA.run(35, 120, MoveUnit.Degrees)
```

## Step 6 - Test the touch response

Use ``||sensors:pause until touch bumped||`` on Touch 1 and ``||music:play sound effect until done||`` to test the roar before adding the rest of the gesture.

```blocks
sensors.touch1.pauseUntil(ButtonEvent.Bumped)
music.playSoundEffectUntilDone(sounds.animalsTRexRoar)
```

## Step 7 - Check your full program

Compare the block connections and parameters with this complete program before downloading.

```blocks
let armA = motors.largeA
let armD = motors.largeD
let arms = motors.largeAD
armA.setBrake(true)
armD.setBrake(true)
arms.setBrake(true)
music.setVolume(50)
music.playSoundEffectUntilDone(sounds.expressionsSnoring)
while (sensors.ultrasonic4.distance() >= 4) {
    music.playSoundEffectUntilDone(sounds.expressionsSnoring)
}
music.setVolume(100)
armA.run(35, 120, MoveUnit.Degrees)
sensors.touch1.pauseUntil(ButtonEvent.Bumped)
music.playSoundEffectUntilDone(sounds.animalsTRexRoar)
armA.run(-25, 100, MoveUnit.Degrees)
pause(500)
armA.setBrake(false)
armD.setBrake(false)
for (let beat = 0; beat < 2; beat++) {
    armD.run(25, 100, MoveUnit.Degrees)
    pause(250)
    arms.tank(25, -25, 100, MoveUnit.Degrees)
    pause(250)
    armA.run(-25, 100, MoveUnit.Degrees)
    pause(250)
}
armA.setBrake(true)
armD.setBrake(true)
armD.run(25, 100, MoveUnit.Degrees)
pauseUntil(() => sensors.color3.color() == ColorSensorColor.Yellow)
armD.run(-25, 100, MoveUnit.Degrees)
music.playSoundEffectUntilDone(sounds.expressionsCrunching)
pause(1000)
for (let wave = 0; wave < 2; wave++) {
    armA.run(35, 120, MoveUnit.Degrees)
    pause(250)
    armA.run(-25, 120, MoveUnit.Degrees)
    if (wave == 0) {
        pause(250)
    }
}
```

## Step 8 - Download and test

Click **Download** and load the program on the EV3 Brick. Test on a clear surface. Record the result, make one design change, and repeat under the same conditions.

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Make It Smarter With Communication](https://education.lego.com/en-us/lessons/ev3-dep/make-it-smarter-with-communication/).

Official EV3 Lab sample archive: [Download the LEGO sample program](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt98dd5e7e2085addc/5ec7f068d5c7d2262a38d826/with-communication.ev3?locale=en-us).
