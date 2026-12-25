# Initiate Launch

## Step 1 - Mission briefing @unplugged

This is the final mission. Finish your other attempts before launching. Follow the edge of Earth to the launcher, press its button and send the rocket all the way to Mars to activate the outpost.

**Duration:** 90–120 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

![A rocket at its launch pad](/static/lessons/space-challenge/initiate-launch/cover.jpg)


## Step 2 - Watch the lesson video @unplugged

<div style="text-align: center;">

[![Watch the lesson video](/static/lessons/space-challenge/initiate-launch/mission.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=64e6d8bd83398f4b0bf3e68058186966&source=embed&photo%5fid=12545992&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

</div>

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?token=64e6d8bd83398f4b0bf3e68058186966&source=embed&photo%5fid=12545992&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Step 3 - Build the robot

Build the [Space Driving Base](https://education.lego.com/v3/assets/blt293eea581807678a/blt9bb3c75df83a0b6b/5ec6ccaa2238e044d39d060f/45570_digit_mod09.pdf), [Launcher Module](https://education.lego.com/v3/assets/blt293eea581807678a/blt1288fcff639b18ca/5ec6cc9fd5c7d2262a38b3e9/45570_digit_mod17.pdf) and [Color Sensor Down](https://education.lego.com/v3/assets/blt293eea581807678a/blt5f0ef820b148befd/5ec6cc9ba8bb8c02ad275636/45570_digit_mod10.pdf). [View Building Instructions](https://education.lego.com/v3/assets/blt293eea581807678a/blt21b4bf3c6ea2463b/5ec6cc94bdc37e61dc2949c4/45570_digit_mod23.pdf). Use **B+C** for wheels, **A** for the arm and **3** for color.

![Space Driving Base with a geared launcher arm above the brick](/static/lessons/space-challenge/initiate-launch/robot.jpg)


## Step 4 - Plan the run

Reset the [Rocket and Launcher](https://education.lego.com/v3/assets/blt293eea581807678a/blt6c0362f9a4be49f9/5ec6ca580384060fb0a5d3c1/45570_digit_mod07.pdf) and [Mars Outpost](https://education.lego.com/v3/assets/blt293eea581807678a/bltbf99e38a7221d216/5ec6caade806087c31d71a7b/45570_digit_mod08.pdf). Raise the arm clear of the button. Trace a path from **start 2** to Earth. Leave the rocket off the launcher for alignment tests.

## Step 5 - Find the edge of Earth

Drag ``||brick:show value||`` into ``||basic:on start||``. Read reflected light on **3**. **Download** and restart over the dark mat, then over Earth. Choose a threshold above the dark reading and below the Earth reading. Try **20** first.

```blocks
brick.printValue("Earth", sensors.color3.light(LightIntensityMode.Reflected), 1)
```

## Step 6 - Turn out of base

Replace the test block with ``||brick:pause until enter pressed||``. Set the **B+C** brake on. Use ``||motors:steer motors||`` with a right turn ratio of **40** for **140 degrees**. Add ``||motors:run||`` to turn **B** another **150 degrees**.

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(true)
motors.largeBC.steer(40, 30, 140, MoveUnit.Degrees)
motors.largeB.run(30, 150, MoveUnit.Degrees)
```

## Step 7 - Ignore the white start line

Append ``||control:timer 1 reset||`` and drive straight at **30%**. Pause for **1000 ms** before checking the light so the sensor clears the base markings. Check that the sensor will still be over dark space at that point.

```blocks
control.timer1.reset()
motors.largeBC.steer(0, 30)
pause(1000)
```

## Step 8 - Stop at Earth

Add ``||loops:pause until||``. Use ``||logic:or||`` to wait for reflected light above your threshold or **8 seconds** on the timer. Stop **B+C**. Use ``||logic:if||`` to exit on timeout so the arm cannot fire after a missed approach.

```blocks
pauseUntil(() => sensors.color3.light(LightIntensityMode.Reflected) > 20 || control.timer1.seconds() >= 8)
motors.largeBC.stop()
if (control.timer1.seconds() >= 8) {
    brick.exitProgram()
}
```

## Step 9 - Align the arm

Drive **110 degrees** at **20%**. **Download** and test from **2** without the rocket. Center the arm over the button. Tune the pivot for direction and the last move for reach.

```blocks
motors.largeBC.steer(0, 20, 110, MoveUnit.Degrees)
```

## Step 10 - Press the button

Use ``||motors:run||`` on medium motor **A** at **-100%** for **600 degrees**. Test without the rocket. Does the raised arm swing down onto the button? Reset the arm.

```blocks
motors.mediumA.run(-100, 600, MoveUnit.Degrees)
```


## Step 11 - Check your full program

Compare your blocks with the complete program below.

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(true)
motors.largeBC.steer(40, 30, 140, MoveUnit.Degrees)
motors.largeB.run(30, 150, MoveUnit.Degrees)
control.timer1.reset()
motors.largeBC.steer(0, 30)
pause(1000)
pauseUntil(() => sensors.color3.light(LightIntensityMode.Reflected) > 20 || control.timer1.seconds() >= 8)
motors.largeBC.stop()
if (control.timer1.seconds() >= 8) {
    brick.exitProgram()
}
motors.largeBC.steer(0, 20, 110, MoveUnit.Degrees)
motors.mediumA.run(-100, 600, MoveUnit.Degrees)
```

## Step 12 - Test on the mat

**Download** the final program. Reset both models, load the rocket and clear its path. Press **Enter** at **2** and let the robot run unaided. Did the rocket leave Earth, reach Mars and trigger the outpost? Record each result. This ends the challenge.

## Step 13 - Score the mission

**Bronze** The rocket lifted off. **Silver** It reached Mars. **Gold** It also activated the outpost.

**Platinum** Add an original improvement to your gold run. Show the judge your improvement, tally your badges and explain which test changed your design most.

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Initiate Launch](https://education.lego.com/en-us/lessons/ev3-space-challenge/8-initiate-launch/).
