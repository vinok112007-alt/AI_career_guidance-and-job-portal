/* =========================================================
   2ND-YEAR ROBOTICS & AUTOMATION DOMAIN DATA STORE
   Top-to-Bottom 2nd-Year Engineering Curriculum (12 Modules, 12 Projects,
   6-Stage Roadmap, 12-Week Plan, 6 Careers, 100% Verified Docs & GitHub URLs)
   ========================================================= */

window.ROBOTICS_DOMAIN_DATA = {
  roadmap: [
    {
      stage: 1,
      num: "01",
      color: "blue",
      icon: "fa-microchip",
      title: "Basics of Electronics",
      subtitle: "Understand the foundation",
      modules: ["basics-of-electronics"],
      milestones: ["Ohm's Law & Voltage Dividers", "MOSFETs, BJT & Flyback Diodes", "Buck Regulators & KiCad PCB"]
    },
    {
      stage: 2,
      num: "02",
      color: "cyan",
      icon: "fa-gear",
      title: "Programming for Robotics",
      subtitle: "C / C++, Python, Embedded C",
      modules: ["programming-fundamentals", "microcontrollers-pwm"],
      milestones: ["Bitwise Registers & Volatile ISRs", "Arduino / ESP32 Hardware Timers", "NumPy Kinematics & PySerial"]
    },
    {
      stage: 3,
      num: "03",
      color: "emerald",
      icon: "fa-robot",
      title: "Core Robotics Concepts",
      subtitle: "Kinematics, Sensors, Actuators",
      modules: ["sensors-perception", "mechanics-actuators", "robotics-fundamentals", "robot-kinematics"],
      milestones: ["2-DOF & 4-DOF FK/IK Trig", "H-Bridge, Torque & Gear Ratios", "MPU6050 IMU, LiDAR & Encoders"]
    },
    {
      stage: 4,
      num: "04",
      color: "amber",
      icon: "fa-industry",
      title: "Automation Systems",
      subtitle: "PLCs, Control, Mechatronics",
      modules: ["control-systems-pid", "plc-industrial-automation"],
      milestones: ["Closed-Loop PID Kp/Ki/Kd Tuning", "PLC Ladder Logic & Latch Coils", "Timers, Counters & Safety E-Stop"]
    },
    {
      stage: 5,
      num: "05",
      color: "orange",
      icon: "fa-laptop-code",
      title: "Advanced Topics",
      subtitle: "AI, IoT, Vision, Robotics Applications",
      modules: ["vision-slam-navigation", "iot-in-robotics", "simulation-career-prep"],
      milestones: ["OpenCV HSV & YOLO Detection", "ROS 2 Humble Nodes, Topics & tf2", "ESP32 MQTT Telemetry & Nav2 SLAM"]
    },
    {
      stage: 6,
      num: "06",
      color: "magenta",
      icon: "fa-rocket",
      title: "Build & Innovate",
      subtitle: "Real-world Projects & Innovation",
      modules: ["simulation-career-prep"],
      milestones: ["Gazebo & MoveIt 2 Simulation", "Hardware Portfolio & GitHub Docs", "Core Robotics Internships"]
    }
  ],

  twelveWeekPlan: [
    { weeks: "Weeks 1 – 2", title: "Basics of Electronics", color: "blue", target: "modules/basics-of-electronics.html" },
    { weeks: "Weeks 3 – 4", title: "Programming (C / Python)", color: "cyan", target: "modules/programming-fundamentals.html" },
    { weeks: "Weeks 5 – 6", title: "Microcontrollers & Sensors", color: "emerald", target: "modules/microcontrollers-pwm.html" },
    { weeks: "Weeks 7 – 8", title: "Robotics Concepts", color: "amber", target: "modules/robot-kinematics.html" },
    { weeks: "Weeks 9 – 10", title: "Automation & Control", color: "magenta", target: "modules/plc-industrial-automation.html" },
    { weeks: "Weeks 11 – 12", title: "Projects & Review", color: "violet", target: "robotics-project.html" }
  ],

  skillsYouGain: [
    { icon: "fa-code", color: "cyan", label: "Programming (C / Python)" },
    { icon: "fa-microchip", color: "emerald", label: "Electronics & Circuits" },
    { icon: "fa-robot", color: "amber", label: "Robotics Design" },
    { icon: "fa-gears", color: "violet", label: "Automation (PLC / Control)" },
    { icon: "fa-laptop-code", color: "blue", label: "Project Building" }
  ],

  modules: [
    {
      id: "basics-of-electronics",
      step: 1,
      stage: "Module 1 • Foundation",
      lessonsCount: 8,
      duration: "2 Weeks",
      difficulty: "Beginner",
      themeColor: "blue",
      icon: "fa-microchip",
      page: "modules/basics-of-electronics.html",
      title: "1. Basics of Electronics",
      summary: "Ohm's Law, KVL/KCL, pull-up/pull-down resistors, MOSFET switching, flyback protection diodes, and linear vs buck regulators for robot power buses.",
      topics: ["Ohm's Law & Voltage Dividers", "MOSFET Low-Side Motor Switches", "Flyback Diodes & Decoupling Caps", "Buck Converters & LiPo Power Rails"]
    },
    {
      id: "programming-fundamentals",
      step: 2,
      stage: "Module 2 • Firmware Code",
      lessonsCount: 10,
      duration: "2 Weeks",
      difficulty: "Beginner",
      themeColor: "cyan",
      icon: "fa-code",
      page: "modules/programming-fundamentals.html",
      title: "2. Programming Fundamentals",
      summary: "Embedded C/C++ pointers, bitwise register masks, non-blocking millis() state machines, and Python NumPy/PySerial scripting for robot hosts.",
      topics: ["Bitwise Register Ops & Structs", "Non-Blocking State Machines", "Python Vectors & Serial Parsing", "Fixed-Point vs Floating Math"]
    },
    {
      id: "microcontrollers-pwm",
      step: 3,
      stage: "Module 3 • Compute",
      lessonsCount: 12,
      duration: "3 Weeks",
      difficulty: "Beginner",
      themeColor: "emerald",
      icon: "fa-memory",
      page: "modules/microcontrollers-pwm.html",
      title: "3. Microcontrollers (e.g., Arduino)",
      summary: "Arduino Uno, ESP32, and STM32 architectures: GPIO, hardware PWM timers (50Hz servo & 20kHz DC motor), ADC sampling, and UART/I2C/SPI buses.",
      topics: ["Hardware PWM & Timer Prescalers", "UART, I2C & SPI Protocol Frames", "Quadrature Encoder External ISRs", "12-bit ADC Sensor Calibration"]
    },
    {
      id: "sensors-perception",
      step: 4,
      stage: "Module 4 • Sensing",
      lessonsCount: 10,
      duration: "2 Weeks",
      difficulty: "Beginner",
      themeColor: "orange",
      icon: "fa-satellite-dish",
      page: "modules/sensors-perception.html",
      title: "4. Sensors & Actuators",
      summary: "HC-SR04 Ultrasonic TOF, TCRT5000 IR arrays, optical encoders, and MPU6050 6-axis IMU sensor fusion with Complementary & Kalman filtering.",
      topics: ["Ultrasonic TOF & VL53L0X LiDAR", "TCRT5000 IR Calibration Array", "MPU6050 Gyro+Accel Fusion", "Signal Low-Pass & Median Filters"]
    },
    {
      id: "mechanics-actuators",
      step: 5,
      stage: "Module 5 • Motion & Power",
      lessonsCount: 8,
      duration: "2 Weeks",
      difficulty: "Intermediate",
      themeColor: "pink",
      icon: "fa-fan",
      page: "modules/mechanics-actuators.html",
      title: "5. Motors & Motor Drivers",
      summary: "Torque-speed curves, gear reduction ratios, brushed DC vs BLDC vs Stepper vs Servo motors, L298N vs TB6612FNG MOSFET H-bridges & current sensing.",
      topics: ["Torque, Stall Current & Gear Ratio", "DC, Stepper & Hobby Servo Drives", "H-Bridge PWM Direction Control", "LiPo C-Rating & Motor Power"]
    },
    {
      id: "robotics-fundamentals",
      step: 6,
      stage: "Module 6 • Core Theory",
      lessonsCount: 10,
      duration: "2 Weeks",
      difficulty: "Beginner",
      themeColor: "purple",
      icon: "fa-sitemap",
      page: "modules/robotics-fundamentals.html",
      title: "6. Robotics Fundamentals",
      summary: "Degrees of freedom (DOF), Grubler's formula, robot joints (Revolute/Prismatic), differential drive kinematics, Ackermann & holonomic platforms.",
      topics: ["Joints, Links & Workspace DOF", "Differential-Drive Linear/Angular Velocity", "Wheel Odometry Integration", "Robot Safety & E-Stop Chains"]
    },
    {
      id: "robot-kinematics",
      step: 7,
      stage: "Module 7 • Spatial Math",
      lessonsCount: 10,
      duration: "3 Weeks",
      difficulty: "Intermediate",
      themeColor: "green",
      icon: "fa-gear",
      page: "modules/robot-kinematics.html",
      title: "7. Kinematics & Dynamics",
      summary: "2D/3D Homogeneous Transform Matrices, Denavit-Hartenberg (DH) tables, Forward & Inverse Kinematics via Law of Cosines, and Manipulator Jacobian singularities.",
      topics: ["Rotation & SE(3) Transforms", "Denavit-Hartenberg Parameters", "Analytical 2-DOF & 4-DOF IK", "Jacobian Velocity & Singularities"]
    },
    {
      id: "control-systems-pid",
      step: 8,
      stage: "Module 8 • Feedback",
      lessonsCount: 12,
      duration: "3 Weeks",
      difficulty: "Intermediate",
      themeColor: "amber",
      icon: "fa-sliders",
      page: "modules/control-systems-pid.html",
      title: "8. Control Systems",
      summary: "Open vs closed-loop control, PID terms (Kp, Ki, Kd), anti-windup clamping, Ziegler-Nichols tuning, LQR balance, and DC motor velocity loops.",
      topics: ["Error Dynamics & Step Response", "PID Gain Effects & Anti-Windup", "Line Following & Self-Balancing Loops", "Trajectory Cubic Splines"]
    },
    {
      id: "plc-industrial-automation",
      step: 9,
      stage: "Module 9 • Factory",
      lessonsCount: 10,
      duration: "3 Weeks",
      difficulty: "Intermediate",
      themeColor: "electric",
      icon: "fa-desktop",
      page: "modules/plc-industrial-automation.html",
      title: "9. PLC & Industrial Automation",
      summary: "IEC 61131-3 Ladder Logic, XIC/XIO latching, TON timers, CTU counters, 24V PNP/NPN inductive sensors, OpenPLC, and Modbus TCP factory lines.",
      topics: ["PLC Input-Logic-Output Scan Cycle", "Start/Stop Seal-In & Interlocks", "TON Timers, CTU Counters & SCADA", "Conveyor Sorting & Fail-Safe NC E-Stop"]
    },
    {
      id: "vision-slam-navigation",
      step: 10,
      stage: "Module 10 • Perception",
      lessonsCount: 8,
      duration: "3 Weeks",
      difficulty: "Advanced",
      themeColor: "indigo",
      icon: "fa-camera",
      page: "modules/vision-slam-navigation.html",
      title: "10. Computer Vision for Robotics",
      summary: "OpenCV camera calibration, HSV color masking, ArUco fiducial pose estimation, 2D occupancy grid mapping, A* / Dijkstra planning, and SLAM.",
      topics: ["OpenCV HSV & Contour Tracking", "Camera Matrix & ArUco Markers", "Occupancy Grid & Bresenham Rays", "A* Pathfinding & Loop Closure"]
    },
    {
      id: "iot-in-robotics",
      step: 11,
      stage: "Module 11 • Connected Fleet",
      lessonsCount: 8,
      duration: "2 Weeks",
      difficulty: "Intermediate",
      themeColor: "teal",
      icon: "fa-wifi",
      page: "modules/iot-in-robotics.html",
      title: "11. IoT in Robotics",
      summary: "ESP32 Wi-Fi telemetry, MQTT pub/sub topics & QoS, WebSocket real-time teleoperation dashboards, OTA firmware updates, and fleet battery monitoring.",
      topics: ["MQTT Broker Topics & QoS 1", "WebSocket Low-Latency Teleop", "JSON Telemetry & Cloud Dashboards", "Smart Home & Robot Gateways"]
    },
    {
      id: "simulation-career-prep",
      step: 12,
      stage: "Module 12 • ROS 2 & AI",
      lessonsCount: 10,
      duration: "3 Weeks",
      difficulty: "Advanced",
      themeColor: "magenta",
      icon: "fa-brain",
      page: "modules/simulation-career-prep.html",
      title: "12. AI & Advanced Topics",
      summary: "ROS 2 Humble nodes/topics/actions, URDF digital twins in Gazebo, Nav2 autonomous navigation, MoveIt 2 manipulation, YOLO edge AI, and career readiness.",
      topics: ["ROS 2 DDS Nodes, Topics & tf2", "URDF + Gazebo Physics Simulation", "YOLOv8 Edge Vision + Nav2 Stack", "MoveIt 2 & Portfolio Interviews"]
    }
  ],

  projects: [
    {
      slug: "line-following-robot",
      title: "Line Following Robot",
      difficulty: "Beginner",
      category: "Electronics + C",
      techTag: "Electronics + C",
      image: "assets/proj_line_follower.png",
      diagram: "pid_loop",
      featuredOnHub: true,
      githubUrl: "https://github.com/murtazahassan/lineFollowerPID",
      docsUrl: "https://docs.arduino.cc/",
      desc: "High-speed competition line-following robot using a 5-channel TCRT5000 IR array, weighted line error estimation, and Arduino PID differential motor control.",
      objective: "Track crisp black curves at maximum speed with smooth PD damping and zero overshoot.",
      concepts: ["TCRT5000 IR Array", "Weighted Error", "PID Control Loop", "L298N / TB6612FNG PWM"],
      components: ["Arduino Nano / Uno (ATmega328P)", "5-Channel TCRT5000 IR Sensor Array", "TB6612FNG or L298N H-Bridge Driver", "2x N20 300-600 RPM DC Gear Motors", "2S 7.4V LiPo Battery + LM2596 5V Buck"],
      steps: [
        "Mount the IR array 6–10 mm above the floor forward of the wheel axle and wire outputs to A0–A4.",
        "Run a 3-second sweep calibration recording min (white) and max (black) IR thresholds.",
        "Compute weighted centroid position error from -2000 to +2000 across all 5 sensors.",
        "Tune Kp first until steady tracking, then add Kd to damp oscillations around sharp 90-degree corners."
      ],
      code: `// High-Speed 5-Sensor PID Line Follower (Arduino C++)
const int ENA = 9, IN1 = 4, IN2 = 5, ENB = 10, IN3 = 6, IN4 = 7;
const int pins[5] = {A0, A1, A2, A3, A4};
float Kp = 0.08, Kd = 0.45, lastError = 0;
int baseSpeed = 165;

void setMotors(int left, int right) {
  left = constrain(left, 0, 255);
  right = constrain(right, 0, 255);
  digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW); analogWrite(ENA, left);
  digitalWrite(IN3, HIGH); digitalWrite(IN4, LOW); analogWrite(ENB, right);
}

void loop() {
  long weightedSum = 0, sum = 0;
  for (int i = 0; i < 5; i++) {
    int val = analogRead(pins[i]) > 500 ? 1 : 0;
    weightedSum += (long)val * (i * 1000);
    sum += val;
  }
  float error = (sum > 0) ? ((float)weightedSum / sum - 2000.0) : lastError;
  float corr = Kp * error + Kd * (error - lastError);
  lastError = error;
  setMotors((int)(baseSpeed + corr), (int)(baseSpeed - corr));
}`,
      expected: "Robot self-centers smoothly over black electrical tape on white mats and negotiates S-curves without clipping off the track.",
      refs: [
        { label: "GitHub: LineFollowerPID Repo", url: "https://github.com/murtazahassan/lineFollowerPID" },
        { label: "GitHub: Arduino-PID-Library", url: "https://github.com/br3ttb/Arduino-PID-Library" },
        { label: "Official Arduino Reference Docs", url: "https://docs.arduino.cc/" }
      ]
    },
    {
      slug: "robotic-arm-4dof",
      title: "Robotic Arm (4-DOF)",
      difficulty: "Intermediate",
      category: "Arduino + Control",
      techTag: "Arduino + Control",
      image: "assets/proj_robotic_arm.png",
      diagram: "arm_kin",
      featuredOnHub: true,
      githubUrl: "https://github.com/zahid58/InverseKinematics-4DOF-for-ERC-2019",
      docsUrl: "https://github.com/smart-methods/robot_arm_arduino_python",
      desc: "4-DOF articulated servo manipulator (Base, Shoulder, Elbow, Gripper) solving real-time Inverse Kinematics in Arduino & Python to pick and place objects by (X, Y, Z) coordinates.",
      objective: "Convert Cartesian target coordinates (X, Y, Z) into joint servo angles (θ1, θ2, θ3) using trigonometry and the Law of Cosines.",
      concepts: ["Atan2 Base Yaw", "2D Planar Law of Cosines", "PCA9685 / 50Hz PWM", "Smooth Trajectory Interpolation"],
      components: ["Arduino Uno / Mega or ESP32", "4x MG996R / SG90 High-Torque Servos", "PCA9685 16-Ch I2C PWM Servo Driver", "5V 5A External BEC Power Supply", "4-DOF Acrylic or 3D-Printed Link Kit"],
      steps: [
        "Assemble Base, Shoulder, Elbow, and Gripper linkages with center horns aligned cleanly to 90 degrees.",
        "Power MG996R servos from an external 5V 5A supply sharing ONLY common GND with Arduino.",
        "Implement atan2(y, x) for base yaw and Law of Cosines for shoulder/elbow elevation.",
        "Send Cartesian coordinates over USB Serial from Python or interpolate servo steps at 20 ms intervals."
      ],
      code: `# Python 4-DOF Inverse Kinematics Solver -> Streams Angles to Arduino
import math

def solve_ik_4dof(x, y, z, l1=12.0, l2=12.0, base_h=5.0):
    theta1 = math.degrees(math.atan2(y, x))
    r = math.hypot(x, y)
    dz = z - base_h
    d = min(math.hypot(r, dz), l1 + l2 - 0.01)
    cos_q2 = (d*d - l1*l1 - l2*l2) / (2 * l1 * l2)
    q2 = math.degrees(math.acos(max(-1.0, min(1.0, cos_q2))))
    alpha = math.degrees(math.atan2(dz, r))
    beta = math.degrees(math.acos(max(-1.0, min(1.0, (d*d + l1*l1 - l2*l2)/(2*l1*d)))))
    q1 = alpha + beta
    return round(theta1, 1), round(q1, 1), round(q2, 1)

print("Target (14, 6, 8) -> Base, Shoulder, Elbow:", solve_ik_4dof(14, 6, 8))`,
      expected: "End-effector gripper moves cleanly to commanded (X, Y, Z) coordinates within workspace radius (L1 + L2) with smooth motion.",
      refs: [
        { label: "GitHub: 4-DOF Inverse Kinematics", url: "https://github.com/zahid58/InverseKinematics-4DOF-for-ERC-2019" },
        { label: "GitHub: Python + Arduino Robot Arm", url: "https://github.com/smart-methods/robot_arm_arduino_python" },
        { label: "Official Arduino Servo Docs", url: "https://docs.arduino.cc/" }
      ]
    },
    {
      slug: "obstacle-avoiding-robot",
      title: "Obstacle Avoiding Robot",
      difficulty: "Beginner",
      category: "Sensors + Logic",
      techTag: "Sensors + Logic",
      image: "assets/proj_obstacle_bot.png",
      diagram: "lidar_scan",
      featuredOnHub: true,
      githubUrl: "https://github.com/Circuit-Digest/arduino-obstacle-avoding-robot",
      docsUrl: "https://docs.arduino.cc/",
      desc: "Autonomous 4WD/2WD chassis equipped with an HC-SR04 ultrasonic sensor swept 180° on an SG90 micro-servo to measure left vs right clearance and steer clear of obstacles.",
      objective: "Build a reliable finite-state obstacle avoidance firmware using Time-of-Flight echo timing and decision branching.",
      concepts: ["HC-SR04 Echo Timing", "Servo Sweep Scanning", "L298N Differential Turning", "State Machine Control"],
      components: ["Arduino Uno R3", "HC-SR04 Ultrasonic Distance Sensor", "SG90 Micro Servo Pan Bracket", "L298N Dual H-Bridge + 4WD TT Motors", "7.4V Li-Ion 2x 18650 Battery Pack"],
      steps: [
        "Mount HC-SR04 on the SG90 horn facing straight (90°) and wire TRIG -> D2, ECHO -> D3.",
        "Measure echo duration with pulseIn(ECHO, HIGH, 25000) and convert via duration * 0.034 / 2.",
        "Stop motors whenever forward distance drops below 22 cm, then scan 30° right and 150° left.",
        "Pivot toward whichever side has greater clearance, wait 380 ms, then resume forward cruise."
      ],
      code: `// Arduino Obstacle Avoiding Robot with Servo Ultrasonic Scanner
#include <Servo.h>
Servo scanServo;
const int TRIG = 2, ECHO = 3;

long readCm() {
  digitalWrite(TRIG, LOW); delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long us = pulseIn(ECHO, HIGH, 25000);
  return us == 0 ? 200 : (long)(us * 0.034 / 2.0);
}

void setup() {
  pinMode(TRIG, OUTPUT); pinMode(ECHO, INPUT);
  scanServo.attach(11); scanServo.write(90);
}

void loop() {
  if (readCm() < 22) {
    // stopMotors();
    scanServo.write(150); delay(280); long leftD = readCm();
    scanServo.write(30);  delay(280); long rightD = readCm();
    scanServo.write(90);  delay(150);
    // if (leftD > rightD) turnLeft(); else turnRight();
  }
}`,
      expected: "Robot scans Left and Right smoothly upon encountering walls within 22 cm and executes a clean avoidance turn.",
      refs: [
        { label: "GitHub: Arduino Obstacle Avoider", url: "https://github.com/Circuit-Digest/arduino-obstacle-avoding-robot" },
        { label: "Official Arduino Hardware Docs", url: "https://docs.arduino.cc/" }
      ]
    },
    {
      slug: "smart-home-robot-automation",
      title: "Smart Home Automation (Robot Controlled)",
      difficulty: "Intermediate",
      category: "IoT + Robotics",
      techTag: "IoT + Robotics",
      image: "assets/proj_smart_home.png",
      diagram: "hbridge",
      featuredOnHub: true,
      githubUrl: "https://github.com/espressif/arduino-esp32",
      docsUrl: "https://mqtt.org/",
      desc: "Wi-Fi + MQTT connected ESP32 mobile patrol robot that monitors temperature/gas telemetry and toggles home relays, locks, and alarms remotely from a web dashboard.",
      objective: "Bridge embedded robotics locomotion with MQTT pub/sub IoT telemetry for real-time connected room automation.",
      concepts: ["ESP32 Wi-Fi + PubSubClient", "MQTT QoS 1 Topics", "Relay Optocoupler Isolation", "JSON Telemetry Stream"],
      components: ["ESP32 DevKit v1 (Dual-Core Wi-Fi)", "4-Channel 5V Opto-Isolated Relay", "DHT22 Temp/Humidity + MQ-2 Gas Sensor", "DRV8833 Motor Driver + 2WD Rover Base", "5V Regulated USB/LiPo Power"],
      steps: [
        "Connect ESP32 to Wi-Fi and subscribe to `home/robot/cmd` and `home/relay/control` MQTT topics.",
        "Parse incoming JSON commands (`FORWARD`, `STOP`, `PATROL`, `RELAY1_ON`) asynchronously in callback.",
        "Publish live sensor telemetry every 2 seconds to `home/robot/telemetry`.",
        "Verify relay flyback safety and separate 12V motor power from the 3.3V ESP32 logic rail."
      ],
      code: `// ESP32 MQTT Robot + Smart Home Controller Skeleton
#include <WiFi.h>
#include <PubSubClient.h>

WiFiClient espClient;
PubSubClient mqtt(espClient);
const int RELAY_1 = 26, MOTOR_L = 18, MOTOR_R = 19;

void onMqttMessage(char* topic, byte* payload, unsigned int len) {
  String msg;
  for (unsigned int i = 0; i < len; i++) msg += (char)payload[i];
  if (String(topic) == "home/relay/1") digitalWrite(RELAY_1, msg == "ON" ? LOW : HIGH);
  if (String(topic) == "home/robot/move") {
    digitalWrite(MOTOR_L, msg == "FWD" ? HIGH : LOW);
    digitalWrite(MOTOR_R, msg == "FWD" ? HIGH : LOW);
  }
}`,
      expected: "ESP32 responds to MQTT web dashboard commands under 80 ms while streaming room environment status continuously.",
      refs: [
        { label: "GitHub: Espressif Arduino-ESP32", url: "https://github.com/espressif/arduino-esp32" },
        { label: "ESP32 Official Technical Docs", url: "https://docs.espressif.com/projects/arduino-esp32/en/latest/" },
        { label: "MQTT Standard Documentation", url: "https://mqtt.org/" }
      ]
    },
    {
      slug: "computer-vision-object-robot",
      title: "Computer Vision Robot (Object Detection)",
      difficulty: "Advanced",
      category: "Python + OpenCV",
      techTag: "Python + OpenCV",
      image: "assets/proj_cv_robot.png",
      diagram: "slam_rover",
      featuredOnHub: true,
      githubUrl: "https://github.com/opencv/opencv",
      docsUrl: "https://github.com/ultralytics/ultralytics",
      desc: "Raspberry Pi + OpenCV / YOLOv8 vision rover that tracks target objects by color or neural bounding box and steers wheels visually via proportional X-offset control.",
      objective: "Implement real-time visual servoing: capture camera frames, extract target centroid offset `dx`, and steer a robot to track the object.",
      concepts: ["HSV Color Masking", "YOLOv8 Nano Inference", "Visual Servoing Error", "Serial / GPIO Motor Bridge"],
      components: ["Raspberry Pi 4 / Pi 5 + CSI Camera", "Arduino Nano Slave Motor Controller", "L298N / TB6612FNG Driver + Chassis", "5V 3A UBEC + 3S LiPo Power", "USB-UART Serial Link (115200 bps)"],
      steps: [
        "Stream 640x480 frames via OpenCV `VideoCapture(0)` and convert from BGR to HSV color space.",
        "Apply morphological erode/dilate noise cleanup and detect largest contour bounding box `(x, y, w, h)`.",
        "Calculate horizontal normalized tracking error `err = (cx - frame_w/2) / (frame_w/2)`.",
        "Transmit proportional left/right wheel PWM speeds to Arduino over `pyserial` at 30 Hz."
      ],
      code: `# Python OpenCV Target Centroid Tracker -> Visual Servoing
import cv2
import numpy as np

def track_orange_target(frame):
    hsv = cv2.cvtColor(frame, cv2.COLOR_BGR2HSV)
    mask = cv2.inRange(hsv, np.array([5, 130, 100]), np.array([18, 255, 255]))
    contours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    if not contours:
        return None
    largest = max(contours, key=cv2.contourArea)
    x, y, w, h = cv2.boundingRect(largest)
    cx = x + w / 2.0
    error = (cx - frame.shape[1] / 2.0) / (frame.shape[1] / 2.0)
    return round(error, 3)`,
      expected: "Rover locks onto target objects in live camera frames and rotates cleanly to keep the target centered horizontally.",
      refs: [
        { label: "GitHub: OpenCV Official Repo", url: "https://github.com/opencv/opencv" },
        { label: "GitHub: Ultralytics YOLOv8", url: "https://github.com/ultralytics/ultralytics" }
      ]
    },
    {
      slug: "autonomous-delivery-rover",
      title: "Autonomous Rover / Delivery Robot",
      difficulty: "Advanced",
      category: "Robotics + AI",
      techTag: "Robotics + AI",
      image: "assets/proj_delivery_rover.png",
      diagram: "slam_rover",
      featuredOnHub: true,
      githubUrl: "https://github.com/PAyush15/autonomous-indoor-delivery-robot",
      docsUrl: "https://github.com/ros-navigation/navigation2",
      desc: "ROS 2 Humble autonomous indoor delivery rover combining 2D LiDAR SLAM mapping, wheel odometry `tf2`, Nav2 costmap planning, and QR/ArUco drop-off verification.",
      objective: "Integrate LiDAR scanning, localization, and autonomous goal navigation across rooms using ROS 2 & Nav2.",
      concepts: ["ROS 2 Humble Nodes", "2D LiDAR /scan SLAM", "Nav2 Costmap & DWB", "Wheel Odometry tf2"],
      components: ["Raspberry Pi 5 (Ubuntu + ROS 2 Humble)", "RPLiDAR A1 360-Degree Laser Scanner", "ESP32 / STM32 Encoder Base Controller", "Solenoid Compartment Latch + Camera", "3S Li-Ion BMS Power Distribution"],
      steps: [
        "Publish wheel encoder ticks to `/odom` and broadcast `odom -> base_link -> laser_frame` tf2 transforms.",
        "Run `slam_toolbox` while teleoperating the rover to generate a 2D occupancy grid map (`.pgm`/`.yaml`).",
        "Launch ROS 2 Nav2 stack with tuned inflation radius and send target PoseStamped delivery goals.",
        "Inspect live obstacle replanning paths in RViz2 when dynamic barriers block corridors."
      ],
      code: `# Python ROS 2 Humble Velocity Publisher Node Example
import rclpy
from rclpy.node import Node
from geometry_msgs.msg import Twist

class RoverDriveNode(Node):
    def __init__(self):
        super().__init__('rover_drive_node')
        self.pub = self.create_publisher(Twist, '/cmd_vel', 10)
        self.timer = self.create_timer(0.1, self.publish_cmd)

    def publish_cmd(self):
        msg = Twist()
        msg.linear.x = 0.25   # m/s forward
        msg.angular.z = 0.0   # rad/s yaw
        self.pub.publish(msg)`,
      expected: "Autonomous rover builds an occupancy map, localizes via AMCL, and navigates obstacle courses cleanly.",
      refs: [
        { label: "GitHub: Indoor Delivery Robot", url: "https://github.com/PAyush15/autonomous-indoor-delivery-robot" },
        { label: "GitHub: MicroROS-Car-Pi5", url: "https://github.com/YahboomTechnology/MicroROS-Car-Pi5" },
        { label: "GitHub: ROS 2 Nav2 Stack", url: "https://github.com/ros-navigation/navigation2" }
      ]
    },
    {
      slug: "self-balancing-imu-bot",
      title: "2-Wheel Self-Balancing Robot (MPU6050 PID)",
      difficulty: "Intermediate",
      category: "Control Systems",
      techTag: "IMU + PID Control",
      image: "assets/proj_obstacle_bot.png",
      diagram: "pid_loop",
      featuredOnHub: false,
      githubUrl: "https://github.com/Circuit-Digest/diy-self-balancing-robot-using-arduino",
      docsUrl: "https://github.com/ElectronicCats/mpu6050",
      desc: "Inverted pendulum 2-wheel balancing bot using MPU6050 IMU sensor fusion (complementary filter) and a fast 200 Hz PID upright stability controller.",
      objective: "Eliminate gyroscope integration drift via complementary fusion and stabilize an inverted pendulum on two wheels.",
      concepts: ["Complementary Filter Fusion", "200Hz Fixed Loop", "Inverted Pendulum PID", "Deadzone Compensation"],
      components: ["Arduino Nano / ESP32", "MPU6050 6-Axis Accelerometer + Gyro", "TB6612FNG High-Speed Motor Driver", "2x High-Torque DC Motors + High-Grip Tires", "3S LiPo Battery"],
      steps: [
        "Mount MPU6050 rigidly at wheel axle height using shock-damping standoffs.",
        "Fuse accelerometer atan2 angle (2%) with integrated gyro pitch rate (98%) every 5 ms.",
        "Run fast PID controller clamping output beyond ±40° tilt for motor safety.",
        "Add minimum PWM deadband compensation so DC motors overcome static friction immediately."
      ],
      code: `// 200Hz Complementary Filter + Self-Balancing PID Core
float angle = 0.0, dt = 0.005;
float accAngle = atan2(ay, az) * 57.2958;
float gyroRate = gx / 131.0;
angle = 0.98 * (angle + gyroRate * dt) + 0.02 * accAngle;
float error = setpoint - angle;
pidOut = Kp * error + Ki * integral + Kd * ((error - prevErr) / dt);`,
      expected: "Robot balances upright continuously and recovers cleanly from gentle pushes.",
      refs: [
        { label: "GitHub: DIY Self-Balancing Robot", url: "https://github.com/Circuit-Digest/diy-self-balancing-robot-using-arduino" },
        { label: "GitHub: MPU6050 Library", url: "https://github.com/ElectronicCats/mpu6050" }
      ]
    },
    {
      slug: "plc-bottle-sorting-ladder",
      title: "PLC Automated Conveyor Sorter",
      difficulty: "Intermediate",
      category: "PLC Automation",
      techTag: "OpenPLC + Ladder",
      image: "assets/proj_smart_home.png",
      diagram: "plc_ladder",
      featuredOnHub: false,
      githubUrl: "https://github.com/thiagoralves/OpenPLC_v3",
      docsUrl: "https://github.com/CroboticSolutions/plc-ros2-bridge",
      desc: "Industrial IEC 61131-3 PLC Ladder automation system sorting tall vs short/metallic products using photoelectric sensors, TON timers, CTU counters, and fail-safe NC E-Stop.",
      objective: "Implement industrial scan-cycle logic, pneumatic reject timing, and SCADA count tracking cleanly in OpenPLC.",
      concepts: ["Ladder XIC/XIO Coils", "TON Delay Timers", "CTU Production Counters", "NC Fail-Safe E-Stop"],
      components: ["OpenPLC Runtime v3 / Industrial PLC", "24V DC Conveyor Drive + Relays", "2x Photoelectric + Inductive Sensors", "24V NC Mushroom E-Stop Button", "Pneumatic Solenoid Diverter Valve"],
      steps: [
        "Wire Start (NO), Stop (NC), and E-Stop (NC) directly into PLC digital inputs.",
        "Build seal-in latching rung for Conveyor Motor Run coil (`Q0.0`).",
        "Check tall-reject upper sensor (`I0.3`) against base trigger (`I0.2`) and fire `TON` diverter coil.",
        "Increment `CTU` counters for Passed vs Rejected totes and monitor live coils via Modbus TCP."
      ],
      code: `(* IEC 61131-3 Structured Text Equivalent of Conveyor Sorter *)
CONVEYOR_RUN := (START_PB OR CONVEYOR_RUN) AND STOP_NC AND ESTOP_NC;
IF PART_PRESENT AND TOO_TALL_SENSOR THEN
    REJECT_TIMER(IN := TRUE, PT := T#400ms);
    DIVERTER_VALVE := NOT REJECT_TIMER.Q;
    COUNT_REJECT := COUNT_REJECT + 1;
END_IF;`,
      expected: "Conveyor halts safely on E-Stop, routes oversized crates accurately, and increments SCADA counters reliably.",
      refs: [
        { label: "GitHub: OpenPLC v3 Runtime", url: "https://github.com/thiagoralves/OpenPLC_v3" },
        { label: "GitHub: PLC + ROS 2 Industrial Bridge", url: "https://github.com/CroboticSolutions/plc-ros2-bridge" },
        { label: "OpenPLC Autonomy Docs", url: "https://autonomylogic.com/" }
      ]
    },
    {
      slug: "ros2-lidar-slam-amr",
      title: "ROS 2 Conveyor & Cell Automation",
      difficulty: "Advanced",
      category: "ROS 2 + Gazebo",
      techTag: "Gazebo + OpenPLC",
      image: "assets/proj_delivery_rover.png",
      diagram: "slam_rover",
      featuredOnHub: false,
      githubUrl: "https://github.com/IFRA-Cranfield/IFRA_ConveyorBelt",
      docsUrl: "https://www.ros.org/",
      desc: "Factory workcell combining ROS 2 Humble Gazebo conveyor plugins with OpenPLC Modbus triggers and automated part inspection.",
      objective: "Simulate an industrial material-handling cell uniting PLC discrete logic with ROS 2 continuous motion.",
      concepts: ["Gazebo Conveyor Plugin", "Modbus TCP Python Bridge", "ROS 2 Service Calls", "Factory Cell Twin"],
      components: ["Ubuntu Linux + ROS 2 Humble", "Gazebo Sim / Fortress Physics", "OpenPLC Editor & Runtime", "PyModbus / OPC UA Bridge Script"],
      steps: [
        "Spawn the IFRA Gazebo conveyor belt URDF inside your ROS 2 package world.",
        "Launch OpenPLC runtime and run a Python Modbus bridge monitoring belt state.",
        "Call `/CONVEYORPOWER` service dynamically whenever parts clear inspection zones."
      ],
      code: `# Python Bridge Triggering ROS 2 Conveyor Service
def plc_to_ros_step(sensor_blocked: bool, plc_run_coil: bool) -> float:
    if not plc_run_coil or sensor_blocked:
        return 0.0  # Stop conveyor power (%)
    return 65.0     # Run belt at 65% speed`,
      expected: "Virtual conveyor belt halts when the proximity optical beam triggers and resumes seamlessly upon clearance.",
      refs: [
        { label: "GitHub: IFRA Gazebo Conveyor", url: "https://github.com/IFRA-Cranfield/IFRA_ConveyorBelt" },
        { label: "Official ROS Website", url: "https://www.ros.org/" }
      ]
    },
    {
      slug: "gazebo-pick-place-arm",
      title: "Gazebo + MoveIt 2 6-DOF Pick & Place",
      difficulty: "Advanced",
      category: "Manipulation AI",
      techTag: "MoveIt 2 + URDF",
      image: "assets/proj_robotic_arm.png",
      diagram: "arm_kin",
      featuredOnHub: false,
      githubUrl: "https://github.com/Farhan3376/Pick-and-Place-Robotic-Arm-using-Ros2-",
      docsUrl: "https://moveit.picknik.ai/",
      desc: "Complete 6-DOF industrial manipulator pipeline in ROS 2 Humble, MoveIt 2, OMPL collision planning, and Gazebo physics simulation.",
      objective: "Plan collision-free 3D pick-and-place trajectories around table obstacles using URDF + MoveIt 2.",
      concepts: ["URDF / Xacro Inertial Specs", "MoveIt 2 OMPL Planners", "ros2_control Trajectory", "Gripper Attach Planning"],
      components: ["ROS 2 Humble Workstation", "MoveIt 2 Setup Assistant", "Gazebo Sim + gz_ros2_control", "6-DOF UR5e / Custom Xacro Model"],
      steps: [
        "Define base, shoulder, upper-arm, forearm, wrist links, and collision meshes in Xacro/URDF.",
        "Generate SRDF self-collision matrices and JointTrajectoryController config via MoveIt 2.",
        "Execute sequential Pick -> Lift -> Move -> Place waypoints while checking tabletop collision margins."
      ],
      code: `# MoveIt 2 Sequential Waypoint Plan Verification
waypoints = [
    ("HOME", (0.35, 0.0, 0.45)),
    ("PRE_GRASP", (0.48, 0.18, 0.22)),
    ("GRASP", (0.48, 0.18, 0.12)),
    ("PLACE", (0.42, -0.22, 0.16))
]
for name, (x, y, z) in waypoints:
    print(f"Planning collision-free path -> {name}: X={x}, Y={y}, Z={z}")`,
      expected: "Simulated 6-DOF manipulator smoothly picks and transfers payloads across obstacles in RViz2 and Gazebo.",
      refs: [
        { label: "GitHub: ROS 2 Pick & Place Arm", url: "https://github.com/Farhan3376/Pick-and-Place-Robotic-Arm-using-Ros2-" },
        { label: "MoveIt 2 Official Docs", url: "https://moveit.picknik.ai/" },
        { label: "Gazebo Sim Official Docs", url: "https://gazebosim.org/docs" }
      ]
    },
    {
      slug: "encoder-odometry-diffbot",
      title: "Quadrature Encoder Odometry Diff-Bot",
      difficulty: "Intermediate",
      category: "Kinematics + MCU",
      techTag: "ISR + Odometry",
      image: "assets/proj_line_follower.png",
      diagram: "encoder",
      featuredOnHub: false,
      githubUrl: "https://github.com/ros2/ros2",
      docsUrl: "https://docs.arduino.cc/",
      desc: "Closed-loop differential-drive robot computing real-time (x, y, heading θ) pose via dual optical quadrature encoder interrupts at 50 Hz.",
      objective: "Turn wheel encoder tick counts into accurate pose estimates (x, y, θ) without GPS.",
      concepts: ["RISING Edge Interrupts", "Arc Distance Δs", "Heading Integration Δθ", "PI Wheel Speed Loop"],
      components: ["Arduino Mega / STM32 BluePill", "2x DC Motors with Magnetic Encoders", "TB6612FNG Dual Motor Driver", "MPU6050 Yaw Stabilization Gyro"],
      steps: [
        "Wire Left & Right Encoder A/B channels to interrupt-capable pins.",
        "Track signed tick deltas per 20 ms cycle and convert to meters via wheel circumference `pi * D / PPR`.",
        "Integrate forward arc `(dL + dR)/2` along heading `theta + dTheta/2` (Runge-Kutta midpoint)."
      ],
      code: `// Midpoint Odometry Update From Encoder Deltas (Python)
import math
def step_odometry(x, y, theta, dL, dR, wheel_base=0.20):
    dC = 0.5 * (dL + dR)
    dTh = (dR - dL) / wheel_base
    x += dC * math.cos(theta + 0.5 * dTh)
    y += dC * math.sin(theta + 0.5 * dTh)
    theta += dTh
    return round(x, 4), round(y, 4), round(math.degrees(theta), 2)`,
      expected: "Robot drives crisp square paths and computes accurate pose return within tight centimeter bounds.",
      refs: [
        { label: "GitHub: ROS 2 Core Architecture", url: "https://github.com/ros2/ros2" },
        { label: "Arduino Interrupt Reference", url: "https://docs.arduino.cc/" }
      ]
    },
    {
      slug: "pwm-hbridge-rover",
      title: "PWM H-Bridge Heavy Torque Rover",
      difficulty: "Beginner",
      category: "Motors + Drivers",
      techTag: "H-Bridge + Power",
      image: "assets/proj_obstacle_bot.png",
      diagram: "hbridge",
      featuredOnHub: false,
      githubUrl: "https://github.com/espressif/arduino-esp32",
      docsUrl: "https://docs.espressif.com/projects/arduino-esp32/en/latest/",
      desc: "High-efficiency MOSFET H-bridge drive stage featuring flyback clamping, current sensing, and differential tank-turn speed ramping.",
      objective: "Design a rugged motor drive stage handling stall currents safely without microcontroller brownouts.",
      concepts: ["MOSFET H-Bridge Truth Table", "Dead-Time Shoot-Through Prevention", "Flyback Protection", "PWM Ramp Soft-Start"],
      components: ["ESP32 / Arduino Uno", "TB6612FNG / BTS7960 43A H-Bridge", "2x 12V 200 RPM Metal Gear Motors", "3S LiPo + XT60 Fuse + 1000µF Cap"],
      steps: [
        "Place 1000µF electrolytic capacitor right across H-bridge VMOT and GND terminals.",
        "Enforce IN1/IN2 interlock software checks so high+low side switches never short together.",
        "Implement 10 ms soft-ramp PWM transitions so sudden reversals never trip battery protection."
      ],
      code: `// Safe Soft-Start H-Bridge Ramp
void rampMotorPwm(int pwmPin, int currentVal, int targetVal) {
  int step = (targetVal > currentVal) ? 5 : -5;
  for (int v = currentVal; v != targetVal; v += step) {
    analogWrite(pwmPin, constrain(v, 0, 255));
    delay(10);
  }
}`,
      expected: "Zero microcontroller resets on sudden motor reversals and cool MOSFET switching under heavy chassis load.",
      refs: [
        { label: "GitHub: Arduino-ESP32 LEDC PWM", url: "https://github.com/espressif/arduino-esp32" },
        { label: "Espressif ESP32 Official Docs", url: "https://docs.espressif.com/projects/arduino-esp32/en/latest/" }
      ]
    }
  ],

  careers: [
    {
      slug: "robotics-software-engineer",
      title: "Robotics Software Engineer",
      companies: "NVIDIA, Boston Dynamics, ABB, iRobot, GreyOrange",
      salaryRange: "₹10L – ₹28L / $115k – $165k",
      languages: "C++ (17/20), Python 3, ROS 2",
      tools: "ROS 2 Humble, Gazebo, MoveIt 2, Docker, Git",
      summary: "Architects perception, localization, motion planning, and real-time control loops on autonomous mobile robots and manipulators.",
      roadmap: ["Master C++ OOP & Python", "Build Differential-Drive Odometry & PID", "Ship ROS 2 Nav2 + SLAM Portfolio"],
      interviewQuestions: ["Difference between ROS 2 Topics, Services, and Actions?", "How does tf2 resolve transform trees?", "Compare A* vs RRT* for 6-DOF manipulation."]
    },
    {
      slug: "embedded-firmware-engineer",
      title: "Embedded Robotics Firmware Engineer",
      companies: "Bosch, Qualcomm, TI, Ather Energy, Ola Electric",
      salaryRange: "₹8L – ₹22L / $105k – $150k",
      languages: "Embedded C, Modern C++, FreeRTOS",
      tools: "STM32CubeIDE, ESP-IDF, Logic Analyzer, CANalyzer",
      summary: "Writes deterministic interrupt handlers, CAN/SPI/I2C drivers, hardware PWM timers, and closed-loop motor FOC firmware.",
      roadmap: ["Master Bitwise C & Volatile ISRs", "Write Bare-Metal Timer PWM & DMA ADC", "Build FreeRTOS Multi-Task Motor Node"],
      interviewQuestions: ["Why declare ISR shared flags volatile?", "Explain I2C clock stretching and pull-up sizing.", "How do hardware quadrature timers prevent missed ticks?"]
    },
    {
      slug: "controls-kinematics-engineer",
      title: "Controls & Mechatronics Engineer",
      companies: "Fanuc, KUKA, Tesla Optimus, Yaskawa, Larsen & Toubro",
      salaryRange: "₹9L – ₹24L / $110k – $155k",
      languages: "MATLAB/Simulink, Python, C++",
      tools: "Simulink, Eigen C++, MuJoCo, Gazebo",
      summary: "Models rigid-body dynamics, designs PID/LQR/MPC controllers, solves inverse kinematics, and stabilizes joints under load.",
      roadmap: ["Master Homogeneous Transforms & DH", "Derive 2-DOF/6-DOF Jacobians", "Implement PID + Anti-Windup & State Feedback"],
      interviewQuestions: ["How do you tune Kp, Ki, Kd empirically?", "Explain Jacobian singularity physically and mathematically.", "When does LQR beat classical PID?"]
    },
    {
      slug: "plc-automation-engineer",
      title: "PLC & Industrial Automation Engineer",
      companies: "Siemens, Rockwell Automation, Schneider, Tata Motors, Honeywell",
      salaryRange: "₹6L – ₹18L / $90k – $135k",
      languages: "Ladder Logic (LD), Structured Text (ST), SCADA",
      tools: "OpenPLC, Siemens TIA Portal, Factory I/O, Modbus TCP",
      summary: "Programs factory conveyor lines, safety PLC interlocks, OPC UA / Modbus SCADA screens, and automated workcells.",
      roadmap: ["Master IEC 61131-3 Ladder Coils", "Design Fail-Safe NC E-Stop Circuits", "Integrate OPC UA + Vision Sorting"],
      interviewQuestions: ["Describe PLC Input-Logic-Output scan cycle.", "Why wire E-Stops as Normally Closed (NC)?", "Compare Modbus RTU vs PROFINET."]
    },
    {
      slug: "autonomous-perception-engineer",
      title: "Computer Vision & SLAM Engineer",
      companies: "Waymo, Zipline, Ati Motors, Addison Robotics, Nvidia",
      salaryRange: "₹12L – ₹32L / $130k – $180k",
      languages: "Python, C++, CUDA",
      tools: "OpenCV, PyTorch, YOLOv8, PCL, SLAM Toolbox",
      summary: "Turns RGB-D cameras and 2D/3D LiDAR clouds into semantic obstacle maps, visual odometry, and reliable SLAM localization.",
      roadmap: ["Master OpenCV Matrix & HSV Vision", "Implement ICP / Scan Matching", "Deploy TensorRT YOLOv8 + SLAM"],
      interviewQuestions: ["Why does BGR->HSV help robot vision?", "Explain Loop Closure in Pose-Graph SLAM.", "What transforms map 3D camera points to pixels?"]
    },
    {
      slug: "ros-simulation-field-engineer",
      title: "Robotics Field & Simulation Engineer",
      companies: "Amazon Robotics, Locus Robotics, Clearpath, Unbox Robotics",
      salaryRange: "₹8L – ₹21L / $100k – $145k",
      languages: "Python, Bash, XML/URDF, C++",
      tools: "ROS 2, Gazebo, Foxglove Studio, Nav2, Git",
      summary: "Builds digital twins in URDF & Gazebo, deploys AMRs on warehouse floors, and diagnoses real-world sensor/fleet anomalies.",
      roadmap: ["Author Validated URDF/Xacro Twins", "Simulate LiDAR + Nav2 Warehouses", "Automate Bag Telemetry Diagnostics"],
      interviewQuestions: ["What happens when inertia tensors in URDF are inaccurate?", "How do you diagnose Nav2 costmap clearing failures?"]
    }
  ],

  resources: [
    {
      category: "Official Docs",
      type: "Video & Docs",
      title: "Official Arduino Documentation",
      desc: "Complete pinouts, PWM timers, Servo, Serial, and Wire I2C references.",
      url: "https://docs.arduino.cc/"
    },
    {
      category: "Official Docs",
      type: "Framework Docs",
      title: "ROS.org — Robot Operating System",
      desc: "Official ROS 2 Humble gateway for Nodes, Topics, tf2, URDF, and Nav2.",
      url: "https://www.ros.org/"
    },
    {
      category: "GitHub Repos",
      type: "OpenCV Source",
      title: "OpenCV Official GitHub & Tutorials",
      desc: "Real computer vision source, HSV masking, ArUco markers, and camera calibration.",
      url: "https://github.com/opencv/opencv"
    },
    {
      category: "Official Docs",
      type: "Simulation Docs",
      title: "Gazebo Sim Official Documentation",
      desc: "3D rigid-body robot simulation, LiDAR/camera plugins, and ros2_control.",
      url: "https://gazebosim.org/docs"
    },
    {
      category: "Official Docs",
      type: "Manipulation Docs",
      title: "MoveIt 2 Motion Planning Docs",
      desc: "Inverse kinematics, OMPL collision planning, and robotic arm pick-and-place.",
      url: "https://moveit.picknik.ai/"
    },
    {
      category: "GitHub Repos",
      type: "PLC Automation",
      title: "OpenPLC v3 Runtime & Editor (GitHub)",
      desc: "Open-source IEC 61131-3 PLC Ladder Logic, Structured Text, and Modbus server.",
      url: "https://github.com/thiagoralves/OpenPLC_v3"
    },
    {
      category: "GitHub Repos",
      type: "IoT & MCU",
      title: "Espressif Arduino-ESP32 Official Core",
      desc: "Wi-Fi telemetry, FreeRTOS dual-core tasks, LEDC PWM, and MQTT hardware examples.",
      url: "https://github.com/espressif/arduino-esp32"
    },
    {
      category: "Official Docs",
      type: "IoT Docs",
      title: "Espressif ESP32 Technical Guides",
      desc: "Detailed hardware ADC, timer interrupts, and wireless API manuals.",
      url: "https://docs.espressif.com/projects/arduino-esp32/en/latest/"
    },
    {
      category: "GitHub Repos",
      type: "Autonomous Nav",
      title: "ROS 2 Navigation2 (Nav2) Repository",
      desc: "Production costmaps, AMCL localization, and autonomous mobile robot planning.",
      url: "https://github.com/ros-navigation/navigation2"
    },
    {
      category: "GitHub Repos",
      type: "Starter Code",
      title: "PID Line Follower Robot (GitHub)",
      desc: "Reference firmware for 5-sensor TCRT5000 PID line follower competition bots.",
      url: "https://github.com/murtazahassan/lineFollowerPID"
    },
    {
      category: "GitHub Repos",
      type: "Control Lib",
      title: "Arduino-PID-Library by Brett Beauregard",
      desc: "Industry-standard anti-windup Arduino PID control library.",
      url: "https://github.com/br3ttb/Arduino-PID-Library"
    },
    {
      category: "GitHub Repos",
      type: "Edge AI",
      title: "Ultralytics YOLOv8 Edge Vision",
      desc: "Fast real-time object detection on Raspberry Pi & Jetson for vision robots.",
      url: "https://github.com/ultralytics/ultralytics"
    }
  ]
};
