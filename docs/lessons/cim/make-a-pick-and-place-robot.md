# Make a Pick and Place Robot

## Step 1 - Design brief @unplugged

Design a robotic system that picks up an object at one location and places it at another. Set measurable criteria for success and constraints for your design. Record an initial sketch and explain why it could meet the brief.

**Duration:** 120+ min. · **Level:** Intermediate · **Grades:** 9–12 (ages 14–18)

![Make a Pick and Place Robot](/static/lessons/cim/make-a-pick-and-place-robot/cover.jpg)

## Step 2 - Watch the lesson video @unplugged

[![Watch the official Make a Pick and Place Robot video](/static/lessons/cim/make-a-pick-and-place-robot/video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=12546008&showDescriptions=0&source=embed&token=57ab19f40347795a2020d9901a5d3158)

[Open the official LEGO® Education lesson page](https://education.lego.com/en-us/lessons/ev3-cim/make-a-pick-and-place-robot/)

## Step 3 - Build a prototype @unplugged

Build the official [EV3 Core Set Robot Arm model instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltf48a02cf8ed28af1/5ec69e866b04f30466631eeb/ev3-model-core-set-robot-arm-h25.pdf?locale=en-us). Use the model to explore a solution, then sketch at least one alternative mechanism that could meet the design brief.

## Step 4 - Plan a repeatable test

Define the start position, object, route, target, and what you will measure. Prepare a results table for at least three trials. Keep the conditions consistent so you can compare results.

## Step 5 - Build and compare prototypes

Build two versions of the mechanism or layout. Note what each version does well and where it fails. Compare them against your criteria and choose one to refine. Use the simulator on the left to inspect the available model and explore its movement; note which parts of your physical design it represents.

## Step 6 - Record baseline results

Run your chosen prototype at least three times without changing the setup. Record the outcome and the point of failure for each trial. Compare actual results with the intended result.

## Step 7 - Home the elbow and base

Use ``||sensors:color sensor light||`` on S3 to find the elbow reference and ``||sensors:touch is pressed||`` on S1 to find the base reference. Use ``||control:timer 1 reset||`` before each continuous seek to enforce its time limit and explicit fault state.

```blocks
function armFault(message: string) {
    brick.setStatusLight(StatusLight.RedFlash)
    brick.printString(message, 1)
    while (true) {
        pause(1000)
    }
}

function homeElbow() {
    motors.largeB.setInverted(true)
    motors.largeB.setBrake(false)
    motors.largeB.run(-15, 1000, MoveUnit.MilliSeconds)
    control.timer1.reset()
    motors.largeB.run(8)
    while (sensors.color3.light(LightIntensityMode.Reflected) < 30 && control.timer1.millis() < 6000) {
        pause(10)
    }
    motors.largeB.setBrake(true)
    motors.largeB.stop()
    if (sensors.color3.light(LightIntensityMode.Reflected) < 30) {
        armFault("CHECK ELBOW S3")
    }
    motors.largeB.clearCounts()
}

function homeBase() {
    motors.largeC.setInverted(true)
    motors.largeC.setBrake(true)
    control.timer1.reset()
    motors.largeC.run(-18)
    while (!sensors.touch1.isPressed() && control.timer1.millis() < 8000) {
        pause(10)
    }
    motors.largeC.stop()
    if (!sensors.touch1.isPressed()) {
        armFault("CHECK BASE S1")
    }
    motors.largeC.clearCounts()
}
```

## Step 8 - Open and close the gripper

Run motor A to close the gripper, then use ``||motors:pause until motor stalled||`` with a timeout if it fails to stall. Open to the encoder target using ``||motors:run||`` before a pickup.

The hint includes earlier blocks for reference. Add only the new definitions at the end.

```blocks
function armFault(message: string) {
    brick.setStatusLight(StatusLight.RedFlash)
    brick.printString(message, 1)
    while (true) {
        pause(1000)
    }
}

function closeGripper(brake: boolean) {
    motors.mediumA.setBrake(brake)
    motors.mediumA.setRegulated(false)
    control.timer1.reset()
    motors.mediumA.run(25)
    motors.mediumA.pauseUntilStalled(2500)
    motors.mediumA.stop()
    if (control.timer1.millis() >= 2500) {
        armFault("CHECK GRIPPER A")
    }
    motors.mediumA.setRegulated(true)
}

function openGripper() {
    motors.mediumA.setBrake(false)
    let travel = -90 - motors.mediumA.angle()
    if (travel != 0) {
        motors.mediumA.run(13, travel, MoveUnit.Degrees)
    }
}
```

## Step 9 - Move the base and elbow

Convert design targets into encoder travel using ``||motors:motor angle||``, choose direction from the travel sign, and use ``||motors:ramp||`` for each move. The supplied conversion factors are 3 for the base and 5 for the elbow.

```blocks
function moveBase(target: number) {
    let travel = target * 3 - motors.largeC.angle()
    if (travel != 0) {
        let speed = 18
        if (travel < 0) {
            speed = -18
        }
        let phase = Math.min(45, Math.floor(Math.abs(travel) / 3))
        motors.largeC.ramp(speed, Math.abs(travel) - 2 * phase, MoveUnit.Degrees, phase, phase)
    }
}

function moveElbow(target: number, brake: boolean) {
    motors.largeB.setBrake(brake)
    let travel = target * 5 - motors.largeB.angle()
    if (travel != 0) {
        let speed = 30
        if (travel < 0) {
            speed = -30
        }
        let phase = Math.min(75, Math.floor(Math.abs(travel) / 3))
        motors.largeB.ramp(speed, Math.abs(travel) - 2 * phase, MoveUnit.Degrees, phase, phase)
    }
}
```

## Step 10 - Pick up and drop off

Move to the selected pickup position, lower the elbow, close the gripper, raise the arm, then move to the drop-off target and release.

The hint includes earlier blocks for reference. Add only the new definitions at the end.

```blocks
function armFault(message: string) {
    brick.setStatusLight(StatusLight.RedFlash)
    brick.printString(message, 1)
    while (true) {
        pause(1000)
    }
}

function closeGripper(brake: boolean) {
    motors.mediumA.setBrake(brake)
    motors.mediumA.setRegulated(false)
    control.timer1.reset()
    motors.mediumA.run(25)
    motors.mediumA.pauseUntilStalled(2500)
    motors.mediumA.stop()
    if (control.timer1.millis() >= 2500) {
        armFault("CHECK GRIPPER A")
    }
    motors.mediumA.setRegulated(true)
}

function openGripper() {
    motors.mediumA.setBrake(false)
    let travel = -90 - motors.mediumA.angle()
    if (travel != 0) {
        motors.mediumA.run(13, travel, MoveUnit.Degrees)
    }
}

function moveBase(target: number) {
    let travel = target * 3 - motors.largeC.angle()
    if (travel != 0) {
        let speed = 18
        if (travel < 0) {
            speed = -18
        }
        let phase = Math.min(45, Math.floor(Math.abs(travel) / 3))
        motors.largeC.ramp(speed, Math.abs(travel) - 2 * phase, MoveUnit.Degrees, phase, phase)
    }
}

function moveElbow(target: number, brake: boolean) {
    motors.largeB.setBrake(brake)
    let travel = target * 5 - motors.largeB.angle()
    if (travel != 0) {
        let speed = 30
        if (travel < 0) {
            speed = -30
        }
        let phase = Math.min(75, Math.floor(Math.abs(travel) / 3))
        motors.largeB.ramp(speed, Math.abs(travel) - 2 * phase, MoveUnit.Degrees, phase, phase)
    }
}

function pickUp(position: number) {
    moveBase(position)
    moveElbow(-45, false)
    closeGripper(true)
    moveElbow(0, true)
}

function dropOff() {
    moveBase(100)
    moveElbow(-45, false)
    openGripper()
    moveElbow(0, true)
}
```

## Step 11 - Select a pickup and transfer the object

Use ``||brick:button is pressed||`` to read Brick Up and Down for the pickup position, then Enter to confirm the selection. The program then performs the pickup and drop-off sequence.

Add the startup and cycle blocks shown in the full program in the next step. Keep the functions you already built.

## Step 12 - Check your full program

Compare your assembled blocks with the complete program below before downloading or testing. Confirm the ports, startup and homing sequence, movement targets, sensor conditions, and fault handling.

```blocks
function armFault(message: string) {
    brick.setStatusLight(StatusLight.RedFlash)
    brick.printString(message, 1)
    while (true) {
        pause(1000)
    }
}

function homeElbow() {
    motors.largeB.setInverted(true)
    motors.largeB.setBrake(false)
    motors.largeB.run(-15, 1000, MoveUnit.MilliSeconds)
    control.timer1.reset()
    motors.largeB.run(8)
    while (sensors.color3.light(LightIntensityMode.Reflected) < 30 && control.timer1.millis() < 6000) {
        pause(10)
    }
    motors.largeB.setBrake(true)
    motors.largeB.stop()
    if (sensors.color3.light(LightIntensityMode.Reflected) < 30) {
        armFault("CHECK ELBOW S3")
    }
    motors.largeB.clearCounts()
}

function homeBase() {
    motors.largeC.setInverted(true)
    motors.largeC.setBrake(true)
    control.timer1.reset()
    motors.largeC.run(-18)
    while (!sensors.touch1.isPressed() && control.timer1.millis() < 8000) {
        pause(10)
    }
    motors.largeC.stop()
    if (!sensors.touch1.isPressed()) {
        armFault("CHECK BASE S1")
    }
    motors.largeC.clearCounts()
}

function closeGripper(brake: boolean) {
    motors.mediumA.setBrake(brake)
    motors.mediumA.setRegulated(false)
    control.timer1.reset()
    motors.mediumA.run(25)
    motors.mediumA.pauseUntilStalled(2500)
    motors.mediumA.stop()
    if (control.timer1.millis() >= 2500) {
        armFault("CHECK GRIPPER A")
    }
    motors.mediumA.setRegulated(true)
}

function openGripper() {
    motors.mediumA.setBrake(false)
    let travel = -90 - motors.mediumA.angle()
    if (travel != 0) {
        motors.mediumA.run(13, travel, MoveUnit.Degrees)
    }
}

function moveBase(target: number) {
    let travel = target * 3 - motors.largeC.angle()
    if (travel != 0) {
        let speed = 18
        if (travel < 0) {
            speed = -18
        }
        let phase = Math.min(45, Math.floor(Math.abs(travel) / 3))
        motors.largeC.ramp(speed, Math.abs(travel) - 2 * phase, MoveUnit.Degrees, phase, phase)
    }
}

function moveElbow(target: number, brake: boolean) {
    motors.largeB.setBrake(brake)
    let travel = target * 5 - motors.largeB.angle()
    if (travel != 0) {
        let speed = 30
        if (travel < 0) {
            speed = -30
        }
        let phase = Math.min(75, Math.floor(Math.abs(travel) / 3))
        motors.largeB.ramp(speed, Math.abs(travel) - 2 * phase, MoveUnit.Degrees, phase, phase)
    }
}

function pickUp(position: number) {
    moveBase(position)
    moveElbow(-45, false)
    closeGripper(true)
    moveElbow(0, true)
}

function dropOff() {
    moveBase(100)
    moveElbow(-45, false)
    openGripper()
    moveElbow(0, true)
}

homeElbow()
homeBase()
closeGripper(false)
motors.mediumA.clearCounts()
openGripper()
moveBase(100)

forever(function () {
    brick.showImage(images.informationQuestionMark)
    while (!brick.buttonUp.isPressed() && !brick.buttonDown.isPressed()) {
        pause(10)
    }
    let position = 200
    if (brick.buttonUp.isPressed()) {
        position = 0
    }

    music.playSoundEffectUntilDone(sounds.mechanicalAirRelease)
    if (position == 0) {
        brick.showImage(images.informationForward)
    } else {
        brick.showImage(images.informationBackward)
    }
    while (!brick.buttonEnter.isPressed()) {
        pause(10)
    }
    brick.showImage(images.informationAccept)
    pickUp(position)
    dropOff()
})

```

## Step 13 - Adaptation and calibration

PXT adaptation: large motor B is the elbow, large motor C is the base, and medium motor A is the gripper. Color sensor S3 homes the elbow at reflected-light 30; touch sensor S1 homes the base. Encoder target multipliers are 5 (elbow) and 3 (base); homing guards are 6 s and 8 s. Calibrate sensor threshold, direction/inversion, stop behavior, gear ratios, and gripper stall limit with the built arm before running.

## Step 14 - Test and improve

Download only after checking the complete program. Use your planned test cases, keep starting conditions consistent, and record each result. Change one setting or design feature at a time and repeat the same tests. Stop and correct the indicated sensor, motor, or mechanism fault before continuing.

## Step 15 - Communicate your results

Present your design, test table, and evidence. Explain which requirements it meets consistently, where it fails, and what changed after testing.

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Make a Pick and Place Robot](https://education.lego.com/en-us/lessons/ev3-cim/make-a-pick-and-place-robot/).
