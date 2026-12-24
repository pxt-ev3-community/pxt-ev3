# Shifting Gears

## Step 1 - Mission briefing @unplugged

How does a gear train change how fast a vehicle moves? Compare gear arrangements by driving the same motor rotation each time, then measure the vehicle travel and calculate its speed. Keep the start position and course consistent.

**Duration:** 45–90 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

## Step 2 - Explore the lesson example @unplugged

[![Vehicle gearbox](/static/engineering-lab/shifting-gears/preview.jpg)](https://education.lego.com/en-us/lessons/ev3-engineering-lab/3-shifting-gears/)

Open the [Shifting Gears lesson](https://education.lego.com/en-us/lessons/ev3-engineering-lab/3-shifting-gears/) to study the classroom program and gear-train examples. No video is provided for this lesson.

## Step 3 - Build the model

Build the Geared Vehicle using the [official instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blta07b9100589b8cd5/5fe32afaed4a5c0f8defef4e/en-gb_7d5bdfa8-82f9-48a8-b609-fe69d1c8b4ff.pdf?locale=en-us). Connect the **large motor to A** and the ultrasonic sensor to **port 4**. Set the sensor square to a wall, at least 10 cm away, with the vehicle pointed away from it. Use a flat course.
## Step 4 - Wait for the operator

Use ``||brick:show string||`` to show a prompt. Add ``||brick:pause until enter pressed||``, then another button wait for its release. Use ``||motors:reset motor||`` to reset the motor A encoder and clear the display to begin a clean trial.

```blocks
motors.largeA.setBrake(true)
brick.printString("Press Enter", 1)
forever(() => {
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.buttonEnter.pauseUntil(ButtonEvent.Released)
    motors.largeA.reset()
    brick.clearScreen()
})
```
## Step 5 - Measure the drive

Use ``||control:timer 1 reset||``, then ``||sensors:ultrasonic distance||`` to read the starting distance in centimetres. Use ``||motors:run||`` to drive motor A one rotation at −25%, then read elapsed seconds and the new sensor distance.

```blocks
motors.largeA.setBrake(true)
brick.printString("Press Enter", 1)
forever(() => {
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.buttonEnter.pauseUntil(ButtonEvent.Released)
    motors.largeA.reset()
    brick.clearScreen()
    control.timer1.reset()
    let initialCm = sensors.ultrasonic4.distance()
    motors.largeA.run(-25, 1, MoveUnit.Rotations)
    let elapsedSeconds = control.timer1.seconds()
    let distanceCm = sensors.ultrasonic4.distance() - initialCm
})
```
## Step 6 - Calculate and display the results

Subtract initial from final distance. Convert centimetres to metres and divide by elapsed seconds for vehicle speed. Read ``||motors:motor angle||``, convert the encoder reading to turns and divide by seconds for motor revolutions per second; use ``||brick:show value||`` to display distance, speed and motor rev/s.

```blocks
motors.largeA.setBrake(true)
brick.printString("Press Enter", 1)
forever(() => {
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.buttonEnter.pauseUntil(ButtonEvent.Released)
    motors.largeA.reset()
    brick.clearScreen()
    control.timer1.reset()
    let initialCm = sensors.ultrasonic4.distance()
    motors.largeA.run(-25, 1, MoveUnit.Rotations)
    let elapsedSeconds = control.timer1.seconds()
    let distanceCm = sensors.ultrasonic4.distance() - initialCm
    let velocity = distanceCm / 100 / elapsedSeconds
    let motorRps = motors.largeA.angle() / -360 / elapsedSeconds
    brick.printValue("Distance cm", distanceCm, 1)
    brick.printValue("Speed m/s", velocity, 2)
    brick.printValue("Motor rev/s", motorRps, 3)
})
```
## Step 7 - Check your full program

Check that each Enter press runs one trial: reset, sample the sensor, drive one rotation, calculate and display all three results. Confirm the sensor faces the wall while the vehicle drives away.

```blocks
motors.largeA.setBrake(true)
brick.printString("Press Enter", 1)
forever(() => {
    brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
    brick.buttonEnter.pauseUntil(ButtonEvent.Released)
    motors.largeA.reset()
    brick.clearScreen()
    control.timer1.reset()
    let initialCm = sensors.ultrasonic4.distance()
    motors.largeA.run(-25, 1, MoveUnit.Rotations)
    let elapsedSeconds = control.timer1.seconds()
    let distanceCm = sensors.ultrasonic4.distance() - initialCm
    let velocity = distanceCm / 100 / elapsedSeconds
    let motorRps = motors.largeA.angle() / -360 / elapsedSeconds
    brick.printValue("Distance cm", distanceCm, 1)
    brick.printValue("Speed m/s", velocity, 2)
    brick.printValue("Motor rev/s", motorRps, 3)
})
```
## Step 8 - Download and test

Download and repeat three runs for each gear train. Start from the same marked position and keep the sensor perpendicular to the wall. Record distance, elapsed time, vehicle speed and motor rev/s. If the vehicle drives toward the wall or readings are out of range, correct orientation before recording.

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Shifting Gears](https://education.lego.com/en-us/lessons/ev3-engineering-lab/3-shifting-gears/).
