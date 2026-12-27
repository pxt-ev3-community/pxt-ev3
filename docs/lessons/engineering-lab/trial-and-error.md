# Trial and Error

## Step 1 - Mission briefing @unplugged

Can the Bevel Bot travel 100 cm when you calculate the wheel turns from its gears? Predict the distance, measure three runs with a tape, and compare the prediction with the real travel. The large support wheels do not set the driven wheel distance.

**Duration:** 45–90 min. · **Level:** Beginner · **Grades:** 6–8 (ages 11–14)

## Step 2 - Watch the lesson video @unplugged

[![Watch the Engineering Lab unit video](/static/lessons/engineering-lab/trial-and-error/preview.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=49b153d8ac2659400dca3cc34c647527&source=embed&photo%5fid=55846973&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

[Watch the official video](https://legoeducation.23video.com/v.ihtml/player.html?token=49b153d8ac2659400dca3cc34c647527&source=embed&photo%5fid=55846973&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Step 3 - Build the model

Build the [Bevel Bot](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt9404b871f09ad3ee/5fe32ac6055e9c0f68189411/en-gb_6d552435-1a52-4fdc-93a5-dd66f0e25669.pdf?locale=en-us). Connect its **medium motor to port A**. The driven wheel is **3 cm** in diameter; the gear train makes **20 motor turns for 12 wheel turns**. Measure travel from the driven wheel, not the support wheels.
## Step 4 - Calculate motor rotations

Use ``||variables:set||`` blocks to set the wheel diameter to 3 cm and gear ratio to 20 ÷ 12. Calculate 100 ÷ (diameter × 3.14) × gear ratio; this gives about 17.69 motor rotations.

```blocks
let diameterCm = 3
let gearRatio = 20 / 12
let targetRotations = 100 / (diameterCm * 3.14) * gearRatio
```
## Step 5 - Reset the encoder and drive

Use ``||motors:set brake||``, ``||motors:reset motor||`` and ``||motors:run||`` to turn braking on, reset motor A encoder, then run motor A counterclockwise at 100% for the calculated number of rotations.

```blocks
let diameterCm = 3
let gearRatio = 20 / 12
let targetRotations = 100 / (diameterCm * 3.14) * gearRatio
motors.mediumA.setBrake(true)
motors.mediumA.reset()
motors.mediumA.run(-100, targetRotations, MoveUnit.Rotations)
```
## Step 6 - Show the predicted and measured values

After the motor stops, read ``||motors:motor angle||`` and convert signed encoder degrees to turns by dividing by −360. Estimate ground distance as motor turns × wheel circumference ÷ gear ratio. Use ``||brick:show value||`` to display target turns, actual turns and estimated centimetres.

```blocks
let diameterCm = 3
let gearRatio = 20 / 12
let targetRotations = 100 / (diameterCm * 3.14) * gearRatio
motors.mediumA.setBrake(true)
motors.mediumA.reset()
motors.mediumA.run(-100, targetRotations, MoveUnit.Rotations)
let actualRotations = motors.mediumA.angle() / -360
let estimatedCm = actualRotations * diameterCm * 3.14 / gearRatio
brick.printValue("Target turns", targetRotations, 1)
brick.printValue("Motor turns", actualRotations, 2)
brick.printValue("Estimate cm", estimatedCm, 3)
```
## Step 7 - Check your full program

Check that the program resets and drives motor A, then reads its encoder and displays all three values. Use the driven wheel diameter in the estimate.

```blocks
let diameterCm = 3
let gearRatio = 20 / 12
let targetRotations = 100 / (diameterCm * 3.14) * gearRatio
motors.mediumA.setBrake(true)
motors.mediumA.reset()
motors.mediumA.run(-100, targetRotations, MoveUnit.Rotations)
let actualRotations = motors.mediumA.angle() / -360
let estimatedCm = actualRotations * diameterCm * 3.14 / gearRatio
brick.printValue("Target turns", targetRotations, 1)
brick.printValue("Motor turns", actualRotations, 2)
brick.printValue("Estimate cm", estimatedCm, 3)
```
## Step 8 - Download and test

Download to the EV3 Brick and mark a start line. Measure travel for three runs and compare each result with the estimate. Change one factor at a time.

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Trial and Error](https://education.lego.com/en-us/lessons/ev3-engineering-lab/1-trial-and-error/).
