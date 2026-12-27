# Make a Sorting Machine

## Step 1 - Design brief @unplugged

Design a machine that identifies at least three colors of LEGO® elements and sorts them into separate locations. Set measurable criteria for success and constraints for your design. Record an initial sketch and explain why it could meet the brief.

**Duration:** 120+ min. · **Level:** Intermediate · **Grades:** 9–12 (ages 14–18)

![Make a Sorting Machine](/static/lessons/cim/make-a-sorting-machine/cover.jpg)

## Step 2 - Watch the lesson video @unplugged

[![Watch the official Make a Sorting Machine video](/static/lessons/cim/make-a-sorting-machine/video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=50473354&showDescriptions=0&source=embed&token=6f1e8723207b8915996004293704c363)

[Open the official LEGO® Education lesson page](https://education.lego.com/en-us/lessons/ev3-cim/make-a-sorting-machine/)

## Step 3 - Build a prototype @unplugged

Build the official [EV3 Core Set Color Sorter model instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltc741f30fc9e451b5/5ec69f5bbda9fc0fb1cdc083/ev3-model-core-set-color-sorter.pdf?locale=en-us). Use the model to explore a solution, then sketch at least one alternative mechanism that could meet the design brief.

## Step 4 - Plan a repeatable test

Define the start position, object, route, target, and what you will measure. Prepare a results table for at least three trials. Keep the conditions consistent so you can compare results.

## Step 5 - Build and compare prototypes

Build two versions of the mechanism or layout. Note what each version does well and where it fails. Compare them against your criteria and choose one to refine. Use the simulator on the left to inspect the available model and explore its movement; note which parts of your physical design it represents.

## Step 6 - Record baseline results

Run your chosen prototype at least three times without changing the setup. Record the outcome and the point of failure for each trial. Compare actual results with the intended result.

## Step 7 - Home the feed and sorter

Find the feed mechanism stop with medium motor A using ``||motors:pause until motor stalled||``, then home the sorter with ``||sensors:touch is pressed||`` on S1 and large motor D. Timeouts display distinct setup faults.

```blocks
function sorterFault(message: string) {
    brick.setStatusLight(StatusLight.RedFlash)
    brick.printString(message, 1)
    while (true) {
        pause(1000)
    }
}

function homeSorter() {
    motors.mediumA.setBrake(false)
    motors.mediumA.setRegulated(false)
    control.timer1.reset()
    motors.mediumA.run(15)
    motors.mediumA.pauseUntilStalled(2500)
    motors.mediumA.stop()
    if (control.timer1.millis() >= 2500) {
        sorterFault("CHECK FEED A")
    }
    motors.mediumA.setRegulated(true)
    motors.mediumA.run(30, -180, MoveUnit.Degrees)

    motors.largeD.setBrake(false)
    control.timer1.reset()
    motors.largeD.run(-50)
    while (!sensors.touch1.isPressed() && control.timer1.millis() < 6000) {
        pause(10)
    }
    motors.largeD.stop()
    if (!sensors.touch1.isPressed()) {
        sorterFault("CHECK HOME S1")
    }
    pause(1000)
    motors.largeD.clearCounts()
}
```

## Step 8 - Initialize the color batch

Start with an empty batch to store recognized colors before the scan loop.

```blocks
let batch: number[] = []
```

## Step 9 - Scan a batch of colors

Read colors using ``||sensors:color sensor color||`` on S3 and save up to eight recognized items. Remove each scanned item from the sensor before placing it in the chute; the program waits until no recognized color is detected to avoid repeated reads. Check ``||brick:button is pressed||`` for Enter to end scanning early while the program is waiting for the next item. Enter does not skip the wait for the previous item to be removed.

The hint includes earlier blocks for reference. Add only the new definitions at the end.

```blocks
let batch: number[] = []

function isSortable(color: number) {
    return color == ColorSensorColor.Red || color == ColorSensorColor.Green || color == ColorSensorColor.Blue || color == ColorSensorColor.Yellow
}

function scanBatch() {
    batch = []
    let finished = false
    while (batch.length < 8 && !finished) {
        brick.clearScreen()
        brick.printString("SCAN ->", 1)
        brick.printNumber(batch.length, 2)
        let color = sensors.color3.color()
        while (!brick.buttonEnter.isPressed() && !isSortable(color)) {
            pause(10)
            color = sensors.color3.color()
        }
        if (brick.buttonEnter.isPressed()) {
            finished = true
        } else {
            music.playTone(1000, 100)
            batch.push(color)
            while (isSortable(sensors.color3.color())) {
                pause(10)
            }
            music.playTone(2000, 100)
            brick.showImage(images.informationBackward)
            pause(2000)
        }
    }
}
```

## Step 10 - Position the belt and eject items

Move the sorter to the supplied encoder target for each saved color, then use ``||motors:run||`` forward and back to eject the item.

The hint includes earlier blocks for reference. Add only the new definitions at the end.

```blocks
let batch: number[] = []

function moveBelt(target: number) {
    let travel = target - motors.largeD.angle()
    if (travel != 0) {
        motors.largeD.run(50, travel, MoveUnit.Degrees)
    }
}

function sortBatch() {
    music.playSoundEffectUntilDone(sounds.systemReady)
    brick.showImage(images.legoEv3)
    for (let color of batch) {
        pause(1000)
        if (color == ColorSensorColor.Blue) {
            music.playSoundEffectUntilDone(sounds.colorsBlue)
            moveBelt(10)
        } else if (color == ColorSensorColor.Green) {
            music.playSoundEffectUntilDone(sounds.colorsGreen)
            moveBelt(132)
        } else if (color == ColorSensorColor.Yellow) {
            music.playSoundEffectUntilDone(sounds.colorsYellow)
            moveBelt(360)
        } else {
            music.playSoundEffectUntilDone(sounds.colorsRed)
            moveBelt(530)
        }
        motors.mediumA.run(100, 90, MoveUnit.Degrees)
        motors.mediumA.run(100, -90, MoveUnit.Degrees)
    }
}
```

## Step 11 - Repeat the sorting cycle

Use ``||music:set volume||``, home the mechanisms, use ``||brick:clear screen||``, scan the batch, sort each item, and wait for Enter to be released before repeating.

Add the startup and cycle blocks shown in the full program in the next step. Keep the functions you already built.

## Step 12 - Check your full program

Compare your assembled blocks with the complete program below before downloading or testing. Confirm the ports, startup and homing sequence, movement targets, sensor conditions, and fault handling.

```blocks
let batch: number[] = []

function sorterFault(message: string) {
    brick.setStatusLight(StatusLight.RedFlash)
    brick.printString(message, 1)
    while (true) {
        pause(1000)
    }
}

function homeSorter() {
    motors.mediumA.setBrake(false)
    motors.mediumA.setRegulated(false)
    control.timer1.reset()
    motors.mediumA.run(15)
    motors.mediumA.pauseUntilStalled(2500)
    motors.mediumA.stop()
    if (control.timer1.millis() >= 2500) {
        sorterFault("CHECK FEED A")
    }
    motors.mediumA.setRegulated(true)
    motors.mediumA.run(30, -180, MoveUnit.Degrees)

    motors.largeD.setBrake(false)
    control.timer1.reset()
    motors.largeD.run(-50)
    while (!sensors.touch1.isPressed() && control.timer1.millis() < 6000) {
        pause(10)
    }
    motors.largeD.stop()
    if (!sensors.touch1.isPressed()) {
        sorterFault("CHECK HOME S1")
    }
    pause(1000)
    motors.largeD.clearCounts()
}

function isSortable(color: number) {
    return color == ColorSensorColor.Red || color == ColorSensorColor.Green || color == ColorSensorColor.Blue || color == ColorSensorColor.Yellow
}

function scanBatch() {
    batch = []
    let finished = false
    while (batch.length < 8 && !finished) {
        brick.clearScreen()
        brick.printString("SCAN ->", 1)
        brick.printNumber(batch.length, 2)
        let color = sensors.color3.color()
        while (!brick.buttonEnter.isPressed() && !isSortable(color)) {
            pause(10)
            color = sensors.color3.color()
        }
        if (brick.buttonEnter.isPressed()) {
            finished = true
        } else {
            music.playTone(1000, 100)
            batch.push(color)
            while (isSortable(sensors.color3.color())) {
                pause(10)
            }
            music.playTone(2000, 100)
            brick.showImage(images.informationBackward)
            pause(2000)
        }
    }
}

function moveBelt(target: number) {
    let travel = target - motors.largeD.angle()
    if (travel != 0) {
        motors.largeD.run(50, travel, MoveUnit.Degrees)
    }
}

function sortBatch() {
    music.playSoundEffectUntilDone(sounds.systemReady)
    brick.showImage(images.legoEv3)
    for (let color of batch) {
        pause(1000)
        if (color == ColorSensorColor.Blue) {
            music.playSoundEffectUntilDone(sounds.colorsBlue)
            moveBelt(10)
        } else if (color == ColorSensorColor.Green) {
            music.playSoundEffectUntilDone(sounds.colorsGreen)
            moveBelt(132)
        } else if (color == ColorSensorColor.Yellow) {
            music.playSoundEffectUntilDone(sounds.colorsYellow)
            moveBelt(360)
        } else {
            music.playSoundEffectUntilDone(sounds.colorsRed)
            moveBelt(530)
        }
        motors.mediumA.run(100, 90, MoveUnit.Degrees)
        motors.mediumA.run(100, -90, MoveUnit.Degrees)
    }
}

music.setVolume(100)
forever(function () {
    homeSorter()
    brick.clearScreen()
    scanBatch()
    sortBatch()
    while (brick.buttonEnter.isPressed()) {
        pause(10)
    }
})

```

## Step 13 - Adaptation and calibration

PXT adaptation: medium motor A feeds items and large motor D positions the sorting belt; touch sensor S1 is the home reference and color sensor S3 scans. The scan list accepts red, green, blue, and yellow and is limited to eight items; the design brief requires at least three colors. Belt targets are 10°, 132°, 360°, and 530° at 50%; feed strokes are ±90° at 100%. Calibrate color detection, home-switch position, feed stall behavior, and each destination against the physical sorter.

## Step 14 - Test and improve

Download only after checking the complete program. Use your planned test cases, keep starting conditions consistent, and record each result. Change one setting or design feature at a time and repeat the same tests. Stop and correct the indicated sensor, motor, or mechanism fault before continuing.

## Step 15 - Communicate your results

Present your design, test table, and evidence. Explain which requirements it meets consistently, where it fails, and what changed after testing.

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Make a Sorting Machine](https://education.lego.com/en-us/lessons/ev3-cim/make-a-sorting-machine/).
