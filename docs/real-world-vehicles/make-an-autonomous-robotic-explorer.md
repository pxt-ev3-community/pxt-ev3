# Make an Autonomous Robotic Explorer

## Step 1 - Design brief @unplugged

Design and build a robotic explorer that follows a path and communicates its position at least twice. Define a route, checkpoints, a successful position report, and repeatable test criteria.

**Duration:** 120+ min. · **Level:** Intermediate · **Grades:** 9–12 (ages 14–18)

## Step 2 - Official lesson overview @unplugged

<a href="https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/make-an-autonomous-robotics-explorer/" target="_blank" rel="noopener"><img src="/static/real-world-vehicles/make-an-autonomous-robotic-explorer/cover.jpg" alt="Official LEGO Education lesson illustration" /></a>

[Open the official lesson](https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/make-an-autonomous-robotics-explorer/)

LEGO does not provide an intro video on this lesson page, so this step links to its official illustration and lesson.

## Step 3 - Build and mark a route @unplugged

Build a two-wheel base with large motors B (left) and C (right), and place one color sensor over the left edge of a black line on a white surface. The adapted example uses sensor S3. Add short blue and green station markers across the sensor path and a red finish marker. Confirm the sensor can distinguish all surfaces at its operating height.

## Step 4 - Plan position reports

Decide what the explorer will report at each station and how it will avoid counting the same station twice. Set criteria for following the line, reporting two distinct stations, reaching the red finish, and stopping on timeout.

## Step 5 - Program the adapted educational example

The official lesson's Coding Tips section is empty and LEGO does not publish a finished program for this challenge. The following program is an **adapted educational example**, not a LEGO program. Its ports, colors, speed, left-edge following logic, 45-second timer, and on-brick station messages are choices from the adaptation. It reports discrete station labels on the EV3 display; it does not transmit coordinates or remote position data.

### Adapted educational example — report two stations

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

## Step 6 - Test and improve

Test blue → green → red, then blue → blue → red. Confirm the station totals are two and one respectively. Test timeout without red finish. Adjust line-following speed only after measuring the assembled model.

## Step 7 - Check your full program

Before download, check motors B/C, color sensor S3, marker colors, line placement, timer, station flags, stop behavior, and status-light outcomes. Then test each route on the assembled model.

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Make an Autonomous Robotic Explorer](https://education.lego.com/en-us/lessons/ev3-real-world-vehicles/make-an-autonomous-robotics-explorer/).