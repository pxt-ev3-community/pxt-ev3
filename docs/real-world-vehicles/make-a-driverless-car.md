# Make a Driverless Car

## Step 1 - Design brief @unplugged

Design an autonomous vehicle that follows user-defined driving commands. Map a route with a start, destination, and turns. Define how the commands are recorded and how you will measure a successful run.

**Duration:** 120+ min. · **Level:** Intermediate · **Grades:** 9–12 (ages 14–18)

## Step 2 - Official lesson overview @unplugged

[![Open the illustrated LEGO Education lesson](/static/real-world-vehicles/make-a-driverless-car/preview.jpg)](https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/make-a-driverless-car/)

[Open the official lesson](https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/make-a-driverless-car/)

How would you describe your route using just four direction buttons?

## Step 3 - Build the vehicle @unplugged

Build the Robot Educator Driving Base with the official [EV3 Rem Driving Base instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt2e5749e65f653497/5ec662896b4f987c36ce2048/ev3-rem-driving-base.pdf?locale=en-us). Use large motors B (left) and C (right), and keep the EV3 Brick direction buttons accessible. The programs use Left=1, Right=3, Up=4, and Down=5; the center button does not move the vehicle.

## Step 4 - Record a button press

Use ``||brick:pause until button left pressed||`` and a second block set to **released**. Press and release Left, then check command 1 with ``||brick:show number||``.

```blocks
brick.buttonLeft.pauseUntil(ButtonEvent.Pressed)
brick.buttonLeft.pauseUntil(ButtonEvent.Released)
brick.printNumber(1, 1)
```

## Step 5 - Test one turn

Replace the previous test. Mark the starting direction. Use ``||motors:set brake||`` and ``||motors:steer motors||`` to run a single left turn on a clear floor and measure the angle.

```blocks
motors.largeBC.setBrake(true)
motors.largeBC.steer(-96, 50, 1, MoveUnit.Rotations)
```

## Step 6 - EV3 Lab — Record one action

Replace the test blocks. Try one version at a time. Use ``||brick:button is pressed||`` in ``||logic:if then else||`` to identify the direction. Press and release a direction. A straight command turns the wheels twice. For turns, Lab steering of ±48 maps to ±96 in BrickCode.

```blocks
function direction() {
    if (brick.buttonLeft.isPressed()) {
        return 1
    } else if (brick.buttonRight.isPressed()) {
        return 3
    } else if (brick.buttonUp.isPressed()) {
        return 4
    } else if (brick.buttonDown.isPressed()) {
        return 5
    }
    return 0
}

function waitForDirection() {
    let command = direction()
    while (command == 0) {
        pause(10)
        command = direction()
    }
    return command
}

function drive(command: number, straightRotations: number) {
    if (command == 1) {
        motors.largeBC.steer(-96, 50, 1, MoveUnit.Rotations)
    } else if (command == 3) {
        motors.largeBC.steer(96, 50, 1, MoveUnit.Rotations)
    } else if (command == 4) {
        motors.largeBC.steer(0, 50, straightRotations, MoveUnit.Rotations)
    } else if (command == 5) {
        motors.largeBC.steer(0, -50, straightRotations, MoveUnit.Rotations)
    }
}

motors.largeBC.setBrake(true)
let command = waitForDirection()
while (direction() != 0) {
    pause(10)
}
music.playSoundEffectUntilDone(sounds.systemClick)
pause(2000)
music.playSoundEffectUntilDone(sounds.communicationGo)
drive(command, 2)
music.playSoundEffectUntilDone(sounds.communicationGameOver)
```

## Step 7 - EV3 Lab — Record five actions

Save five directions in order with ``||arrays:add value to end||``. Each straight command now turns the wheels once.

```blocks
function direction() {
    if (brick.buttonLeft.isPressed()) {
        return 1
    } else if (brick.buttonRight.isPressed()) {
        return 3
    } else if (brick.buttonUp.isPressed()) {
        return 4
    } else if (brick.buttonDown.isPressed()) {
        return 5
    }
    return 0
}

function waitForDirection() {
    let command = direction()
    while (command == 0) {
        pause(10)
        command = direction()
    }
    return command
}

function drive(command: number, straightRotations: number) {
    if (command == 1) {
        motors.largeBC.steer(-96, 50, 1, MoveUnit.Rotations)
    } else if (command == 3) {
        motors.largeBC.steer(96, 50, 1, MoveUnit.Rotations)
    } else if (command == 4) {
        motors.largeBC.steer(0, 50, straightRotations, MoveUnit.Rotations)
    } else if (command == 5) {
        motors.largeBC.steer(0, -50, straightRotations, MoveUnit.Rotations)
    }
}

motors.largeBC.setBrake(true)
let commands: number[] = []
while (commands.length < 5) {
    let command = waitForDirection()
    while (direction() != 0) {
        pause(10)
    }
    commands.push(command)
    music.playSoundEffectUntilDone(sounds.systemClick)
}
pause(2000)
music.playSoundEffectUntilDone(sounds.communicationGo)
for (let command of commands) {
    drive(command, 1)
}
music.playSoundEffectUntilDone(sounds.communicationGameOver)
```

## Step 8 - EV3 Lab — SatNav My Block, three actions

Call the ``||functions:satNav||`` function with 3 to record and replay three directions.

```blocks
function direction() {
    if (brick.buttonLeft.isPressed()) {
        return 1
    } else if (brick.buttonRight.isPressed()) {
        return 3
    } else if (brick.buttonUp.isPressed()) {
        return 4
    } else if (brick.buttonDown.isPressed()) {
        return 5
    }
    return 0
}

function waitForDirection() {
    let command = direction()
    while (command == 0) {
        pause(10)
        command = direction()
    }
    return command
}

function drive(command: number, straightRotations: number) {
    if (command == 1) {
        motors.largeBC.steer(-96, 50, 1, MoveUnit.Rotations)
    } else if (command == 3) {
        motors.largeBC.steer(96, 50, 1, MoveUnit.Rotations)
    } else if (command == 4) {
        motors.largeBC.steer(0, 50, straightRotations, MoveUnit.Rotations)
    } else if (command == 5) {
        motors.largeBC.steer(0, -50, straightRotations, MoveUnit.Rotations)
    }
}

function satNav(commandCount: number) {
    let commands: number[] = []
    while (commands.length < commandCount) {
        let command = waitForDirection()
        while (direction() != 0) {
            pause(10)
        }
        commands.push(command)
        music.playSoundEffectUntilDone(sounds.systemClick)
    }
    pause(2000)
    music.playSoundEffectUntilDone(sounds.communicationGo)
    for (let command of commands) {
        drive(command, 1)
    }
    music.playSoundEffectUntilDone(sounds.communicationGameOver)
}

motors.largeBC.setBrake(true)
satNav(3)
```

## Step 9 - MicroPython — One action

The MicroPython adaptations use time instead of wheel rotations. In ``||motors:steer motors||``, expand **(+)** and select milliseconds. Try a one-second turn or a three-second straight run. Measure the result before adjusting the speed.

```blocks
function direction() {
    if (brick.buttonLeft.isPressed()) {
        return 1
    } else if (brick.buttonRight.isPressed()) {
        return 3
    } else if (brick.buttonUp.isPressed()) {
        return 4
    } else if (brick.buttonDown.isPressed()) {
        return 5
    }
    return 0
}

function waitForDirection() {
    let command = direction()
    while (command == 0) {
        pause(10)
        command = direction()
    }
    return command
}

function drive(command: number) {
    if (command == 1) {
        motors.largeBC.steer(-96, 39, 1000, MoveUnit.MilliSeconds)
    } else if (command == 3) {
        motors.largeBC.steer(96, 39, 1000, MoveUnit.MilliSeconds)
    } else if (command == 4) {
        motors.largeBC.steer(0, 20, 3000, MoveUnit.MilliSeconds)
    } else if (command == 5) {
        motors.largeBC.steer(0, -20, 3000, MoveUnit.MilliSeconds)
    }
}

motors.largeBC.setBrake(false)
let command = waitForDirection()
music.playSoundEffectUntilDone(sounds.systemClick)
pause(2000)
music.playSoundEffectUntilDone(sounds.communicationGo)
pause(1000)
drive(command)
music.playSoundEffectUntilDone(sounds.communicationGameOver)
pause(2000)
```

## Step 10 - MicroPython — Five actions

Record five directions in the array with ``||arrays:add value to end||`` and replay them using timed movements.

```blocks
function direction() {
    if (brick.buttonLeft.isPressed()) {
        return 1
    } else if (brick.buttonRight.isPressed()) {
        return 3
    } else if (brick.buttonUp.isPressed()) {
        return 4
    } else if (brick.buttonDown.isPressed()) {
        return 5
    }
    return 0
}

function waitForDirection() {
    let command = direction()
    while (command == 0) {
        pause(10)
        command = direction()
    }
    return command
}

function drive(command: number) {
    if (command == 1) {
        motors.largeBC.steer(-96, 39, 1000, MoveUnit.MilliSeconds)
    } else if (command == 3) {
        motors.largeBC.steer(96, 39, 1000, MoveUnit.MilliSeconds)
    } else if (command == 4) {
        motors.largeBC.steer(0, 20, 3000, MoveUnit.MilliSeconds)
    } else if (command == 5) {
        motors.largeBC.steer(0, -20, 3000, MoveUnit.MilliSeconds)
    }
}

motors.largeBC.setBrake(false)
let commands: number[] = []
while (commands.length < 5) {
    let command = waitForDirection()
    commands.push(command)
    music.playSoundEffectUntilDone(sounds.systemClick)
    while (direction() != 0) {
        pause(10)
    }
}
pause(2000)
music.playSoundEffectUntilDone(sounds.communicationGo)
pause(1000)
for (let command of commands) {
    drive(command)
}
music.playSoundEffectUntilDone(sounds.communicationGameOver)
pause(2000)
```

## Step 11 - Check your full program

Before download, check button priority, release detection, array length, motor ports B/C, braking, sounds, pauses, rotation or time units, and the route test table. Then download and test the selected version on the EV3 model.

The hint shows the final MicroPython five-action version. For the other versions, use their complete programs in Steps 6-9.

```blocks
function direction() {
    if (brick.buttonLeft.isPressed()) {
        return 1
    } else if (brick.buttonRight.isPressed()) {
        return 3
    } else if (brick.buttonUp.isPressed()) {
        return 4
    } else if (brick.buttonDown.isPressed()) {
        return 5
    }
    return 0
}

function waitForDirection() {
    let command = direction()
    while (command == 0) {
        pause(10)
        command = direction()
    }
    return command
}

function drive(command: number) {
    if (command == 1) {
        motors.largeBC.steer(-96, 39, 1000, MoveUnit.MilliSeconds)
    } else if (command == 3) {
        motors.largeBC.steer(96, 39, 1000, MoveUnit.MilliSeconds)
    } else if (command == 4) {
        motors.largeBC.steer(0, 20, 3000, MoveUnit.MilliSeconds)
    } else if (command == 5) {
        motors.largeBC.steer(0, -20, 3000, MoveUnit.MilliSeconds)
    }
}

motors.largeBC.setBrake(false)
let commands: number[] = []
while (commands.length < 5) {
    let command = waitForDirection()
    commands.push(command)
    music.playSoundEffectUntilDone(sounds.systemClick)
    while (direction() != 0) {
        pause(10)
    }
}
pause(2000)
music.playSoundEffectUntilDone(sounds.communicationGo)
pause(1000)
for (let command of commands) {
    drive(command)
}
music.playSoundEffectUntilDone(sounds.communicationGameOver)
pause(2000)
```

## Step 12 - Test and improve

Run the same route several times. For Lab variants, verify turn and straight-run rotations. For MicroPython adaptations, check a 90-degree turn and an approximately 30 cm straight run, then recalibrate speed and duration on the assembled base. Try one, three, and five recorded actions and confirm order.

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Make a Driverless Car](https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/make-a-driverless-car/).
