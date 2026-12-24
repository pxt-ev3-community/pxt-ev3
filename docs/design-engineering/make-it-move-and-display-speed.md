# Make It Move And Display Speed

## Step 1 - Mission briefing @unplugged

Program Speed Bot to travel a chosen distance and calculate its average speed. Compare the displayed value with measured distance divided by time; repeat the run to compare different selected distances.

**Duration:** 90–120 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

## Step 2 - Watch the lesson video @unplugged

[![Watch the official LEGO Education video](/static/lessons/design-engineering/make-it-move-and-display-speed.png)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857966&showDescriptions=0&source=embed&token=30b2c2d3695ad107a30b60e475ddd22f)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19857966&showDescriptions=0&source=embed&token=30b2c2d3695ad107a30b60e475ddd22f)

## Step 3 - Build the system

Build a two-motor Speed Bot with Large motors on B and C. Keep both wheels the same diameter (the sample assumes 5.6 cm). The sample measures motor C while the pair travels together.

**Connections:** Use Large motors **B and C** for the drive. Motor **C** is the single-motor encoder used for the distance calculation. Timer 1 measures elapsed seconds.

[View Building Instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt6b342666e748e5fa/5ec7ee4eadecb845b74f4c01/speed-bot-bi.pdf?locale=en-us)

## Step 4 - Program the behavior

Speed Bot chooses 3–6 rotations, drives B+C at 100% with braking, and calculates average speed from motor C's turns, the 5.6 cm wheel diameter, and elapsed time. It rounds to a whole number and displays cm/s.

## Step 5 - Check the encoder

Use ``||motors:clear counters||`` on motor C, then ``||motors:run||`` for one revolution. Use ``||brick:show value||`` with ``||motors:motor angle||`` to check that the reported angle is close to 360°.

```blocks
let wheel = motors.largeC
wheel.clearCounts()
wheel.run(30, 1, MoveUnit.Rotations)
brick.printValue("deg", wheel.angle(), 1)
```

## Step 6 - Measure rotation time

Use ``||control:timer 1 reset||`` before one revolution of the paired drive and ``||brick:show value||`` with ``||control:timer 1 seconds||`` to display the measured time.

```blocks
let drive = motors.largeBC
control.timer1.reset()
drive.run(50, 1, MoveUnit.Rotations)
brick.printValue("s", control.timer1.seconds(), 1)
```

## Step 7 - Check your full program

Compare the block connections and parameters with this complete program before downloading.

```blocks
let drive = motors.largeBC
let wheel = motors.largeC
drive.setBrake(true)
control.timer1.reset()
wheel.clearCounts()
let chosenRotations = randint(3, 6)
drive.run(100, chosenRotations, MoveUnit.Rotations)
let seconds = control.timer1.seconds()
let measuredRotations = wheel.angle() / 360
let speed = Math.round(measuredRotations * (5.6 * 3.14) / seconds)
brick.clearScreen()
brick.printString("" + speed + " cm/s", 3, 3, FontSize.Medium)
pause(2000)
```

## Step 8 - Download and test

Click **Download** and load the program on the EV3 Brick. Test on a clear surface. Record the result, make one design change, and repeat under the same conditions.

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Make It Move And Display Speed](https://education.lego.com/en-us/lessons/ev3-dep/make-it-move-and-display-speed/).

Official EV3 Lab sample archive: [Download the LEGO sample program](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt416f973985692346/5ec7ee35daab7c7c2a552cd2/display-speed-program.ev3?locale=en-us).
