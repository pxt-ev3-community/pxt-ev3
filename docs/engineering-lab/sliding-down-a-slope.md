# Sliding Down a Slope

## Step 1 - Mission briefing @unplugged

Can you measure the slope angle at the instant a test object first starts to slide? Use the angle to estimate the coefficient of friction. Repeat with different surfaces and compare three trials for each material.

**Duration:** 45–90 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

## Step 2 - Explore the lesson example @unplugged

[![Grip and friction](/static/engineering-lab/sliding-down-a-slope/preview.jpg)](https://education.lego.com/en-us/lessons/ev3-engineering-lab/4-sliding-down-a-slope/)

Open the [Sliding Down a Slope lesson](https://education.lego.com/en-us/lessons/ev3-engineering-lab/4-sliding-down-a-slope/) and use its program image to follow the platform homing and angle-reading sequence. No video is provided.

## Step 3 - Build the model

Build the Tilting Platform using the [official instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltee3a83f32ee5d76a/5ec7baa0401560610eb7bce8/47.pdf). Connect the **medium motor to A**, the operator touch sensor to **port 1**, the gyro to **port 2**, and the homing/limit touch sensor to **port 4**. Start with the ramp level and keep the travel clear.
## Step 4 - Home the tilting platform

Use ``||motors:run||`` to drive motor A counterclockwise at 40%. Use ``||loops:pause until||`` to wait for touch sensor 4 to release, then drive clockwise at 40% until it presses. Move another 90 motor degrees, let the platform settle for one second, then use ``||sensors:reset gyro||`` to zero the gyro while level and reset the motor encoder.

```blocks
brick.printString("Resetting ramp", 1)
motors.mediumA.setBrake(true)
control.timer1.reset()
motors.mediumA.run(-40)
pauseUntil(() => !sensors.touch4.isPressed() || control.timer1.millis() >= 6000)
if (sensors.touch4.isPressed()) {
    motors.mediumA.stop()
    brick.printString("Check touch 4", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
control.timer1.reset()
motors.mediumA.run(40)
pauseUntil(() => sensors.touch4.isPressed() || control.timer1.millis() >= 6000)
if (!sensors.touch4.isPressed()) {
    motors.mediumA.stop()
    brick.printString("Check touch 4", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
motors.mediumA.run(40, 90, MoveUnit.Degrees)
pause(1000)
sensors.gyro2.reset()
motors.mediumA.reset()
```
## Step 5 - Start raising the ramp

Use ``||sensors:pause until touch||`` to wait for touch sensor 1 to be pressed and released. Use ``||motors:run||`` to raise the platform slowly at −7% and show the current absolute gyro angle while it moves.

```blocks
brick.printString("Resetting ramp", 1)
motors.mediumA.setBrake(true)
control.timer1.reset()
motors.mediumA.run(-40)
pauseUntil(() => !sensors.touch4.isPressed() || control.timer1.millis() >= 6000)
if (sensors.touch4.isPressed()) {
    motors.mediumA.stop()
    brick.printString("Check touch 4", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
control.timer1.reset()
motors.mediumA.run(40)
pauseUntil(() => sensors.touch4.isPressed() || control.timer1.millis() >= 6000)
if (!sensors.touch4.isPressed()) {
    motors.mediumA.stop()
    brick.printString("Check touch 4", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
motors.mediumA.run(40, 90, MoveUnit.Degrees)
pause(1000)
sensors.gyro2.reset()
motors.mediumA.reset()
brick.clearScreen()
brick.printString("Press touch 1", 1)
sensors.touch1.pauseUntil(ButtonEvent.Pressed)
sensors.touch1.pauseUntil(ButtonEvent.Released)
brick.clearScreen()
control.timer1.reset()
motors.mediumA.run(-7)
```
## Step 6 - Read the angle and stop at first slide

When the object first begins to slide, press touch sensor 1. Use ``||sensors:gyro angle||`` to read the angle and ``||motors:stop motor||`` to stop the motor and keep the final absolute gyro angle visible. Do not record a trial if no slide occurred.

```blocks
brick.printString("Resetting ramp", 1)
motors.mediumA.setBrake(true)
control.timer1.reset()
motors.mediumA.run(-40)
pauseUntil(() => !sensors.touch4.isPressed() || control.timer1.millis() >= 6000)
if (sensors.touch4.isPressed()) {
    motors.mediumA.stop()
    brick.printString("Check touch 4", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
control.timer1.reset()
motors.mediumA.run(40)
pauseUntil(() => sensors.touch4.isPressed() || control.timer1.millis() >= 6000)
if (!sensors.touch4.isPressed()) {
    motors.mediumA.stop()
    brick.printString("Check touch 4", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
motors.mediumA.run(40, 90, MoveUnit.Degrees)
pause(1000)
sensors.gyro2.reset()
motors.mediumA.reset()
brick.clearScreen()
brick.printString("Press touch 1", 1)
sensors.touch1.pauseUntil(ButtonEvent.Pressed)
sensors.touch1.pauseUntil(ButtonEvent.Released)
brick.clearScreen()
control.timer1.reset()
motors.mediumA.run(-7)
let angleDegrees = 0
while (!sensors.touch1.isPressed() && control.timer1.millis() < 45000 && angleDegrees < 60) {
    angleDegrees = Math.abs(sensors.gyro2.angle())
    brick.printValue("Angle deg", angleDegrees, 1)
    pause(20)
}
let slideSeen = sensors.touch1.isPressed()
motors.mediumA.stop()
angleDegrees = Math.abs(sensors.gyro2.angle())
```
## Step 7 - Show the friction coefficient

Convert the measured angle from degrees to radians before calling Math.tan. Use ``||brick:show value||`` to display the absolute tangent as the dimensionless coefficient estimate. Press Enter to leave the result.

```blocks
brick.printString("Resetting ramp", 1)
motors.mediumA.setBrake(true)
control.timer1.reset()
motors.mediumA.run(-40)
pauseUntil(() => !sensors.touch4.isPressed() || control.timer1.millis() >= 6000)
if (sensors.touch4.isPressed()) {
    motors.mediumA.stop()
    brick.printString("Check touch 4", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
control.timer1.reset()
motors.mediumA.run(40)
pauseUntil(() => sensors.touch4.isPressed() || control.timer1.millis() >= 6000)
if (!sensors.touch4.isPressed()) {
    motors.mediumA.stop()
    brick.printString("Check touch 4", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
motors.mediumA.run(40, 90, MoveUnit.Degrees)
pause(1000)
sensors.gyro2.reset()
motors.mediumA.reset()
brick.clearScreen()
brick.printString("Press touch 1", 1)
sensors.touch1.pauseUntil(ButtonEvent.Pressed)
sensors.touch1.pauseUntil(ButtonEvent.Released)
brick.clearScreen()
control.timer1.reset()
motors.mediumA.run(-7)
let angleDegrees = 0
while (!sensors.touch1.isPressed() && control.timer1.millis() < 45000 && angleDegrees < 60) {
    angleDegrees = Math.abs(sensors.gyro2.angle())
    brick.printValue("Angle deg", angleDegrees, 1)
    pause(20)
}
let slideSeen = sensors.touch1.isPressed()
motors.mediumA.stop()
angleDegrees = Math.abs(sensors.gyro2.angle())
if (slideSeen) {
    brick.printValue("Angle deg", angleDegrees, 1)
    brick.printValue("Friction", Math.abs(Math.tan(angleDegrees * 3.141592653589793 / 180)), 2)
} else {
    brick.printString("No slide recorded", 2)
}
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
brick.exitProgram()
```
## Step 8 - Check your full program

Confirm the program homes against touch sensor 4, zeros the gyro on the level platform, raises until the operator marks first slide, then stops and displays angle and coefficient. The bounded waits and angle limits are sample safety bounds.

```blocks
brick.printString("Resetting ramp", 1)
motors.mediumA.setBrake(true)
control.timer1.reset()
motors.mediumA.run(-40)
pauseUntil(() => !sensors.touch4.isPressed() || control.timer1.millis() >= 6000)
if (sensors.touch4.isPressed()) {
    motors.mediumA.stop()
    brick.printString("Check touch 4", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
control.timer1.reset()
motors.mediumA.run(40)
pauseUntil(() => sensors.touch4.isPressed() || control.timer1.millis() >= 6000)
if (!sensors.touch4.isPressed()) {
    motors.mediumA.stop()
    brick.printString("Check touch 4", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
motors.mediumA.run(40, 90, MoveUnit.Degrees)
pause(1000)
sensors.gyro2.reset()
motors.mediumA.reset()
brick.clearScreen()
brick.printString("Press touch 1", 1)
sensors.touch1.pauseUntil(ButtonEvent.Pressed)
sensors.touch1.pauseUntil(ButtonEvent.Released)
brick.clearScreen()
control.timer1.reset()
motors.mediumA.run(-7)
let angleDegrees = 0
while (!sensors.touch1.isPressed() && control.timer1.millis() < 45000 && angleDegrees < 60) {
    angleDegrees = Math.abs(sensors.gyro2.angle())
    brick.printValue("Angle deg", angleDegrees, 1)
    pause(20)
}
let slideSeen = sensors.touch1.isPressed()
motors.mediumA.stop()
angleDegrees = Math.abs(sensors.gyro2.angle())
if (slideSeen) {
    brick.printValue("Angle deg", angleDegrees, 1)
    brick.printValue("Friction", Math.abs(Math.tan(angleDegrees * 3.141592653589793 / 180)), 2)
} else {
    brick.printString("No slide recorded", 2)
}
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
brick.exitProgram()
```
## Step 9 - Download and test

Download and restart for each new trial. Try three runs per surface. Record the material, final angle and coefficient. Ensure the ramp is level before homing and do not record a trial where the object never slides.

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Sliding Down a Slope](https://education.lego.com/en-us/lessons/ev3-engineering-lab/4-sliding-down-a-slope/).
