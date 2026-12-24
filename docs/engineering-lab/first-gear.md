# First Gear

## Step 1 - Mission briefing @unplugged

What changes when two gear trains turn at the same speed? Compare the left pointer as a direct-drive reference with the gears attached to the right pointer. Predict both direction and number of turns before each run.

**Duration:** 45–90 min. · **Level:** Beginner · **Grades:** 6–8 (ages 11–14)

## Step 2 - Explore the lesson example @unplugged

[![Meshing gears](/static/engineering-lab/first-gear/preview.jpg)](https://education.lego.com/en-us/lessons/ev3-engineering-lab/2-first-gear/)

Open the [First Gear lesson](https://education.lego.com/en-us/lessons/ev3-engineering-lab/2-first-gear/) and use its program image and worksheet gear illustrations to compare the pointer setups. This lesson does not include a video.

## Step 3 - Build the model

Build the Gear Model using the [official instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt3b554bc60229eafa/5fe32b1ee9a7f30f9488b1e9/en-gb_e4c28884-19c4-4d48-805a-c026a4fd927c.pdf?locale=en-us). On PDF step 28 (page 30), connect both **large motors to B+C**. Start both pointers upright and make sure they can move freely.
## Step 4 - Hold the pointers when the motors stop

Use ``||motors:set brake||`` to enable the brake on both large motors so the pointers hold their final position instead of coasting.

```blocks
motors.largeBC.setBrake(true)
```
## Step 5 - Run both motors together

Use ``||motors:tank motors||`` to run B and C together at 15% for one motor rotation. Watch the left pointer directly driven by the motor, then compare the geared right pointer.

```blocks
motors.largeBC.setBrake(true)
motors.largeBC.tank(15, 15, 1, MoveUnit.Rotations)
```
## Step 6 - Check your full program

Confirm both motors use braking, then both run together at the same 15% speed for one rotation. Ensure both pointers begin upright.

```blocks
motors.largeBC.setBrake(true)
motors.largeBC.tank(15, 15, 1, MoveUnit.Rotations)
```
## Step 7 - Download and test

Download to the EV3 Brick and run once for each gear arrangement shown in the worksheet. Record pointer direction and output turns. Compare the geared side with direct drive, then try reduction, speed-up and idler arrangements.

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [First Gear](https://education.lego.com/en-us/lessons/ev3-engineering-lab/2-first-gear/).
