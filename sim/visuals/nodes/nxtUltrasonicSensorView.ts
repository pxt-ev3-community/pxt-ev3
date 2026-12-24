/// <reference path="./sensorView.ts" />

namespace pxsim.visuals {

    export class NXTUltrasonicSensorView extends SensorView implements LayoutElement {

        constructor(port: number) {
            // Temporarily reuse EV3 ultrasonic SVG until NXT ultrasonic SVG is drawn
            super(ULTRASONIC_SVG, "nxt-ultrasonic-sensor", NodeType.NXTUltrasonicSensor, port);
        }
    }
}
