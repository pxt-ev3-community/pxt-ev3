sensors.nxtUltrasonic1.reset();
sensors.nxtUltrasonic1.setMode(NXTUltrasonicMode.Continuous);

let cm = sensors.nxtUltrasonic1.distance(NXTUltrasonicUnit.Centimeters);
let inches = sensors.nxtUltrasonic1.distance(NXTUltrasonicUnit.Inches);
let shot = sensors.nxtUltrasonic1.singleShot(NXTUltrasonicUnit.Centimeters);
let detected = sensors.nxtUltrasonic1.presence();

console.log(`NXT Ultrasonic cm=${cm} in=${inches} shot=${shot} det=${detected}`);
sensors.nxtUltrasonic1.setMode(NXTUltrasonicMode.Off);
