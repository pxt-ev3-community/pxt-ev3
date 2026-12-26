# Make a Factory Conveyor

## Step 1 - Design brief @unplugged

Design a robotic system that moves a ball along a path with a 90-degree turn, using at least one motor and one sensor. Set measurable criteria for success and constraints for your design. Record an initial sketch and explain why it could meet the brief.

**Duration:** 120+ min. · **Level:** Intermediate · **Grades:** 9–12 (ages 14–18)

![Make a Factory Conveyor](/static/lessons/cim/make-a-factory-conveyor/cover.jpg)

## Step 2 - Watch the lesson video @unplugged

[![Watch the official Make a Factory Conveyor video](/static/lessons/cim/make-a-factory-conveyor/video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=50473528&showDescriptions=0&source=embed&token=6974b4c6e20851322041b255c3a77682)

[Open the official LEGO® Education lesson page](https://education.lego.com/en-us/lessons/ev3-cim/make-a-factory-conveyor/)

## Step 3 - Build a prototype @unplugged

Build the official [Ball Conveyor model instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt3aac838596753e08/5ec69dc2a8bb8c02ad274fa1/ball-conveyor-bi.pdf?locale=en-us). Use the model to explore a solution, then sketch at least one alternative mechanism that could meet the design brief.

## Step 4 - Plan a repeatable test

Define the start position, object, route, target, and what you will measure. Prepare a results table for at least three trials. Keep the conditions consistent so you can compare results.

## Step 5 - Build and compare prototypes

Build two versions of the mechanism or layout. Note what each version does well and where it fails. Compare them against your criteria and choose one to refine. Use the simulator on the left to inspect the available model and explore its movement; note which parts of your physical design it represents.

## Step 6 - Record baseline results

Run your chosen prototype at least three times without changing the setup. Record the outcome and the point of failure for each trial. Compare actual results with the intended result.

## Step 7 - Home the belt and handle a fault

Set belt motor A direction and use ``||motors:set brake||``. Seek the mechanical stop with ``||motors:pause until motor stalled||`` and a 3.5 s guard, then use ``||motors:clear motor counters||``. A timeout stops the belt and displays the check message.

```blocks
function conveyorFault(message: string) {
    motors.largeA.setBrake(true)
    motors.largeA.stop()
    brick.setStatusLight(StatusLight.RedFlash)
    brick.printString(message, 1)
    while (true) {
        pause(1000)
    }
}

function homeBelt() {
    motors.largeA.setInverted(true)
    motors.largeA.setBrake(true)
    motors.largeA.setRegulated(false)
    control.timer1.reset()
    motors.largeA.run(-25)
    motors.largeA.pauseUntilStalled(3500)
    motors.largeA.stop()
    if (control.timer1.millis() >= 3500) {
        conveyorFault("CHECK BELT A")
    }
    motors.largeA.clearCounts()
    motors.largeA.setRegulated(true)
}
```

## Step 8 - Lift the ball and confirm arrival

Use ``||motors:run||`` to move the belt toward the catch and check ``||sensors:touch is pressed||`` on S4. Stop with a fault message if the catch is not detected within eight seconds.

The hint includes earlier blocks for reference. Add only the new definitions at the end.

```blocks
function conveyorFault(message: string) {
    motors.largeA.setBrake(true)
    motors.largeA.stop()
    brick.setStatusLight(StatusLight.RedFlash)
    brick.printString(message, 1)
    while (true) {
        pause(1000)
    }
}

function liftBall() {
    motors.largeA.setBrake(false)
    motors.largeA.setPauseOnRun(false)
    let travel = 450 - motors.largeA.angle()
    if (travel != 0) {
        motors.largeA.run(25, travel, MoveUnit.Degrees)
    }
    control.timer1.reset()
    while (!sensors.touch4.isPressed() && control.timer1.millis() < 8000) {
        pause(10)
    }
    if (!sensors.touch4.isPressed()) {
        conveyorFault("CHECK CATCH S4")
    }
}
```

## Step 9 - Move the catch and choose a route

Use ``||logic:if then else||`` to select one of two catch positions or an error indication. Motor D returns the catch to center after each transfer using ``||motors:run||``. The red light and ratchet sound signal an error; they do not move the ball to a third location.

```blocks
function moveCatch(target: number) {
    let travel = target - motors.mediumD.angle()
    if (travel != 0) {
        motors.mediumD.run(27, travel, MoveUnit.Degrees)
    }
}

function routeBall() {
    let route = randint(-1, 1)
    if (route == 1) {
        brick.setStatusLight(StatusLight.Green)
        motors.mediumD.setBrake(false)
        moveCatch(-20)
        pause(1000)
        motors.mediumD.setBrake(true)
        moveCatch(0)
    } else if (route == 0) {
        brick.setStatusLight(StatusLight.Orange)
        motors.mediumD.setBrake(false)
        moveCatch(20)
        pause(1000)
        motors.mediumD.setBrake(true)
        moveCatch(0)
    } else {
        brick.setStatusLight(StatusLight.Red)
        music.playSoundEffectUntilDone(sounds.mechanicalRatchet)
        pause(1000)
    }
}
```

## Step 10 - Run the conveyor cycle

Wait for a reflected-light reading from ``||sensors:color sensor light||`` on S3, pause for the ball to settle, lift and route it, then return the belt to its starting encoder position. After an error signal, wait until the belt and catch are stationary; remove the remaining ball by hand and make sure touch sensor S4 is released before presenting a new ball.

Add the startup and cycle blocks shown in the full program in the next step. Keep the functions you already built.

## Step 11 - Check your full program

Compare your assembled blocks with the complete program below before downloading or testing. Confirm the ports, startup and homing sequence, movement targets, sensor conditions, and fault handling.

```blocks
function conveyorFault(message: string) {
    motors.largeA.setBrake(true)
    motors.largeA.stop()
    brick.setStatusLight(StatusLight.RedFlash)
    brick.printString(message, 1)
    while (true) {
        pause(1000)
    }
}

function homeBelt() {
    motors.largeA.setInverted(true)
    motors.largeA.setBrake(true)
    motors.largeA.setRegulated(false)
    control.timer1.reset()
    motors.largeA.run(-25)
    motors.largeA.pauseUntilStalled(3500)
    motors.largeA.stop()
    if (control.timer1.millis() >= 3500) {
        conveyorFault("CHECK BELT A")
    }
    motors.largeA.clearCounts()
    motors.largeA.setRegulated(true)
}

function moveCatch(target: number) {
    let travel = target - motors.mediumD.angle()
    if (travel != 0) {
        motors.mediumD.run(27, travel, MoveUnit.Degrees)
    }
}

function liftBall() {
    motors.largeA.setBrake(false)
    motors.largeA.setPauseOnRun(false)
    let travel = 450 - motors.largeA.angle()
    if (travel != 0) {
        motors.largeA.run(25, travel, MoveUnit.Degrees)
    }
    control.timer1.reset()
    while (!sensors.touch4.isPressed() && control.timer1.millis() < 8000) {
        pause(10)
    }
    if (!sensors.touch4.isPressed()) {
        conveyorFault("CHECK CATCH S4")
    }
}

function routeBall() {
    let route = randint(-1, 1)
    if (route == 1) {
        brick.setStatusLight(StatusLight.Green)
        motors.mediumD.setBrake(false)
        moveCatch(-20)
        pause(1000)
        motors.mediumD.setBrake(true)
        moveCatch(0)
    } else if (route == 0) {
        brick.setStatusLight(StatusLight.Orange)
        motors.mediumD.setBrake(false)
        moveCatch(20)
        pause(1000)
        motors.mediumD.setBrake(true)
        moveCatch(0)
    } else {
        brick.setStatusLight(StatusLight.Red)
        music.playSoundEffectUntilDone(sounds.mechanicalRatchet)
        pause(1000)
    }
}

homeBelt()
motors.mediumD.clearCounts()

forever(function () {
    while (sensors.color3.light(LightIntensityMode.Reflected) < 5) {
        pause(10)
    }
    pause(500)
    liftBall()
    routeBall()
    motors.largeA.setPauseOnRun(true)
    let travel = 0 - motors.largeA.angle()
    if (travel != 0) {
        motors.largeA.run(25, travel, MoveUnit.Degrees)
    }
})

```

## Step 12 - Adaptation and calibration

PXT adaptation: large motor A drives and homes the belt; medium motor D moves the catch; color sensor S3 starts a cycle at reflected-light value 5; touch sensor S4 confirms the catch. Belt speed is 25%, catch speed 27%, and positions use encoder degrees. Belt homing has a 3.5 s guard and catch detection an 8 s guard. Check belt direction, mechanical stop, touch-switch placement, and reflected-light threshold under the actual build.

## Step 13 - Test and improve

Download only after checking the complete program. Use your planned test cases, keep starting conditions consistent, and record each result. Change one setting or design feature at a time and repeat the same tests. Stop and correct the indicated sensor, motor, or mechanism fault before continuing.

## Step 14 - Communicate your results

Present your design, test table, and evidence. Explain which requirements it meets consistently, where it fails, and what changed after testing.

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Make a Factory Conveyor](https://education.lego.com/en-us/lessons/ev3-cim/make-a-factory-conveyor/).
