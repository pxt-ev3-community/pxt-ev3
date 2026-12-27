# Make It Move Without Wheels

## Step 1 - Mission briefing @unplugged

Move a robot at least 30 cm without wheels driving it. Use at least one motor. How could a walking or crawling mechanism push against the floor?

![Make it move without wheels banner](/static/lessons/make-it-move/make-it-move-without-wheels.png)

**Duration:** unspecified · **Level:** unspecified · **Grades (ages):** unspecified for this legacy BrickCode activity.

## Step 2 - Explore the Toddle Bot @unplugged

[![Toddle Bot](/static/lessons/make-it-move/toddle-bot.jpg)](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/toddle%20bot-3dcad146d7f5deac4753f93e9dcc0739.pdf)

Open the picture to see the LEGO building instructions. Trace how motor D moves the legs. Which parts touch the floor in each half turn?

## Step 3 - Build the system

Build the walking mechanism using the [Toddle Bot building instructions](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/toddle%20bot-3dcad146d7f5deac4753f93e9dcc0739.pdf). The program uses Large motor D and Enter; do not substitute wheels as the locomotion mechanism.

**Connections:** Keep the saved Toddle Bot connection: Large motor **D** and the EV3 center button. The old LEGO archive describes a separate Walker Bot; it is not this saved model.

## Step 4 - Program the behavior

The saved Toddle Bot program starts after the EV3 center button is pressed, runs Large motor D at −100% for 30 seconds, stops all motors, and shows the fixed `30cm` label. The label is not a measured distance.

## Step 5 - Test the walking motor

Use ``||motors:run||`` to check the direction of D with a brief pulse while the walking mechanism is raised.

```blocks
let walkingMotor = motors.largeD
walkingMotor.run(-100, 500, MoveUnit.MilliSeconds)
```

## Step 6 - Test the start button

Use ``||brick:on enter pressed||`` with ``||brick:show string||`` to check the Enter trigger and text output before running the full timed movement.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    brick.printString("30cm", 1)
})
```

## Step 7 - Check your full program

Compare the block connections and parameters with this complete program before downloading.

```blocks
let walkingMotor = motors.largeD
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    walkingMotor.run(-100)
    loops.pause(30000)
    motors.stopAll()
    brick.printString("30cm", 1)
})
```

## Step 8 - Download and test

Download the program to the EV3 Brick and press the center button. Measure how far the robot actually moved; the displayed `30cm` is the target label from the original sample, not a sensor measurement. Check that no wheel is driving the robot. Record one successful feature and one change to try next.

## Step 9 - Review and share

Trace the movement from motor D through the mechanism to the floor. Does the robot move at least 30 cm, and how did you measure it? Try making it move more slowly, quickly, or farther. Share a short performance video, deconstruction photo guide, or a commented block image.

### Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Make It Move Without Wheels](https://le-www-live-s.legocdn.com/ev3/dep/1.0/MakeItMove_WithoutWheels.pdf#page=28).

The archived challenge uses a Walker Bot. This version keeps the Toddle Bot model and motor D program from the original BrickCode activity.
