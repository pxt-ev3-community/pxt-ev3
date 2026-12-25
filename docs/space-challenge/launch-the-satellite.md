# Launch the Satellite

## Step 1 - Mission briefing @unplugged

A satellite could relay messages between Earth and a crew on Mars. Your launch target is the small white outline on the mat. Can you put the whole satellite inside it and drive away without shifting it?

**Duration:** 90–120 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

![A satellite in orbit above Earth](/static/lessons/space-challenge/launch-the-satellite/cover.jpg)


## Step 2 - Watch the lesson video @unplugged

<div style="text-align: center;">

[![Watch the lesson video](/static/lessons/space-challenge/launch-the-satellite/mission.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=df3d47243eed77c517ae98da91cce6cf&source=embed&photo%5fid=12545987&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

</div>

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?token=df3d47243eed77c517ae98da91cce6cf&source=embed&photo%5fid=12545987&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Step 3 - Build the robot

Build the [Space Driving Base](https://education.lego.com/v3/assets/blt293eea581807678a/blt9bb3c75df83a0b6b/5ec6ccaa2238e044d39d060f/45570_digit_mod09.pdf), [Transmission Module](https://education.lego.com/v3/assets/blt293eea581807678a/blt2fc4783625579622/5ec6cbfb7ec01344da56f2e7/45570_digit_mod12.pdf) and [Satellite Module](https://education.lego.com/v3/assets/blt293eea581807678a/blte7dd7e609ac2ac4f/5ec6cbab0482bd7de6945dfd/45570_digit_mod15.pdf). [View Building Instructions](https://education.lego.com/v3/assets/blt293eea581807678a/blt51575f07098343cc/5ec6cb9a1df2000f9ba95b3e/45570_digit_mod21.pdf). Use **B+C** for wheels and **A** for the carrier.

![Space Driving Base with the two yellow tips of the satellite carrier](/static/lessons/space-challenge/launch-the-satellite/robot.jpg)


## Step 4 - Plan the run

Place the [Satellite](https://education.lego.com/v3/assets/blt293eea581807678a/blt7d47a623f1947ac0/5ec6ca2a00455b25665ac9e0/45570_digit_mod05.pdf) on the level carrier at **start 2**. Measure the heading to the target and the distance the carrier must travel. Divide that distance by the distance per wheel rotation from the first lesson, then multiply by **360** for motor degrees.

## Step 5 - Set up the carrier

Add ``||brick:pause until enter pressed||`` to ``||basic:on start||``. Turn the drive brake **off** for a gentle stop and the medium motor brake **on** to hold the carrier. Make sure both tips support the satellite.

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(false)
motors.mediumA.setBrake(true)
```

## Step 6 - Set the heading

Use ``||motors:run||`` for large motor **C** at **30%** for **87 degrees**. This measures the wheel turn. Use a straightedge along the robot to check its new heading on the mat. Adjust the degrees until it faces the target.

```blocks
motors.largeC.run(30, 87, MoveUnit.Degrees)
```

## Step 7 - Reach the target

Add ``||motors:steer motors||`` with turn ratio **0** and speed **30%**. Expand **(+)** to set your distance in **degrees**. Try **1200** as a first estimate. **Download** and check where the center of the satellite stops.

```blocks
motors.largeBC.steer(0, 30, 1200, MoveUnit.Degrees)
```

## Step 8 - Lower the payload

Wait half a second for the chassis to settle. Append ``||motors:run||`` for medium motor **A** at **-10%** for **80 degrees**. Stop lowering as soon as the satellite rests on the mat and the tips can slide out.

```blocks
pause(500)
motors.mediumA.run(-10, 80, MoveUnit.Degrees)
```

## Step 9 - Withdraw the carrier

Reverse straight for **1160 degrees**. After the tips are clear, turn **A** back **80 degrees** at **20%**. Predict how raising the tips earlier would affect the landing.

```blocks
motors.largeBC.steer(0, -30, 1160, MoveUnit.Degrees)
motors.mediumA.run(20, 80, MoveUnit.Degrees)
```


## Step 10 - Check your full program

Compare your blocks with the complete program below.

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(false)
motors.mediumA.setBrake(true)
motors.largeC.run(30, 87, MoveUnit.Degrees)
motors.largeBC.steer(0, 30, 1200, MoveUnit.Degrees)
pause(500)
motors.mediumA.run(-10, 80, MoveUnit.Degrees)
motors.largeBC.steer(0, -30, 1160, MoveUnit.Degrees)
motors.mediumA.run(20, 80, MoveUnit.Degrees)
```

## Step 11 - Test on the mat

**Download** and press **Enter** at **2**. Let the robot complete the trip unaided. Look down at the target. For a sideways miss, tune the pivot. For a short or long landing, change the straight drive. Record the smallest error across three attempts.

## Step 12 - Score the mission

**Bronze** The satellite missed the target. **Silver** Part of it landed inside. **Gold** The entire satellite rests inside the outline.

**Platinum** Add an original improvement to your gold run. Can a self-centering carrier make the landing repeatable?

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Launch the Satellite](https://education.lego.com/en-us/lessons/ev3-space-challenge/5-launch-the-satellite/).
