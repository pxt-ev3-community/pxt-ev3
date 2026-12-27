# Make a CNC Drawing Machine

## Step 1 - Design brief @unplugged

Design, build, and program a machine that draws a pattern accurately and repeats it. Set measurable criteria for success and constraints for your design. Record an initial sketch and explain why it could meet the brief.

**Duration:** 120+ min. · **Level:** Intermediate · **Grades:** 9–12 (ages 14–18)

![Make a CNC Drawing Machine](/static/lessons/cim/make-a-cnc-drawing-machine/cover.jpg)

## Step 2 - Watch the lesson video @unplugged

[![Watch the official Make a CNC Drawing Machine video](/static/lessons/cim/make-a-cnc-drawing-machine/video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=50473411&showDescriptions=0&source=embed&token=bf9b5bf038fbaee7a4433e2d47d693b5)

[Open the official LEGO® Education lesson page](https://education.lego.com/en-us/lessons/ev3-cim/make-a-cnc-drawing-machine/)

## Step 3 - Build a prototype @unplugged

Build the official [Pen Arm model instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt913484aaa8bd7f84/5ec69d277976043edd42a60c/pen-arm-bi.pdf?locale=en-us). Use the model to explore a solution, then sketch at least one alternative mechanism that could meet the design brief.

## Step 4 - Plan a repeatable test

Define the start position, object, route, target, and what you will measure. Prepare a results table for at least three trials. Keep the conditions consistent so you can compare results.

## Step 5 - Build and compare prototypes

Build two versions of the mechanism or layout. Note what each version does well and where it fails. Compare them against your criteria and choose one to refine. Use the simulator on the left to inspect the available model and explore its movement; note which parts of your physical design it represents.

## Step 6 - Record baseline results

Run your chosen prototype at least three times without changing the setup. Record the outcome and the point of failure for each trial. Compare actual results with the intended result.

## Step 7 - Track the starting angle

Initialize a shared gyro reference for the arm before defining the pen and arm movement helpers.

```blocks
let gyroZero = 0
```

## Step 8 - Move the pen

Keep pen movement relative to the motor encoder. Compare the target with ``||motors:motor angle||`` and use ``||motors:run||`` only for nonzero travel.

```blocks
function movePen(target: number) {
    let travel = target - motors.largeC.angle()
    if (travel != 0) {
        motors.largeC.run(5, travel, MoveUnit.Degrees)
    }
    pause(1000)
}
```

## Step 9 - Turn the arm with gyro feedback

Use ``||sensors:gyro angle||`` on S2 to move the arm in either direction. Use ``||control:timer 1 reset||`` to start the five-second guard that stops a failed turn and reports a sensor check.

The hint includes earlier blocks for reference. Add only the new definitions at the end.

```blocks
let gyroZero = 0

function movePen(target: number) {
    let travel = target - motors.largeC.angle()
    if (travel != 0) {
        motors.largeC.run(5, travel, MoveUnit.Degrees)
    }
    pause(1000)
}

function turnArm(target: number) {
    control.timer1.reset()
    if (sensors.gyro2.angle() - gyroZero < target) {
        motors.largeB.run(10)
        while (sensors.gyro2.angle() - gyroZero < target && control.timer1.millis() < 5000) {
            pause(10)
        }
    } else if (sensors.gyro2.angle() - gyroZero > target) {
        motors.largeB.run(-10)
        while (sensors.gyro2.angle() - gyroZero > target && control.timer1.millis() < 5000) {
            pause(10)
        }
    }
    motors.largeB.stop()
    if (control.timer1.millis() >= 5000) {
        movePen(25)
        brick.setStatusLight(StatusLight.RedFlash)
        brick.printString("CHECK GYRO S2", 1)
        while (true) {
            pause(1000)
        }
    }
}
```

## Step 10 - Draw the repeatable pattern

Record the starting ``||sensors:gyro angle||``, then alternate arm angles with the pen up and down to trace the sample pattern.

The hint includes earlier blocks for reference. Add only the new definitions at the end.

```blocks
let gyroZero = 0

function movePen(target: number) {
    let travel = target - motors.largeC.angle()
    if (travel != 0) {
        motors.largeC.run(5, travel, MoveUnit.Degrees)
    }
    pause(1000)
}

function turnArm(target: number) {
    control.timer1.reset()
    if (sensors.gyro2.angle() - gyroZero < target) {
        motors.largeB.run(10)
        while (sensors.gyro2.angle() - gyroZero < target && control.timer1.millis() < 5000) {
            pause(10)
        }
    } else if (sensors.gyro2.angle() - gyroZero > target) {
        motors.largeB.run(-10)
        while (sensors.gyro2.angle() - gyroZero > target && control.timer1.millis() < 5000) {
            pause(10)
        }
    }
    motors.largeB.stop()
    if (control.timer1.millis() >= 5000) {
        movePen(25)
        brick.setStatusLight(StatusLight.RedFlash)
        brick.printString("CHECK GYRO S2", 1)
        while (true) {
            pause(1000)
        }
    }
}

function drawPattern() {
    gyroZero = sensors.gyro2.angle()
    turnArm(15)
    movePen(0)
    turnArm(30)
    movePen(25)
    turnArm(45)
    movePen(0)
    turnArm(60)
    movePen(25)
    turnArm(0)
}
```

## Step 11 - Wait for the work surface and start button

Use ``||sensors:is color sensor detected||`` on S3 to wait for blue or white paper, then check ``||sensors:touch is pressed||`` on S4 before drawing.

Add the startup and cycle blocks shown in the full program in the next step. Keep the functions you already built.

## Step 12 - Check your full program

Compare your assembled blocks with the complete program below before downloading or testing. Confirm the ports, startup and homing sequence, movement targets, sensor conditions, and fault handling.

```blocks
let gyroZero = 0

function movePen(target: number) {
    let travel = target - motors.largeC.angle()
    if (travel != 0) {
        motors.largeC.run(5, travel, MoveUnit.Degrees)
    }
    pause(1000)
}

function turnArm(target: number) {
    control.timer1.reset()
    if (sensors.gyro2.angle() - gyroZero < target) {
        motors.largeB.run(10)
        while (sensors.gyro2.angle() - gyroZero < target && control.timer1.millis() < 5000) {
            pause(10)
        }
    } else if (sensors.gyro2.angle() - gyroZero > target) {
        motors.largeB.run(-10)
        while (sensors.gyro2.angle() - gyroZero > target && control.timer1.millis() < 5000) {
            pause(10)
        }
    }
    motors.largeB.stop()
    if (control.timer1.millis() >= 5000) {
        movePen(25)
        brick.setStatusLight(StatusLight.RedFlash)
        brick.printString("CHECK GYRO S2", 1)
        while (true) {
            pause(1000)
        }
    }
}

function drawPattern() {
    gyroZero = sensors.gyro2.angle()
    turnArm(15)
    movePen(0)
    turnArm(30)
    movePen(25)
    turnArm(45)
    movePen(0)
    turnArm(60)
    movePen(25)
    turnArm(0)
}

motors.largeB.setBrake(true)
motors.largeC.setBrake(true)
motors.largeC.clearCounts()
sensors.gyro2.calibrate()
movePen(25)

forever(function () {
    brick.setStatusLight(StatusLight.Red)
    brick.showImage(images.informationThumbsDown)
    while (!sensors.color3.isColorDetected(ColorSensorColor.Blue) && !sensors.color3.isColorDetected(ColorSensorColor.White)) {
        pause(10)
    }
    brick.setStatusLight(StatusLight.Green)
    brick.showImage(images.informationThumbsUp)
    while (!sensors.touch4.isPressed()) {
        pause(10)
    }
    drawPattern()
})

```

## Step 13 - Adaptation and calibration

PXT adaptation: large motor B turns the arm and large motor C moves the pen; gyro S2 is the arm reference, color sensor S3 detects blue/white paper, and touch S4 starts a cycle. The arm uses ±10% speed, the pen uses 5%, and a 5 s gyro timeout signals a setup fault. PXT computes pen travel from the encoder and arm angle from the gyro. Verify arm and pen gearing and calibrate the gyro before running.

## Step 14 - Test and improve

Download only after checking the complete program. Use your planned test cases, keep starting conditions consistent, and record each result. Change one setting or design feature at a time and repeat the same tests. Stop and correct the indicated sensor, motor, or mechanism fault before continuing.

## Step 15 - Communicate your results

Present your design, test table, and evidence. Explain which requirements it meets consistently, where it fails, and what changed after testing.

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Make a CNC Drawing Machine](https://education.lego.com/en-us/lessons/ev3-cim/make-a-cnc-drawing-machine/).
