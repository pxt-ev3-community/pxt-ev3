# Colors and Lines

### @explicitHints true

## Step 1 - Your challenge @unplugged

A tape line connects two workstations. Can the robot stay on its edge without a map?

**Duration:** 45-90 min. · **Level:** Intermediate · **Grades:** 6-8 (ages 11-14)

![Colors and Lines](/static/lessons/robot-trainer/colors-and-lines/cover.jpg)

## Step 2 - Watch the lesson video @unplugged

[![Watch Colors and Lines](/static/lessons/robot-trainer/colors-and-lines/video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=e1e9580bb6b513559d9b5c0097262f1d&source=embed&photo%5fid=55847239&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?token=e1e9580bb6b513559d9b5c0097262f1d&source=embed&photo%5fid=55847239&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Step 3 - Build the robot

Build the [Driving Base](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltdb0d9e7188f73df5/5ec7bfb29b2ffb61d5c8091a/ev3-rem-driving-base.pdf) with the left motor on **B** and the right motor on **C**. Fit [Color Sensor Down](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltf0abfd3aebba904b/5ec7c0f300455b25665ae803/ev3-rem-color-sensor-down-driving-base.pdf) on **3**. Lay black tape on a pale surface.

#### ~ tutorialhint

![Driving Base for Colors and Lines](/static/lessons/robot-trainer/colors-and-lines/build.png)

## Step 4 - Record two reference points

Create ``||variables:dark||`` and ``||variables:bright||``. Use ``||brick:on button||`` to record ``||sensors:color sensor reflected light||``: press Down over black and Up over white. Enter restores the default range. Each button gives a different confirmation beep.

#### ~ tutorialhint

```blocks
let dark = 0
let bright = 100
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    bright = sensors.color3.light(LightIntensityMode.Reflected)
    music.playTone(523, 200)
})
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    dark = sensors.color3.light(LightIntensityMode.Reflected)
    music.playTone(262, 200)
})
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    dark = 0
    bright = 100
    music.playTone(370, 200)
})
```

## Step 5 - Scale the reading

Make a ``||functions:reflection||`` function with a return value. Subtract dark and divide by the measured range to turn the reading into a percentage. Calibrate again if bright is no higher than dark.

The hint includes the earlier calibration blocks for reference. Keep them and add only the reflection function.

#### ~ tutorialhint

```blocks
let dark = 0
let bright = 100
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    bright = sensors.color3.light(LightIntensityMode.Reflected)
    music.playTone(523, 200)
})
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    dark = sensors.color3.light(LightIntensityMode.Reflected)
    music.playTone(262, 200)
})
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    dark = 0
    bright = 100
    music.playTone(370, 200)
})
function reflection() {
    let reading = (sensors.color3.light(LightIntensityMode.Reflected) - dark) * 100 / Math.max(1, bright - dark)
    return Math.max(0, Math.min(100, reading))
}
```

## Step 6 - Find the line

Add a Boolean called ``||variables:following||``. Left switches off tracking and swings the sensor over the tape using ``||motors:run||`` on motor C. Use ``||sensors:pause until color detected||`` to wait for black, then stop C.

#### ~ tutorialhint

```blocks
let following = false
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    following = false
    motors.largeC.run(50)
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Black)
    motors.largeC.stop()
})
```

## Step 7 - Compare two corrections

Add Right to switch between two wheel speeds with ``||logic:if then else||`` and ``||motors:tank motors||``. Download and try it before and after calibration. Press Left to switch back to finding black.

Keep the earlier variables, calibration blocks and functions shown in the hint. Add only the Right button event.

#### ~ tutorialhint

```blocks
let following = false
let dark = 0
let bright = 100
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    bright = sensors.color3.light(LightIntensityMode.Reflected)
    music.playTone(523, 200)
})
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    dark = sensors.color3.light(LightIntensityMode.Reflected)
    music.playTone(262, 200)
})
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    dark = 0
    bright = 100
    music.playTone(370, 200)
})
function reflection() {
    let reading = (sensors.color3.light(LightIntensityMode.Reflected) - dark) * 100 / Math.max(1, bright - dark)
    return Math.max(0, Math.min(100, reading))
}
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    following = false
    motors.largeC.run(50)
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Black)
    motors.largeC.stop()
})
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    following = true
    while (following) {
        if (reflection() < 50) {
            motors.largeBC.tank(50, 0)
        } else {
            motors.largeBC.tank(0, 50)
        }
        pause(10)
    }
})
```

## Step 8 - Smooth the turns

Replace the if/else inside the loop with one ``||motors:steer motors||`` block at 25% speed. Subtract reflection from 50 and double the result for the BrickCode steering scale. A reading of 50 sends the robot straight.

## Step 9 - Check your full program

Compare your blocks with the complete challenge program.

#### ~ tutorialhint

```blocks
let following = false
let dark = 0
let bright = 100
brick.buttonUp.onEvent(ButtonEvent.Pressed, function () {
    bright = sensors.color3.light(LightIntensityMode.Reflected)
    music.playTone(523, 200)
})
brick.buttonDown.onEvent(ButtonEvent.Pressed, function () {
    dark = sensors.color3.light(LightIntensityMode.Reflected)
    music.playTone(262, 200)
})
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    dark = 0
    bright = 100
    music.playTone(370, 200)
})
function reflection() {
    let reading = (sensors.color3.light(LightIntensityMode.Reflected) - dark) * 100 / Math.max(1, bright - dark)
    return Math.max(0, Math.min(100, reading))
}
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    following = false
    motors.largeC.run(50)
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Black)
    motors.largeC.stop()
})
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    following = true
    while (following) {
        motors.largeBC.steer(2 * (50 - reflection()), 25)
        pause(10)
    }
})
```

## Step 10 - Download and test

**Download** to the EV3 Brick. Calibrate on the two surfaces. Position the sensor on the edge with black to its left and press Right once. Compare the time and number of overshoots with the first run.

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Colors and Lines](https://education.lego.com/en-us/lessons/ev3-robot-trainer/4-colors-and-lines/).
