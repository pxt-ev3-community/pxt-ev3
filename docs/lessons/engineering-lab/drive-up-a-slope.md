# Drive Up a Slope

## Step 1 - Mission briefing @unplugged

How can a gear train help a robot climb a ramp? Start with the Gear Bot example, then change one mechanical or programming factor at a time. Increase ramp angle across trials and record whether the robot reaches the top.

**Duration:** 90–120 min. · **Level:** Intermediate · **Grades:** 6–8 (ages 11–14)

## Step 2 - Watch the lesson video @unplugged

[![Watch the Gear Bot sample solution](/static/lessons/engineering-lab/drive-up-a-slope/preview.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=208975f69cf2d06f07f958f56b856dcb&source=embed&photo%5fid=19857959&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

[Watch the official Gear Bot sample video](https://legoeducation.23video.com/v.ihtml/player.html?token=208975f69cf2d06f07f958f56b856dcb&source=embed&photo%5fid=19857959&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Step 3 - Build the model

Build the Gear Bot using the [official instructions](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltea7ff57f4cec0f0b/5ec7bb55f5067d7a8396be9a/gear-bot.pdf). The illustrated drive uses **large motors on B+C**. Secure the ramp and mark a repeatable start line.
## Step 4 - Hold the Gear Bot at the end of the run

Use ``||motors:set brake||`` to turn braking on for both drive motors so the robot holds its position when the timed move finishes.

```blocks
motors.largeBC.setBrake(true)
```
## Step 5 - Drive up the ramp

After the braking block, use ``||motors:steer motors||`` to drive straight forward at 100% for 13 motor rotations. The classroom example is a starting point; a different build may need another direction, gear train or distance.

```blocks
motors.largeBC.steer(0, 100, 13, MoveUnit.Rotations)
```
## Step 6 - Check your full program

Confirm the program brakes both motors, then drives straight at 100% for 13 rotations. Check the ramp is secure and the robot starts at the marked line.


```blocks
motors.largeBC.setBrake(true)
motors.largeBC.steer(0, 100, 13, MoveUnit.Rotations)
```
## Step 7 - Download and test

Download and test at a shallow angle first. Increase the ramp angle between runs. Record angle, gear ratio, motor setting and completion for at least three trials. Change one factor at a time and keep hands clear while the robot moves.

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Drive Up a Slope](https://education.lego.com/en-us/lessons/ev3-engineering-lab/6-drive-up-a-slope/).
