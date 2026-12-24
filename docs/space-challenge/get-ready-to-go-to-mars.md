# Get Ready to Go to Mars

## Step 1 - Mission briefing @unplugged

What would a crew need to live on Mars? Pick one job a robot could do before the astronauts arrive. Your team will build a model for that job and prepare a rover for its first test.

**Duration:** 45–90 min. · **Level:** Beginner · **Grades:** 6–8 (ages 11–14)

![A rover exploring the surface of Mars](/static/space-challenge/get-ready-to-go-to-mars/rover.jpg)


## Step 2 - Watch the lesson video @unplugged

[![Watch the lesson video](/static/space-challenge/get-ready-to-go-to-mars/cover.jpg)](https://legoeducation.23video.com/v.ihtml/player.html?token=b1a81de20421a6a5af96b3df8bf181c5&source=embed&photo%5fid=55818985&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

[Watch the lesson video](https://legoeducation.23video.com/v.ihtml/player.html?token=b1a81de20421a6a5af96b3df8bf181c5&source=embed&photo%5fid=55818985&autoPlay=0&autoMute=0&hideBigPlay=1&showDescriptions=0)

## Step 3 - Form six teams

Gather the EV3 Core Set, Space Challenge Set and Challenge Mat. Flatten the mat with the two numbered starts facing you. Find Earth, the Moon and Mars. Where would you put a communications station?

## Step 4 - Build the field models

Share the eight builds. Use the final pages of each guide to reset moving parts.

* Team 1 - [Crater and MSL](https://education.lego.com/v3/assets/blt293eea581807678a/blt81ad367680c7f52e/5ec6ca7f1df2000f9ba95b24/45570_digit_mod03.pdf)
* Team 2 - [Solar Panel](https://education.lego.com/v3/assets/blt293eea581807678a/blt4d7c78be1bc73d8e/5ec6ca287c05d40f7a65fdb7/45570_digit_mod06.pdf)
* Team 3 - [Rocket and Launcher](https://education.lego.com/v3/assets/blt293eea581807678a/blt6c0362f9a4be49f9/5ec6ca580384060fb0a5d3c1/45570_digit_mod07.pdf)
* Team 4 - [Mars Outpost](https://education.lego.com/v3/assets/blt293eea581807678a/bltbf99e38a7221d216/5ec6caade806087c31d71a7b/45570_digit_mod08.pdf)
* Team 5 - [Flight Crew](https://education.lego.com/v3/assets/blt293eea581807678a/bltf9e172b40740c006/5ec6ca375a704c3e9ae10ea7/45570_digit_mod04.pdf) and [Rock Samples](https://education.lego.com/v3/assets/blt293eea581807678a/blt76f04d336106bc06/5ec6ca1756542b5199dbb885/45570_digit_mod02.pdf)
* Team 6 - [Communications Station](https://education.lego.com/v3/assets/blt293eea581807678a/blt885d890c1f42c8e8/5ec6ca3ff8b8c35280dbab12/45570_digit_mod01.pdf) and [Satellite](https://education.lego.com/v3/assets/blt293eea581807678a/blt7d47a623f1947ac0/5ec6ca2a00455b25665ac9e0/45570_digit_mod05.pdf)

## Step 5 - Set the scene

Open the hint to match the models to the mat. Fasten the Flight Crew, crater, solar panel, launcher and outpost with Dual Lock. Leave the rocks and satellite free to move.

![Challenge Mat showing model locations and both starting positions](/static/space-challenge/get-ready-to-go-to-mars/challenge-mat.jpg)


## Step 6 - Check the mechanisms

Show another team how your model moves, what it does for the crew and how to reset it. Can they reset it using your directions? Test the path from the launcher to the outpost before replacing the rocket.

## Step 7 - Choose a mission

Try the missions in any order and repeat them to improve your score. Save **Initiate Launch** for last. Launching the rocket ends the challenge. Choose a judge to award badges and keep a record of each run.

## Step 8 - Learn the base rule

Start inside the base and leave it before doing the task. Keep hands off the robot outside the base. If you touch it there while it carries an object, put the object back and restart. A return counts as soon as any part of the robot crosses the base line.

## Step 9 - Build the Space Driving Base

[View Building Instructions](https://education.lego.com/v3/assets/blt293eea581807678a/blt9bb3c75df83a0b6b/5ec6ccaa2238e044d39d060f/45570_digit_mod09.pdf) for the Space Driving Base. Connect the two large motors to **B** and **C** and the medium motor to **A**. Leave the front free for the mission attachments.

## Step 10 - Wait for the driver

In ``||basic:on start||``, add ``||brick:show string||`` and type **Ready**. Add ``||brick:pause until enter pressed||`` below it. The robot will wait while you line up its wheels.

```blocks
brick.printString("Ready", 1)
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
```

## Step 11 - Measure one wheel turn

Add ``||motors:set brake||`` for **B+C** and switch it on. Add ``||motors:steer motors||`` with turn ratio **0** and speed **30%**. Expand **(+)** and choose **1 rotation**.

```blocks
brick.printString("Ready", 1)
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(true)
motors.largeBC.steer(0, 30, 1, MoveUnit.Rotations)
```


## Step 12 - Check your full program

Compare your blocks with the complete program below.

```blocks
brick.printString("Ready", 1)
brick.buttonEnter.pauseUntil(ButtonEvent.Pressed)
motors.largeBC.setBrake(true)
motors.largeBC.steer(0, 30, 1, MoveUnit.Rotations)
```

## Step 13 - Test your distance estimate

On a clear surface, mark the front axle position. **Download** the program, press **Enter** and measure the distance traveled. Predict the distance for two rotations, then change the block and test again. Save the result for route planning.

## Step 14 - Plan the first run

Earn **bronze** by placing your model, **silver** by explaining its purpose and **gold** by testing its mechanism too. For **platinum**, sketch the route and attachment for your first mission. Keep the models assembled and wrap them for storage.

## Source

Adapted from the LEGO® Education MINDSTORMS® EV3 lesson [Get Ready to Go to Mars](https://education.lego.com/en-us/lessons/ev3-space-challenge/1-get-ready-to-go-to-mars/).
