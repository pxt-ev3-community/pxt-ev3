# Objects and Obstacles

### @explicitHints true

## Step 1 - Your challenge @unplugged

Can a warning get louder and faster as a box gets closer?

**Duration:** 45-90 min. · **Level:** Beginner · **Grades:** 6-8 (ages 11-14)

![Objects and Obstacles](/static/lessons/robot-trainer/objects-and-obstacles/cover.jpg)

## Step 2 - Watch the lesson video @unplugged

[![Watch Objects and Obstacles](/static/lessons/robot-trainer/objects-and-obstacles/video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=4b1f8248a6c5647255fcc3bf32276e76&source=embed&photo%5fid=55847235&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?token=4b1f8248a6c5647255fcc3bf32276e76&source=embed&photo%5fid=55847235&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Step 3 - Build the robot

Build the [Driving Base](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltdb0d9e7188f73df5/5ec7bfb29b2ffb61d5c8091a/ev3-rem-driving-base.pdf) with the left motor on **B** and the right motor on **C**. Attach the [Ultrasonic Sensor](https://education.lego.com/v3/assets/blt293eea581807678a/bltedef29b6f889ec04/5ec7bfe42de1237ddb71fd6a/ev3-ultrasonic-sensor-driving-base.pdf) on **4** and build the [Cuboid](https://education.lego.com/v3/assets/blt293eea581807678a/blte4254820c190a5cb/5ec7bfe8bda9fc0fb1cde3fd/ev3-cuboid.pdf).

#### ~ tutorialhint

![Driving Base for Objects and Obstacles](/static/lessons/robot-trainer/objects-and-obstacles/build.png)

## Step 4 - Read the distance

Make a Boolean variable called ``||variables:monitoring||``. Press Right once to show the ``||sensors:ultrasonic distance||`` in cm with ``||brick:show value||`` and use ``||music:play tone||`` to beep below 15 cm.

#### ~ tutorialhint

```blocks
let monitoring = false
brick.buttonRight.onEvent(ButtonEvent.Pressed, function () {
    monitoring = true
    while (monitoring) {
        brick.printValue("cm", sensors.ultrasonic4.distance(), 1)
        if (sensors.ultrasonic4.distance() < 15) {
            music.playTone(262, 200)
        }
        pause(20)
    }
})
```

## Step 5 - Approach and back away

Add Left to end the monitor, stop below 6 cm, wait one second and reverse until the ``||sensors:ultrasonic distance||`` reading changes by more than 6 cm. Test with the Cuboid at two distances.

#### ~ tutorialhint

```blocks
let monitoring = false
brick.buttonLeft.onEvent(ButtonEvent.Pressed, function () {
    monitoring = false
    motors.largeBC.run(50)
    while (sensors.ultrasonic4.distance() >= 6) {
        pause(10)
    }
    motors.largeBC.stop()
    pause(1000)
    let near = sensors.ultrasonic4.distance()
    motors.largeBC.run(-50)
    while (Math.abs(sensors.ultrasonic4.distance() - near) <= 6) {
        pause(10)
    }
    motors.largeBC.stop()
})
```

## Step 6 - Start a slow approach

Replace both events and the variable with an ``||basic:on start||`` program. Run at 20% and use a ``||loops:while||`` loop while the distance is at least 5 cm. Stop the motors after the loop.

#### ~ tutorialhint

```blocks
motors.largeBC.run(20)
while (sensors.ultrasonic4.distance() >= 5) {
    pause(10)
}
motors.largeBC.stop()
```

## Step 7 - Change the warning

Replace the pause inside the loop. Subtract distance from 100 for ``||music:set volume||``. Divide cm by 200 for seconds, or multiply by 5 for milliseconds.

#### ~ tutorialhint

```blocks
while (sensors.ultrasonic4.distance() >= 5) {
    music.setVolume(Math.max(0, 100 - sensors.ultrasonic4.distance()))
    music.playTone(262, 100)
    pause(sensors.ultrasonic4.distance() * 5)
}
```

## Step 8 - Check your full program

Compare your blocks with the complete challenge program.

#### ~ tutorialhint

```blocks
motors.largeBC.run(20)
while (sensors.ultrasonic4.distance() >= 5) {
    music.setVolume(Math.max(0, 100 - sensors.ultrasonic4.distance()))
    music.playTone(262, 100)
    pause(sensors.ultrasonic4.distance() * 5)
}
motors.largeBC.stop()
```

## Step 9 - Download and test

**Download** to the EV3 Brick. Place the Cuboid about 40 cm away. Listen for shorter gaps and increasing volume. Check that the motors stop below 5 cm. Keep the sensor facing the flat side.

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Objects and Obstacles](https://education.lego.com/en-us/lessons/ev3-robot-trainer/2-objects-and-obstacles/).
