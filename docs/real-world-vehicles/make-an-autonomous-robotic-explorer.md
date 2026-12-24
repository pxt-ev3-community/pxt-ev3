# Make an Autonomous Robotic Explorer

## Step 1 - Design brief @unplugged

Design and build a robotic explorer that follows a path and communicates its position at least twice. Define a route, checkpoints, a successful position report, and repeatable test criteria.

**Duration:** 120+ min. · **Level:** Intermediate · **Grades:** 9–12 (ages 14–18)

## Step 2 - Official lesson overview @unplugged

[![Open the illustrated LEGO Education lesson](/static/real-world-vehicles/make-an-autonomous-robotic-explorer/preview.jpg)](https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/make-an-autonomous-robotics-explorer/)

[Open the official lesson](https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/make-an-autonomous-robotics-explorer/)

Where could you mount a sensor so it can follow the edge of a line?

## Step 3 - Build and mark a route @unplugged

Build a two-wheel base with large motors B (left) and C (right), and place one color sensor over the left edge of a black line on a white surface. The adapted example uses sensor S3. Add short blue and green station markers across the sensor path and a red finish marker. Confirm the sensor can distinguish all surfaces at its operating height.

See the LEGO building ideas for the [motor and wheel](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/large%20motor%20and%20wheel-09beab731139029f937bddaf76f0e15d.pdf) and the [color sensor mount](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/color%20sensor_v1-16a7231bdc187cd88a8da120c68f58d5.pdf).

## Step 4 - Identify the surfaces

Use ``||sensors:color sensor color||`` with ``||brick:show number||`` in a ``||basic:forever||`` loop. Pass each marker under S3. Write down the readings for the line, background and three markers.

```blocks
forever(function () {
    brick.printNumber(sensors.color3.color(), 1)
    pause(100)
})
```

## Step 5 - Report one station

Replace the previous test. Add ``||loops:pause until||`` with ``||sensors:is color sensor detected||`` on S3 set to blue. Move the blue marker under S3 and check ``||brick:show string||`` before adding the drive logic.

```blocks
pauseUntil(() => sensors.color3.isColorDetected(ColorSensorColor.Blue))
brick.printString("BLUE STATION", 1)
```

## Step 6 - Explorer — report two stations

Replace the test blocks. This **adapted educational example** is a BrickCode solution to an open LEGO challenge. It follows the left edge and reports each station once on the display. Use ``||logic:if then else||`` to select the action for each surface, and ``||control:timer 1 reset||`` before starting the timer-limited run. It stops at red or after 45 seconds.

```blocks
let blueReported = false
let greenReported = false
let finished = false
let reports = 0

function announceStation(station: string) {
    motors.largeBC.stop()
    reports += 1
    brick.clearScreen()
    brick.printString(station, 1)
    brick.printNumber(reports, 2)
    pause(800)
}

function followLeftEdge(surface: number) {
    if (surface == ColorSensorColor.Black) {
        motors.largeBC.steer(-30, 20)
    } else if (surface == ColorSensorColor.Blue || surface == ColorSensorColor.Green) {
        motors.largeBC.steer(0, 15)
    } else {
        motors.largeBC.steer(30, 20)
    }
}

motors.largeBC.setBrake(true)
brick.printString("FOLLOW LEFT EDGE", 1)
control.timer1.reset()

while (!finished && control.timer1.millis() < 45000) {
    let surface = sensors.color3.color()
    if (surface == ColorSensorColor.Red) {
        finished = true
    } else if (surface == ColorSensorColor.Blue && !blueReported) {
        blueReported = true
        announceStation("BLUE STATION")
    } else if (surface == ColorSensorColor.Green && !greenReported) {
        greenReported = true
        announceStation("GREEN STATION")
    } else {
        followLeftEdge(surface)
    }
    pause(20)
}

motors.largeBC.stop()
brick.clearScreen()
if (finished && reports == 2) {
    brick.setStatusLight(StatusLight.Green)
    brick.printString("FINISH", 1)
} else if (finished) {
    brick.setStatusLight(StatusLight.Orange)
    brick.printString("MISSING STATION", 1)
} else {
    brick.setStatusLight(StatusLight.Red)
    brick.printString("TIMEOUT", 1)
}
brick.printNumber(reports, 2)
```

## Step 7 - Check your full program

Before download, check motors B/C, color sensor S3, marker colors, line placement, timer, station flags, stop behavior, and status-light outcomes. Then test each route on the assembled model.

Open the hint to compare your complete program with the adapted example from Step 6.

```blocks
let blueReported = false
let greenReported = false
let finished = false
let reports = 0

function announceStation(station: string) {
    motors.largeBC.stop()
    reports += 1
    brick.clearScreen()
    brick.printString(station, 1)
    brick.printNumber(reports, 2)
    pause(800)
}

function followLeftEdge(surface: number) {
    if (surface == ColorSensorColor.Black) {
        motors.largeBC.steer(-30, 20)
    } else if (surface == ColorSensorColor.Blue || surface == ColorSensorColor.Green) {
        motors.largeBC.steer(0, 15)
    } else {
        motors.largeBC.steer(30, 20)
    }
}

motors.largeBC.setBrake(true)
brick.printString("FOLLOW LEFT EDGE", 1)
control.timer1.reset()

while (!finished && control.timer1.millis() < 45000) {
    let surface = sensors.color3.color()
    if (surface == ColorSensorColor.Red) {
        finished = true
    } else if (surface == ColorSensorColor.Blue && !blueReported) {
        blueReported = true
        announceStation("BLUE STATION")
    } else if (surface == ColorSensorColor.Green && !greenReported) {
        greenReported = true
        announceStation("GREEN STATION")
    } else {
        followLeftEdge(surface)
    }
    pause(20)
}

motors.largeBC.stop()
brick.clearScreen()
if (finished && reports == 2) {
    brick.setStatusLight(StatusLight.Green)
    brick.printString("FINISH", 1)
} else if (finished) {
    brick.setStatusLight(StatusLight.Orange)
    brick.printString("MISSING STATION", 1)
} else {
    brick.setStatusLight(StatusLight.Red)
    brick.printString("TIMEOUT", 1)
}
brick.printNumber(reports, 2)
```

## Step 8 - Test and improve

Test blue → green → red, then blue → blue → red. Confirm the station totals are two and one respectively. Test timeout without red finish. Adjust line-following speed only after measuring the assembled model.

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Make an Autonomous Robotic Explorer](https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/make-an-autonomous-robotics-explorer/).
