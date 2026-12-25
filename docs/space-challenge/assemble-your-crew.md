# Assemble Your Crew

## Step 1 - Mission briefing @unplugged

The lunar base has two astronauts. How could a robot tell them apart? Read the markers, lift the flight commander and set her down inside the base area.

**Duration:** 90–120 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

![The crew attachment pointing toward two astronauts and their light and dark tiles](/static/lessons/space-challenge/assemble-your-crew/mission.jpg)


## Step 2 - Watch the lesson video @unplugged

[![Watch the lesson video](/static/lessons/space-challenge/assemble-your-crew/cover.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=f03b24f95b7913a0ffb765de8c3c837f&source=embed&photo%5fid=12545984&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?token=f03b24f95b7913a0ffb765de8c3c837f&source=embed&photo%5fid=12545984&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Step 3 - Build the robot

Build the [Space Driving Base](https://education.lego.com/v3/assets/blt293eea581807678a/blt9bb3c75df83a0b6b/5ec6ccaa2238e044d39d060f/45570_digit_mod09.pdf), [Transmission Module](https://education.lego.com/v3/assets/blt293eea581807678a/blt2fc4783625579622/5ec6cbfb7ec01344da56f2e7/45570_digit_mod12.pdf), [Crew Module](https://education.lego.com/v3/assets/blt293eea581807678a/blt779d009863340700/5ec6cb0cd35f150f9021352c/45570_digit_mod14.pdf) and [Color Sensor Down](https://education.lego.com/v3/assets/blt293eea581807678a/blt5f0ef820b148befd/5ec6cc9ba8bb8c02ad275636/45570_digit_mod10.pdf). [View Building Instructions](https://education.lego.com/v3/assets/blt293eea581807678a/bltd307634da5ea9eeb/5ec6cb08d6d1293eb9efd576/45570_digit_mod20.pdf). Use **B+C** for wheels, **A** for the arm and **1** for color.

![Space Driving Base with a long pickup arm and color sensor on one side](/static/lessons/space-challenge/assemble-your-crew/robot.jpg)


## Step 4 - Plan the run

Reset the [Flight Crew](https://education.lego.com/v3/assets/blt293eea581807678a/bltf9e172b40740c006/5ec6ca375a704c3e9ae10ea7/45570_digit_mod04.pdf) and line up at **start 2**. Find the two white bars in front of the Moon. Check which tile marks the commander. Start with the arm level so it can slide under the pickup point.

## Step 5 - Read the crew tiles

In ``||basic:on start||``, ``||brick:show value||`` for reflected light on **1**. **Download** and restart over each tile. Choose a midpoint (try **20**). Here, the brighter tile marks the commander.

```blocks
brick.printValue("Tile", sensors.color1.light(LightIntensityMode.Reflected), 1)
```

## Step 6 - Point at the Moon

Replace the test block with ``||brick:pause until enter pressed||``. Set the **B+C** and **A** brakes on. Use ``||motors:steer motors||`` for **100 degrees** to clear the start, then ``||motors:run||`` on **C** for **60 degrees** to aim at the bars.

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(true)
motors.mediumA.setBrake(true)
motors.largeBC.steer(0, 30, 100, MoveUnit.Degrees)
motors.largeC.run(50, 60, MoveUnit.Degrees)
```

## Step 7 - Count the bars

Reset ``||control:timer 1||``. Drive at **20%**. Use ``||loops:pause until||`` for white, black, then white on **1**. Add ``||logic:or||`` for a shared **12 second** limit. Stop and exit on timeout.

```blocks
control.timer1.reset()
motors.largeBC.steer(0, 20)
pauseUntil(() => sensors.color1.isColorDetected(ColorSensorColor.White) || control.timer1.seconds() >= 12)
pauseUntil(() => sensors.color1.isColorDetected(ColorSensorColor.Black) || control.timer1.seconds() >= 12)
pauseUntil(() => sensors.color1.isColorDetected(ColorSensorColor.White) || control.timer1.seconds() >= 12)
motors.largeBC.stop()
if (control.timer1.seconds() >= 12) {
    brick.exitProgram()
}
```

## Step 8 - Line up with the first astronaut

Append a slow **70 degree** turn on **B**, then roll forward **280 degrees**. Pause for a second. Test that the color sensor stops over a tile and the arm reaches the pickup point. Adjust the approach before continuing.

```blocks
motors.largeB.run(10, 70, MoveUnit.Degrees)
motors.largeBC.steer(0, 20, 280, MoveUnit.Degrees)
pause(1000)
```

## Step 9 - Check the marker

Add ``||logic:if then else||``. Compare the reflected light on **1** with your threshold. In the bright branch, lift with **A**, reverse to base, turn **B** and lower the arm. For now, display **Other side** in the dark branch.

```blocks
if (sensors.color1.light(LightIntensityMode.Reflected) > 20) {
    motors.mediumA.run(20, 45, MoveUnit.Degrees)
    motors.largeBC.steer(0, -50, 5.2, MoveUnit.Rotations)
    motors.largeB.run(-30, 570, MoveUnit.Degrees)
    motors.mediumA.run(-20, 45, MoveUnit.Degrees)
} else {
    brick.printString("Other side", 1)
}
```

## Step 10 - Reach the second astronaut

Replace **Other side** in the **else** branch with the blocks in the hint. Back up, pivot away, advance, then turn back to face the other astronaut. Lift, reverse **5.6 rotations** and set the commander down.

```blocks
motors.largeBC.steer(0, -30, 180, MoveUnit.Degrees)
motors.largeB.run(-30, 330, MoveUnit.Degrees)
motors.largeBC.steer(0, 20, 180, MoveUnit.Degrees)
motors.largeB.run(30, 300, MoveUnit.Degrees)
motors.largeBC.steer(0, 30, 180, MoveUnit.Degrees)
motors.mediumA.run(20, 45, MoveUnit.Degrees)
motors.largeBC.steer(0, -50, 5.6, MoveUnit.Rotations)
motors.largeB.run(-30, 560, MoveUnit.Degrees)
motors.mediumA.run(-20, 45, MoveUnit.Degrees)
```


## Step 11 - Check your full program

Compare your blocks with the complete program below.

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(true)
motors.mediumA.setBrake(true)
motors.largeBC.steer(0, 30, 100, MoveUnit.Degrees)
motors.largeC.run(50, 60, MoveUnit.Degrees)
control.timer1.reset()
motors.largeBC.steer(0, 20)
pauseUntil(() => sensors.color1.isColorDetected(ColorSensorColor.White) || control.timer1.seconds() >= 12)
pauseUntil(() => sensors.color1.isColorDetected(ColorSensorColor.Black) || control.timer1.seconds() >= 12)
pauseUntil(() => sensors.color1.isColorDetected(ColorSensorColor.White) || control.timer1.seconds() >= 12)
motors.largeBC.stop()
if (control.timer1.seconds() >= 12) {
    brick.exitProgram()
}
motors.largeB.run(10, 70, MoveUnit.Degrees)
motors.largeBC.steer(0, 20, 280, MoveUnit.Degrees)
pause(1000)
if (sensors.color1.light(LightIntensityMode.Reflected) > 20) {
    motors.mediumA.run(20, 45, MoveUnit.Degrees)
    motors.largeBC.steer(0, -50, 5.2, MoveUnit.Rotations)
    motors.largeB.run(-30, 570, MoveUnit.Degrees)
    motors.mediumA.run(-20, 45, MoveUnit.Degrees)
} else {
    motors.largeBC.steer(0, -30, 180, MoveUnit.Degrees)
    motors.largeB.run(-30, 330, MoveUnit.Degrees)
    motors.largeBC.steer(0, 20, 180, MoveUnit.Degrees)
    motors.largeB.run(30, 300, MoveUnit.Degrees)
    motors.largeBC.steer(0, 30, 180, MoveUnit.Degrees)
    motors.mediumA.run(20, 45, MoveUnit.Degrees)
    motors.largeBC.steer(0, -50, 5.6, MoveUnit.Rotations)
    motors.largeB.run(-30, 560, MoveUnit.Degrees)
    motors.mediumA.run(-20, 45, MoveUnit.Degrees)
}
```

## Step 12 - Test on the mat

**Download**, press **Enter** at **2** and watch which tile the sensor reads. Keep hands off until the robot crosses the base line. If you touch it outside base while it carries an astronaut, reset the crew and restart. Test both crew positions.

## Step 13 - Score the mission

**Bronze** You lifted the other astronaut. **Silver** You lifted the commander but missed the return. **Gold** You brought the commander home.

**Platinum** Add an original improvement to your gold run. Can the brick show which route it took?

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Assemble Your Crew](https://education.lego.com/en-us/lessons/ev3-space-challenge/3-assemble-your-crew/).
