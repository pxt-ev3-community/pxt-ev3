# Return the Rock Samples

## Step 1 - Mission briefing @unplugged

What could three Martian rocks tell us about the planet's past? Work out how to collect the samples in a single trip. A rock only counts when you deliver it to base.

**Duration:** 90–120 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

![Rock samples on the Martian surface](/static/lessons/space-challenge/return-the-rock-samples/cover.jpg)


## Step 2 - Watch the lesson video @unplugged

<div style="text-align: center;">

[![Watch the lesson video](/static/lessons/space-challenge/return-the-rock-samples/mission.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=71d566ca7061b91e8552730e1b305568&source=embed&photo%5fid=12545991&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

</div>

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?token=71d566ca7061b91e8552730e1b305568&source=embed&photo%5fid=12545991&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Step 3 - Build the robot

Build the [Space Driving Base](https://education.lego.com/v3/assets/blt293eea581807678a/blt9bb3c75df83a0b6b/5ec6ccaa2238e044d39d060f/45570_digit_mod09.pdf), [Transmission Module](https://education.lego.com/v3/assets/blt293eea581807678a/blt2fc4783625579622/5ec6cbfb7ec01344da56f2e7/45570_digit_mod12.pdf) and [Collector Module](https://education.lego.com/v3/assets/blt293eea581807678a/blte7b9256621eea5b5/5ec6cbfa2faa6a2560625827/45570_digit_mod13.pdf). [View Building Instructions](https://education.lego.com/v3/assets/blt293eea581807678a/blt2c269b9a28a3533c/5ec6cb677ec01344da56f2d9/45570_digit_mod19.pdf). Use **B+C** for wheels and **A** for the collector.

![Space Driving Base fitted with the wide hinged collector](/static/lessons/space-challenge/free-the-msl-robot/robot.jpg)


## Step 4 - Plan the run

Reset the [Rock Samples](https://education.lego.com/v3/assets/blt293eea581807678a/blt76f04d336106bc06/5ec6ca1756542b5199dbb885/45570_digit_mod02.pdf) on their three marks. From **start 2**, trace a route past the white-topped rock and both red-topped rocks. Check that the open collector can clear a rock and that all three fit inside it.

## Step 5 - Turn toward the first rock

In ``||basic:on start||``, add ``||brick:pause until enter pressed||`` and set the **B+C** and **A** brakes on. Append ``||motors:run||`` for large motor **C** at **30%** for **1 rotation**. Start with the collector raised.

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(true)
motors.mediumA.setBrake(true)
motors.largeC.run(30, 1, MoveUnit.Rotations)
```

## Step 6 - Line up the collector

Use ``||motors:steer motors||`` at turn ratio **0** and speed **30%** for **860 degrees**. Add a **210 degree** turn on **C**. **Download** and test at **2**. The first rock should fit between the side rails.

```blocks
motors.largeBC.steer(0, 30, 860, MoveUnit.Degrees)
motors.largeC.run(30, 210, MoveUnit.Degrees)
```

## Step 7 - Sweep toward the second sample

Append ``||motors:run||`` on medium motor **A** at **20%** for **1 second** to position the frame. Drive **610 degrees** and pivot on **C**. Check from above that the first rock stays in the path of the collector.

```blocks
motors.mediumA.run(20, 1, MoveUnit.Seconds)
motors.largeBC.steer(0, 30, 610, MoveUnit.Degrees)
motors.largeC.run(30, 210, MoveUnit.Degrees)
```

## Step 8 - Reach the third sample

Add two straight runs of **320** and **420 degrees** with a **210 degree** turn on **C** between them. Turn **B** through **390 degrees** to face the return route. If a rock escapes sideways, change one turn at a time.

```blocks
motors.largeBC.steer(0, 30, 320, MoveUnit.Degrees)
motors.largeC.run(30, 210, MoveUnit.Degrees)
motors.largeBC.steer(0, 30, 420, MoveUnit.Degrees)
motors.largeB.run(30, 390, MoveUnit.Degrees)
```

## Step 9 - Close the frame and return

Lower the frame with **A** at **-10%** for **190 degrees**. Reverse **4 rotations** to draw the rocks into base. Raise the frame by **100 degrees** to release them. Tune the return distance so the last rock crosses the line.

```blocks
motors.mediumA.run(-10, 190, MoveUnit.Degrees)
motors.largeBC.steer(0, -30, 4, MoveUnit.Rotations)
motors.mediumA.run(20, 100, MoveUnit.Degrees)
```


## Step 10 - Check your full program

Compare your blocks with the complete program below.

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(true)
motors.mediumA.setBrake(true)
motors.largeC.run(30, 1, MoveUnit.Rotations)
motors.largeBC.steer(0, 30, 860, MoveUnit.Degrees)
motors.largeC.run(30, 210, MoveUnit.Degrees)
motors.mediumA.run(20, 1, MoveUnit.Seconds)
motors.largeBC.steer(0, 30, 610, MoveUnit.Degrees)
motors.largeC.run(30, 210, MoveUnit.Degrees)
motors.largeBC.steer(0, 30, 320, MoveUnit.Degrees)
motors.largeC.run(30, 210, MoveUnit.Degrees)
motors.largeBC.steer(0, 30, 420, MoveUnit.Degrees)
motors.largeB.run(30, 390, MoveUnit.Degrees)
motors.mediumA.run(-10, 190, MoveUnit.Degrees)
motors.largeBC.steer(0, -30, 4, MoveUnit.Rotations)
motors.mediumA.run(20, 100, MoveUnit.Degrees)
```

## Step 11 - Test on the mat

**Download**, reset the samples and press **Enter** at **2**. Count rocks delivered and trips made. If you touch the robot outside base while it holds samples, replace them on their marks and restart. Mark where any lost rock slipped out.

## Step 12 - Score the mission

**Bronze** You returned one sample. **Silver** You returned at least two across any number of trips. **Gold** All three came back in one trip.

**Platinum** Add an original improvement to your gold run. Can you keep the rocks from rolling out on a pivot?

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Return the Rock Samples](https://education.lego.com/en-us/lessons/ev3-space-challenge/6-return-the-rock-samples/).
