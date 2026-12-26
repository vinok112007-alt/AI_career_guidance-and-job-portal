(function () {
  const DATA = window.ROBOTICS_DOMAIN_DATA || { modules: [], resources: [] };
  const _ROB_API_ORIGIN = window.location.port === "8000" ? window.location.origin : (["127.0.0.1", "localhost", ""].includes(window.location.hostname) ? "http://127.0.0.1:8000" : "https://ai-career-guidance-and-job-portal-1.onrender.com");
  const API_BASE = `${_ROB_API_ORIGIN}/api/robotics`;
  const MOD_KEY = "roboticsDomain.modules.v1";
  const TOPIC_KEY = "roboticsDomain.topics.v1";

  const LESSON_BANK = {
    "basics-of-electronics": {
      practiceCat: "electronics",
      overview: "Master Ohm's Law, KVL/KCL, pull-up/pull-down resistors, MOSFET low-side switching, flyback diodes, and LiPo buck converter sizing for safe robot hardware.",
      realWorld: "Every brushed/BLDC motor driver, relay board, and MCU rail relies on clean flyback clamping and buck regulation to avoid logic brownouts.",
      topics: [
        { name: "Ohm's Law, Voltage Dividers & Pull-Ups", diagram: "motor_drive", note: "Current I = V / R limits LED and sensor current. Voltage dividers scale 5V encoder outputs safely down to 3.3V ESP32/STM32 ADC pins (Vout = Vin · R2 / (R1 + R2)). Internal/external 10kΩ pull-ups prevent floating button pins.", example: "Scaling a 5V ultrasonic ECHO pin to a 3.3V ESP32 GPIO using 1kΩ + 2kΩ divider resistors.", pq: ["Compute LED series resistor for 5V GPIO (Vf=2.0V, I=15mA).", "Design a voltage divider monitoring a 12V 3S LiPo down to <= 3.3V."], mcq: { q: "For 5V supply and LED Vf=2V at 15mA, what resistor value is needed?", opts: ["100 Ω", "200 Ω", "470 Ω", "1 kΩ"], ans: 1, exp: "(5V - 2V) / 0.015A = 200 Ω." } },
        { name: "MOSFET Switches & Flyback Diodes", diagram: "hbridge", note: "Logic-level N-channel MOSFETs (e.g. IRLZ44N) switch high motor/solenoid currents from tiny 3.3V/5V MCU signals. Always wire a reverse 1N4007/Schottky flyback diode across inductive coils to suppress V = L·dI/dt voltage spikes.", example: "Driving a 12V conveyor solenoid valve safely from an Arduino pin without frying GPIO silicon.", pq: ["Explain why BJT base needs a series resistor while MOSFET gate uses a pull-down + gate resistor.", "Place a flyback diode correctly across a DC fan coil."], mcq: { q: "Why is a flyback diode placed reverse-biased across a DC motor coil?", opts: ["Increase speed", "Clamp reverse inductive voltage spikes when turning OFF", "Step up battery voltage", "Invert polarity"], ans: 1, exp: "Inductors fight sudden current cut-off; the diode provides a safe circulating current loop." } },
        { name: "LiPo Battery C-Rating & Buck Regulators", diagram: "pwm_wave", note: "A 2200mAh 20C 3S LiPo supplies 11.1V nominal and up to 44A continuous discharge. Step down 11.1V to 5V logic via high-efficiency (>90%) switching LM2596/MP1584 buck converters instead of hot 7805 linear regulators.", example: "Powering Raspberry Pi 5 (5V 5A) and 12V DC motors simultaneously from one 3S LiPo battery.", pq: ["Compute max continuous current of a 1500mAh 25C battery pack.", "Compare heat dissipated by 7805 linear regulator vs switching buck at 1A."], mcq: { q: "Max continuous current for a 2200mAh (2.2Ah) 30C LiPo battery equals:", opts: ["22 A", "44 A", "66 A", "12 A"], ans: 2, exp: "I_max = Capacity(Ah) × C-rating = 2.2 × 30 = 66 A." } },
        { name: "Star Grounding & Decoupling Capacitors", diagram: "encoder", note: "High-current motor ground return traces cause voltage bounce. Keep motor high-current ground separate up to the battery negative terminal (Star Ground), and place 100nF ceramic + 1000µF electrolytic caps near motor drivers.", example: "Stopping random Arduino resets when both DC wheels reverse direction together.", pq: ["Sketch a star-ground layout for battery, L298N, and Arduino Nano.", "Why place 100nF ceramic capacitors directly across brushed motor terminals?"], mcq: { q: "Where should a 1000µF decoupling capacitor be mounted on a robot?", opts: ["USB cable", "Directly across H-bridge VMOT and GND terminals", "In series with Echo pin", "On I2C SDA line"], ans: 1, exp: "Close to VMOT/GND it absorbs sudden current transients and brushed commutator spikes." } }
      ],
      refs: [{ title: "Official Arduino Docs", url: "https://docs.arduino.cc/" }, { title: "ESP32 Hardware Reference", url: "https://docs.espressif.com/projects/arduino-esp32/en/latest/" }]
    },
    "programming-fundamentals": {
      practiceCat: "electronics",
      overview: "Master Embedded C/C++ structs, bitwise register masks, volatile interrupt safety, non-blocking millis() state machines, and Python vector scripts.",
      realWorld: "Flight controllers, wheeled rovers, and arm firmware avoid `delay()` so ultrasonic scans, PID updates, and telemetry run concurrently without stalling.",
      topics: [
        { name: "Bitwise Flags & Hardware Registers", diagram: "encoder", note: "Set bit n via `reg |= (1 << n)`, clear bit n via `reg &= ~(1 << n)`, toggle via `reg ^= (1 << n)`, and test via `(reg >> n) & 1`. Used in Arduino/STM32 port manipulation.", example: "Turning motor enable pins HIGH in 2 CPU cycles instead of slower digitalWrite() overhead.", pq: ["Write C function setting bits 2 and 5 while clearing bit 0.", "Pack two 4-bit sensor nibbles into one uint8_t byte."], mcq: { q: "Which bitwise operation clears bit 4 of register PORTD?", opts: ["PORTD |= (1<<4);", "PORTD &= ~(1<<4);", "PORTD ^= (1<<4);", "PORTD = 0;"], ans: 1, exp: "ANDing with inverted bitmask ~(1<<4) forces bit 4 to 0 while keeping all other bits intact." } },
        { name: "Non-Blocking millis() Timing Loops", diagram: "pid_loop", note: "Blocking `delay(100)` pauses sensor reading and PID stability. Non-blocking state machines compare `(now - prevTime >= interval)` to run a 200Hz PID loop alongside a 10Hz LiDAR scan.", example: "Blinking status LED at 2Hz while sampling MPU6050 IMU at 200Hz simultaneously.", pq: ["Implement multi-rate scheduler running 5ms PID and 100ms telemetry prints.", "Convert blocking blink loop to non-blocking finite-state machine."], mcq: { q: "Why is `millis()` subtraction `(now - prev >= dt)` preferred over `delay()` in robotics?", opts: ["delay() shuts down battery", "delay() blocks sensor sampling and control loops", "millis() doubles clock frequency", "delay() disables PWM hardware"], ans: 1, exp: "Non-blocking timing ensures high-frequency control and communication tasks keep executing smoothly." } },
        { name: "Volatile ISR Flags & Ring Buffers", diagram: "pwm_wave", note: "Variables modified inside hardware interrupt service routines must be qualified `volatile` so C++ compilers never cache stale register values. Ring buffers store incoming UART/LiDAR bytes cleanly.", example: "Counting quadrature encoder edges inside attachInterrupt() without dropping ticks.", pq: ["Write circular ring buffer push/pop in Python or C.", "Compute safe atomic 32-bit encoder copy inside Arduino loop()."], mcq: { q: "Why use `volatile` on variables modified inside an Interrupt Service Routine?", opts: ["Increase flash storage", "Prevent compiler optimization from caching stale reads", "Enable floating point", "Increase Baud rate"], ans: 1, exp: "Compiler must re-read memory every access because interrupts mutate it asynchronously." } },
        { name: "Python Vector Math & Serial Framing", diagram: "ros2_graph", note: "Robotics compute nodes in Python parse JSON/CSV telemetry packets over `pyserial`, clamp motor commands safely, and run math transforms via `math`/`numpy`.", example: "Streaming Cartesian inverse kinematics `(x,y,z)` from Python OpenCV tracker to Arduino servos.", pq: ["Parse comma-separated sensor telemetry strings and compute rolling average.", "Build safe `clamp(val, min_v, max_v)` utility."], mcq: { q: "Why add start/end frame delimiters (e.g., `<val1,val2>\\n`) in UART serial robotics protocols?", opts: ["Slow down baud rate", "Prevent partial/corrupted packet synchronization bugs", "Convert UART into I2C", "Save SRAM"], ans: 1, exp: "Clear delimiters let receivers discard partial frames and sync reliably." } }
      ],
      refs: [{ title: "Arduino Language Reference", url: "https://docs.arduino.cc/" }, { title: "GitHub: Python + Arduino Arm Bridge", url: "https://github.com/smart-methods/robot_arm_arduino_python" }]
    },
    "microcontrollers-pwm": {
      practiceCat: "mcu",
      overview: "Master Arduino Uno, ESP32, and STM32 GPIOs, hardware PWM timers (50Hz servo & 20kHz DC motor), ADC sensor mapping, and UART/I2C/SPI buses.",
      realWorld: "Every physical robot separates high-level AI (Raspberry Pi) from deterministic real-time motor/encoder microcontrollers (ESP32/STM32).",
      topics: [
        { name: "50Hz Servo & High-Freq Motor PWM", diagram: "pwm_wave", note: "Pulse Width Modulation varies duty cycle D = Ton / T. Standard servos use 50Hz (20ms period) with 1000µs (0°) to 2000µs (180°) pulses; DC motors run at 15–25kHz above human hearing.", example: "Driving 4-DOF arm joints smoothly while preventing whining noise on chassis gear motors.", pq: ["Map servo angle 0–180° to pulse width 500–2500µs.", "Convert 0..100% throttle to 8-bit (0..255) or 12-bit PWM."], mcq: { q: "Standard RC hobby servo control period and neutral (90°) pulse width:", opts: ["10ms period / 0.5ms", "20ms (50Hz) period / 1.5ms", "1ms period / 500µs", "50ms period / 5ms"], ans: 1, exp: "50Hz frame (20ms) uses 1.5ms pulse for 90° center." } },
        { name: "12-Bit ADC & Sensor Linearization", diagram: "lidar_scan", note: "Microcontrollers quantize 0..Vref voltage into integer counts (0..1023 on 10-bit Uno, 0..4095 on 12-bit ESP32/STM32): V = (raw / maxCount) * Vref.", example: "Measuring battery LiPo voltage and ultrasonic/IR sensor reflections continuously.", pq: ["Convert raw 12-bit ADC count 3072 at Vref=3.3V into Voltage.", "Compute temperature/distance scaling from ADC counts."], mcq: { q: "On a 12-bit ADC (Vref=3.3V), reading 2048 equals approximately:", opts: ["0.82 V", "1.65 V", "2.48 V", "3.30 V"], ans: 1, exp: "2048 / 4095 × 3.3V ≈ 1.65 V." } },
        { name: "UART, I2C & SPI Communication Buses", diagram: "ros2_graph", note: "UART uses async TX/RX for GPS/Raspberry Pi; I2C (SDA/SCL + 4.7kΩ pull-ups) shares IMU/OLED/PCA9685 on 2 wires; SPI reaches 10+ MHz for encoders and displays.", example: "Polling MPU6050 IMU over 400kHz Fast-Mode I2C at address 0x68.", pq: ["Calculate UART frame time at 115200 baud (8N1 = 10 bits/byte).", "Compare I2C address bus vs SPI Chip Select pins."], mcq: { q: "Which bus requires external pull-up resistors (typically 4.7kΩ) on SDA and SCL lines?", opts: ["UART", "I2C", "SPI", "PWM"], ans: 1, exp: "I2C uses open-drain drivers that only pull LOW and rely on pull-up resistors for HIGH." } },
        { name: "Quadrature Encoder Hardware ISRs", diagram: "encoder", note: "Comparing Channel A & B rising/falling edges (90° phase offset) measures both wheel speed and signed direction (+/- ticks) accurately.", example: "Tracking left/right wheel travel in millimeters to compute robot odometry.", pq: ["Convert deltaTicks with GearRatio & PPR into RPM.", "Determine forward/reverse direction from A/B state transitions."], mcq: { q: "Why do quadrature encoders output two signals (Channel A & B) 90° out of phase?", opts: ["Double battery voltage", "Determine rotation direction (CW vs CCW) and boost resolution", "Reduce current draw", "Connect over Wi-Fi"], ans: 1, exp: "Phase lead tells whether the shaft turns clockwise or counter-clockwise." } }
      ],
      refs: [{ title: "Arduino Reference", url: "https://docs.arduino.cc/" }, { title: "ESP32 Docs", url: "https://docs.espressif.com/projects/arduino-esp32/en/latest/" }]
    },
    "sensors-perception": {
      practiceCat: "sensors",
      overview: "Master Ultrasonic TOF, TCRT5000 IR arrays, optical encoders, and MPU6050 IMU sensor fusion with Complementary & Kalman filtering.",
      realWorld: "Every autonomous robot perceives distance, tilt, and floor markers by calibrating noisy raw voltages into clean physical units.",
      topics: [
        { name: "HC-SR04 Ultrasonic Time-of-Flight", diagram: "lidar_scan", note: "Send 10µs HIGH pulse on TRIG; measure ECHO HIGH duration `t` in microseconds. Distance cm = (t × 0.0343) / 2 (round-trip divided by 2).", example: "Obstacle avoidance scanner sweeping 30°–150° to pick clear direction.", pq: ["Convert echo duration µs into cm accurately.", "Detect out-of-range timeouts cleanly."], mcq: { q: "Why divide speed×time by 2 in HC-SR04 ultrasonic ranging?", opts: ["Sensor uses 2 transducers", "Sound travels to the target and back to receiver", "5V divider", "ADC factor"], ans: 1, exp: "Echo duration measures total round-trip sound travel." } },
        { name: "TCRT5000 IR Line Array Calibration", diagram: "pid_loop", note: "Min-max normalize each of 5 sensors between 0 and 1000 using recorded white/black floor sweeps, then compute weighted line centroid error.", example: "High-speed competition line follower detecting hairline turns smoothly.", pq: ["Compute weighted centroid error (-2000 to +2000) across 5 sensors.", "Handle all-white line loss safely."], mcq: { q: "Why run a min-max floor calibration sweep before starting a PID line follower?", opts: ["Heat up LEDs", "Compensate for ambient room sunlight and varying mat reflectivity", "Increase motor RPM", "Bypass PWM"], ans: 1, exp: "Ambient IR reflection shifts drastically between rooms." } },
        { name: "MPU6050 Complementary IMU Fusion", diagram: "encoder", note: "Combine fast low-drift-short-term Gyroscope integration (α = 0.98) with noisy-but-drift-free Accelerometer atan2 tilt (1 - α = 0.02): θ = 0.98·(θ + ω·dt) + 0.02·θ_acc.", example: "Balancing a 2-wheel inverted pendulum robot at 200Hz cleanly.", pq: ["Implement single-step complementary filter in Python/C++.", "Convert raw 16-bit gyro LSB/deg/s (÷ 131.0) into deg/s."], mcq: { q: "In complementary filtering, why fuse gyroscope and accelerometer data?", opts: ["Gyros drift over time; accelerometers catch motor vibration noise", "Accels can't measure tilt", "Gyros only use analog", "To save power"], ans: 0, exp: "Fusing high-pass gyro with low-pass accel solves both weaknesses." } },
        { name: "EMA Low-Pass & Median Outlier Filtering", diagram: "pwm_wave", note: "Median filter over a 5-sample window strips single ultrasonic multipath spikes; Exponential Moving Average `y = alpha*x + (1-alpha)*y` smooths analog jitter.", example: "Preventing phantom ultrasonic obstacle spikes from stalling mobile rovers.", pq: ["Apply EMA smoothing on noisy sensor arrays.", "Compute sliding 5-point median cleanly."], mcq: { q: "Which filter best removes sudden single-frame ultrasonic echo spikes without blurring step edges?", opts: ["Raw average", "Median filter", "Differentiator", "Gain amplifier"], ans: 1, exp: "Median ignores single outlier extremes cleanly." } }
      ],
      refs: [{ title: "GitHub: MPU6050 Driver", url: "https://github.com/ElectronicCats/mpu6050" }, { title: "GitHub: Obstacle Avoider", url: "https://github.com/Circuit-Digest/arduino-obstacle-avoding-robot" }]
    },
    "mechanics-actuators": {
      practiceCat: "electronics",
      overview: "Size robot motors properly using Torque = Force × Lever Arm, gear ratio efficiency, brushed DC vs BLDC vs Stepper vs Servo, and MOSFET H-bridge drivers.",
      realWorld: "Picking an undersized servo melts plastic gears; choosing a matched planetary gearhead & MOSFET H-bridge keeps torque crisp and cool.",
      topics: [
        { name: "Torque, Gear Ratios & Arm Payload Sizing", diagram: "motor_drive", note: "Worst-case joint torque equals LoadWeight × LinkLength + LinkMass × (LinkLength/2). Add 2x safety factor for dynamic acceleration: τ_req = 2 × (m·g·L).", example: "Selecting a 10 kg·cm MG996R servo for a 300g payload at 20cm arm reach.", pq: ["Calculate N·m torque required to hold 0.5kg at 0.3m horizontal reach.", "Convert gear ratio + efficiency into output RPM & torque."], mcq: { q: "When lifting a weight at arm length L horizontally, increasing L from 0.2m to 0.4m changes required torque by:", opts: ["Halves it", "Doubles it (2x)", "Quadruples it", "No change"], ans: 1, exp: "τ = F × L scales linearly with lever arm length." } },
        { name: "Brushed DC vs Stepper vs BLDC vs Servo", diagram: "pwm_wave", note: "Use Geared DC + Encoders for mobile wheels; Stepper motors (A4988/TMC2209 microstepping) for CNC/3D printers; Servos for bounded 0-180° joints; FOC BLDC for drones/legged bots.", example: "Choosing closed-loop NEMA17 steppers vs servos for a desktop SCARA plotter.", pq: ["Calculate linear step resolution for 200-step motor + 16x microstepping.", "Compare stall current vs no-load current."], mcq: { q: "Which actuator is best suited for an open-loop 3D printer axis requiring precise sub-millimeter step increments?", opts: ["Ungeared DC motor", "Stepper motor with microstepping driver", "50Hz continuous servo", "Pneumatic piston"], ans: 1, exp: "Steppers advance fixed discrete angular increments per pulse." } },
        { name: "H-Bridge PWM Direction & Shoot-Through", diagram: "hbridge", note: "Never close high-side and low-side switches of the same half-bridge leg simultaneously (shoot-through short!). Use TB6612FNG/DRV8833/BTS7960 over hot L298N.", example: "Reversing heavy 12V robot wheels safely using soft PWM ramping.", pq: ["Write safe H-Bridge IN1/IN2 truth table handler.", "Calculate power wasted as heat on L298N (2V drop @ 2A = 4W!)."], mcq: { q: "Why does TB6612FNG outperform L298N on battery-powered robots?", opts: ["Uses low-Rds(on) MOSFETs instead of 2V-drop BJT Darlingtons", "Contains built-in LiDAR", "Needs 240V AC", "Has no PWM pin"], ans: 0, exp: "Lower conduction drop saves battery power and eliminates bulky heatsinks." } },
        { name: "Chassis Statics & Climbing Gradeability", diagram: "slam_rover", note: "Required wheel drive force on incline θ: F = m·g·sin(θ) + C_rr·m·g·cos(θ) + m·a. Divide total thrust across driven wheels and multiply by wheel radius.", example: "Verifying a delivery rover climbs a 15° ramp carrying 3kg payload.", pq: ["Compute total required wheel torque for 4kg bot climbing 12° incline.", "Calculate battery runtime at average 1.8A draw."], mcq: { q: "What happens if robot wheel radius is doubled while keeping the same motor/gearbox?", opts: ["Speed halves, torque doubles", "Speed doubles, pulling force halves", "Both double", "No change"], ans: 1, exp: "Linear velocity v = ω·r doubles, while Force F = τ / r halves." } }
      ],
      refs: [{ title: "Official Arduino Docs", url: "https://docs.arduino.cc/" }, { title: "Arduino ESP32 Repo", url: "https://github.com/espressif/arduino-esp32" }]
    },
    "robotics-fundamentals": {
      practiceCat: "kinematics",
      overview: "Understand Degrees of Freedom (DOF), Revolute vs Prismatic joints, Grübler's mobility law, differential-drive kinematics, and robot safety chains.",
      realWorld: "Every mechanical CAD model starts by defining coordinate frames, degrees of freedom, and differential/holonomic wheel constraints.",
      topics: [
        { name: "Links, Joints & Degrees of Freedom (DOF)", diagram: "arm_kin", note: "Revolute (R) joints rotate around one axis; Prismatic (P) translate linearly. Planar Grübler mobility: M = 3(n-1) - 2j1 - j2. Space 3D grasping needs >= 6 DOF.", example: "Explaining why a 4-DOF arm restricts gripper orientation compared to a 6-DOF UR5e.", pq: ["Compute Grübler mobility of a 4-bar linkage.", "Determine minimum DOFs for arbitrary 3D position + orientation."], mcq: { q: "To arbitrarily position AND orient a gripper anywhere inside a 3D workspace, how many independent DOFs are required?", opts: ["3 DOF", "4 DOF", "6 DOF", "2 DOF"], ans: 2, exp: "3 translations (X,Y,Z) + 3 rotations (Roll, Pitch, Yaw) = 6 DOF." } },
        { name: "Differential-Drive Linear & Angular Velocity", diagram: "slam_rover", note: "Given wheel velocities vL, vR and axle track width L: Linear v = (vR + vL)/2, Angular ω = (vR - vL)/L. ICR radius R = (L/2)·(vR+vL)/(vR-vL).", example: "Computing left and right motor targets from ROS 2 /cmd_vel (v, ω).", pq: ["Given v=0.5 m/s, ω=1.0 rad/s, L=0.3m, compute vL and vR.", "Find Instantaneous Center of Rotation (ICR)."], mcq: { q: "If right wheel speed equals -v and left wheel speed equals +v (opposite equal speeds), the robot:", opts: ["Moves straight forward", "Rotates in place clockwise on center point", "Stops", "Drives a wide 1m arc"], ans: 1, exp: "v = (v - v)/2 = 0 (no translation), ω = (-v - v)/L != 0 (pure spin)." } },
        { name: "Wheel Odometry Integration", diagram: "encoder", note: "Update robot pose at fixed dt: x += v·cos(θ + Δθ/2)·dt, y += v·sin(θ + Δθ/2)·dt, θ += Δθ. Midpoint Runge-Kutta integration cuts arc error.", example: "Tracking rover position across a warehouse floor between AprilTag landmarks.", pq: ["Update pose (x,y,θ) across 10 encoder delta steps.", "Compute cumulative drift across square path."], mcq: { q: "Why does pure wheel odometry always drift over long distances?", opts: ["Wi-Fi lag", "Wheel slip, tire wear, and floor bumps accumulate unbounded integration errors", "LED brightness", "Arduino SRAM size"], ans: 1, exp: "Every tiny tire slip permanently shifts subsequent integrated estimates." } },
        { name: "Holonomic vs Ackermann & E-Stop Safety", diagram: "plc_ladder", note: "Omni/Mecanum wheels add lateral vy DOF; Ackermann car steering avoids tire scrub but cannot spin in place. Always include hardware NC E-Stop cutoffs.", example: "Designing an omni-wheel warehouse bot vs Ackermann outdoor campus shuttle.", pq: ["Compute 4-wheel Mecanum IK velocities from desired (vx, vy, wz).", "Design dual-channel safety relay cutoff circuit."], mcq: { q: "Which wheel mechanism enables omnidirectional sideways (strafe) motion without rotating chassis?", opts: ["Standard rubber tire", "45-degree Mecanum rollers", "Tracked tank tread", "Caster wheel only"], ans: 1, exp: "Angled 45° rollers combine diagonal force vectors into pure lateral motion." } }
      ],
      refs: [{ title: "ROS 2 Official Gateway", url: "https://www.ros.org/" }, { title: "ROS 2 Core Repo", url: "https://github.com/ros2/ros2" }]
    },
    "robot-kinematics": {
      practiceCat: "kinematics",
      overview: "Derive 2D/3D Homogeneous Transform Matrices, DH Parameter tables, Analytical 2-DOF/4-DOF Inverse Kinematics, and Jacobian Singularities.",
      realWorld: "Both MoveIt 2 industrial manipulators and desktop Python/Arduino arms run these exact trigonometry & matrix transforms.",
      topics: [
        { name: "2D & 3D Homogeneous Transforms SE(3)", diagram: "arm_kin", note: "4×4 transform matrix combines 3×3 rotation R and 3×1 translation t cleanly so chaining frames reduces to matrix multiplication: T_02 = T_01 · T_12.", example: "Transforming an object detected in camera_frame into robot base_link coordinates.", pq: ["Rotate point (3, 0) by 90° and translate by (+2, +5).", "Chain two planar 2D transforms."], mcq: { q: "To convert coordinates from a wrist camera frame into base frame via chained links, you:", opts: ["Add angles directly", "Multiply homogeneous transformation matrices sequentially", "Subtract quaternions", "Divide Jacobian"], ans: 1, exp: "SE(3) matrix multiplication composes translation and rotation seamlessly." } },
        { name: "Forward Kinematics (2-DOF & 4-DOF)", diagram: "arm_kin", note: "For planar L1, L2 links with joint angles θ1, θ2 (relative): X = L1·cos(θ1) + L2·cos(θ1+θ2), Y = L1·sin(θ1) + L2·sin(θ1+θ2).", example: "Computing exact gripper tip height in Z to clear tabletop obstacles.", pq: ["Evaluate FK(θ1=30°, θ2=45°) for L1=15, L2=12 cm.", "Verify full workspace donut radius [|L1-L2|, L1+L2]."], mcq: { q: "Minimum inner dead-zone radius of a planar 2-link arm with L1=15cm and L2=10cm is:", opts: ["25 cm", "12.5 cm", "5 cm", "0 cm"], ans: 2, exp: "|L1 - L2| = |15 - 10| = 5 cm." } },
        { name: "Analytical Inverse Kinematics (Law of Cosines)", diagram: "arm_kin", note: "Given target (x,y), cos(θ2) = (x² + y² - L1² - L2²) / (2·L1·L2). Choose +acos for elbow-down and -acos for elbow-up; clamp within [-1, 1].", example: "Commanding a 4-DOF arm via X/Y/Z mouse clicks or Python script.", pq: ["Compute both Elbow-Up and Elbow-Down solutions for (12, 10).", "Handle unreachable target clamping gracefully."], mcq: { q: "In Analytical IK via Law of Cosines, if `(x²+y²-L1²-L2²)/(2·L1·L2) > 1`, what does it mean?", opts: ["Arm hits self", "Target lies beyond maximum reach (unreachable)", "Motor shorted", "Exact singularity"], ans: 1, exp: "arccos domain is [-1, 1]; > 1 implies target distance exceeds L1 + L2." } },
        { name: "Manipulator Jacobian & Singularities", diagram: "motor_drive", note: "v_end = J(q) · q_dot links joint speeds to tip velocity. When det(J) = 0 (e.g. θ2 = 0° full extension), J becomes singular and radial motion demands infinite joint speed.", example: "Adding damped least-squares (DLS) in MoveIt 2 near workspace boundaries.", pq: ["Compute 2×2 Jacobian determinant -L1·L2·sin(θ2).", "Find joint velocities for linear tip speed vy = 10 cm/s."], mcq: { q: "At what elbow angle θ2 does a planar 2-DOF arm encounter an exterior boundary singularity?", opts: ["θ2 = 90°", "θ2 = 45°", "θ2 = 0° (fully stretched)", "θ2 = 60°"], ans: 2, exp: "det(J) = L1·L2·sin(θ2) vanishes when sin(θ2) = 0." } }
      ],
      refs: [{ title: "GitHub: 4-DOF IK Repo", url: "https://github.com/zahid58/InverseKinematics-4DOF-for-ERC-2019" }, { title: "MoveIt 2 Docs", url: "https://moveit.picknik.ai/" }]
    },
    "control-systems-pid": {
      practiceCat: "pid",
      overview: "Master open vs closed-loop control, PID tuning (Kp, Ki, Kd), integral anti-windup, derivative filtering, and cubic joint trajectories.",
      realWorld: "PID runs at the heart of balance bots, line followers, drone roll/pitch loops, and motor velocity regulators.",
      topics: [
        { name: "Proportional, Integral & Derivative Terms", diagram: "pid_loop", note: "u(t) = Kp·e + Ki·∫e dt + Kd·de/dt. Kp boosts speed; Ki eliminates steady-state bias; Kd adds damping to prevent overshoot.", example: "Controlling line-follower steering angle continuously cleanly around curves.", pq: ["Implement discrete PID step calculator with clamped integral.", "Compare P-only steady-state droop under gravity."], mcq: { q: "Which PID gain anticipates rapid error change and dampens ringing/overshoot?", opts: ["Kp", "Ki", "Kd", "Feedforward offset"], ans: 2, exp: "Derivative gain reacts against rapid rate of error change, acting like viscous damping." } },
        { name: "Integral Anti-Windup & Actuator Clamping", diagram: "pwm_wave", note: "When a motor saturates at max 255 PWM due to stall or step command, unbounded Ki integration causes massive lag/overshoot later. Freeze or clamp the integrator!", example: "Preventing a 4-DOF arm from overshooting heavily when lifting a temporary obstacle.", pq: ["Write conditional integration anti-windup inside PID loop.", "Normalize discrete dt = 0.005s."], mcq: { q: "Integral windup occurs when:", opts: ["Sensor disconnects", "Error stays high while actuator is already saturated at 100%", "Kp equals 0", "Frequency exceeds 1kHz"], ans: 1, exp: "Accumulated integral grows huge during saturation, causing delayed recovery overshoot." } },
        { name: "Ziegler-Nichols & Empirical PID Tuning", diagram: "pid_loop", note: "Tune Kp upward with Ki=0, Kd=0 until smooth sustained oscillation occurs (Ku, period Tu), or tune Kp -> Kd -> tiny Ki empirically on hardware.", example: "Commissioning a new brushless wheel velocity controller cleanly.", pq: ["Compute classic ZN PID gains from Ku=4.0, Tu=0.5s.", "Identify overdamped vs underdamped step curves."], mcq: { q: "When tuning a line-follower empirically, what order is safest?", opts: ["Ki first, then Kd, then Kp", "Kp first (tracking), then Kd (damping), tiny Ki last", "Kd only", "Random constants"], ans: 1, exp: "Establish responsiveness with Kp, stabilize oscillation with Kd, then trim steady drift with Ki." } },
        { name: "Smooth Cubic Trajectory Profiling", diagram: "arm_kin", note: "Jumping servos instantly between setpoints creates huge jerk and inertia shocks. Cubic polynomials q(t) = a0 + a2·t² + a3·t³ start & stop smoothly at zero velocity.", example: "Smooth glass-picking trajectory on an arm carrying delicate vials.", pq: ["Evaluate cubic polynomial position at midpoint t = T/2.", "Compute trapezoidal cruise velocity profile."], mcq: { q: "Why generate cubic/trapezoidal trajectories instead of sending raw instantaneous joint steps?", opts: ["Zero end velocity prevents violent motor jerk and overshoot", "Halves servo wire count", "Increases heat", "Disables encoders"], ans: 0, exp: "Continuous velocity boundaries protect gearboxes and payloads." } }
      ],
      refs: [{ title: "GitHub: Arduino PID Library", url: "https://github.com/br3ttb/Arduino-PID-Library" }, { title: "GitHub: LineFollowerPID", url: "https://github.com/murtazahassan/lineFollowerPID" }]
    },
    "plc-industrial-automation": {
      practiceCat: "plc",
      overview: "Master IEC 61131-3 Ladder Logic, XIC/XIO latching seal-in rungs, TON timers, CTU counters, OpenPLC, and fail-safe NC Emergency Stop wiring.",
      realWorld: "Automotive assembly lines, bottling conveyors, and automated warehouses depend on deterministic PLC scans.",
      topics: [
        { name: "PLC Deterministic Scan Cycle & Contacts", diagram: "plc_ladder", note: "Every scan: Read Physical Inputs -> Execute Ladder Top-to-Bottom -> Update Physical Outputs -> Diagnostics. NO (`-| |-`) conducts when bit=1; NC (`-|/|-`) conducts when bit=0.", example: "Implementing industrial Start/Stop latching station running a 3-phase conveyor motor.", pq: ["Trace ladder seal-in rung output across button press & release.", "Convert ladder rung into Boolean expression."], mcq: { q: "What is the exact sequence inside every PLC scan cycle?", opts: ["Write Outputs -> Read Inputs -> Logic", "Read Inputs -> Execute Logic -> Update Outputs", "Execute Logic -> Wait 1s -> Read Inputs", "Compile C -> Power Off"], ans: 1, exp: "Deterministic input-image snapshot -> rung evaluation -> output-image commit." } },
        { name: "TON / TOF Timers & CTU Counters", diagram: "plc_ladder", note: "On-Delay Timer (TON) sets Q=1 after IN stays true for Preset Time PT. CTU increments Counter Value CV on every rising edge until CV >= PV.", example: "Counting 12 bottles per shipping carton and triggering diverter pusher after 400ms sensor delay.", pq: ["Simulate TON elapsed timer accumulation step-by-step.", "Reset CTU counter automatically upon batch completion."], mcq: { q: "In an On-Delay Timer (TON) with PT = 2s, if IN pulses TRUE for 0.8s then drops FALSE, output Q becomes:", opts: ["TRUE permanently", "Remains FALSE because IN dropped before PT=2s", "Oscillates", "Trips breaker"], ans: 1, exp: "TON resets accumulated ET when IN falls before reaching PT." } },
        { name: "Fail-Safe NC E-Stop & Safety Interlocks", diagram: "plc_ladder", note: "Industrial E-Stop switches use Normally Closed (NC) hardware contacts: a broken wire, loose screw, or pressed mushroom cap immediately cuts safety power (fail-safe!).", example: "Guarding robotic palletizer cells with light curtains and NC E-Stops.", pq: ["Trace broken wire behavior on NO vs NC E-Stop loop.", "Combine light-curtain interlock + E-Stop into Motor Enable coil."], mcq: { q: "Why must emergency stop buttons ALWAYS be wired Normally Closed (NC)?", opts: ["Uses less copper", "Broken wire or loose terminal immediately stops machine safely", "Works only on AC", "Increases conveyor RPM"], ans: 1, exp: "Loss of continuity behaves identically to pressing the stop button." } },
        { name: "OpenPLC & Modbus TCP SCADA Bridge", diagram: "ros2_graph", note: "OpenPLC runs IEC 61131-3 Ladder/ST programs on Linux/Raspberry Pi and exposes Coils (0x) and Holding Registers (4x) over Modbus TCP port 502.", example: "Bridging factory conveyor sensors between OpenPLC and ROS 2.", pq: ["Map PLC sensor coils to Modbus TCP address table.", "Build PLC conveyor reject logic in Structured Text."], mcq: { q: "Which open industrial protocol commonly bridges OpenPLC to SCADA HMI dashboards over Ethernet?", opts: ["HTTP GET", "Modbus TCP (Port 502)", "SPI", "OneWire"], ans: 1, exp: "Modbus TCP reads/writes discrete coils & registers cleanly over Ethernet." } }
      ],
      refs: [{ title: "GitHub: OpenPLC v3", url: "https://github.com/thiagoralves/OpenPLC_v3" }, { title: "GitHub: PLC-ROS2 Bridge", url: "https://github.com/CroboticSolutions/plc-ros2-bridge" }]
    },
    "vision-slam-navigation": {
      practiceCat: "vision",
      overview: "Master OpenCV HSV segmentation, centroid visual servoing, 2D occupancy grid mapping, A* path planning, and LiDAR SLAM loop closure.",
      realWorld: "Warehouse delivery bots and autonomous drones navigate unknown rooms using these exact vision and SLAM algorithms.",
      topics: [
        { name: "OpenCV HSV Color Masking & Visual Servoing", diagram: "lidar_scan", note: "BGR depends heavily on room brightness. Convert frames to HSV (Hue, Saturation, Value), mask target hue via `inRange`, extract centroid `cx`, and steer proportional to horizontal error `dx`.", example: "Tracking bright orange warehouse safety cones automatically.", pq: ["Compute pixel bounding box centroid & normalized tracking error [-1, +1].", "Map camera horizontal FOV to target bearing angle."], mcq: { q: "Why convert BGR images to HSV before color-based object segmentation?", opts: ["HSV runs faster on GPU", "HSV isolates pure color (Hue) from lighting/shadow brightness (Value)", "HSV adds 4K resolution", "BGR cannot detect red"], ans: 1, exp: "Decoupling intensity keeps hue thresholds steady under changing ambient light." } },
        { name: "2D Occupancy Grids & Log-Odds Raycasting", diagram: "slam_rover", note: "Discretize a warehouse floor into 5cm cells initialized to p=0.5 (unknown). Raycast LiDAR hits to push crossed cells toward 0 (free) and endpoint cell toward 1 (occupied).", example: "Building real-time floor maps via ROS 2 `slam_toolbox`.", pq: ["Convert world coordinates (x_m, y_m) to 2D grid indices (row, col).", "Compute Euclidean distance between LiDAR hit points."], mcq: { q: "In an occupancy grid map, what does cell value 0 vs 100 typically represent in ROS 2 nav_msgs/OccupancyGrid?", opts: ["0 = Free, 100 = Occupied, -1 = Unknown", "0 = Wall, 100 = Empty", "Temperature", "Battery %"], ans: 0, exp: "Standard ROS 2 OccupancyGrid uses 0 free, 100 obstacle, -1 unknown." } },
        { name: "A* Grid Path Planning", diagram: "ros2_graph", note: "A* explores grid nodes minimizing f(n) = g(n) + h(n), where g(n) is traveled path cost and h(n) is admissible heuristic distance (Manhattan/Euclidean) to goal.", example: "Planning shortest collision-free route across a factory aisle grid.", pq: ["Compute Manhattan vs Euclidean heuristic values.", "Implement 4-neighbor A* shortest path length on tiny binary map."], mcq: { q: "What property makes an A* heuristic h(n) guarantee finding the optimal shortest path?", opts: ["Random guesses", "Admissibility (never overestimating actual remaining cost)", "Multiplying by 100", "Ignoring obstacles"], ans: 1, exp: "An admissible heuristic guarantees optimality." } },
        { name: "SLAM Scan Matching & Loop Closure", diagram: "lidar_scan", note: "Iterative Closest Point (ICP) aligns sequential LiDAR scans against prior frames; Loop Closure detects revisited corners and optimizes the full trajectory pose graph.", example: "Eliminating 2-meter drift after driving a 100-meter building loop.", pq: ["Compute 2D nearest-neighbor correspondence distance between point clouds.", "Explain pose-graph constraint edges."], mcq: { q: "What critical failure happens if a SLAM robot runs in a huge loop WITHOUT loop closure?", opts: ["Hallways misalign / double-wall artifacts appear from accumulated odometry drift", "Battery discharges", "LiDAR stops spinning", "Camera flips"], ans: 0, exp: "Without loop closure constraints, drift creates split/overlapping corridors." } }
      ],
      refs: [{ title: "GitHub: OpenCV Source", url: "https://github.com/opencv/opencv" }, { title: "GitHub: YOLOv8", url: "https://github.com/ultralytics/ultralytics" }]
    },
    "iot-in-robotics": {
      practiceCat: "iot",
      overview: "Connect mobile robots and automation cells to cloud/local dashboards via ESP32 Wi-Fi, MQTT QoS 1 topics, WebSockets, and JSON telemetry.",
      realWorld: "Smart warehouse fleets and remote factory inspection bots rely on low-latency MQTT + WebSocket telemetry.",
      topics: [
        { name: "MQTT Publish/Subscribe Topics & QoS", diagram: "ros2_graph", note: "MQTT uses tiny 2-byte headers over persistent TCP. QoS 0 (fire-and-forget) fits high-rate encoder plot streams; QoS 1 (PUBACK) guarantees emergency commands arrive at least once.", example: "Publishing robot battery and room gas telemetry every 2s to `fleet/bot01/telemetry`.", pq: ["Design clean hierarchical MQTT topic tree for 5 warehouse robots.", "Match wildcard subscriptions (`+` single-level vs `#` multi-level)."], mcq: { q: "Which MQTT QoS level guarantees message delivery 'at least once' via PUBACK acknowledgement?", opts: ["QoS 0", "QoS 1", "QoS 2 only", "UDP Broadcast"], ans: 1, exp: "QoS 1 retries until PUBACK returns from broker." } },
        { name: "Low-Latency WebSocket Teleoperation", diagram: "pwm_wave", note: "Unlike stateless HTTP polling (~100ms+ handshake overhead), full-duplex WebSockets maintain an open TCP pipe streaming joystick `(linear_x, angular_z)` at 30–50Hz.", example: "Driving an ESP32-CAM security patrol rover smoothly from a browser gamepad.", pq: ["Serialize differential motor speeds into JSON telemetry.", "Implement dead-man safety timeout if heartbeat misses 500ms."], mcq: { q: "Why add a 500ms watchdog heartbeat timeout on wireless robot teleoperation?", opts: ["Save Wi-Fi password", "Auto-stop wheels if Wi-Fi drops so robot never runs away uncontrollably", "Increase speed", "Change baud"], ans: 1, exp: "Lost connection watchdog prevents runaway collisions." } },
        { name: "Opto-Isolated Smart Home Relays", diagram: "hbridge", note: "Controlling 230V AC room appliances via robot commands uses opto-isolator PC817 modules separating low-voltage ESP32 logic from high-voltage AC mains.", example: "Patrol robot triggering room lights/alarms cleanly upon gas alert.", pq: ["Wire active-LOW opto-relay module to ESP32 safely.", "Calculate ESP32 GPIO sink current."], mcq: { q: "What component provides optical galvanic isolation between a 3.3V ESP32 and a mains AC relay coil?", opts: ["LM7805", "Optocoupler (LED + Phototransistor)", "Potentiometer", "Ultrasonic HC-SR04"], ans: 1, exp: "Light across an internal gap isolates high-voltage surges from the MCU." } },
        { name: "OTA Firmware Updates & Fleet Diagnostics", diagram: "encoder", note: "Over-the-Air (OTA) flashing updates robot ESP32 firmware over Wi-Fi using dual flash partitions with automatic rollback if boot fails.", example: "Deploying new PID gains simultaneously across 10 lab robots.", pq: ["Trace OTA partition A/B swap safety.", "Compute battery SoC percentage from pack voltage."], mcq: { q: "How do dual A/B OTA partitions protect an autonomous robot during Wi-Fi update loss?", opts: ["Deletes old code first", "Keeps working backup partition and rolls back cleanly if new boot fails", "Uses SD card only", "Doubles RAM"], ans: 1, exp: "Failed flash never bricks the active working partition." } }
      ],
      refs: [{ title: "MQTT Standard", url: "https://mqtt.org/" }, { title: "Arduino ESP32 Repo", url: "https://github.com/espressif/arduino-esp32" }]
    },
    "simulation-career-prep": {
      practiceCat: "ros2",
      overview: "Master ROS 2 Humble nodes, topics & tf2 transforms, URDF/Xacro digital twins in Gazebo, Nav2, MoveIt 2, YOLOv8, and core robotics placements.",
      realWorld: "Every serious 2nd/3rd-year robotics internship expects hands-on ROS 2, Gazebo digital twins, and clear GitHub repos.",
      topics: [
        { name: "ROS 2 Nodes, Topics, Services & Actions", diagram: "ros2_graph", note: "Topics stream continuous sensors (`/scan`, `/odom`, `/cmd_vel`); Services do short blocking RPC (`/reset_odom`); Actions support long preemptible goals with feedback (`/navigate_to_pose`).", example: "Architecting an autonomous indoor delivery rover graph cleanly in ROS 2 Humble.", pq: ["Classify communication pattern for LiDAR vs Gripper Open vs Navigate Goal.", "Inspect topic message rate & QoS reliability."], mcq: { q: "Which ROS 2 primitive provides periodic progress feedback and cancelation for long tasks like navigating across rooms?", opts: ["Topic", "Service", "Action", "Parameter"], ans: 2, exp: "Actions combine goal request, continuous feedback stream, and cancel support." } },
        { name: "URDF / Xacro & Gazebo Physics Simulation", diagram: "arm_kin", note: "Unified Robot Description Format defines visual meshes, collision hulls, joint axis/limits, and inertia tensors so Gazebo Sim computes realistic gravity & contacts.", example: "Simulating a 6-DOF pick-and-place workcell before ordering aluminum links.", pq: ["Compute cylinder inertia tensor I_zz = 0.5 · m · r².", "Validate joint Effort/Velocity limits cleanly."], mcq: { q: "What breaks immediately in Gazebo physics if a URDF link omits or zeros its `<inertial>` tensor?", opts: ["Colors disappear", "Physics solver blows up / robot explodes or drops through floor", "Wi-Fi stops", "Fonts break"], ans: 1, exp: "Rigid-body F=ma and τ=Iα require positive mass and inertia matrices." } },
        { name: "ROS 2 Nav2 & MoveIt 2 Integration", diagram: "slam_rover", note: "Nav2 runs global costmaps + DWB/MPPI local controllers to guide differential AMRs; MoveIt 2 solves OMPL collision-free 6-DOF trajectories via `ros2_control`.", example: "Deploying full warehouse pick-and-transport mobile manipulator.", pq: ["Trace costmap inflation layer padding around obstacles.", "Connect MoveIt 2 JointTrajectoryController."], mcq: { q: "What is the role of the Nav2 Inflation Layer in mobile robot navigation?", opts: ["Pump air into tires", "Expand virtual obstacle costs by robot radius so planners keep safe clearance", "Speed up CPU", "Draw textures"], ans: 1, exp: "Inflating obstacles prevents center-point planners from scraping robot corners." } },
        { name: "Edge AI (YOLOv8) & Robotics Placement Portfolio", diagram: "lidar_scan", note: "Deploy quantized INT8/ONNX YOLOv8 models on Raspberry Pi 5 / Jetson Orin Nano, maintain clean GitHub READMEs with RViz/Gazebo videos, and prepare C++ + Kinematics interviews.", example: "Standing out in NVIDIA, GreyOrange, Bosch, ABB, and iRobot summer internship interviews.", pq: ["Write crisp GitHub architecture block diagram + setup README checklist.", "Explain loop closure & PID anti-windup clearly."], mcq: { q: "Which GitHub portfolio asset impresses robotics internship interviewers most?", opts: ["Zip file without README", "Clean repo with URDF/code, wiring diagram, Gazebo GIF/video & reproducible launch steps", "Screenshot of blank IDE", "PDF only"], ans: 1, exp: "Demonstrable working hardware/sim repos prove hands-on systems engineering skill." } }
      ],
      refs: [{ title: "Gazebo Sim Docs", url: "https://gazebosim.org/docs" }, { title: "MoveIt 2 Docs", url: "https://moveit.picknik.ai/" }]
    }
  };

  // Alias ros2-middleware cleanly so that page keeps working too
  LESSON_BANK["ros2-middleware"] = LESSON_BANK["simulation-career-prep"];

  function readSet(k) {
    try { return new Set(JSON.parse(localStorage.getItem(k) || "[]")); }
    catch { return new Set(); }
  }
  function saveSet(k, s) { localStorage.setItem(k, JSON.stringify([...s])); }
  function esc(v) {
    return String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function showToast(msg) {
    const box = document.getElementById("botToastBox");
    if (!box) return;
    const item = document.createElement("div");
    item.className = "toast-item";
    item.textContent = msg;
    box.appendChild(item);
    setTimeout(() => item.remove(), 3500);
  }

  function diagramSvg(type) {
    const map = {
      motor_drive: `<svg viewBox="0 0 600 165" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="161" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">GEARBOX TORQUE MULTIPLICATION &amp; MOTOR DRIVE</text><rect x="65" y="52" width="120" height="68" rx="10" fill="#172554" stroke="#3b82f6"/><text x="125" y="90" text-anchor="middle" fill="#fff" font-family="monospace" font-size="11">DC / BLDC</text><line x1="185" y1="86" x2="245" y2="86" stroke="#22d3ee" stroke-width="5"/><rect x="245" y="45" width="140" height="82" rx="12" fill="#1e1b4b" stroke="#a855f7"/><text x="315" y="83" text-anchor="middle" fill="#e9d5ff" font-family="monospace" font-size="12" font-weight="700">N:1 GEARBOX</text><text x="315" y="103" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="10">τ_out = N · τ_in</text><line x1="385" y1="86" x2="465" y2="86" stroke="#10b981" stroke-width="7"/><text x="520" y="90" text-anchor="middle" fill="#6ee7b7" font-family="monospace" font-size="11">LOAD ARM</text></svg>`,
      hbridge: `<svg viewBox="0 0 600 165" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="161" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">4-MOSFET H-BRIDGE MOTOR POLARITY &amp; FLYBACK</text><rect x="150" y="45" width="60" height="30" rx="6" fill="#0c4a6e" stroke="#22d3ee"/><text x="180" y="64" text-anchor="middle" fill="#fff" font-family="monospace" font-size="10">Q1 ON</text><rect x="390" y="45" width="60" height="30" rx="6" fill="#1e293b" stroke="#64748b"/><text x="420" y="64" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="10">Q2 OFF</text><rect x="150" y="108" width="60" height="30" rx="6" fill="#1e293b" stroke="#64748b"/><text x="180" y="127" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="10">Q3 OFF</text><rect x="390" y="108" width="60" height="30" rx="6" fill="#0c4a6e" stroke="#22d3ee"/><text x="420" y="127" text-anchor="middle" fill="#fff" font-family="monospace" font-size="10">Q4 ON</text><circle cx="300" cy="91" r="24" fill="#1e1b4b" stroke="#a855f7" stroke-width="2.5"/><text x="300" y="95" text-anchor="middle" fill="#fff" font-family="monospace" font-size="12" font-weight="700">M</text><line x1="180" y1="91" x2="276" y2="91" stroke="#10b981" stroke-width="2.5"/><line x1="324" y1="91" x2="420" y2="91" stroke="#10b981" stroke-width="2.5"/></svg>`,
      pwm_wave: `<svg viewBox="0 0 600 165" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="161" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">50Hz SERVO &amp; MOTOR PWM DUTY CYCLE MODULATION</text><path d="M50 110 H80 V55 H160 V110 H280 V55 H360 V110 H540" stroke="#22d3ee" stroke-width="3" fill="none"/><text x="120" y="45" text-anchor="middle" fill="#6ee7b7" font-family="monospace" font-size="10">1.5ms Pulse = 90° Servo</text><text x="320" y="138" text-anchor="middle" fill="#c4b5fd" font-family="monospace" font-size="10">20ms Period (50Hz) | V_avg = Duty × V_batt</text></svg>`,
      encoder: `<svg viewBox="0 0 600 165" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="161" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">QUADRATURE ENCODER CH A / CH B (90° PHASE LEAD)</text><path d="M80 72 H140 V45 H220 V72 H300 V45 H380 V72 H490" stroke="#22d3ee" stroke-width="2.5" fill="none"/><path d="M80 120 H180 V93 H260 V120 H340 V93 H420 V120 H490" stroke="#a855f7" stroke-width="2.5" fill="none"/><text x="45" y="64" fill="#67e8f9" font-family="monospace" font-size="11">Ch A</text><text x="45" y="112" fill="#e9d5ff" font-family="monospace" font-size="11">Ch B</text></svg>`,
      lidar_scan: `<svg viewBox="0 0 600 165" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="161" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">2D LiDAR &amp; ULTRASONIC TIME-OF-FLIGHT</text><circle cx="140" cy="94" r="22" fill="#172554" stroke="#22d3ee" stroke-width="2.5"/><path d="M162 94 L440 48 L440 140 Z" fill="#22d3ee" fill-opacity="0.16"/><rect x="440" y="62" width="60" height="64" rx="8" fill="#1e293b" stroke="#f43f5e"/><text x="470" y="98" text-anchor="middle" fill="#fda4af" font-family="monospace" font-size="10">TARGET</text></svg>`,
      pid_loop: `<svg viewBox="0 0 600 165" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="161" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">CLOSED-LOOP PID FEEDBACK CONTROL</text><circle cx="95" cy="84" r="15" fill="#172554" stroke="#22d3ee"/><text x="95" y="88" text-anchor="middle" fill="#fff" font-family="monospace" font-size="12">Σ</text><line x1="110" y1="84" x2="175" y2="84" stroke="#3b82f6" stroke-width="2.5"/><rect x="175" y="54" width="150" height="60" rx="10" fill="#1e1b4b" stroke="#a855f7"/><text x="250" y="88" text-anchor="middle" fill="#e9d5ff" font-family="monospace" font-size="11" font-weight="700">PID (Kp,Ki,Kd)</text><line x1="325" y1="84" x2="385" y2="84" stroke="#10b981" stroke-width="2.5"/><rect x="385" y="54" width="135" height="60" rx="10" fill="#064e3b" stroke="#10b981"/><text x="452" y="88" text-anchor="middle" fill="#6ee7b7" font-family="monospace" font-size="11" font-weight="700">PLANT</text><path d="M520 84 H560 V140 H95 V99" stroke="#f59e0b" stroke-width="2" fill="none"/></svg>`,
      arm_kin: `<svg viewBox="0 0 600 165" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="161" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">2-DOF PLANAR ROBOTIC ARM KINEMATICS</text><line x1="160" y1="138" x2="260" y2="70" stroke="#22d3ee" stroke-width="10" stroke-linecap="round"/><line x1="260" y1="70" x2="410" y2="90" stroke="#a855f7" stroke-width="8" stroke-linecap="round"/><circle cx="160" cy="138" r="8" fill="#09122e" stroke="#3b82f6" stroke-width="3"/><circle cx="260" cy="70" r="7" fill="#09122e" stroke="#22d3ee" stroke-width="3"/><circle cx="410" cy="90" r="6" fill="#10b981"/><text x="425" y="94" fill="#6ee7b7" font-family="monospace" font-size="11">Gripper (X, Y)</text></svg>`,
      ros2_graph: `<svg viewBox="0 0 600 165" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="161" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">ROS 2 COMPUTATION GRAPH &amp; TELEMETRY</text><rect x="45" y="60" width="130" height="54" rx="10" fill="#172554" stroke="#22d3ee"/><text x="110" y="91" text-anchor="middle" fill="#67e8f9" font-family="monospace" font-size="10">/lidar_node</text><line x1="175" y1="87" x2="235" y2="87" stroke="#22d3ee" stroke-width="2.5"/><rect x="235" y="60" width="130" height="54" rx="10" fill="#1e1b4b" stroke="#a855f7"/><text x="300" y="91" text-anchor="middle" fill="#e9d5ff" font-family="monospace" font-size="10">/nav2_planner</text><line x1="365" y1="87" x2="425" y2="87" stroke="#10b981" stroke-width="2.5"/><rect x="425" y="60" width="130" height="54" rx="10" fill="#064e3b" stroke="#10b981"/><text x="490" y="91" text-anchor="middle" fill="#6ee7b7" font-family="monospace" font-size="10">/base_driver</text></svg>`,
      slam_rover: `<svg viewBox="0 0 600 165" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="161" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">DIFFERENTIAL DRIVE KINEMATICS &amp; SLAM</text><rect x="190" y="54" width="160" height="76" rx="12" fill="#111d4a" stroke="#22d3ee" stroke-width="2"/><text x="270" y="88" text-anchor="middle" fill="#fff" font-family="monospace" font-size="11">v = (Vr + Vl) / 2</text><text x="270" y="108" text-anchor="middle" fill="#67e8f9" font-family="monospace" font-size="11">ω = (Vr - Vl) / L</text></svg>`,
      plc_ladder: `<svg viewBox="0 0 600 165" width="100%" style="max-width:600px;"><rect x="2" y="2" width="596" height="161" rx="12" fill="#030714" stroke="#1e3a8a"/><text x="18" y="24" fill="#67e8f9" font-family="monospace" font-size="11" font-weight="700">INDUSTRIAL PLC LADDER SEAL-IN &amp; NC E-STOP</text><line x1="50" y1="45" x2="50" y2="145" stroke="#22d3ee" stroke-width="3"/><line x1="550" y1="45" x2="550" y2="145" stroke="#22d3ee" stroke-width="3"/><path d="M50 82 H550 M50 122 H180 V82" stroke="#10b981" stroke-width="2.5" fill="none"/><rect x="85" y="70" width="75" height="22" rx="4" fill="#09122e" stroke="#10b981"/><text x="122" y="85" text-anchor="middle" fill="#fff" font-family="monospace" font-size="9">START I0.0</text><rect x="235" y="70" width="90" height="22" rx="4" fill="#09122e" stroke="#f59e0b"/><text x="280" y="85" text-anchor="middle" fill="#fff" font-family="monospace" font-size="9">STOP NC I0.1</text><circle cx="485" cy="82" r="16" fill="#064e3b" stroke="#10b981" stroke-width="2"/><text x="485" y="86" text-anchor="middle" fill="#fff" font-family="monospace" font-size="9">Q0.0</text></svg>`
    };
    return `<div style="background:#030714;border:1px solid rgba(34,211,238,0.28);border-radius:14px;padding:12px;margin:14px 0;text-align:center;">${map[type] || map.pid_loop}</div>`;
  }

  function initModulePage(moduleId) {
    const modules = DATA.modules || [];
    const modIdx = modules.findIndex((m) => m.id === moduleId);
    const meta = modIdx >= 0 ? modules[modIdx] : { id: moduleId, step: 1, title: moduleId, stage: "Robotics Module", duration: "2 Weeks", difficulty: "Beginner", summary: "" };
    const prevMod = modIdx > 0 ? modules[modIdx - 1] : null;
    const nextMod = modIdx >= 0 && modIdx < modules.length - 1 ? modules[modIdx + 1] : null;
    const lessonSet = LESSON_BANK[moduleId] || LESSON_BANK["basics-of-electronics"];
    let activeTopicIdx = 0;

    document.title = `${meta.title} | Robotics & Automation Hub`;

    async function syncModuleFromApi() {
      try {
        const res = await fetch(`${API_BASE}/dashboard`);
        const d = await res.json();
        if (d.completedModules) {
          const s = readSet(MOD_KEY);
          d.completedModules.forEach((id) => s.add(id));
          saveSet(MOD_KEY, s);
          updateDoneBtn();
        }
      } catch {}
    }

    function updateDoneBtn() {
      const s = readSet(MOD_KEY);
      const done = s.has(meta.id);
      const btn = document.getElementById("completeModuleBtn");
      if (btn) {
        btn.innerHTML = done
          ? `<i class="fa-solid fa-check-double"></i> Completed (${s.size}/${modules.length || 12} Done)`
          : `<i class="fa-solid fa-circle-check"></i> Mark Module Completed`;
      }
    }

    function renderTopic() {
      const t = lessonSet.topics[activeTopicIdx];
      const topicDone = readSet(TOPIC_KEY);
      const tKey = `${meta.id}:${activeTopicIdx}`;

      document.querySelectorAll("[data-topic-idx]").forEach((b, idx) => {
        const cur = idx === activeTopicIdx;
        b.style.borderColor = cur ? "#22d3ee" : "rgba(99,102,241,0.28)";
        b.style.background = cur ? "rgba(34,211,238,0.18)" : "rgba(9,16,44,0.85)";
      });

      const mcq = t.mcq;
      document.getElementById("topicDetailMount").innerHTML = `
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">
          <span class="pill-dark" style="color:#22d3ee;">Topic ${activeTopicIdx + 1} of ${lessonSet.topics.length}</span>
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="pill-dark" style="color:#c4b5fd;">${esc(meta.stage)} • ${esc(meta.difficulty)}</span>
            <button id="markTopicReadBtn" class="pill-dark" style="cursor:pointer;color:${topicDone.has(tKey) ? "#6ee7b7" : "#fff"};border-color:${topicDone.has(tKey) ? "#10b981" : "rgba(99,102,241,0.3)"};">
              ${topicDone.has(tKey) ? "✓ Topic Read" : "Mark Topic Read"}
            </button>
          </div>
        </div>

        <h2 style="font-size:1.55rem;margin-bottom:10px;">${esc(t.name)}</h2>
        ${diagramSvg(t.diagram)}
        <p style="font-size:0.97rem;color:#e2e8f0;line-height:1.72;margin-bottom:16px;">${esc(t.note)}</p>

        <div style="padding:14px;border-radius:12px;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.35);margin-bottom:16px;">
          <strong style="color:#6ee7b7;"><i class="fa-solid fa-robot"></i> Real Robot &amp; Industry Example:</strong>
          <p style="margin-top:4px;font-size:0.9rem;color:#ecfdf5;">${esc(t.example)}</p>
        </div>

        <div style="padding:14px;border-radius:12px;background:rgba(8,14,38,0.88);border:1px solid rgba(99,102,241,0.3);margin-bottom:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <h4 style="color:#22d3ee;">2nd-Year Practice &amp; Coding Lab</h4>
            <div style="display:flex;gap:8px;">
              <a href="../robotics-coding-practice.html?category=${esc(lessonSet.practiceCat)}" class="btn-glow-primary" style="padding:5px 12px;font-size:0.74rem;">Open Practice Lab (100) →</a>
              <a href="../robotics.html#sim3dSection" class="btn-outline-cyber" style="padding:5px 10px;font-size:0.74rem;">3D Robot Simulator →</a>
            </div>
          </div>
          <ul style="padding-left:20px;font-size:0.88rem;color:#cbd5e1;">
            ${t.pq.map((q) => `<li style="margin-bottom:4px;">${esc(q)}</li>`).join("")}
          </ul>
        </div>

        <div style="padding:16px;border-radius:12px;background:rgba(15,24,58,0.88);border:1px solid rgba(168,85,247,0.35);margin-bottom:16px;">
          <h4 style="color:#c4b5fd;margin-bottom:8px;">Interactive Concept Check MCQ</h4>
          <p style="font-weight:600;margin-bottom:10px;">${esc(mcq.q)}</p>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${mcq.opts.map((opt, oi) => `
              <button class="side-link mcq-opt-btn" data-oi="${oi}" style="border:1px solid rgba(99,102,241,0.3);background:rgba(8,13,34,0.85);">
                <span class="pill-dark">${String.fromCharCode(65 + oi)}</span>
                <span>${esc(opt)}</span>
              </button>
            `).join("")}
          </div>
          <div id="mcqResultBox" style="display:none;margin-top:10px;padding:10px 12px;border-radius:10px;font-size:0.86rem;"></div>
        </div>

        <div style="padding:14px;border-radius:12px;background:rgba(8,14,38,0.88);border:1px solid rgba(99,102,241,0.28);">
          <h4 style="color:#fbbf24;margin-bottom:8px;">Verified Online Study Resources</h4>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            ${(lessonSet.refs || []).map((r) => `
              <a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer" class="btn-outline-cyber" style="padding:6px 12px;font-size:0.78rem;">
                <i class="fa-solid fa-arrow-up-right-from-square"></i> ${esc(r.title)}
              </a>
            `).join("")}
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;margin-top:18px;padding-top:14px;border-top:1px solid rgba(99,102,241,0.25);">
          <button id="prevTopicBtn" class="btn-outline-cyber" ${activeTopicIdx === 0 ? "disabled" : ""}>← Previous Topic</button>
          <button id="nextTopicBtn" class="btn-glow-primary" ${activeTopicIdx >= lessonSet.topics.length - 1 ? "disabled" : ""}>Next Topic →</button>
        </div>
      `;

      document.getElementById("markTopicReadBtn")?.addEventListener("click", () => {
        const s = readSet(TOPIC_KEY);
        if (s.has(tKey)) s.delete(tKey); else s.add(tKey);
        saveSet(TOPIC_KEY, s);
        renderTopicList();
        renderTopic();
      });

      document.querySelectorAll(".mcq-opt-btn").forEach((b) => {
        b.addEventListener("click", () => {
          const ok = Number(b.dataset.oi) === mcq.ans;
          const rb = document.getElementById("mcqResultBox");
          rb.style.display = "block";
          rb.style.background = ok ? "rgba(16,185,129,0.18)" : "rgba(245,158,11,0.18)";
          rb.style.border = `1px solid ${ok ? "#10b981" : "#f59e0b"}`;
          rb.innerHTML = `<strong>${ok ? "✓ Correct!" : "Review hint:"}</strong> ${esc(mcq.exp)}`;
        });
      });

      document.getElementById("prevTopicBtn")?.addEventListener("click", () => { if (activeTopicIdx > 0) { activeTopicIdx--; renderTopic(); } });
      document.getElementById("nextTopicBtn")?.addEventListener("click", () => { if (activeTopicIdx < lessonSet.topics.length - 1) { activeTopicIdx++; renderTopic(); } });
    }

    function renderTopicList() {
      const topicDone = readSet(TOPIC_KEY);
      document.getElementById("topicListMount").innerHTML = lessonSet.topics.map((t, i) => `
        <button class="side-link" data-topic-idx="${i}" style="border:1px solid rgba(99,102,241,0.28);">
          <span>${i + 1}. ${esc(t.name)}</span>
          ${topicDone.has(`${meta.id}:${i}`) ? `<span style="margin-left:auto;color:#6ee7b7;">✓</span>` : ""}
        </button>
      `).join("");
      document.querySelectorAll("[data-topic-idx]").forEach((b) => {
        b.addEventListener("click", () => { activeTopicIdx = Number(b.dataset.topicIdx); renderTopic(); });
      });
    }

    const navPill = document.getElementById("modNavPill");
    if (navPill) navPill.textContent = `${meta.stage}`;
    document.getElementById("modHeroCard").innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
        <div>
          <span class="pill-dark" style="color:#22d3ee;">2nd-Year Robotics Path • Module ${meta.step} of ${modules.length || 12} • ${esc(meta.duration)}</span>
          <h1 style="margin:8px 0 6px;font-size:1.85rem;">${esc(meta.title)}</h1>
          <p style="color:#94a3b8;font-size:0.94rem;margin-bottom:8px;">${esc(lessonSet.overview || meta.summary)}</p>
          <div style="font-size:0.84rem;color:#a5f3fc;"><strong>Industry Context:</strong> ${esc(lessonSet.realWorld)}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${prevMod ? `<a href="${esc(prevMod.id)}.html" class="btn-outline-cyber">← Module ${prevMod.step}</a>` : ""}
          ${nextMod ? `<a href="${esc(nextMod.id)}.html" class="btn-glow-primary">Module ${nextMod.step} →</a>` : ""}
        </div>
      </div>
    `;

    document.getElementById("completeModuleBtn")?.addEventListener("click", async () => {
      const s = readSet(MOD_KEY);
      const nextCompleted = !s.has(meta.id);
      if (nextCompleted) s.add(meta.id); else s.delete(meta.id);
      saveSet(MOD_KEY, s);
      updateDoneBtn();

      try {
        const token = localStorage.getItem("token") || localStorage.getItem("access_token") || "";
        await fetch(`${API_BASE}/module/complete`, {
          method: "POST",
          headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
          body: JSON.stringify({ module_id: meta.id, completed: nextCompleted, score: 100 })
        });
      } catch {}

      showToast(nextCompleted ? `Module ${meta.step} saved to MySQL!` : "Module unmarked.");
    });

    updateDoneBtn();
    syncModuleFromApi();
    renderTopicList();
    renderTopic();
  }

  window.ROBOTICS_MODULE_RUNNER = { initModulePage };
})();
