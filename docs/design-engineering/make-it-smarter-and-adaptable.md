# Make It Smarter and Adaptable

## Step 1 - Mission briefing @unplugged

Build a creature that adapts to light and dark. Use the Flower's jaw to make a visible behavior change above and below the 67% ambient-light threshold, with Touch 1 as the interaction.

**Duration:** 90–120 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

## Step 2 - Watch the lesson video @unplugged

[![Watch the official LEGO Education video](/static/lessons/design-engineering/make-it-smarter-and-adaptable.png)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857956&showDescriptions=0&source=embed&token=fc956f552fe2cf64cd1cacf32526d55d)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857956&showDescriptions=0&source=embed&token=fc956f552fe2cf64cd1cacf32526d55d)

## Step 3 - Build the system

Build the Flower jaw on Medium motor A. Mount Color 3 so it measures ambient light around the model. Mount Touch 1 where a brief press can trigger the jaw; keep the jaws clear of a hard stop.

**Connections:** Use Medium motor **A** for the jaw, Color sensor **input 3** in ambient-light mode, and Touch sensor **input 1** for a bump.

[View Building Instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt34e03e40d16bec30/5ec7f0476b79b57b4beaeae9/flower-bi.pdf?locale=en-us)

## Step 4 - Program the behavior

Flower opens when ambient light exceeds 67%, waits for Touch 1, closes quickly, opens again, then waits until light is at or below 67% and closes slowly. Each movement uses motor A with braking; this is a one-shot sequence.

## Step 5 - Measure ambient light

Use ``||brick:show value||`` with ``||sensors:color sensor light||`` on Color 3 in ambient mode, without switching to reflected-light mode.

```blocks
forever(function () {
    brick.printValue("ambient", sensors.color3.light(LightIntensityMode.Ambient), 1)
    pause(200)
})
```

## Step 6 - Test opening and closing

Use ``||loops:pause until||`` to test opening above the light threshold, then ``||sensors:pause until touch bumped||`` on Touch 1 to check the closing movement.

```blocks
let jaw = motors.mediumA
pauseUntil(() => sensors.color3.light(LightIntensityMode.Ambient) > 67)
jaw.run(-10, 120, MoveUnit.Degrees)
pause(250)
sensors.touch1.pauseUntil(ButtonEvent.Bumped)
jaw.run(50, 130, MoveUnit.Degrees)
```

## Step 7 - Check your full program

Compare the block connections and parameters with this complete program before downloading.

```blocks
let jaw = motors.mediumA
jaw.setBrake(true)
pauseUntil(() => sensors.color3.light(LightIntensityMode.Ambient) > 67)
jaw.run(-10, 120, MoveUnit.Degrees)
pause(250)
sensors.touch1.pauseUntil(ButtonEvent.Bumped)
jaw.run(50, 130, MoveUnit.Degrees)
pause(1000)
jaw.run(-10, 120, MoveUnit.Degrees)
pauseUntil(() => sensors.color3.light(LightIntensityMode.Ambient) <= 67)
jaw.run(5, 130, MoveUnit.Degrees)
```

## Step 8 - Download and test

Click **Download** and load the program on the EV3 Brick. Test on a clear surface. Record the result, make one design change, and repeat under the same conditions.

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Make It Smarter and Adaptable](https://education.lego.com/en-us/lessons/ev3-dep/make-it-smarter-and-adaptable/).

Official EV3 Lab sample archive: [Download the LEGO sample program](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt5e491e3cd2b7ac3d/5ec7f02fab6c6a270bffe87f/and-adaptable.ev3?locale=en-us).
