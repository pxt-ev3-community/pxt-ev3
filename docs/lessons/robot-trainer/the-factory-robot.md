# The Factory Robot

### @explicitHints true

## Step 1 - Your challenge @unplugged

Design two attachments or combine earlier designs. How close can you get to the center of the target and then to the charger without touching it?

**Duration:** 90-120 min. · **Level:** Intermediate · **Grades:** 6-8 (ages 11-14)

![The Factory Robot](/static/lessons/robot-trainer/the-factory-robot/cover.jpg)

## Step 2 - Lay out the factory floor @unplugged

[![Factory path with measurements](/static/lessons/robot-trainer/the-factory-robot/path.png)](https://education.lego.com/en-us/lessons/ev3-robot-trainer/6-the-factory-robot/)

Use black tape, a measuring tape and a marker to recreate the [factory path](https://education.lego.com/en-us/lessons/ev3-robot-trainer/6-the-factory-robot/). Mark the target circle and put a large object at the charging station.

## Step 3 - Build the robot

Build the [Driving Base](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltdb0d9e7188f73df5/5ec7bfb29b2ffb61d5c8091a/ev3-rem-driving-base.pdf) with the left motor on **B** and the right motor on **C**. Build the [Cuboid](https://education.lego.com/v3/assets/blt293eea581807678a/blte4254820c190a5cb/5ec7bfe8bda9fc0fb1cde3fd/ev3-cuboid.pdf). For the sample solution combine the [Medium Motor](https://education.lego.com/v3/assets/blt293eea581807678a/blt5c3aa94ebe1a56ac/5ec7c08df1de13036f79abf7/ev3-medium-motor-driving-base.pdf) (**A**), [Gyro Sensor](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt51ab0df04cfb5661/5ec7c14c1df2000f9ba978ef/ev3-gyro-sensor-driving-base.pdf) (**2**), [Color Sensor Down](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltf0abfd3aebba904b/5ec7c0f300455b25665ae803/ev3-rem-color-sensor-down-driving-base.pdf) (**3**) and [Ultrasonic Sensor](https://education.lego.com/v3/assets/blt293eea581807678a/bltedef29b6f889ec04/5ec7bfe42de1237ddb71fd6a/ev3-ultrasonic-sensor-driving-base.pdf) (**4**). Keep the gyro still during startup.

## Step 4 - Pick up the load

Create a ``||functions:grabCuboid||`` function. Approach slowly until the ``||sensors:ultrasonic distance||`` drops below 3.8 cm, stop and lower the arm by 100°. The EV3 reading is in whole cm.

#### ~ tutorialhint

```blocks
function grabCuboid() {
    motors.largeBC.run(20)
    while (sensors.ultrasonic4.distance() >= 3.8) {
        pause(10)
    }
    motors.largeBC.stop()
    motors.mediumA.run(-30, 100, MoveUnit.Degrees)
}
```

## Step 5 - Aim for the center

Create a ``||functions:dropOff||`` function. Drive 4.8 rotations, turn past 43° at low speed using the ``||sensors:gyro angle||`` and travel 2.8 rotations before lifting the arm. Use the same starting mark each time.

#### ~ tutorialhint

```blocks
function dropOff() {
    motors.largeBC.run(40, 4.8, MoveUnit.Rotations)
    sensors.gyro2.reset()
    motors.largeBC.steer(200, 10)
    while (Math.abs(sensors.gyro2.angle()) <= 43) {
        pause(10)
    }
    motors.largeBC.stop()
    motors.largeBC.run(40, 2.8, MoveUnit.Rotations)
    motors.mediumA.run(30, 100, MoveUnit.Degrees)
}
```

## Step 6 - Locate the edge

Create a ``||functions:findLine||`` function. Reverse in an arc until the angle changes by more than 45°. Pivot onto black, then reverse slowly until the ``||sensors:color sensor reflected light||`` rises above 50%.

#### ~ tutorialhint

```blocks
function findLine() {
    sensors.gyro2.reset()
    motors.largeBC.steer(-40, -70)
    while (Math.abs(sensors.gyro2.angle()) <= 45) {
        pause(10)
    }
    motors.largeBC.stop()
    motors.largeBC.steer(100, 40)
    while (sensors.color3.light(LightIntensityMode.Reflected) >= 50) {
        pause(10)
    }
    motors.largeBC.steer(60, -10)
    while (sensors.color3.light(LightIntensityMode.Reflected) <= 50) {
        pause(10)
    }
    motors.largeBC.stop()
}
```

## Step 7 - Approach the charger

Create a ``||functions:followLine||`` function. Use the difference from 50% in ``||motors:steer motors||``. Double the Classroom correction for BrickCode. Stop below 6 cm.

#### ~ tutorialhint

```blocks
function followLine() {
    while (sensors.ultrasonic4.distance() >= 6) {
        motors.largeBC.steer(2 * (50 - sensors.color3.light(LightIntensityMode.Reflected)), 25)
        pause(10)
    }
    motors.largeBC.stop()
}
```

## Step 8 - Check your full program

Put the four calls in order in ``||basic:on start||``. Keep the function definitions separate.

#### ~ tutorialhint

```blocks
function grabCuboid() {
    motors.largeBC.run(20)
    while (sensors.ultrasonic4.distance() >= 3.8) {
        pause(10)
    }
    motors.largeBC.stop()
    motors.mediumA.run(-30, 100, MoveUnit.Degrees)
}
function dropOff() {
    motors.largeBC.run(40, 4.8, MoveUnit.Rotations)
    sensors.gyro2.reset()
    motors.largeBC.steer(200, 10)
    while (Math.abs(sensors.gyro2.angle()) <= 43) {
        pause(10)
    }
    motors.largeBC.stop()
    motors.largeBC.run(40, 2.8, MoveUnit.Rotations)
    motors.mediumA.run(30, 100, MoveUnit.Degrees)
}
function findLine() {
    sensors.gyro2.reset()
    motors.largeBC.steer(-40, -70)
    while (Math.abs(sensors.gyro2.angle()) <= 45) {
        pause(10)
    }
    motors.largeBC.stop()
    motors.largeBC.steer(100, 40)
    while (sensors.color3.light(LightIntensityMode.Reflected) >= 50) {
        pause(10)
    }
    motors.largeBC.steer(60, -10)
    while (sensors.color3.light(LightIntensityMode.Reflected) <= 50) {
        pause(10)
    }
    motors.largeBC.stop()
}
function followLine() {
    while (sensors.ultrasonic4.distance() >= 6) {
        motors.largeBC.steer(2 * (50 - sensors.color3.light(LightIntensityMode.Reflected)), 25)
        pause(10)
    }
    motors.largeBC.stop()
}
grabCuboid()
dropOff()
findLine()
followLine()
```

## Step 9 - Download and test

**Download** to the EV3 Brick. Test the first two calls alone first. Measure how far the Cuboid lands from the center. Then run all four calls and measure the gap at the charger. Change one value at a time.

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [The Factory Robot](https://education.lego.com/en-us/lessons/ev3-robot-trainer/6-the-factory-robot/).
