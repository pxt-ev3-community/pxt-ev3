# Free the MSL Robot

## Step 1 - Mission briefing @unplugged

The Mars Science Laboratory (MSL) rover is stuck on a crater rim. Can you pull it free without tipping it? The rescue is complete when all six wheels rest on the mat, clear of the crater.

**Duration:** 90–120 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

![The Mars Science Laboratory rover on the Martian surface](/static/lessons/space-challenge/free-the-msl-robot/cover.jpg)


## Step 2 - Watch the lesson video @unplugged

<div style="text-align: center;">

[![Watch the lesson video](/static/lessons/space-challenge/free-the-msl-robot/mission.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=4fed6a3902cfd1ca4fa8a116839b4237&source=embed&photo%5fid=12545986&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

</div>

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?token=4fed6a3902cfd1ca4fa8a116839b4237&source=embed&photo%5fid=12545986&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Step 3 - Build the robot

Build the [Space Driving Base](https://education.lego.com/v3/assets/blt293eea581807678a/blt9bb3c75df83a0b6b/5ec6ccaa2238e044d39d060f/45570_digit_mod09.pdf), [Transmission Module](https://education.lego.com/v3/assets/blt293eea581807678a/blt2fc4783625579622/5ec6cbfb7ec01344da56f2e7/45570_digit_mod12.pdf) and [Collector Module](https://education.lego.com/v3/assets/blt293eea581807678a/blte7b9256621eea5b5/5ec6cbfa2faa6a2560625827/45570_digit_mod13.pdf). [View Building Instructions](https://education.lego.com/v3/assets/blt293eea581807678a/blt2c269b9a28a3533c/5ec6cb677ec01344da56f2d9/45570_digit_mod19.pdf). Use **B+C** for wheels and **A** for the collector.

![Space Driving Base with the collector frame raised](/static/lessons/space-challenge/free-the-msl-robot/robot.jpg)


## Step 4 - Plan the run

Reset the [Crater and MSL](https://education.lego.com/v3/assets/blt293eea581807678a/blt81ad367680c7f52e/5ec6ca7f1df2000f9ba95b24/45570_digit_mod03.pdf). Raise the collector and sight along the ramp from **start 1**. If a rock blocks the approach, try **Return the Rock Samples** first. Sketch where the frame needs to land to catch the rover.

## Step 5 - Aim for the ramp

In ``||basic:on start||``, add ``||brick:pause until enter pressed||``. Turn on the **B+C** and **A** brakes. Add ``||motors:run||`` for large motor **B** at **30%** for **65 degrees**. The robot will pivot around its stationary wheel.

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(true)
motors.mediumA.setBrake(true)
motors.largeB.run(30, 65, MoveUnit.Degrees)
```

## Step 6 - Climb to the rim

Append ``||motors:steer motors||`` for **B+C**. Set turn ratio **0**, speed **30%**, then use **(+)** to select **5.4 rotations**. **Download** and test from **1**. Tune the pivot first, then the distance until the open frame reaches over the rover.

```blocks
motors.largeBC.steer(0, 30, 5.4, MoveUnit.Rotations)
```

## Step 7 - Catch the rover

Add ``||motors:run||`` for medium motor **A** at **-10%** for **100 degrees**. Watch from the side. The frame should catch the rover without pressing down on its wheels. If it hits the mast, adjust the approach.

```blocks
motors.mediumA.run(-10, 100, MoveUnit.Degrees)
```

## Step 8 - Pull down the ramp

Reverse **B+C** for **3.4 rotations**. Ease the frame up by **20 degrees**, then drive forward **100 degrees** to take the load off it. Test the sequence. Which wheels touch the mat first?

```blocks
motors.largeBC.steer(0, -30, 3.4, MoveUnit.Rotations)
motors.mediumA.run(30, 20, MoveUnit.Degrees)
motors.largeBC.steer(0, 30, 100, MoveUnit.Degrees)
```

## Step 9 - Release and clear

Raise the frame with **A** until the rover is free. Reverse **2 rotations**, then pivot back with **B**. Check that the open frame clears the mast and no wheel is still on the ramp.

```blocks
motors.mediumA.run(10, 100, MoveUnit.Degrees)
motors.largeBC.steer(0, -30, 2, MoveUnit.Rotations)
motors.largeB.run(-30, 60, MoveUnit.Degrees)
```


## Step 10 - Check your full program

Compare your blocks with the complete program below.

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(true)
motors.mediumA.setBrake(true)
motors.largeB.run(30, 65, MoveUnit.Degrees)
motors.largeBC.steer(0, 30, 5.4, MoveUnit.Rotations)
motors.mediumA.run(-10, 100, MoveUnit.Degrees)
motors.largeBC.steer(0, -30, 3.4, MoveUnit.Rotations)
motors.mediumA.run(30, 20, MoveUnit.Degrees)
motors.largeBC.steer(0, 30, 100, MoveUnit.Degrees)
motors.mediumA.run(10, 100, MoveUnit.Degrees)
motors.largeBC.steer(0, -30, 2, MoveUnit.Rotations)
motors.largeB.run(-30, 60, MoveUnit.Degrees)
```

## Step 11 - Test on the mat

Reset the rover and collector. **Download**, start at **1** and press **Enter**. Keep hands off outside base. Count the wheels on the mat after the robot backs away. If the rover tips, reduce the pulling speed and compare two runs.

## Step 12 - Score the mission

**Bronze** You attempted the rescue. **Silver** The rover moved but still touches the crater or has a wheel in the air. **Gold** All six wheels are down and the rover is clear.

**Platinum** Add an original improvement to your gold run. Can a guide keep the rover centered?

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Free the MSL Robot](https://education.lego.com/en-us/lessons/ev3-space-challenge/4-free-the-msl-robot/).
