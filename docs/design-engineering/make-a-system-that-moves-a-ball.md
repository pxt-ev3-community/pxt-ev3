# Make a System That Moves a Ball

## Step 1 - Mission briefing @unplugged

Design a system that moves a ball 90° from one location to another. Make the conveyor wait for a ball, choose a route, and return ready for the next one.

**Duration:** 90–120 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

## Step 2 - Watch the lesson video @unplugged

[![Watch the official LEGO Education video](/static/lessons/design-engineering/make-a-system-that-moves-a-ball.png)](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19188452&showDescriptions=0&source=embed&token=e1acf84d6113cd4a1be95178442f0509)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?autoMute=0&autoPlay=0&hideBigPlay=1&photo_id=19188452&showDescriptions=0&source=embed&token=e1acf84d6113cd4a1be95178442f0509)

## Step 3 - Build the system

Build the Ball Conveyor with a motorized conveyor on A and a 20° gate on D. Position Color 3 at the entry tile and Touch 4 where the ball reaches the conveyor end. Arrange the path so the gate directs the ball 90° between locations.

**Connections:** Use Large motor **A** for the conveyor, Medium motor **D** for the gate, Color sensor **input 3** for the entry tile, and Touch sensor **input 4** for ball arrival.

[View Building Instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blte4f7e1319ea93b35/5ec7f197a8bb8c02ad277afc/ball-conveyor-bi.pdf?locale=en-us)

## Step 4 - Program the behavior

Ball Conveyor waits for reflected light ≥3%, moves the conveyor A by 450°, and waits for Touch 4. A random route selects a green, orange, or red result. Gate D shifts 20° in opposite orders for two routes; the third route plays a ratchet. The conveyor returns after each cycle.

## Step 5 - Measure reflected light

Use ``||brick:show value||`` to read ``||sensors:color sensor light||`` on Color 3 in reflected mode and distinguish an empty entry from a ball tile.

```blocks
forever(function () {
    brick.printValue("reflect", sensors.color3.light(LightIntensityMode.Reflected), 1)
    pause(200)
})
```

## Step 6 - Test the conveyor

Use ``||motors:run||`` to test the 450° conveyor movement and return, with ``||loops:pause until||`` checking ``||sensors:touch is pressed||`` on Touch 4 for the ball's arrival.

```blocks
let conveyor = motors.largeA
conveyor.setBrake(true)
conveyor.run(-30, 450, MoveUnit.Degrees)
pauseUntil(() => sensors.touch4.isPressed())
conveyor.run(30, 450, MoveUnit.Degrees)
```

## Step 7 - Check your full program

Compare the block connections and parameters with this complete program before downloading.

```blocks
let conveyor = motors.largeA
let gate = motors.mediumD
conveyor.setBrake(true)
gate.setBrake(true)
music.setVolume(100)
forever(function () {
    conveyor.clearCounts()
    gate.clearCounts()
    pauseUntil(() => sensors.color3.light(LightIntensityMode.Reflected) >= 3)
    pause(500)
    conveyor.run(-30, 450, MoveUnit.Degrees)
    pauseUntil(() => sensors.touch4.isPressed())
    let route = randint(-1, 1)
    if (route == 1) {
        brick.setStatusLight(StatusLight.Green)
        gate.run(-30, 20, MoveUnit.Degrees)
        pause(1000)
        gate.run(30, 20, MoveUnit.Degrees)
    } else if (route == 0) {
        brick.setStatusLight(StatusLight.Orange)
        gate.run(30, 20, MoveUnit.Degrees)
        pause(1000)
        gate.run(-30, 20, MoveUnit.Degrees)
    } else {
        brick.setStatusLight(StatusLight.Red)
        music.playSoundEffectUntilDone(sounds.mechanicalRatchet)
        pause(1000)
    }
    conveyor.run(30, 450, MoveUnit.Degrees)
})
```

## Step 8 - Download and test

Click **Download** and load the program on the EV3 Brick. Test on a clear surface. Record the result, make one design change, and repeat under the same conditions.

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Make a System That Moves a Ball](https://education.lego.com/en-us/lessons/ev3-dep/make-a-system-that-moves-a-ball/).

Official EV3 Lab sample archive: [Download the LEGO sample program](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt222a12a5cdcc5d63/5ec7f1485a704c3e9ae13442/that-moves-a-ball.ev3?locale=en-us).
