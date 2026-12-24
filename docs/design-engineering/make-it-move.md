# Make It Move Without Wheels

## Step 1 - Mission briefing @unplugged

Design a robot that travels at least 30 cm using a motor and **no wheels for locomotion**. Legs, crawling, hopping, or wiggling can work. Support wheels may be used only if they do not drive the robot.

![EV3 robot movement challenge](/static/lessons/design-engineering/movement.jpg)

## Step 2 - Watch the lesson video @unplugged

No official video is associated with this preserved legacy activity.

## Step 3 - Build the mechanism

Choose a movement inspired by an animal. Build a motor-driven leg, crawler, or linkage and secure the EV3 Brick. Use the [official EV3 Frames instructions](https://le-www-live-s.legocdn.com/sc/media/files/support/mindstorms%20ev3/building-instructions/design%20engineering%20projects/ev3%20frames-5054ee378e624fb4cb31158d2fc8e5cf.pdf) as a frame reference.

## Step 4 - Program the movement

Run the motor for a controlled interval, stop it, then measure how far the robot traveled. Adjust speed or duration after each test.

## Step 5 - Check your full program

```blocks
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeD.run(-100)
pause(3000)
motors.stopAll()
brick.printString("30 cm target", 1)
```

## Step 6 - Download and test

Download to the EV3 Brick. Measure the distance and confirm no wheel drives the robot. Change one value and repeat.
