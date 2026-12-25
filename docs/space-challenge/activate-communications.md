# Activate Communications

## Step 1 - Mission briefing @unplugged

How can a Mars crew point a dish toward Earth? Drive to the Communications Station and push the red beam just far enough for the dish to stand upright on its own.

**Duration:** 90–120 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

![A satellite dish used for deep-space communication](/static/lessons/space-challenge/activate-communications/cover.jpg)


## Step 2 - Watch the lesson video @unplugged

<div style="text-align: center;">

[![Watch the lesson video](/static/lessons/space-challenge/activate-communications/mission.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=60a1f54afccf16173594619aa89c5e2e&source=embed&photo%5fid=12545952&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

</div>

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?token=60a1f54afccf16173594619aa89c5e2e&source=embed&photo%5fid=12545952&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Step 3 - Build the robot

Build the [Space Driving Base](https://education.lego.com/v3/assets/blt293eea581807678a/blt9bb3c75df83a0b6b/5ec6ccaa2238e044d39d060f/45570_digit_mod09.pdf), [Color Sensor Down](https://education.lego.com/v3/assets/blt293eea581807678a/blt5f0ef820b148befd/5ec6cc9ba8bb8c02ad275636/45570_digit_mod10.pdf) and [Ultrasonic Sensor](https://education.lego.com/v3/assets/blt293eea581807678a/blta2a6177e5ba9f97a/5ec6cacef8b8c35280dbab1a/45570_digit_mod11.pdf). [View Building Instructions](https://education.lego.com/v3/assets/blt293eea581807678a/bltfbd5ffe162365bb6/5ec6cac8cd4cf750c888dc4c/45570_digit_mod18.pdf). Use **B+C** for wheels, **3** for color and **4** for distance.

![Space Driving Base with a downward color sensor and forward ultrasonic sensor](/static/lessons/space-challenge/activate-communications/robot.jpg)


## Step 4 - Plan the run

Reset the [Communications Station](https://education.lego.com/v3/assets/blt293eea581807678a/blt885d890c1f42c8e8/5ec6ca3ff8b8c35280dbab12/45570_digit_mod01.pdf). From **start 1**, trace a route across the bright edge of Mars to the red beam. How could a dark reading tell you when to turn? Use the motor values in the hints as starting points.

## Step 5 - Measure the contrast

Put ``||brick:show value||`` in ``||basic:on start||``. Read ``||sensors:color sensor light||`` in reflected mode. **Download** and restart over the light and dark parts of the route. Choose a number between the readings. The example uses **50**.

```blocks
brick.printValue("Light", sensors.color3.light(LightIntensityMode.Reflected), 1)
```

## Step 6 - Leave the base

Replace the test block with ``||brick:pause until enter pressed||``. Set the **B+C** brake on. Use ``||motors:steer motors||`` with turn ratio **0** for **460 degrees** at **30%** to clear the starting stripe. Expand **(+)** to set degrees.

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(true)
motors.largeBC.steer(0, 30, 460, MoveUnit.Degrees)
```

## Step 7 - Find the edge

Reset ``||control:timer 1||`` and drive at **20%**. Use ``||loops:pause until||`` twice for light above, then below your midpoint. Add ``||logic:or||`` for an **8 second** limit. Stop and exit on timeout.

```blocks
control.timer1.reset()
motors.largeBC.steer(0, 20)
pauseUntil(() => sensors.color3.light(LightIntensityMode.Reflected) > 50 || control.timer1.seconds() >= 8)
pauseUntil(() => sensors.color3.light(LightIntensityMode.Reflected) < 50 || control.timer1.seconds() >= 8)
motors.largeBC.stop()
if (control.timer1.seconds() >= 8) {
    brick.exitProgram()
}
```

## Step 8 - Turn toward the station

Add ``||motors:run||`` for large motor **B** at **-30%** for **140 degrees**. Leave **C** still. Test the pivot with the station in place. Does the ultrasonic sensor face the red beam squarely?

```blocks
motors.largeB.run(-30, 140, MoveUnit.Degrees)
```

## Step 9 - Approach the beam

Append a new timer reset and drive slowly. Wait for ``||sensors:ultrasonic distance||`` on **4** to drop below **5 cm** or for **6 seconds** to pass. Stop and use ``||logic:if||`` to exit on timeout before pushing.

```blocks
control.timer1.reset()
motors.largeBC.steer(0, 20)
pauseUntil(() => sensors.ultrasonic4.distance() < 5 || control.timer1.seconds() >= 6)
motors.largeBC.stop()
if (control.timer1.seconds() >= 6) {
    brick.exitProgram()
}
```

## Step 10 - Raise the dish

Push straight for **100 degrees** at **15%**. Reverse **3.7 rotations** with a slight turn. Adjust the push by **10 degrees** at a time until the dish stays up.

```blocks
motors.largeBC.steer(0, 15, 100, MoveUnit.Degrees)
motors.largeBC.steer(-10, -33, 3.7, MoveUnit.Rotations)
```


## Step 11 - Check your full program

Compare your blocks with the complete program below.

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(true)
motors.largeBC.steer(0, 30, 460, MoveUnit.Degrees)
control.timer1.reset()
motors.largeBC.steer(0, 20)
pauseUntil(() => sensors.color3.light(LightIntensityMode.Reflected) > 50 || control.timer1.seconds() >= 8)
pauseUntil(() => sensors.color3.light(LightIntensityMode.Reflected) < 50 || control.timer1.seconds() >= 8)
motors.largeBC.stop()
if (control.timer1.seconds() >= 8) {
    brick.exitProgram()
}
motors.largeB.run(-30, 140, MoveUnit.Degrees)
control.timer1.reset()
motors.largeBC.steer(0, 20)
pauseUntil(() => sensors.ultrasonic4.distance() < 5 || control.timer1.seconds() >= 6)
motors.largeBC.stop()
if (control.timer1.seconds() >= 6) {
    brick.exitProgram()
}
motors.largeBC.steer(0, 15, 100, MoveUnit.Degrees)
motors.largeBC.steer(-10, -33, 3.7, MoveUnit.Rotations)
```

## Step 12 - Test on the mat

**Download**, line up at **1** and press **Enter**. Keep hands off the robot after it leaves base. If the dish falls forward, shorten the push. If it stops low, lengthen it. Reset the station and compare three attempts.

## Step 13 - Score the mission

**Bronze** The dish moved but fell back. **Silver** It held partway up. **Gold** It stayed fully upright.

**Platinum** Add an original improvement to your gold run. Can your robot signal a missed target?

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Activate Communications](https://education.lego.com/en-us/lessons/ev3-space-challenge/2-activate-communications/).
