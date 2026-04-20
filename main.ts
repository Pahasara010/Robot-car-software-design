// ==========================
// Robot Car Control Program
// ==========================

// Global variables
let speedLevel = 0
let startTime = 0
let sensorL2 = 0
let sensorL1 = 0
let sensorM = 0
let sensorR1 = 0
let sensorR2 = 0
let obstacleFound = false

// ==========================
// Basic Motion Functions
// ==========================

// Stop the robot
function stopRobot(): void {
    maqueenPlusV2.controlMotorStop(maqueenPlusV2.MyEnumMotor.AllMotor)
    basic.pause(300)
}

// Move forward for a given duration
function moveForward(duration: number): void {
    maqueenPlusV2.controlMotor(
        maqueenPlusV2.MyEnumMotor.LeftMotor,
        maqueenPlusV2.MyEnumDir.Forward,
        speedLevel
    )
    maqueenPlusV2.controlMotor(
        maqueenPlusV2.MyEnumMotor.RightMotor,
        maqueenPlusV2.MyEnumDir.Forward,
        speedLevel
    )
    basic.pause(duration)
    stopRobot()
}

// Move backward for a given duration
function moveBackward(duration: number): void {
    maqueenPlusV2.controlMotor(
        maqueenPlusV2.MyEnumMotor.LeftMotor,
        maqueenPlusV2.MyEnumDir.Backward,
        speedLevel
    )
    maqueenPlusV2.controlMotor(
        maqueenPlusV2.MyEnumMotor.RightMotor,
        maqueenPlusV2.MyEnumDir.Backward,
        speedLevel
    )
    basic.pause(duration)
    stopRobot()
}

// Turn left for a given duration
function turnLeft(duration: number): void {
    maqueenPlusV2.controlMotor(
        maqueenPlusV2.MyEnumMotor.LeftMotor,
        maqueenPlusV2.MyEnumDir.Backward,
        speedLevel
    )
    maqueenPlusV2.controlMotor(
        maqueenPlusV2.MyEnumMotor.RightMotor,
        maqueenPlusV2.MyEnumDir.Forward,
        speedLevel
    )
    basic.pause(duration)
    stopRobot()
}

// Turn right for a given duration
function turnRight(duration: number): void {
    maqueenPlusV2.controlMotor(
        maqueenPlusV2.MyEnumMotor.LeftMotor,
        maqueenPlusV2.MyEnumDir.Forward,
        speedLevel
    )
    maqueenPlusV2.controlMotor(
        maqueenPlusV2.MyEnumMotor.RightMotor,
        maqueenPlusV2.MyEnumDir.Backward,
        speedLevel
    )
    basic.pause(duration)
    stopRobot()
}

// ==========================
// Line Following Function
// ==========================

function lineFollow(duration: number): void {
    startTime = input.runningTime()

    while (input.runningTime() - startTime < duration) {
        sensorL2 = maqueenPlusV2.readLineSensorState(maqueenPlusV2.MyEnumLineSensor.SensorL2)
        sensorL1 = maqueenPlusV2.readLineSensorState(maqueenPlusV2.MyEnumLineSensor.SensorL1)
        sensorM = maqueenPlusV2.readLineSensorState(maqueenPlusV2.MyEnumLineSensor.SensorM)
        sensorR1 = maqueenPlusV2.readLineSensorState(maqueenPlusV2.MyEnumLineSensor.SensorR1)
        sensorR2 = maqueenPlusV2.readLineSensorState(maqueenPlusV2.MyEnumLineSensor.SensorR2)

        // Black line = 1

        if (sensorM == 1 && sensorL1 == 0 && sensorR1 == 0) {
            // Move straight when line is at center
            maqueenPlusV2.controlMotor(
                maqueenPlusV2.MyEnumMotor.LeftMotor,
                maqueenPlusV2.MyEnumDir.Forward,
                22
            )
            maqueenPlusV2.controlMotor(
                maqueenPlusV2.MyEnumMotor.RightMotor,
                maqueenPlusV2.MyEnumDir.Forward,
                22
            )
        } else if (sensorL1 == 1 && sensorM == 1) {
            // Small correction to the left
            maqueenPlusV2.controlMotor(
                maqueenPlusV2.MyEnumMotor.LeftMotor,
                maqueenPlusV2.MyEnumDir.Forward,
                8
            )
            maqueenPlusV2.controlMotor(
                maqueenPlusV2.MyEnumMotor.RightMotor,
                maqueenPlusV2.MyEnumDir.Forward,
                28
            )
        } else if (sensorR1 == 1 && sensorM == 1) {
            // Small correction to the right
            maqueenPlusV2.controlMotor(
                maqueenPlusV2.MyEnumMotor.LeftMotor,
                maqueenPlusV2.MyEnumDir.Forward,
                28
            )
            maqueenPlusV2.controlMotor(
                maqueenPlusV2.MyEnumMotor.RightMotor,
                maqueenPlusV2.MyEnumDir.Forward,
                8
            )
        } else if (sensorL1 == 1) {
            // Stronger left correction
            maqueenPlusV2.controlMotor(
                maqueenPlusV2.MyEnumMotor.LeftMotor,
                maqueenPlusV2.MyEnumDir.Forward,
                0
            )
            maqueenPlusV2.controlMotor(
                maqueenPlusV2.MyEnumMotor.RightMotor,
                maqueenPlusV2.MyEnumDir.Forward,
                30
            )
        } else if (sensorR1 == 1) {
            // Stronger right correction
            maqueenPlusV2.controlMotor(
                maqueenPlusV2.MyEnumMotor.LeftMotor,
                maqueenPlusV2.MyEnumDir.Forward,
                30
            )
            maqueenPlusV2.controlMotor(
                maqueenPlusV2.MyEnumMotor.RightMotor,
                maqueenPlusV2.MyEnumDir.Forward,
                0
            )
        } else if (sensorL2 == 1) {
            // Very strong left correction
            maqueenPlusV2.controlMotor(
                maqueenPlusV2.MyEnumMotor.LeftMotor,
                maqueenPlusV2.MyEnumDir.Forward,
                0
            )
            maqueenPlusV2.controlMotor(
                maqueenPlusV2.MyEnumMotor.RightMotor,
                maqueenPlusV2.MyEnumDir.Forward,
                35
            )
        } else if (sensorR2 == 1) {
            // Very strong right correction
            maqueenPlusV2.controlMotor(
                maqueenPlusV2.MyEnumMotor.LeftMotor,
                maqueenPlusV2.MyEnumDir.Forward,
                35
            )
            maqueenPlusV2.controlMotor(
                maqueenPlusV2.MyEnumMotor.RightMotor,
                maqueenPlusV2.MyEnumDir.Forward,
                0
            )
        } else {
            // Stop if the line is lost
            maqueenPlusV2.controlMotorStop(maqueenPlusV2.MyEnumMotor.AllMotor)
        }

        basic.pause(3)
    }

    stopRobot()
}

// ==========================
// Main Program
// ==========================

speedLevel = 60
maqueenPlusV2.I2CInit()
basic.showIcon(IconNames.Happy)
basic.pause(1000)

// Task 1: Turn right, then turn left
turnRight(1000)
turnLeft(700)

// Task 2: Move forward, then move backward
moveForward(1000)
moveBackward(1000)

// Task 3: Detect obstacle, then reverse
obstacleFound = false

while (!obstacleFound) {
    maqueenPlusV2.controlMotor(
        maqueenPlusV2.MyEnumMotor.LeftMotor,
        maqueenPlusV2.MyEnumDir.Forward,
        35
    )
    maqueenPlusV2.controlMotor(
        maqueenPlusV2.MyEnumMotor.RightMotor,
        maqueenPlusV2.MyEnumDir.Forward,
        35
    )

    if (maqueenPlusV2.readUltrasonic(DigitalPin.P13, DigitalPin.P14) < 10) {
        stopRobot()
        moveBackward(500)
        obstacleFound = true
    }

    basic.pause(50)
}

// Task 4: Follow the black circular line
lineFollow(100000)

// Task 5: Stop automatically
stopRobot()
basic.showIcon(IconNames.Yes)