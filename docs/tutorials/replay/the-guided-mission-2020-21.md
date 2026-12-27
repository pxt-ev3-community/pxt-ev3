# The Guided Mission 2020-21

### @explicitHints true

## Step 1 - Your challenge @unplugged

Coach your team through the **M08 Boccia Share** mission from *FIRST*® LEGO® League **RePLAY (2020-21)**: drive from the launch area, follow the line to the Boccia model, send only the red or blue cube over the wall and return.

**Duration:** 90-120 min. · **Level:** Beginner · **Grades:** 6-8 (ages 11-14)

> **Draft / WIP notice:** The official EV3 Classroom lesson (`ev3-robot-trainer/7-the-boccia-shared-mission`) has no archived `page-data.json` or `student-worksheet`. Field images, video and program structure below are adapted from the official live LEGO® Education RePLAY mission, with SPIKE™ Prime wheel distances (`27.64 cm/rot`) converted approximately to EV3 56 mm wheels (`17.59 cm/rot`). EV3-specific attachment photos and motor/sensor calibration still need verification.

![The Guided Mission 2020-21](/static/tutorials/replay/the-guided-mission-2020-21/cover.jpg)

## Step 2 - Watch the lesson video @unplugged

[![Watch The Guided Mission 2020-21](/static/tutorials/replay/the-guided-mission-2020-21/video.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=8b27ea1fc69afb22ae6340ad981d0cb4&source=embed&photo%5fid=63015571&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?token=8b27ea1fc69afb22ae6340ad981d0cb4&source=embed&photo%5fid=63015571&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Step 3 - Build and set up the field @unplugged

Build the [Driving Base](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltdb0d9e7188f73df5/5ec7bfb29b2ffb61d5c8091a/ev3-rem-driving-base.pdf) with the left motor on **B** and the right motor on **C**. Attach the [Medium Motor](https://education.lego.com/v3/assets/blt293eea581807678a/blt5c3aa94ebe1a56ac/5ec7c08df1de13036f79abf7/ev3-medium-motor-driving-base.pdf) on **A** with a lifting attachment, and fit two [Color Sensors Down](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltf0abfd3aebba904b/5ec7c0f300455b25665ae803/ev3-rem-color-sensor-down-driving-base.pdf) on ports **2** (left) and **3** (right).

Set up the **Boccia Share** model on the RePLAY mat with Dual Lock and check that activating only one lever sends either the red or blue cube over the wall.

#### ~ tutorialhint

![Boccia Share field setup](/static/tutorials/replay/the-guided-mission-2020-21/setup.jpg)

![Boccia Share model overhead view](/static/tutorials/replay/the-guided-mission-2020-21/overhead.jpg)

## Step 4 - Start from the 10th grid line

Place the back of your robot at the **10th grid line** in the launch area. Drive forward `0.68` rotations (`~12 cm` on 56 mm wheels) at `30%` speed, turn right onto the line with ``||motors:steer motors||``, and use ``||motors:clear counters||`` on **B**.

#### ~ tutorialhint

![Boccia Share starting position](/static/tutorials/replay/the-guided-mission-2020-21/start.jpg)

```blocks
motors.largeBC.steer(0, 30, 0.68, MoveUnit.Rotations)
motors.largeBC.steer(198, 30, 0.34, MoveUnit.Rotations)
motors.largeB.clearCounts()
```

## Step 5 - Follow the line

Use a ``||loops:while||`` loop to follow the line with ``||motors:tank motors||`` based on right ``||sensors:color sensor reflected light||`` (`color3 > 65`) until ``||motors:motor angle||`` of **B** reaches `800°` and left `color2` detects black (`< 50`).

#### ~ tutorialhint

```blocks
while (motors.largeB.angle() < 800 && sensors.color2.light(LightIntensityMode.Reflected) < 50) {
    if (sensors.color3.light(LightIntensityMode.Reflected) > 65) {
        motors.largeBC.tank(30, 0)
    } else {
        motors.largeBC.tank(0, 30)
    }
    pause(10)
}
motors.largeBC.stop()
```

## Step 6 - Position and activate Boccia Share

Back up fast at `-65%` until left `color2` sees white (`> 90`), nudge backward `0.11` rotations (`~2 cm`) at `-10%`, and lift the attachment on **A** by `180°` at `10%` speed with ``||motors:run||``.

#### ~ tutorialhint

```blocks
motors.largeBC.steer(0, -65)
pauseUntil(() => sensors.color2.light(LightIntensityMode.Reflected) > 90)
motors.largeBC.stop()
motors.largeBC.steer(0, -10, 0.11, MoveUnit.Rotations)
motors.mediumA.run(10, 180, MoveUnit.Degrees)
```

## Step 7 - Lower the attachment and return

Back away `0.85` rotations (`~15 cm`) at `-30%`, lower the attachment on **A** (`-30%` for `180°`), then drive backward toward the launch area (`4.55` rotations / `~80 cm` with steering `-40` at `-75%`).

#### ~ tutorialhint

```blocks
motors.largeBC.steer(0, -30, 0.85, MoveUnit.Rotations)
motors.mediumA.run(-30, 180, MoveUnit.Degrees)
motors.largeBC.steer(-40, -75, 4.55, MoveUnit.Rotations)
```

## Step 8 - Check your full program

Compare your blocks with the full draft program before testing on the RePLAY mat.

#### ~ tutorialhint

```blocks
motors.largeBC.steer(0, 30, 0.68, MoveUnit.Rotations)
motors.largeBC.steer(198, 30, 0.34, MoveUnit.Rotations)
motors.largeB.clearCounts()
while (motors.largeB.angle() < 800 && sensors.color2.light(LightIntensityMode.Reflected) < 50) {
    if (sensors.color3.light(LightIntensityMode.Reflected) > 65) {
        motors.largeBC.tank(30, 0)
    } else {
        motors.largeBC.tank(0, 30)
    }
    pause(10)
}
motors.largeBC.stop()
motors.largeBC.steer(0, -65)
pauseUntil(() => sensors.color2.light(LightIntensityMode.Reflected) > 90)
motors.largeBC.stop()
motors.largeBC.steer(0, -10, 0.11, MoveUnit.Rotations)
motors.mediumA.run(10, 180, MoveUnit.Degrees)
motors.largeBC.steer(0, -30, 0.85, MoveUnit.Rotations)
motors.mediumA.run(-30, 180, MoveUnit.Degrees)
motors.largeBC.steer(-40, -75, 4.55, MoveUnit.Rotations)
```

## Step 9 - Download and calibrate @unplugged

**Download** to the EV3 Brick and test each section separately (initial turn, dual-sensor line stop, reverse trigger, return). Because wheel diameter and sensor mounting differ between SPIKE™ Prime and EV3, adjust the rotation counts, motor sign (`angle()` direction), and light thresholds for your robot.

### Sources

* EV3 lesson metadata and cover image: archived [The Guided Mission (EV3 Robot Trainer 7)](https://web.archive.org/web/20201031224437/https://education.lego.com/en-us/lessons/ev3-robot-trainer/7-the-boccia-shared-mission)
* Field setup, video and reference program: live [The Guided Mission (SPIKE™ Prime Archived Missions)](https://education.lego.com/en-us/lessons/FIRST-LEGO-League-archived-missions/the-boccia-shared-mission/)
