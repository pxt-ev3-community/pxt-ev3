# Free Falling

## Step 1 - Mission briefing @unplugged

How can you time a falling object with a touch sensor and use the result to estimate gravitational acceleration? Run the Drop Tower only when the landing switch is free, record valid drops, and compare the estimate with about 9.8 m/s².

**Duration:** 90–120 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

## Step 2 - Explore the lesson example @unplugged

[![A skydiver in free fall](/static/engineering-lab/free-falling/preview.jpg)](https://education.lego.com/en-us/lessons/ev3-engineering-lab/5-free-falling/)

Open the [Free Falling lesson](https://education.lego.com/en-us/lessons/ev3-engineering-lab/5-free-falling/) and trace the arm release and touch-sensor timing in its official program image. No lesson video is provided.

## Step 3 - Build the model

Build the Drop Tower using the [official instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt2dabb79cdf91ccbb/5ec7bb092bcd084408602e6a/49.pdf). Connect the **large motor to A**, the start touch sensor to **port 1**, and the landing touch sensor to **port 4**. Keep the prescribed drop height at **0.5 m** and ensure the landing switch is free before each run.
## Step 4 - Find the closed position of the arm

Use ``||motors:run||`` to home the arm with motor A at +15% raw power. Use ``||loops:pause until||`` to wait until it stalls. Stop if the bounded homing wait expires. Back off 2° at 50% regulated speed and use ``||motors:reset motor||`` to reset the encoder so the closed position is zero.

```blocks
brick.printString("Resetting arm", 1)
motors.largeA.setBrake(true)
motors.largeA.setRegulated(false)
control.timer1.reset()
motors.largeA.run(15)
pause(100)
pauseUntil(() => motors.largeA.speed() == 0 || control.timer1.millis() >= 1500)
if (motors.largeA.speed() != 0) {
    motors.largeA.stop()
    brick.printString("Check the arm", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
motors.largeA.stop()
motors.largeA.setRegulated(true)
motors.largeA.run(-50, 2, MoveUnit.Degrees)
motors.largeA.reset()
```
## Step 5 - Release the ball

Use ``||loops:pause until||`` to wait until both the landing and start switches are released. After ``||sensors:pause until touch||`` detects the start-sensor press, open the arm by 70° at −100% only if its position is above −5°.

```blocks
brick.printString("Resetting arm", 1)
motors.largeA.setBrake(true)
motors.largeA.setRegulated(false)
control.timer1.reset()
motors.largeA.run(15)
pause(100)
pauseUntil(() => motors.largeA.speed() == 0 || control.timer1.millis() >= 1500)
if (motors.largeA.speed() != 0) {
    motors.largeA.stop()
    brick.printString("Check the arm", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
motors.largeA.stop()
motors.largeA.setRegulated(true)
motors.largeA.run(-50, 2, MoveUnit.Degrees)
motors.largeA.reset()
forever(() => {
    brick.clearScreen()
    brick.printString("Load ball. Press 1", 1)
    pauseUntil(() => !sensors.touch4.isPressed())
    pauseUntil(() => !sensors.touch1.isPressed())
    sensors.touch1.pauseUntil(ButtonEvent.Pressed)
    if (motors.largeA.angle() > -5) {
        motors.largeA.setPauseOnRun(false)
        motors.largeA.run(-100, 70, MoveUnit.Degrees)
    }
})
```
## Step 6 - Time the fall

Use ``||loops:while||`` to wait until the encoder passes −29° before starting the timer with ``||control:timer 1 reset||``. Stop timing when touch sensor 4 registers the landing. Read ``||control:timer 1 seconds||`` to keep the result in seconds and use bounded waits if the motion or contact does not happen.

```blocks
brick.printString("Resetting arm", 1)
motors.largeA.setBrake(true)
motors.largeA.setRegulated(false)
control.timer1.reset()
motors.largeA.run(15)
pause(100)
pauseUntil(() => motors.largeA.speed() == 0 || control.timer1.millis() >= 1500)
if (motors.largeA.speed() != 0) {
    motors.largeA.stop()
    brick.printString("Check the arm", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
motors.largeA.stop()
motors.largeA.setRegulated(true)
motors.largeA.run(-50, 2, MoveUnit.Degrees)
motors.largeA.reset()
forever(() => {
    brick.clearScreen()
    brick.printString("Load ball. Press 1", 1)
    pauseUntil(() => !sensors.touch4.isPressed())
    pauseUntil(() => !sensors.touch1.isPressed())
    sensors.touch1.pauseUntil(ButtonEvent.Pressed)
    if (motors.largeA.angle() > -5) {
        motors.largeA.setPauseOnRun(false)
        motors.largeA.run(-100, 70, MoveUnit.Degrees)
    }
    control.timer1.reset()
    while (motors.largeA.angle() >= -29 && control.timer1.millis() < 1000) {
        pause(1)
    }
    let fallSeconds = 0
    if (motors.largeA.angle() < -29) {
        control.timer1.reset()
        while (!sensors.touch4.isPressed() && control.timer1.millis() < 1000) {
            pause(1)
        }
        if (sensors.touch4.isPressed()) {
            fallSeconds = control.timer1.seconds()
        }
    }
    motors.largeA.pauseUntilReady(1000)
    motors.largeA.stop()
    motors.largeA.setPauseOnRun(true)
})
```
## Step 7 - Accept the measurement and close the arm

Use ``||logic:if then else||`` to accept a drop only when a landing time was recorded and 2 × 0.5 ÷ time² is greater than 8 m/s². Use ``||brick:show value||`` to show the time for valid drops. Stop the opening motion and return only as far as the measured open angle, up to 70°.

```blocks
brick.printString("Resetting arm", 1)
motors.largeA.setBrake(true)
motors.largeA.setRegulated(false)
control.timer1.reset()
motors.largeA.run(15)
pause(100)
pauseUntil(() => motors.largeA.speed() == 0 || control.timer1.millis() >= 1500)
if (motors.largeA.speed() != 0) {
    motors.largeA.stop()
    brick.printString("Check the arm", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
motors.largeA.stop()
motors.largeA.setRegulated(true)
motors.largeA.run(-50, 2, MoveUnit.Degrees)
motors.largeA.reset()
forever(() => {
    brick.clearScreen()
    brick.printString("Load ball. Press 1", 1)
    pauseUntil(() => !sensors.touch4.isPressed())
    pauseUntil(() => !sensors.touch1.isPressed())
    sensors.touch1.pauseUntil(ButtonEvent.Pressed)
    if (motors.largeA.angle() > -5) {
        motors.largeA.setPauseOnRun(false)
        motors.largeA.run(-100, 70, MoveUnit.Degrees)
    }
    control.timer1.reset()
    while (motors.largeA.angle() >= -29 && control.timer1.millis() < 1000) {
        pause(1)
    }
    let fallSeconds = 0
    if (motors.largeA.angle() < -29) {
        control.timer1.reset()
        while (!sensors.touch4.isPressed() && control.timer1.millis() < 1000) {
            pause(1)
        }
        if (sensors.touch4.isPressed()) {
            fallSeconds = control.timer1.seconds()
        }
    }
    motors.largeA.pauseUntilReady(1000)
    motors.largeA.stop()
    motors.largeA.setPauseOnRun(true)
    brick.clearScreen()
    if (fallSeconds > 0 && 2 * 0.5 / (fallSeconds * fallSeconds) > 8) {
        brick.printString("Drop recorded", 1)
        brick.printValue("Time s", fallSeconds, 2)
    } else {
        brick.printString("Try the drop again", 1)
    }
    pause(3000)
    let closeDegrees = Math.min(70, Math.abs(motors.largeA.angle()))
    if (closeDegrees > 5) {
        motors.largeA.run(50, closeDegrees, MoveUnit.Degrees)
    }
})
```
## Step 8 - Check your full program

Review the complete sequence: home and zero A, confirm both switches are clear, release, time from the arm threshold to landing contact, check validity, display the time and return the arm safely.


```blocks
brick.printString("Resetting arm", 1)
motors.largeA.setBrake(true)
motors.largeA.setRegulated(false)
control.timer1.reset()
motors.largeA.run(15)
pause(100)
pauseUntil(() => motors.largeA.speed() == 0 || control.timer1.millis() >= 1500)
if (motors.largeA.speed() != 0) {
    motors.largeA.stop()
    brick.printString("Check the arm", 1)
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.exitProgram()
}
motors.largeA.stop()
motors.largeA.setRegulated(true)
motors.largeA.run(-50, 2, MoveUnit.Degrees)
motors.largeA.reset()
forever(() => {
    brick.clearScreen()
    brick.printString("Load ball. Press 1", 1)
    pauseUntil(() => !sensors.touch4.isPressed())
    pauseUntil(() => !sensors.touch1.isPressed())
    sensors.touch1.pauseUntil(ButtonEvent.Pressed)
    if (motors.largeA.angle() > -5) {
        motors.largeA.setPauseOnRun(false)
        motors.largeA.run(-100, 70, MoveUnit.Degrees)
    }
    control.timer1.reset()
    while (motors.largeA.angle() >= -29 && control.timer1.millis() < 1000) {
        pause(1)
    }
    let fallSeconds = 0
    if (motors.largeA.angle() < -29) {
        control.timer1.reset()
        while (!sensors.touch4.isPressed() && control.timer1.millis() < 1000) {
            pause(1)
        }
        if (sensors.touch4.isPressed()) {
            fallSeconds = control.timer1.seconds()
        }
    }
    motors.largeA.pauseUntilReady(1000)
    motors.largeA.stop()
    motors.largeA.setPauseOnRun(true)
    brick.clearScreen()
    if (fallSeconds > 0 && 2 * 0.5 / (fallSeconds * fallSeconds) > 8) {
        brick.printString("Drop recorded", 1)
        brick.printValue("Time s", fallSeconds, 2)
    } else {
        brick.printString("Try the drop again", 1)
    }
    pause(3000)
    let closeDegrees = Math.min(70, Math.abs(motors.largeA.angle()))
    if (closeDegrees > 5) {
        motors.largeA.run(50, closeDegrees, MoveUnit.Degrees)
    }
})
```
## Step 9 - Download and test

Download and test with the tower clear. Record three valid times. For a changed tower height, measure the actual drop height in metres; average speed is height ÷ time and gravitational acceleration is 2 × height ÷ time². Treat the sensor and polling timing as approximate.

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Free Falling](https://education.lego.com/en-us/lessons/ev3-engineering-lab/5-free-falling/).
