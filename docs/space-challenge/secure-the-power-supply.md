# Secure the Power Supply

## Step 1 - Mission briefing @unplugged

The Mars Outpost needs electricity. How could a rover unfold a solar array without knocking it over? Find the green stripe, line up with the handle and turn it until the panel stays upright.

**Duration:** 90–120 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

![A solar panel array in sunlight](/static/lessons/space-challenge/secure-the-power-supply/cover.jpg)


## Step 2 - Watch the lesson video @unplugged

<div style="text-align: center;">

[![Watch the lesson video](/static/lessons/space-challenge/secure-the-power-supply/mission.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=145d05aa30d0a11cfc41fb76f5b84df0&source=embed&photo%5fid=12545995&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

</div>

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?token=145d05aa30d0a11cfc41fb76f5b84df0&source=embed&photo%5fid=12545995&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Step 3 - Build the robot

Build the [Space Driving Base](https://education.lego.com/v3/assets/blt293eea581807678a/blt9bb3c75df83a0b6b/5ec6ccaa2238e044d39d060f/45570_digit_mod09.pdf), [Solar Module](https://education.lego.com/v3/assets/blt293eea581807678a/bltd409cae640ddd100/5ec6cc201881872623d28dd2/45570_digit_mod16.pdf) and [Color Sensor Down](https://education.lego.com/v3/assets/blt293eea581807678a/blt5f0ef820b148befd/5ec6cc9ba8bb8c02ad275636/45570_digit_mod10.pdf). [View Building Instructions](https://education.lego.com/v3/assets/blt293eea581807678a/blte6378ffa48746c62/5ec6cc170482bd7de6945e03/45570_digit_mod22.pdf). Use **B+C** for wheels, **A** for the fork and **3** for color.

![Space Driving Base with a color sensor and two prongs for the panel handle](/static/lessons/space-challenge/secure-the-power-supply/robot.jpg)


## Step 4 - Plan the run

Fold the [Solar Panel](https://education.lego.com/v3/assets/blt293eea581807678a/blt4d7c78be1bc73d8e/5ec6ca287c05d40f7a65fdb7/45570_digit_mod06.pdf) back to its starting position. From **start 1**, find the green line and the strip that fades from black to white. Which can tell you when to stop, and which can tell you how far to turn?

## Step 5 - Sample the mat

In ``||basic:on start||``, ``||brick:show value||`` for reflected light on **3**. **Download** and restart to find the black/white midpoint (**50**) and the reading when aligned on the gradient (**65**).

```blocks
brick.printValue("Light", sensors.color3.light(LightIntensityMode.Reflected), 1)
```

## Step 6 - Cross the starting stripe

Replace the test block with ``||brick:pause until enter pressed||`` and set the drive brake on. Use ``||motors:steer motors||`` with turn ratio **0** for **100 degrees** to reach the white strip. Adjust the distance so the sensor is still over white.

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(true)
motors.largeBC.steer(0, 30, 100, MoveUnit.Degrees)
```

## Step 7 - Find the dark edge

Append ``||control:timer 1 reset||`` and drive at **20%**. Add ``||loops:pause until||`` with ``||logic:or||`` to look for reflected light below your midpoint or a **4 second** timeout. Stop **B+C** and exit if the timer ran out.

```blocks
control.timer1.reset()
motors.largeBC.steer(0, 20)
pauseUntil(() => sensors.color3.light(LightIntensityMode.Reflected) < 50 || control.timer1.seconds() >= 4)
motors.largeBC.stop()
if (control.timer1.seconds() >= 4) {
    brick.exitProgram()
}
```

## Step 8 - Find green

Pivot on **B** for **200 degrees**. Reset the timer, drive and watch sensor **3** for **green** in color mode. Stop on green or after **10 seconds**. If the stripe was found, advance **30 degrees** to read the gradient.

```blocks
motors.largeB.run(30, 200, MoveUnit.Degrees)
control.timer1.reset()
motors.largeBC.steer(0, 20)
pauseUntil(() => sensors.color3.isColorDetected(ColorSensorColor.Green) || control.timer1.seconds() >= 10)
motors.largeBC.stop()
if (control.timer1.seconds() >= 10) {
    brick.exitProgram()
}
motors.largeBC.steer(0, 20, 30, MoveUnit.Degrees)
```

## Step 9 - Correct the heading

Set ``||variables:correction||`` to (light minus **65**) times **1.8**. Use ``||logic:if||`` to turn **C** by at least one degree or skip the turn. Zero degrees runs the motor continuously.

```blocks
let correction = (sensors.color3.light(LightIntensityMode.Reflected) - 65) * 1.8
if (correction >= 1) {
    motors.largeC.run(20, correction, MoveUnit.Degrees)
} else if (correction <= -1) {
    motors.largeC.run(-20, 0 - correction, MoveUnit.Degrees)
}
```

## Step 10 - Engage the handle

Start ``||motors:run||`` on **A** without a duration so the prongs spin during the approach. Switch the drive brake off. Roll forward **432 degrees**, wait **3 seconds** and stop **A**. Adjust the approach so the prongs engage without pushing the stand.

```blocks
motors.mediumA.run(100)
motors.largeBC.setBrake(false)
motors.largeBC.steer(0, 20, 432, MoveUnit.Degrees)
pause(3000)
motors.mediumA.stop()
```

## Step 11 - Back away

Append ``||motors:steer motors||`` at **-30%** for **4 rotations**. Start with a small turn ratio of **10**. Check from the side that the prongs disengage cleanly as the robot reverses.

```blocks
motors.largeBC.steer(10, -30, 4, MoveUnit.Rotations)
```


## Step 12 - Check your full program

Compare your blocks with the complete program below.

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(true)
motors.largeBC.steer(0, 30, 100, MoveUnit.Degrees)
control.timer1.reset()
motors.largeBC.steer(0, 20)
pauseUntil(() => sensors.color3.light(LightIntensityMode.Reflected) < 50 || control.timer1.seconds() >= 4)
motors.largeBC.stop()
if (control.timer1.seconds() >= 4) {
    brick.exitProgram()
}
motors.largeB.run(30, 200, MoveUnit.Degrees)
control.timer1.reset()
motors.largeBC.steer(0, 20)
pauseUntil(() => sensors.color3.isColorDetected(ColorSensorColor.Green) || control.timer1.seconds() >= 10)
motors.largeBC.stop()
if (control.timer1.seconds() >= 10) {
    brick.exitProgram()
}
motors.largeBC.steer(0, 20, 30, MoveUnit.Degrees)
let correction = (sensors.color3.light(LightIntensityMode.Reflected) - 65) * 1.8
if (correction >= 1) {
    motors.largeC.run(20, correction, MoveUnit.Degrees)
} else if (correction <= -1) {
    motors.largeC.run(-20, 0 - correction, MoveUnit.Degrees)
}
motors.mediumA.run(100)
motors.largeBC.setBrake(false)
motors.largeBC.steer(0, 20, 432, MoveUnit.Degrees)
pause(3000)
motors.mediumA.stop()
motors.largeBC.steer(10, -30, 4, MoveUnit.Rotations)
```

## Step 13 - Test on the mat

**Download** and press **Enter** at **1**. Keep hands off outside base. If the prongs miss, compare the light reading with your aligned value and adjust the multiplier. If the panel folds back, check how long the handle turns. Reset and repeat.

## Step 14 - Score the mission

**Bronze** The panel stayed folded. **Silver** It opened but fell back. **Gold** It stayed open and upright after the robot left.

**Platinum** Add an original improvement to your gold run. Can the robot cope with a small change in starting angle?

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Secure the Power Supply](https://education.lego.com/en-us/lessons/ev3-space-challenge/7-secure-the-power-supply/).
