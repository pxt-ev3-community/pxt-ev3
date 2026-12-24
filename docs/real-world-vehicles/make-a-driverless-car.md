# Make a Driverless Car

## Step 1 - Design brief @unplugged

Design an autonomous vehicle that follows user-defined driving commands. Map a route with a start, destination, and turns. Define how the commands are recorded and how you will measure a successful run.

**Duration:** 120+ min. · **Level:** Intermediate · **Grades:** 9–12 (ages 14–18)

## Step 2 - Official lesson overview @unplugged

<a href="https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/make-a-driverless-car/" target="_blank" rel="noopener"><img src="/static/real-world-vehicles/make-a-driverless-car/cover.jpg" alt="Official LEGO Education lesson illustration" /></a>

[Open the official lesson](https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/make-a-driverless-car/)

LEGO does not provide an intro video on this lesson page, so this step links to its official illustration and lesson.

## Step 3 - Build the vehicle @unplugged

Build the Robot Educator Driving Base with the official [EV3 Rem Driving Base instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt9f9dcd28e9d1d525/5ec662896b4f987c36ce2048/ev3-rem-driving-base.pdf?locale=en-us). Use large motors B (left) and C (right), and keep the EV3 Brick direction buttons accessible. The programs use Left=1, Right=3, Up=4, and Down=5; the center button does not move the vehicle.

## Step 4 - Record and replay a route

Begin with one command, then compare the five-command and three-command SatNav versions. Use distinct directions in the test route. Wait for each button to be released before recording another command so a held button counts only once.

## Step 5 - Program the verified adaptations

The Lab versions follow the official one-action, five-action, and SatNav My Block samples. Lab turns use ±48 steering; the PXT adaptations use ±96 to account for PXT's wider steering range. Lab versions keep the specified rotations. The MicroPython-derived versions use timed movements and separate calibrations; they are not interchangeable with the Lab versions. PXT's timed steering does not measure actual distance or chassis angle.

### EV3 Lab adaptation — Record one action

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

### EV3 Lab adaptation — Record five actions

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

### EV3 Lab adaptation — SatNav My Block, three actions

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

### MicroPython adaptation — One action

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

### MicroPython adaptation — Five actions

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

## Step 6 - Test and improve

Run the same route several times. For Lab variants, verify turn and straight-run rotations. For MicroPython adaptations, check a 90-degree turn and an approximately 30 cm straight run, then recalibrate speed and duration on the assembled base. Try one, three, and five recorded actions and confirm order.

## Step 7 - Check your full program

Before download, check button priority, release detection, array length, motor ports B/C, braking, sounds, pauses, rotation or time units, and the route test table. Then download and test the selected version on the EV3 model.

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Make a Driverless Car](https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/make-a-driverless-car/).