/* Auto-generated & 100% test-verified 100 Robotics & Automation Coding Problems */
window.ROBOTICS_CODING_100 = [
  {
    "id": 1,
    "title": "LED Current-Limiting Series Resistor",
    "category": "electronics",
    "categoryName": "Electronics & Actuators",
    "difficulty": "Easy",
    "statement": "Given supply voltage Vs (V), LED forward voltage Vf (V), and target current I_mA (mA), print the required series resistor in Ohms rounded to 2 decimal places.",
    "hint": "R = (Vs - Vf) / (I_mA / 1000.0)",
    "starterPython": "vs, vf, i_ma = map(float, input().split())\n# Compute and print resistor R",
    "starterCpp": "#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main(){\n  double vs, vf, i_ma; cin >> vs >> vf >> i_ma;\n  // print R to 2 decimals\n  return 0;\n}",
    "testCases": [
      {
        "input": "5.0 2.0 15",
        "expected": "200.00"
      },
      {
        "input": "3.3 1.8 10",
        "expected": "150.00"
      },
      {
        "input": "12.0 2.0 20",
        "expected": "500.00"
      }
    ]
  },
  {
    "id": 2,
    "title": "Voltage Divider Output for 3.3V ADC",
    "category": "electronics",
    "categoryName": "Electronics & Actuators",
    "difficulty": "Easy",
    "statement": "Read Vin, R1, R2 (Ohms) separated by spaces. Compute divider voltage Vout = Vin * R2 / (R1 + R2) to 2 decimal places.",
    "hint": "Standard resistive voltage divider formula: Vout = Vin * R2 / (R1 + R2).",
    "starterPython": "vin, r1, r2 = map(float, input().split())",
    "starterCpp": "#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main(){ double vin, r1, r2; cin >> vin >> r1 >> r2; return 0; }",
    "testCases": [
      {
        "input": "5.0 1000 2000",
        "expected": "3.33"
      },
      {
        "input": "12.0 10000 3300",
        "expected": "2.98"
      }
    ]
  },
  {
    "id": 3,
    "title": "LiPo Battery Max Continuous Discharge Current",
    "category": "electronics",
    "categoryName": "Electronics & Actuators",
    "difficulty": "Easy",
    "statement": "Given battery capacity in mAh and C-rating, output maximum safe continuous discharge current in Amperes (2 decimals).",
    "hint": "Convert mAh to Ah by dividing by 1000, then multiply by C-rating.",
    "starterPython": "mah, c = map(float, input().split())",
    "starterCpp": "#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main(){ double mah, c; cin >> mah >> c; return 0; }",
    "testCases": [
      {
        "input": "2200 25",
        "expected": "55.00"
      },
      {
        "input": "1500 30",
        "expected": "45.00"
      }
    ]
  },
  {
    "id": 4,
    "title": "Robotic Arm Holding Torque (N\u00b7m)",
    "category": "electronics",
    "categoryName": "Electronics & Actuators",
    "difficulty": "Easy",
    "statement": "Compute static holding torque tau = m * 9.81 * L (N\u00b7m) given payload mass m (kg) and horizontal lever arm length L (meters). Print to 2 decimals.",
    "hint": "Torque equals force (m*g) times perpendicular arm length L.",
    "starterPython": "m, L = map(float, input().split())",
    "starterCpp": "#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main(){ double m, L; cin >> m >> L; return 0; }",
    "testCases": [
      {
        "input": "0.5 0.3",
        "expected": "1.47"
      },
      {
        "input": "1.2 0.25",
        "expected": "2.94"
      }
    ]
  },
  {
    "id": 5,
    "title": "Planetary Gearbox Output Torque & RPM",
    "category": "electronics",
    "categoryName": "Electronics & Actuators",
    "difficulty": "Easy",
    "statement": "Given motor torque T_in (N\u00b7m), motor speed RPM_in, gear ratio N, and efficiency eta (0..1), print output torque and output RPM space-separated (2 decimals).",
    "hint": "T_out = T_in * N * eta; RPM_out = RPM_in / N.",
    "starterPython": "t_in, rpm_in, n, eta = map(float, input().split())",
    "starterCpp": "#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main(){ double t,r,n,e; cin>>t>>r>>n>>e; return 0; }",
    "testCases": [
      {
        "input": "0.4 3000 5 0.9",
        "expected": "1.80 600.00"
      },
      {
        "input": "0.2 6000 10 0.85",
        "expected": "1.70 600.00"
      }
    ]
  },
  {
    "id": 6,
    "title": "7805 Linear Regulator Heat Dissipation",
    "category": "electronics",
    "categoryName": "Electronics & Actuators",
    "difficulty": "Easy",
    "statement": "Given Vin (V), regulated Vout (V), and load current I (A), print power wasted as heat in Watts: P = (Vin - Vout) * I to 2 decimals.",
    "hint": "Linear regulators drop excess voltage (Vin - Vout) directly as heat.",
    "starterPython": "vin, vout, i = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ double vi,vo,i; cin>>vi>>vo>>i; return 0; }",
    "testCases": [
      {
        "input": "12.0 5.0 0.8",
        "expected": "5.60"
      },
      {
        "input": "9.0 5.0 0.5",
        "expected": "2.00"
      }
    ]
  },
  {
    "id": 7,
    "title": "Buck Converter Input Current Estimate",
    "category": "electronics",
    "categoryName": "Electronics & Actuators",
    "difficulty": "Medium",
    "statement": "A switching buck converter with efficiency eta (e.g. 0.90) delivers Vout (V) at Iout (A) from battery Vin (V). Print Vin input current (2 decimals).",
    "hint": "Pin * eta = Pout => Iin = (Vout * Iout) / (Vin * eta).",
    "starterPython": "vin, vout, iout, eta = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "12.0 5.0 2.0 0.90",
        "expected": "0.93"
      },
      {
        "input": "24.0 12.0 3.0 0.92",
        "expected": "1.63"
      }
    ]
  },
  {
    "id": 8,
    "title": "Wheel Linear Velocity From RPM",
    "category": "electronics",
    "categoryName": "Electronics & Actuators",
    "difficulty": "Easy",
    "statement": "Read wheel diameter D_cm (cm) and speed RPM. Print forward linear velocity in m/s to 2 decimals.",
    "hint": "v = (pi * (D_cm / 100.0) * RPM) / 60.0",
    "starterPython": "import math\nd_cm, rpm = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "10 120",
        "expected": "0.63"
      },
      {
        "input": "6.5 300",
        "expected": "1.02"
      }
    ]
  },
  {
    "id": 9,
    "title": "L298N Dual BJT Heat Loss vs TB6612FNG",
    "category": "electronics",
    "categoryName": "Electronics & Actuators",
    "difficulty": "Easy",
    "statement": "Compute power dissipated by an H-bridge dropping Vdrop volts across both active transistors at motor current I (A): P = Vdrop * I (2 decimals).",
    "hint": "Multiply voltage drop by continuous motor current.",
    "starterPython": "vdrop, i = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "2.2 1.8",
        "expected": "3.96"
      },
      {
        "input": "0.2 1.8",
        "expected": "0.36"
      }
    ]
  },
  {
    "id": 10,
    "title": "Stepper Motor Microstepping Steps Per Revolution",
    "category": "electronics",
    "categoryName": "Electronics & Actuators",
    "difficulty": "Medium",
    "statement": "Read base steps_per_rev (e.g. 200), microstep factor (e.g. 16), and target degrees. Output integer step pulses required (rounded).",
    "hint": "pulses = round((deg / 360.0) * steps_per_rev * microstep)",
    "starterPython": "steps, micro, deg = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "200 16 90",
        "expected": "800"
      },
      {
        "input": "200 8 45",
        "expected": "200"
      }
    ]
  },
  {
    "id": 11,
    "title": "H-Bridge Safety State Decoder",
    "category": "electronics",
    "categoryName": "Electronics & Actuators",
    "difficulty": "Medium",
    "statement": "Given integers IN1 and IN2 (0 or 1), print `FWD` if IN1=1,IN2=0; `REV` if IN1=0,IN2=1; `BRAKE` if IN1=1,IN2=1; or `COAST` if 0,0.",
    "hint": "Check all 4 truth-table combinations of (IN1, IN2).",
    "starterPython": "in1, in2 = map(int, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1 0",
        "expected": "FWD"
      },
      {
        "input": "0 1",
        "expected": "REV"
      },
      {
        "input": "1 1",
        "expected": "BRAKE"
      },
      {
        "input": "0 0",
        "expected": "COAST"
      }
    ]
  },
  {
    "id": 12,
    "title": "Battery Flight / Rover Runtime Hours",
    "category": "electronics",
    "categoryName": "Electronics & Actuators",
    "difficulty": "Easy",
    "statement": "Read pack capacity (Ah) and average robot draw current (A). Output estimated runtime in minutes (1 decimal).",
    "hint": "Minutes = (Capacity_Ah / Current_A) * 60.",
    "starterPython": "ah, amps = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "2.2 4.4",
        "expected": "30.0"
      },
      {
        "input": "5.0 2.5",
        "expected": "120.0"
      }
    ]
  },
  {
    "id": 13,
    "title": "Inclined Ramp Wheel Climbing Thrust (N)",
    "category": "electronics",
    "categoryName": "Electronics & Actuators",
    "difficulty": "Medium",
    "statement": "Given mass m (kg) and ramp slope theta_deg (degrees), compute gravity drag force F = m * 9.81 * sin(theta) in Newtons (2 decimals).",
    "hint": "Convert degrees to radians with math.radians before computing sin().",
    "starterPython": "import math\nm, deg = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "5.0 30",
        "expected": "24.52"
      },
      {
        "input": "10.0 15",
        "expected": "25.39"
      }
    ]
  },
  {
    "id": 14,
    "title": "RC Time Constant Debounce Filter",
    "category": "electronics",
    "categoryName": "Electronics & Actuators",
    "difficulty": "Medium",
    "statement": "Given pull-up resistance R_ohm and debounce capacitance C_uF (microfarads), print RC time constant tau = R * C in milliseconds (2 decimals).",
    "hint": "tau(ms) = R_ohm * (C_uF * 1e-6) * 1000.",
    "starterPython": "r, c_uf = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "10000 1.0",
        "expected": "10.00"
      },
      {
        "input": "4700 10",
        "expected": "47.00"
      }
    ]
  },
  {
    "id": 15,
    "title": "Multi-Motor Star Ground Drop",
    "category": "electronics",
    "categoryName": "Electronics & Actuators",
    "difficulty": "Hard",
    "statement": "Two 5A motors share a 2-meter copper return wire (resistance 0.015 Ohm/m). Read total current I (A) and wire resistance R_tot (Ohm). Output mV ground bounce across wire (1 decimal).",
    "hint": "Voltage drop in mV = I * R_tot * 1000.",
    "starterPython": "amps, r_tot = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "10 0.03",
        "expected": "300.0"
      },
      {
        "input": "4 0.02",
        "expected": "80.0"
      }
    ]
  },
  {
    "id": 16,
    "title": "50Hz Servo Angle to Pulse Width (\u00b5s)",
    "category": "mcu",
    "categoryName": "Microcontrollers & PWM",
    "difficulty": "Easy",
    "statement": "Map servo angle deg (0..180) linearly to pulse width 1000..2000 microseconds. Print integer \u00b5s.",
    "hint": "us = 1000 + (deg / 180.0) * 1000.",
    "starterPython": "deg = float(input())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "0",
        "expected": "1000"
      },
      {
        "input": "90",
        "expected": "1500"
      },
      {
        "input": "180",
        "expected": "2000"
      }
    ]
  },
  {
    "id": 17,
    "title": "12-Bit ADC Raw Reading to Voltage",
    "category": "mcu",
    "categoryName": "Microcontrollers & PWM",
    "difficulty": "Easy",
    "statement": "Read 12-bit ADC count (0..4095) and Vref (V). Print voltage to 2 decimals.",
    "hint": "V = (raw / 4095.0) * Vref.",
    "starterPython": "raw, vref = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "2048 3.3",
        "expected": "1.65"
      },
      {
        "input": "4095 3.3",
        "expected": "3.30"
      }
    ]
  },
  {
    "id": 18,
    "title": "PWM Duty Percentage to 8-Bit Compare Register",
    "category": "mcu",
    "categoryName": "Microcontrollers & PWM",
    "difficulty": "Easy",
    "statement": "Read percentage throttle (0..100). Print 8-bit Arduino analogWrite integer (0..255), rounded.",
    "hint": "val = round((pct / 100.0) * 255)",
    "starterPython": "pct = float(input())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "50",
        "expected": "128"
      },
      {
        "input": "100",
        "expected": "255"
      },
      {
        "input": "20",
        "expected": "51"
      }
    ]
  },
  {
    "id": 19,
    "title": "Hardware Timer PWM Frequency",
    "category": "mcu",
    "categoryName": "Microcontrollers & PWM",
    "difficulty": "Medium",
    "statement": "Given MCU clock F_cpu (Hz), Prescaler P, and Top counter limit TOP, compute PWM frequency = F_cpu / (P * (TOP + 1)) to 1 decimal place.",
    "hint": "Divide CPU clock by prescaler times (TOP + 1).",
    "starterPython": "fcpu, p, top = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "16000000 8 39999",
        "expected": "50.0"
      },
      {
        "input": "80000000 80 19999",
        "expected": "50.0"
      }
    ]
  },
  {
    "id": 20,
    "title": "Bitwise GPIO Register Set Bit",
    "category": "mcu",
    "categoryName": "Microcontrollers & PWM",
    "difficulty": "Easy",
    "statement": "Read integer register value `reg` and bit position `n` (0..7). Print new integer after setting bit n HIGH.",
    "hint": "Use reg | (1 << n).",
    "starterPython": "reg, n = map(int, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "4 0",
        "expected": "5"
      },
      {
        "input": "0 3",
        "expected": "8"
      }
    ]
  },
  {
    "id": 21,
    "title": "Bitwise GPIO Register Clear Bit",
    "category": "mcu",
    "categoryName": "Microcontrollers & PWM",
    "difficulty": "Easy",
    "statement": "Read integer `reg` and bit index `n`. Print new integer after clearing bit n LOW without altering other bits.",
    "hint": "Use reg & ~(1 << n).",
    "starterPython": "reg, n = map(int, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "15 2",
        "expected": "11"
      },
      {
        "input": "7 0",
        "expected": "6"
      }
    ]
  },
  {
    "id": 22,
    "title": "7-Bit I2C Address Write Byte Conversion",
    "category": "mcu",
    "categoryName": "Microcontrollers & PWM",
    "difficulty": "Medium",
    "statement": "Given 7-bit I2C sensor address in hex (e.g. 68 for MPU6050), print the shifted 8-bit I2C WRITE address (addr << 1) in uppercase hex with `0x` prefix.",
    "hint": "Left-shift 7-bit address by 1 bit with LSB=0 for Write.",
    "starterPython": "addr = int(input(), 16)",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "68",
        "expected": "0xD0"
      },
      {
        "input": "3C",
        "expected": "0x78"
      }
    ]
  },
  {
    "id": 23,
    "title": "UART Byte Transmission Time (\u00b5s)",
    "category": "mcu",
    "categoryName": "Microcontrollers & PWM",
    "difficulty": "Medium",
    "statement": "Given baud rate (bps) and number of bytes N (assuming 8N1 = 10 bits/byte), print total transmission time in microseconds (1 decimal).",
    "hint": "time_us = (N * 10 / baud) * 1e6.",
    "starterPython": "baud, n = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "115200 10",
        "expected": "868.1"
      },
      {
        "input": "9600 1",
        "expected": "1041.7"
      }
    ]
  },
  {
    "id": 24,
    "title": "Quadrature Encoder Motor RPM",
    "category": "mcu",
    "categoryName": "Microcontrollers & PWM",
    "difficulty": "Medium",
    "statement": "Given counted ticks over `dt` seconds and total Counts Per Revolution (CPR), compute shaft RPM = (ticks / CPR) * (60 / dt) to 2 decimals.",
    "hint": "Divide tick rate (ticks/dt) by CPR and multiply by 60.",
    "starterPython": "ticks, dt, cpr = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "120 0.1 600",
        "expected": "120.00"
      },
      {
        "input": "300 0.25 1200",
        "expected": "60.00"
      }
    ]
  },
  {
    "id": 25,
    "title": "Quadrature Direction State Check",
    "category": "mcu",
    "categoryName": "Microcontrollers & PWM",
    "difficulty": "Medium",
    "statement": "When Channel A rises from 0 to 1, read Channel B logic state (0 or 1). Print `CW` if B==0 else `CCW`.",
    "hint": "On Channel A rising edge, Ch B state reveals lead/lag direction.",
    "starterPython": "b = int(input())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "0",
        "expected": "CW"
      },
      {
        "input": "1",
        "expected": "CCW"
      }
    ]
  },
  {
    "id": 26,
    "title": "Non-Blocking Loop Deadline Trigger Check",
    "category": "mcu",
    "categoryName": "Microcontrollers & PWM",
    "difficulty": "Medium",
    "statement": "Read last_ms, now_ms, interval_ms. Print `RUN` if `(now_ms - last_ms) >= interval_ms` else `WAIT`.",
    "hint": "Non-blocking millis check.",
    "starterPython": "last_ms, now_ms, inter = map(int, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "100 125 20",
        "expected": "RUN"
      },
      {
        "input": "100 112 20",
        "expected": "WAIT"
      }
    ]
  },
  {
    "id": 27,
    "title": "16-Bit Big-Endian IMU Register Unpack",
    "category": "mcu",
    "categoryName": "Microcontrollers & PWM",
    "difficulty": "Hard",
    "statement": "Read two unsigned bytes `hi lo` (0..255). Combine into a signed 16-bit integer (-32768..32767) and print.",
    "hint": "raw = (hi << 8) | lo; if raw >= 32768: raw -= 65536.",
    "starterPython": "hi, lo = map(int, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "255 246",
        "expected": "-10"
      },
      {
        "input": "64 0",
        "expected": "16384"
      }
    ]
  },
  {
    "id": 28,
    "title": "HC-SR04 Ultrasonic Distance (cm)",
    "category": "sensors",
    "categoryName": "Sensors & Perception",
    "difficulty": "Easy",
    "statement": "Given ECHO high pulse duration in microseconds, print obstacle distance in cm (`duration * 0.0343 / 2`) to 2 decimals.",
    "hint": "Multiply microseconds by speed of sound 0.0343 cm/us and divide by 2.",
    "starterPython": "us = float(input())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1166",
        "expected": "20.00"
      },
      {
        "input": "583",
        "expected": "10.00"
      }
    ]
  },
  {
    "id": 29,
    "title": "HC-SR04 Ultrasonic Timeout Clamping",
    "category": "sensors",
    "categoryName": "Sensors & Perception",
    "difficulty": "Easy",
    "statement": "Read ultrasonic pulse duration \u00b5s (0 indicates timeout). If 0 or distance > 400 cm, print `400.0`, else print distance (1 decimal).",
    "hint": "Clamp invalid timeouts safely.",
    "starterPython": "us = float(input())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "0",
        "expected": "400.0"
      },
      {
        "input": "1000",
        "expected": "17.1"
      }
    ]
  },
  {
    "id": 30,
    "title": "5-Channel TCRT5000 Weighted Line Error",
    "category": "sensors",
    "categoryName": "Sensors & Perception",
    "difficulty": "Medium",
    "statement": "Read 5 binary/analog sensor weights `s0 s1 s2 s3 s4` (0 or 1). Position = weighted average over indices (0..4000) minus center 2000. Print error float (1 decimal) or `LOST` if all 0.",
    "hint": "numerator = sum(s[i] * i * 1000); error = (numerator / sum(s)) - 2000.",
    "starterPython": "vals = list(map(float, input().split()))",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "0 0 1 0 0",
        "expected": "0.0"
      },
      {
        "input": "1 1 0 0 0",
        "expected": "-1500.0"
      },
      {
        "input": "0 0 0 0 0",
        "expected": "LOST"
      }
    ]
  },
  {
    "id": 31,
    "title": "Exponential Moving Average (EMA) Sensor Filter",
    "category": "sensors",
    "categoryName": "Sensors & Perception",
    "difficulty": "Easy",
    "statement": "Read `prev_filtered raw_sample alpha`. Compute `y = alpha * raw + (1 - alpha) * prev` to 2 decimals.",
    "hint": "Standard first-order IIR low-pass digital filter.",
    "starterPython": "prev, raw, alpha = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "20.0 24.0 0.25",
        "expected": "21.00"
      },
      {
        "input": "100 80 0.5",
        "expected": "90.00"
      }
    ]
  },
  {
    "id": 32,
    "title": "5-Sample Median Spike Rejector",
    "category": "sensors",
    "categoryName": "Sensors & Perception",
    "difficulty": "Easy",
    "statement": "Read 5 integer ultrasonic distance readings space-separated. Print the median value to reject single multipath spikes.",
    "hint": "Sort the 5 readings and take index 2.",
    "starterPython": "arr = list(map(int, input().split()))",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "25 26 240 24 25",
        "expected": "25"
      },
      {
        "input": "10 12 9 11 10",
        "expected": "10"
      }
    ]
  },
  {
    "id": 33,
    "title": "MPU6050 Gyroscope Scale to deg/s",
    "category": "sensors",
    "categoryName": "Sensors & Perception",
    "difficulty": "Medium",
    "statement": "Read signed raw 16-bit gyro value (\u00b1250 dps range => 131.0 LSB/deg/s). Print angular velocity in deg/s (2 decimals).",
    "hint": "Divide raw LSB count by 131.0.",
    "starterPython": "raw = float(input())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1310",
        "expected": "10.00"
      },
      {
        "input": "-655",
        "expected": "-5.00"
      }
    ]
  },
  {
    "id": 34,
    "title": "Complementary Filter IMU Pitch Fusion",
    "category": "sensors",
    "categoryName": "Sensors & Perception",
    "difficulty": "Medium",
    "statement": "Read `prev_angle gyro_dps accel_angle dt alpha`. Compute `angle = alpha * (prev_angle + gyro_dps * dt) + (1 - alpha) * accel_angle` (2 decimals).",
    "hint": "Fuse fast gyro delta with drift-free accelerometer tilt.",
    "starterPython": "pa, gd, aa, dt, al = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "10.0 50.0 12.0 0.01 0.98",
        "expected": "10.53"
      },
      {
        "input": "0.0 0.0 10.0 0.01 0.98",
        "expected": "0.20"
      }
    ]
  },
  {
    "id": 35,
    "title": "Accelerometer Tilt Pitch Calculation",
    "category": "sensors",
    "categoryName": "Sensors & Perception",
    "difficulty": "Easy",
    "statement": "Read `ax` and `az` (m/s\u00b2 or g). Print tilt angle in degrees via `atan2(ax, az)` to 2 decimals.",
    "hint": "Use math.degrees(math.atan2(ax, az)).",
    "starterPython": "import math\nax, az = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "0.0 1.0",
        "expected": "0.00"
      },
      {
        "input": "1.0 1.0",
        "expected": "45.00"
      }
    ]
  },
  {
    "id": 36,
    "title": "Min-Max IR Sensor Calibration (0..1000)",
    "category": "sensors",
    "categoryName": "Sensors & Perception",
    "difficulty": "Easy",
    "statement": "Given `raw min_val max_val`, normalize raw into `[0, 1000]` clamped integer.",
    "hint": "val = int(round((raw - min_v) / (max_v - min_v) * 1000)) clamped 0..1000.",
    "starterPython": "raw, mn, mx = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "500 100 900",
        "expected": "500"
      },
      {
        "input": "50 100 900",
        "expected": "0"
      },
      {
        "input": "950 100 900",
        "expected": "1000"
      }
    ]
  },
  {
    "id": 37,
    "title": "3S LiPo State of Charge Percentage",
    "category": "sensors",
    "categoryName": "Sensors & Perception",
    "difficulty": "Medium",
    "statement": "Map 3S LiPo pack voltage linearly between empty `9.6V` (0%) and full `12.6V` (100%), clamped 0..100 integer.",
    "hint": "pct = (v - 9.6) / (12.6 - 9.6) * 100.",
    "starterPython": "v = float(input())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "11.1",
        "expected": "50"
      },
      {
        "input": "12.6",
        "expected": "100"
      },
      {
        "input": "9.0",
        "expected": "0"
      }
    ]
  },
  {
    "id": 38,
    "title": "LiDAR Front Cone Minimum Range Finder",
    "category": "sensors",
    "categoryName": "Sensors & Perception",
    "difficulty": "Medium",
    "statement": "Read N space-separated float distances (m). Output the minimum valid distance (ignoring <= 0.05m noise), 2 decimals.",
    "hint": "Filter values > 0.05 then take min().",
    "starterPython": "arr = list(map(float, input().split()))",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1.8 0.02 0.74 2.3 0.91",
        "expected": "0.74"
      },
      {
        "input": "3.5 1.25 2.0",
        "expected": "1.25"
      }
    ]
  },
  {
    "id": 39,
    "title": "Wheel Slip Anomaly Detector",
    "category": "sensors",
    "categoryName": "Sensors & Perception",
    "difficulty": "Hard",
    "statement": "Read left displacement `dL` and right displacement `dR` (cm) alongside gyro expected turn displacement `dGyro` (cm). If `|(dR - dL) - dGyro| > 5.0`, print `SLIP`, else `GRIP`.",
    "hint": "Compare odometry yaw arc against inertial gyro delta.",
    "starterPython": "dl, dr, dg = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "10 12 1.5",
        "expected": "GRIP"
      },
      {
        "input": "10 25 2.0",
        "expected": "SLIP"
      }
    ]
  },
  {
    "id": 40,
    "title": "Ultrasonic Pan Sweep Best Direction",
    "category": "sensors",
    "categoryName": "Sensors & Perception",
    "difficulty": "Medium",
    "statement": "Read 3 distances: `left center right` (cm). Print `LEFT`, `FORWARD`, or `RIGHT` choosing max clearance (`FORWARD` ties win).",
    "hint": "Pick clear path favoring FORWARD if center >= 35.",
    "starterPython": "l, c, r = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "40 85 50",
        "expected": "FORWARD"
      },
      {
        "input": "90 20 55",
        "expected": "LEFT"
      },
      {
        "input": "30 15 70",
        "expected": "RIGHT"
      }
    ]
  },
  {
    "id": 41,
    "title": "2D Vector Rotation Matrix",
    "category": "kinematics",
    "categoryName": "Kinematics & Transforms",
    "difficulty": "Easy",
    "statement": "Read `x y angle_deg`. Rotate point `(x, y)` counter-clockwise by `angle_deg` and print `x_new y_new` (2 decimals).",
    "hint": "x' = x cos\u03b8 - y sin\u03b8, y' = x sin\u03b8 + y cos\u03b8.",
    "starterPython": "import math\nx, y, deg = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "3 0 90",
        "expected": "0.00 3.00"
      },
      {
        "input": "1 0 45",
        "expected": "0.71 0.71"
      }
    ]
  },
  {
    "id": 42,
    "title": "2-DOF Forward Kinematics End-Effector (X, Y)",
    "category": "kinematics",
    "categoryName": "Kinematics & Transforms",
    "difficulty": "Easy",
    "statement": "Read `L1 L2 theta1_deg theta2_deg` (relative elbow angle). Print end-effector `(X, Y)` to 2 decimals.",
    "hint": "X = L1 cos(t1) + L2 cos(t1+t2); Y = L1 sin(t1) + L2 sin(t1+t2).",
    "starterPython": "import math\nl1, l2, t1, t2 = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "10 10 0 90",
        "expected": "10.00 10.00"
      },
      {
        "input": "12 10 0 0",
        "expected": "22.00 0.00"
      }
    ]
  },
  {
    "id": 43,
    "title": "4-DOF Base Yaw Joint Angle",
    "category": "kinematics",
    "categoryName": "Kinematics & Transforms",
    "difficulty": "Medium",
    "statement": "Given target Cartesian coordinates `(x, y)` in cm, compute base servo rotation angle in degrees `[0, 360)` via `atan2(y, x)` to 2 decimals (use `(deg + 360) % 360`).",
    "hint": "Base yaw aligns arm radial plane directly toward (x, y).",
    "starterPython": "import math\nx, y = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "10 10",
        "expected": "45.00"
      },
      {
        "input": "0 15",
        "expected": "90.00"
      },
      {
        "input": "-10 0",
        "expected": "180.00"
      }
    ]
  },
  {
    "id": 44,
    "title": "Planar Workspace Reachability Validator",
    "category": "kinematics",
    "categoryName": "Kinematics & Transforms",
    "difficulty": "Medium",
    "statement": "Read link lengths `L1 L2` and target `x y`. Print `REACHABLE` if `|L1 - L2| <= hypot(x, y) <= L1 + L2`, else `OUT_OF_RANGE`.",
    "hint": "Check circular annulus inner and outer radii.",
    "starterPython": "import math\nl1, l2, x, y = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "12 10 15 10",
        "expected": "REACHABLE"
      },
      {
        "input": "12 10 25 10",
        "expected": "OUT_OF_RANGE"
      },
      {
        "input": "15 5 2 1",
        "expected": "OUT_OF_RANGE"
      }
    ]
  },
  {
    "id": 45,
    "title": "2-DOF Inverse Kinematics Elbow Angle (Law of Cosines)",
    "category": "kinematics",
    "categoryName": "Kinematics & Transforms",
    "difficulty": "Medium",
    "statement": "Read `L1 L2 x y` (always reachable). Output elbow-down positive `theta2_deg` in degrees (2 decimals).",
    "hint": "cos_q2 = (x^2 + y^2 - L1^2 - L2^2) / (2 * L1 * L2); q2 = degrees(acos(cos_q2)).",
    "starterPython": "import math\nl1, l2, x, y = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "10 10 10 10",
        "expected": "90.00"
      },
      {
        "input": "12 12 24 0",
        "expected": "0.00"
      }
    ]
  },
  {
    "id": 46,
    "title": "Full 2-DOF Inverse Kinematics (Theta1, Theta2)",
    "category": "kinematics",
    "categoryName": "Kinematics & Transforms",
    "difficulty": "Hard",
    "statement": "Read `L1 L2 x y` (reachable). Compute elbow-down `(theta1_deg, theta2_deg)` in degrees printed to 2 decimals.",
    "hint": "q2 = acos(...); q1 = atan2(y,x) - atan2(L2 sin(q2), L1 + L2 cos(q2)).",
    "starterPython": "import math\nl1, l2, x, y = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "10 10 10 10",
        "expected": "0.00 90.00"
      },
      {
        "input": "12 12 0 24",
        "expected": "90.00 0.00"
      }
    ]
  },
  {
    "id": 47,
    "title": "Manipulator Jacobian Singularity Determinant",
    "category": "kinematics",
    "categoryName": "Kinematics & Transforms",
    "difficulty": "Medium",
    "statement": "For planar 2-DOF arm, `det(J) = L1 * L2 * sin(theta2)`. Read `L1 L2 theta2_deg`. Print `SINGULAR` if `|det(J)| < 0.01`, else `det(J)` to 2 decimals.",
    "hint": "Singularity occurs when arm is fully stretched or folded back.",
    "starterPython": "import math\nl1, l2, t2 = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "10 10 0",
        "expected": "SINGULAR"
      },
      {
        "input": "10 10 90",
        "expected": "100.00"
      }
    ]
  },
  {
    "id": 48,
    "title": "Differential Drive Forward Twist (v, omega)",
    "category": "kinematics",
    "categoryName": "Kinematics & Transforms",
    "difficulty": "Easy",
    "statement": "Read wheel linear speeds `vL vR` (m/s) and axle width `L` (m). Print linear `v` and angular `omega` (rad/s) to 2 decimals.",
    "hint": "v = (vR + vL)/2, omega = (vR - vL)/L.",
    "starterPython": "vl, vr, l = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "0.4 0.6 0.2",
        "expected": "0.50 1.00"
      },
      {
        "input": "0.5 0.5 0.25",
        "expected": "0.50 0.00"
      }
    ]
  },
  {
    "id": 49,
    "title": "Differential Drive Inverse Wheel Targets",
    "category": "kinematics",
    "categoryName": "Kinematics & Transforms",
    "difficulty": "Easy",
    "statement": "Read desired forward speed `v` (m/s), yaw rate `omega` (rad/s), and track width `L` (m). Output `vL vR` (2 decimals).",
    "hint": "vL = v - (omega*L)/2; vR = v + (omega*L)/2.",
    "starterPython": "v, w, l = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "0.5 1.0 0.2",
        "expected": "0.40 0.60"
      },
      {
        "input": "0.0 2.0 0.3",
        "expected": "-0.30 0.30"
      }
    ]
  },
  {
    "id": 50,
    "title": "Midpoint Wheel Odometry Step Update",
    "category": "kinematics",
    "categoryName": "Kinematics & Transforms",
    "difficulty": "Medium",
    "statement": "Read `x y theta_rad dL dR L`. Update pose via midpoint integration and print `x_new y_new theta_deg` (2 decimals).",
    "hint": "dC=(dL+dR)/2, dTh=(dR-dL)/L, x+=dC*cos(th+dTh/2), y+=dC*sin(th+dTh/2).",
    "starterPython": "import math\nx, y, th, dl, dr, l = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "0 0 0 0.5 0.5 0.2",
        "expected": "0.50 0.00 0.00"
      },
      {
        "input": "0 0 0 0.1 0.3 0.2",
        "expected": "0.18 0.10 57.30"
      }
    ]
  },
  {
    "id": 51,
    "title": "2D Homogeneous Translation + Rotation Compose",
    "category": "kinematics",
    "categoryName": "Kinematics & Transforms",
    "difficulty": "Medium",
    "statement": "Read `tx ty angle_deg px py`. Transform local sensor point `(px, py)` into robot frame (`Rotate then Translate`). Print `x y` (2 decimals).",
    "hint": "x = px*cos(a) - py*sin(a) + tx; y = px*sin(a) + py*cos(a) + ty.",
    "starterPython": "import math\ntx, ty, a, px, py = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1.0 2.0 90 1.0 0.0",
        "expected": "1.00 3.00"
      },
      {
        "input": "0.5 0.0 0 2.0 1.0",
        "expected": "2.50 1.00"
      }
    ]
  },
  {
    "id": 52,
    "title": "Differential Drive Turning Radius (ICR)",
    "category": "kinematics",
    "categoryName": "Kinematics & Transforms",
    "difficulty": "Medium",
    "statement": "Read `vL vR L`. If `|vR - vL| < 1e-6`, print `INF`, else print signed ICR radius `R = (L/2)*(vL+vR)/(vR-vL)` to 2 decimals.",
    "hint": "Check divide-by-zero when moving straight.",
    "starterPython": "vl, vr, l = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "0.5 0.5 0.2",
        "expected": "INF"
      },
      {
        "input": "0.4 0.6 0.2",
        "expected": "0.50"
      }
    ]
  },
  {
    "id": 53,
    "title": "Mecanum 4-Wheel Holonomic Velocity Mix",
    "category": "kinematics",
    "categoryName": "Kinematics & Transforms",
    "difficulty": "Hard",
    "statement": "Read target `(vx, vy, wz)` and geometry sum `(lx + ly)`. Compute 4 wheel speeds `wFL wFR wRL wRR` to 2 decimals.",
    "hint": "wFL=vx-vy-(lx+ly)*wz; wFR=vx+vy+(lx+ly)*wz; wRL=vx+vy-(lx+ly)*wz; wRR=vx-vy+(lx+ly)*wz.",
    "starterPython": "vx, vy, wz, g = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "0.0 1.0 0.0 0.3",
        "expected": "-1.00 1.00 1.00 -1.00"
      },
      {
        "input": "1.0 0.0 0.0 0.3",
        "expected": "1.00 1.00 1.00 1.00"
      }
    ]
  },
  {
    "id": 54,
    "title": "Gr\u00fcbler Planar Linkage DOF Check",
    "category": "kinematics",
    "categoryName": "Kinematics & Transforms",
    "difficulty": "Easy",
    "statement": "Read number of links `n` (including ground), lower 1-DOF joints `j1`. Print planar mobility `M = 3*(n - 1) - 2*j1`.",
    "hint": "Classic Gr\u00fcbler planar mechanism mobility equation.",
    "starterPython": "n, j1 = map(int, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "4 4",
        "expected": "1"
      },
      {
        "input": "5 5",
        "expected": "2"
      }
    ]
  },
  {
    "id": 55,
    "title": "Planar 3-DOF Wrist Position Target",
    "category": "kinematics",
    "categoryName": "Kinematics & Transforms",
    "difficulty": "Hard",
    "statement": "Read `L1 L2 L3` and wrist target `(x, y)` with desired wrist angle `phi_deg` (relative to world X). Compute wrist center `(wx, wy) = (x - L3*cos(phi), y - L3*sin(phi))` to 2 decimals.",
    "hint": "Decouple 3-link arm by backing off L3 along phi.",
    "starterPython": "import math\nl3, x, y, phi = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "5 20 10 0",
        "expected": "15.00 10.00"
      },
      {
        "input": "4 10 14 90",
        "expected": "10.00 10.00"
      }
    ]
  },
  {
    "id": 56,
    "title": "Discrete PID Control Single-Step Output",
    "category": "pid",
    "categoryName": "PID & Control Systems",
    "difficulty": "Easy",
    "statement": "Read `error prev_error integral Kp Ki Kd dt`. Compute `new_integral = integral + error * dt` and output `u = Kp*error + Ki*new_integral + Kd*(error - prev_error)/dt` to 2 decimals.",
    "hint": "Discrete backward difference PID.",
    "starterPython": "e, pe, integ, kp, ki, kd, dt = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "10 8 0 1.5 0.5 0.2 0.1",
        "expected": "19.50"
      },
      {
        "input": "5 5 10 2.0 0.1 0.5 0.1",
        "expected": "11.05"
      }
    ]
  },
  {
    "id": 57,
    "title": "PID Output Clamping & Anti-Windup",
    "category": "pid",
    "categoryName": "PID & Control Systems",
    "difficulty": "Medium",
    "statement": "Read `error integral Kp Ki max_u dt`. Update candidate `ni = integral + error*dt`. Compute `u = Kp*error + Ki*ni`. If `u > max_u`, clamp `u = max_u` and freeze integral at old value. Print `clamped_u kept_integral` (2 decimals).",
    "hint": "Freeze integral when output hits actuator saturation.",
    "starterPython": "e, integ, kp, ki, max_u, dt = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "200 10 1.5 0.5 255 0.1",
        "expected": "255.00 10.00"
      },
      {
        "input": "50 2 1.0 0.5 255 0.1",
        "expected": "53.50 7.00"
      }
    ]
  },
  {
    "id": 58,
    "title": "Ziegler-Nichols Classic PID Tuning Gains",
    "category": "pid",
    "categoryName": "PID & Control Systems",
    "difficulty": "Easy",
    "statement": "Given ultimate gain `Ku` and oscillation period `Tu`, output ZN PID gains `Kp Ki Kd` where `Kp=0.6*Ku`, `Ki=1.2*Ku/Tu`, `Kd=0.075*Ku*Tu` (2 decimals).",
    "hint": "Apply classic ZN closed-loop table.",
    "starterPython": "ku, tu = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "4.0 0.5",
        "expected": "2.40 9.60 0.15"
      },
      {
        "input": "10.0 1.0",
        "expected": "6.00 12.00 0.75"
      }
    ]
  },
  {
    "id": 59,
    "title": "Differential PID Line Follower Motor Mixer",
    "category": "pid",
    "categoryName": "PID & Control Systems",
    "difficulty": "Easy",
    "statement": "Read `base_speed correction` (int/float). Output `left_pwm right_pwm` clamped strictly inside `[0, 255]` integers.",
    "hint": "left = clamp(base + corr, 0, 255), right = clamp(base - corr, 0, 255).",
    "starterPython": "base, corr = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "160 40",
        "expected": "200 120"
      },
      {
        "input": "220 60",
        "expected": "255 160"
      },
      {
        "input": "50 90",
        "expected": "140 0"
      }
    ]
  },
  {
    "id": 60,
    "title": "Motor Static Friction Deadband Compensator",
    "category": "pid",
    "categoryName": "PID & Control Systems",
    "difficulty": "Medium",
    "statement": "If input command `u == 0`, output `0`. If `u > 0`, add `+deadband`; if `u < 0`, subtract `deadband`, clamping final value to `[-255, 255]` integer.",
    "hint": "Skip deadband zone immediately so geared motors move at tiny commands.",
    "starterPython": "u, db = map(int, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "10 35",
        "expected": "45"
      },
      {
        "input": "-15 35",
        "expected": "-50"
      },
      {
        "input": "0 35",
        "expected": "0"
      }
    ]
  },
  {
    "id": 61,
    "title": "First-Order Actuator Acceleration Limiter (Slew Rate)",
    "category": "pid",
    "categoryName": "PID & Control Systems",
    "difficulty": "Medium",
    "statement": "Read `current target max_step`. Move `current` toward `target` by at most `max_step`. Print updated PWM float (1 decimal).",
    "hint": "Clamp delta `target - current` within `[-max_step, +max_step]`.",
    "starterPython": "cur, tgt, ms = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "50 200 25",
        "expected": "75.0"
      },
      {
        "input": "100 90 25",
        "expected": "90.0"
      }
    ]
  },
  {
    "id": 62,
    "title": "Cubic Smooth Trajectory Polynomial Evaluator",
    "category": "pid",
    "categoryName": "PID & Control Systems",
    "difficulty": "Hard",
    "statement": "Move smoothly from `q0` to `q1` in duration `T` with zero boundary velocities. Given `q0 q1 T t`, print `q(t) = q0 + (q1 - q0)*(3*s^2 - 2*s^3)` where `s = t/T` (2 decimals).",
    "hint": "Hermite cubic rest-to-rest spline formula.",
    "starterPython": "q0, q1, T, t = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "0 90 2.0 1.0",
        "expected": "45.00"
      },
      {
        "input": "10 50 4.0 1.0",
        "expected": "16.25"
      }
    ]
  },
  {
    "id": 63,
    "title": "Closed-Loop Steady-State Error Evaluator",
    "category": "pid",
    "categoryName": "PID & Control Systems",
    "difficulty": "Easy",
    "statement": "Read target setpoint `SP` and settled output `Y`. Print `% error = |SP - Y| / |SP| * 100` to 2 decimals.",
    "hint": "Evaluate relative steady-state percentage deviation.",
    "starterPython": "sp, y = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "100 97",
        "expected": "3.00"
      },
      {
        "input": "50 51.5",
        "expected": "3.00"
      }
    ]
  },
  {
    "id": 64,
    "title": "Bang-Bang Hysteresis Heater / Relay Controller",
    "category": "pid",
    "categoryName": "PID & Control Systems",
    "difficulty": "Medium",
    "statement": "Read `temp target_low target_high current_state` (`0` or `1`). Turn ON (`1`) if `temp < target_low`; turn OFF (`0`) if `temp > target_high`; else keep `current_state`.",
    "hint": "Schmitt trigger hysteresis avoids relay chattering.",
    "starterPython": "t, lo, hi, st = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "21.5 22.0 24.0 0",
        "expected": "1"
      },
      {
        "input": "23.0 22.0 24.0 1",
        "expected": "1"
      },
      {
        "input": "25.0 22.0 24.0 1",
        "expected": "0"
      }
    ]
  },
  {
    "id": 65,
    "title": "5-Step Simulated P-Controller Loop",
    "category": "pid",
    "categoryName": "PID & Control Systems",
    "difficulty": "Hard",
    "statement": "Read `target y0 Kp` (unit gain plant `y += Kp*(target - y)*0.2`). Run 5 steps and print final `y` to 2 decimals.",
    "hint": "Loop 5 iterations applying `y += 0.2 * Kp * (target - y)`.",
    "starterPython": "tgt, y, kp = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "10 0 1.0",
        "expected": "6.72"
      },
      {
        "input": "10 0 2.0",
        "expected": "9.22"
      }
    ]
  },
  {
    "id": 66,
    "title": "2-Wheel Balance Tilt Safety Cutoff",
    "category": "pid",
    "categoryName": "PID & Control Systems",
    "difficulty": "Medium",
    "statement": "Read IMU pitch `angle_deg` and computed motor PWM `u`. If `|angle_deg| > 40`, print `ESTOP 0`, else print `ACTIVE u`.",
    "hint": "Protect DC gearboxes if balancing robot falls flat on ground.",
    "starterPython": "ang, u = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "12.5 140",
        "expected": "ACTIVE 140"
      },
      {
        "input": "-44.0 250",
        "expected": "ESTOP 0"
      }
    ]
  },
  {
    "id": 67,
    "title": "Feedforward + PD Gravity Compensation Torque",
    "category": "pid",
    "categoryName": "PID & Control Systems",
    "difficulty": "Medium",
    "statement": "Read `m L theta_deg err kp`. Compute arm torque `tau = m*9.81*L*cos(theta) + kp*err` to 2 decimals.",
    "hint": "Gravity feedforward handles static weight so PD handles dynamic error.",
    "starterPython": "import math\nm, L, th, err, kp = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1.0 0.5 0 2.0 1.5",
        "expected": "7.91"
      },
      {
        "input": "1.0 0.5 90 2.0 1.5",
        "expected": "3.00"
      }
    ]
  },
  {
    "id": 68,
    "title": "Heading Wrap Angle Shortest Error (-180..180)",
    "category": "pid",
    "categoryName": "PID & Control Systems",
    "difficulty": "Medium",
    "statement": "Read `target_deg current_deg` (0..360). Compute shortest signed turn error in `[-180, +180]` to 1 decimal.",
    "hint": "err = ((target - current + 540) % 360) - 180.",
    "starterPython": "tgt, cur = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "10 350",
        "expected": "20.0"
      },
      {
        "input": "350 10",
        "expected": "-20.0"
      }
    ]
  },
  {
    "id": 69,
    "title": "Pure Pursuit Steering Curvature",
    "category": "pid",
    "categoryName": "PID & Control Systems",
    "difficulty": "Hard",
    "statement": "Read lateral cross-track offset `dy` and lookahead distance `Ld`. Compute curvature `gamma = 2 * dy / (Ld^2)` to 3 decimals.",
    "hint": "Pure pursuit geometry law.",
    "starterPython": "dy, ld = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "0.5 2.0",
        "expected": "0.250"
      },
      {
        "input": "-0.3 1.5",
        "expected": "-0.267"
      }
    ]
  },
  {
    "id": 70,
    "title": "Second-Order System Percent Overshoot Check",
    "category": "pid",
    "categoryName": "PID & Control Systems",
    "difficulty": "Easy",
    "statement": "Read setpoint `SP` and peak response `Ymax`. Print percent overshoot `max(0, (Ymax - SP)/SP * 100)` to 1 decimal.",
    "hint": "Zero if response stays below setpoint.",
    "starterPython": "sp, ymax = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "100 118",
        "expected": "18.0"
      },
      {
        "input": "100 95",
        "expected": "0.0"
      }
    ]
  },
  {
    "id": 71,
    "title": "PLC Seal-In Start/Stop Latch Rung",
    "category": "plc",
    "categoryName": "PLC & Automation",
    "difficulty": "Easy",
    "statement": "Read binary integers `start_pb prev_motor stop_nc estop_nc`. Evaluate `motor = 1 if (start_pb or prev_motor) and stop_nc and estop_nc else 0`.",
    "hint": "Classic 3-wire Start/Stop NC E-stop seal-in equation.",
    "starterPython": "st, pm, stop_nc, es_nc = map(int, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1 0 1 1",
        "expected": "1"
      },
      {
        "input": "0 1 1 1",
        "expected": "1"
      },
      {
        "input": "0 1 0 1",
        "expected": "0"
      }
    ]
  },
  {
    "id": 72,
    "title": "Fail-Safe NC E-Stop Wire Fault Check",
    "category": "plc",
    "categoryName": "PLC & Automation",
    "difficulty": "Easy",
    "statement": "Read `estop_nc_input`. In industrial 24V NC wiring, `0` means button pressed OR broken wire! Print `SAFE_RUN` if `1`, else `HALT_ALARM`.",
    "hint": "Loss of 24V continuity immediately cuts safety chain.",
    "starterPython": "v = int(input())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1",
        "expected": "SAFE_RUN"
      },
      {
        "input": "0",
        "expected": "HALT_ALARM"
      }
    ]
  },
  {
    "id": 73,
    "title": "PLC On-Delay Timer (TON) Accumulator",
    "category": "plc",
    "categoryName": "PLC & Automation",
    "difficulty": "Medium",
    "statement": "Read `in_bit prev_et_ms scan_ms preset_pt_ms`. If `in_bit == 1`, `et = min(pt, prev_et + scan)`, else `et = 0`. Print `Q et` where `Q = 1 if (in_bit and et >= pt) else 0`.",
    "hint": "TON timer resets ET to 0 whenever rung drops FALSE.",
    "starterPython": "inb, pet, sc, pt = map(int, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1 350 100 400",
        "expected": "1 400"
      },
      {
        "input": "0 300 100 400",
        "expected": "0 0"
      }
    ]
  },
  {
    "id": 74,
    "title": "PLC Up Counter (CTU) Carton Batcher",
    "category": "plc",
    "categoryName": "PLC & Automation",
    "difficulty": "Medium",
    "statement": "Read binary pulses separated by spaces followed by preset batch size `PV` on line 2. Count rising `0->1` transitions and print `total_count BATCH_FULL` (`1` or `0`).",
    "hint": "Count rising transitions (prev == 0 and cur == 1).",
    "starterPython": "pulses = list(map(int, input().split()))\npv = int(input())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "0 1 1 0 1 0 1\n3",
        "expected": "3 1"
      },
      {
        "input": "0 1 0 1\n5",
        "expected": "2 0"
      }
    ]
  },
  {
    "id": 75,
    "title": "Conveyor Height Reject Diverter Gate",
    "category": "plc",
    "categoryName": "PLC & Automation",
    "difficulty": "Easy",
    "statement": "Read `motor_run part_present tall_sensor`. Output `DIVERTER_PUSH` if all 3 equal `1`, else `PASS`.",
    "hint": "Logical AND gate for tall defect rejection.",
    "starterPython": "m, p, t = map(int, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1 1 1",
        "expected": "DIVERTER_PUSH"
      },
      {
        "input": "1 1 0",
        "expected": "PASS"
      }
    ]
  },
  {
    "id": 76,
    "title": "Electrical Motor Forward-Reverse Interlock",
    "category": "plc",
    "categoryName": "PLC & Automation",
    "difficulty": "Easy",
    "statement": "Read `fwd_cmd rev_cmd`. To prevent phase-to-phase short, never allow both coils HIGH simultaneously. If both == 1 print `FAULT_INTERLOCK`, else print `fwd_cmd rev_cmd`.",
    "hint": "Hardware + software mutual exclusion lock.",
    "starterPython": "f, r = map(int, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1 0",
        "expected": "1 0"
      },
      {
        "input": "1 1",
        "expected": "FAULT_INTERLOCK"
      }
    ]
  },
  {
    "id": 77,
    "title": "Modbus TCP 16-Bit Register Bitmask Check",
    "category": "plc",
    "categoryName": "PLC & Automation",
    "difficulty": "Medium",
    "statement": "Read holding register 16-bit integer `reg`. Check bit 0 (Run), bit 1 (Jam), bit 2 (LowAir). Print `RUN`/`STOP` and `FAULT` if bit 1 or 2 is HIGH else `OK`.",
    "hint": "Inspect bits via `(reg >> k) & 1`.",
    "starterPython": "reg = int(input())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1",
        "expected": "RUN OK"
      },
      {
        "input": "5",
        "expected": "RUN FAULT"
      },
      {
        "input": "0",
        "expected": "STOP OK"
      }
    ]
  },
  {
    "id": 78,
    "title": "Hydraulic / Pneumatic Cycle Time Throughput",
    "category": "plc",
    "categoryName": "PLC & Automation",
    "difficulty": "Medium",
    "statement": "Read total parts moved and total test minutes. Print parts per hour (integer rounded).",
    "hint": "throughput_per_hr = (parts / mins) * 60.",
    "starterPython": "parts, mins = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "45 15",
        "expected": "180"
      },
      {
        "input": "120 30",
        "expected": "240"
      }
    ]
  },
  {
    "id": 79,
    "title": "Industrial 4\u201320mA Analog Pressure Transmitter Scaling",
    "category": "plc",
    "categoryName": "PLC & Automation",
    "difficulty": "Medium",
    "statement": "Read loop current `mA` (4.0..20.0 mA). Map linearly to `0..100` bar pressure to 2 decimals, or `WIRE_BREAK` if `mA < 3.6`.",
    "hint": "Live zero 4mA lets PLC detect snapped sensor cables!",
    "starterPython": "ma = float(input())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "12.0",
        "expected": "50.00"
      },
      {
        "input": "1.2",
        "expected": "WIRE_BREAK"
      }
    ]
  },
  {
    "id": 80,
    "title": "Automated Tank Fill Pump Level Hysteresis",
    "category": "plc",
    "categoryName": "PLC & Automation",
    "difficulty": "Hard",
    "statement": "Read `level_pct` and `pump_state`. Pump turns ON (`1`) when `level <= 20`, turns OFF (`0`) when `level >= 85`, and latches otherwise.",
    "hint": "Two-point hysteresis tank pump automation.",
    "starterPython": "lvl, st = map(int, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "18 0",
        "expected": "1"
      },
      {
        "input": "50 1",
        "expected": "1"
      },
      {
        "input": "88 1",
        "expected": "0"
      }
    ]
  },
  {
    "id": 81,
    "title": "Visual Servoing Normalized Target Error",
    "category": "vision",
    "categoryName": "Vision & SLAM",
    "difficulty": "Easy",
    "statement": "Read bounding box `x w img_width`. Compute target center `cx = x + w/2` and normalized horizontal tracking error `(cx - img_width/2)/(img_width/2)` to 2 decimals.",
    "hint": "Error in [-1.0, +1.0] drives proportional wheel steering.",
    "starterPython": "x, w, iw = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "270 100 640",
        "expected": "0.00"
      },
      {
        "input": "440 80 640",
        "expected": "0.50"
      }
    ]
  },
  {
    "id": 82,
    "title": "HSV Color Threshold Pixel Range Checker",
    "category": "vision",
    "categoryName": "Vision & SLAM",
    "difficulty": "Easy",
    "statement": "Read `h s v`. Print `MATCH` if `5 <= h <= 20` and `s >= 120` and `v >= 80`, else `IGNORE`.",
    "hint": "Check inclusive HSV bounding box.",
    "starterPython": "h, s, v = map(int, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "12 200 180",
        "expected": "MATCH"
      },
      {
        "input": "90 200 180",
        "expected": "IGNORE"
      }
    ]
  },
  {
    "id": 83,
    "title": "Pinhole Camera Distance Estimate From Pixel Width",
    "category": "vision",
    "categoryName": "Vision & SLAM",
    "difficulty": "Easy",
    "statement": "Read focal length `f_px`, real target width `W_cm`, and observed bounding width `w_px`. Distance `D = (W_cm * f_px) / w_px` to 1 decimal.",
    "hint": "Similar triangles monocular depth estimation.",
    "starterPython": "f, W, w = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "600 10 120",
        "expected": "50.0"
      },
      {
        "input": "500 20 50",
        "expected": "200.0"
      }
    ]
  },
  {
    "id": 84,
    "title": "World Coordinates to 2D Occupancy Grid Cell",
    "category": "vision",
    "categoryName": "Vision & SLAM",
    "difficulty": "Easy",
    "statement": "Read `x_m y_m origin_x origin_y res_m`. Print integer `(col, row)` index via `int((x - ox) / res)`.",
    "hint": "Discrete grid indexing used by ROS 2 costmap_2d.",
    "starterPython": "x, y, ox, oy, res = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1.25 2.50 0.0 0.0 0.05",
        "expected": "25 50"
      },
      {
        "input": "0.0 0.0 -1.0 -1.0 0.1",
        "expected": "10 10"
      }
    ]
  },
  {
    "id": 85,
    "title": "A* Manhattan & Euclidean Heuristics",
    "category": "vision",
    "categoryName": "Vision & SLAM",
    "difficulty": "Easy",
    "statement": "Read `x1 y1 x2 y2`. Print integer Manhattan distance and 2-decimal Euclidean distance.",
    "hint": "|x2-x1| + |y2-y1| and hypot(x2-x1, y2-y1).",
    "starterPython": "import math\nx1, y1, x2, y2 = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "0 0 3 4",
        "expected": "7 5.00"
      },
      {
        "input": "1 2 4 6",
        "expected": "7 5.00"
      }
    ]
  },
  {
    "id": 86,
    "title": "Occupancy Grid Log-Odds Probability Update",
    "category": "vision",
    "categoryName": "Vision & SLAM",
    "difficulty": "Medium",
    "statement": "Read prior log-odds `l_prev` and measurement update `l_meas` (`+0.85` hit, `-0.4` free). Compute `l_new = l_prev + l_meas` and convert to probability `1 - 1/(1 + exp(l_new))` to 3 decimals.",
    "hint": "Standard Moravec/Elfes Bayes log-odds cell update.",
    "starterPython": "import math\nlp, lm = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "0.0 0.85",
        "expected": "0.701"
      },
      {
        "input": "0.85 0.85",
        "expected": "0.846"
      }
    ]
  },
  {
    "id": 87,
    "title": "IoU (Intersection over Union) Detection Validator",
    "category": "vision",
    "categoryName": "Vision & SLAM",
    "difficulty": "Medium",
    "statement": "Read Box A `(x1 y1 x2 y2)` and Box B `(a1 b1 a2 b2)`. Print Intersection over Union (IoU) to 2 decimals.",
    "hint": "Intersect area divided by union area = AreaA + AreaB - Inter.",
    "starterPython": "ax1,ay1,ax2,ay2 = map(float, input().split())\nbx1,by1,bx2,by2 = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "0 0 10 10\n5 5 15 15",
        "expected": "0.14"
      },
      {
        "input": "0 0 10 10\n0 0 10 10",
        "expected": "1.00"
      }
    ]
  },
  {
    "id": 88,
    "title": "2D Point Cloud Centroid Alignment",
    "category": "vision",
    "categoryName": "Vision & SLAM",
    "difficulty": "Medium",
    "statement": "Read N, then N lines of `x y`. Print centroid `cx cy` to 2 decimals.",
    "hint": "Mean of X and mean of Y across all LiDAR points.",
    "starterPython": "n = int(input())\npts = [tuple(map(float, input().split())) for _ in range(n)]",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "3\n0 0\n3 0\n3 3",
        "expected": "2.00 1.00"
      }
    ]
  },
  {
    "id": 89,
    "title": "4-Neighbor Grid BFS Shortest Path",
    "category": "vision",
    "categoryName": "Vision & SLAM",
    "difficulty": "Hard",
    "statement": "Read `R C`, then R rows of `0` (free) / `1` (wall), starting at `(0,0)` to `(R-1,C-1)`. Print minimum steps or `-1` if blocked.",
    "hint": "Use collections.deque BFS over 4-connected grid.",
    "starterPython": "from collections import deque\nR, C = map(int, input().split())\ngrid = [list(map(int, input().split())) for _ in range(R)]",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "3 3\n0 0 0\n1 1 0\n0 0 0",
        "expected": "4"
      },
      {
        "input": "2 2\n0 1\n1 0",
        "expected": "-1"
      }
    ]
  },
  {
    "id": 90,
    "title": "Optical Flow Corner Speed Threshold",
    "category": "vision",
    "categoryName": "Vision & SLAM",
    "difficulty": "Medium",
    "statement": "Read pixel deltas `dx dy dt_sec`. Print speed in px/sec to 1 decimal.",
    "hint": "hypot(dx, dy) / dt_sec.",
    "starterPython": "import math\ndx, dy, dt = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "30 40 0.5",
        "expected": "100.0"
      },
      {
        "input": "6 8 0.1",
        "expected": "100.0"
      }
    ]
  },
  {
    "id": 91,
    "title": "ROS 2 cmd_vel Twist Clamper",
    "category": "ros2",
    "categoryName": "ROS 2 & IoT Robotics",
    "difficulty": "Easy",
    "statement": "Read `v_lin w_ang max_v max_w`. Clamp linear & angular commands symmetrically into `[-max_v, max_v]` and `[-max_w, max_w]` (2 decimals).",
    "hint": "Always clamp navigation outputs before sending to motors.",
    "starterPython": "v, w, mv, mw = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1.4 -3.0 0.8 1.5",
        "expected": "0.80 -1.50"
      },
      {
        "input": "0.3 0.5 0.8 1.5",
        "expected": "0.30 0.50"
      }
    ]
  },
  {
    "id": 92,
    "title": "URDF Solid Cylinder Spin Inertia Izz",
    "category": "ros2",
    "categoryName": "ROS 2 & IoT Robotics",
    "difficulty": "Easy",
    "statement": "Read wheel mass `m` (kg) and radius `r` (m). Output rotational inertia `Izz = 0.5 * m * r^2` to 4 decimals.",
    "hint": "Accurate URDF inertia prevents Gazebo physics instability.",
    "starterPython": "m, r = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "0.5 0.1",
        "expected": "0.0025"
      },
      {
        "input": "2.0 0.2",
        "expected": "0.0400"
      }
    ]
  },
  {
    "id": 93,
    "title": "Wireless Teleop Watchdog Dead-Man Switch",
    "category": "ros2",
    "categoryName": "ROS 2 & IoT Robotics",
    "difficulty": "Easy",
    "statement": "Read `ms_since_last_cmd timeout_ms`. Print `OK` if `ms_since_last_cmd <= timeout_ms` else `STOP_MOTORS`.",
    "hint": "Safety heartbeat stops runaway rovers if Wi-Fi drops.",
    "starterPython": "age, to = map(int, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "180 500",
        "expected": "OK"
      },
      {
        "input": "650 500",
        "expected": "STOP_MOTORS"
      }
    ]
  },
  {
    "id": 94,
    "title": "MQTT Wildcard Topic Matcher",
    "category": "ros2",
    "categoryName": "ROS 2 & IoT Robotics",
    "difficulty": "Medium",
    "statement": "Read MQTT subscription pattern (may contain `+` single-level or `#` tail wildcard) and concrete topic string. Output `MATCH` or `NO`.",
    "hint": "Split on `/` and match level by level (`+` matches 1 level, `#` matches rest).",
    "starterPython": "pat = input().strip().split('/')\ntop = input().strip().split('/')",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "fleet/+/battery\nfleet/bot04/battery",
        "expected": "MATCH"
      },
      {
        "input": "fleet/+/battery\nfleet/bot04/temp",
        "expected": "NO"
      },
      {
        "input": "fleet/#\nfleet/a/b/c",
        "expected": "MATCH"
      }
    ]
  },
  {
    "id": 95,
    "title": "Nav2 Safety Footprints Padding Check",
    "category": "ros2",
    "categoryName": "ROS 2 & IoT Robotics",
    "difficulty": "Easy",
    "statement": "Read robot half-width `r_rob`, inflation margin `margin`, and nearest corridor wall gap `d_wall`. Print `CLEAR` if `d_wall >= r_rob + margin`, else `COLLISION_RISK`.",
    "hint": "Verify safe clearance margin.",
    "starterPython": "rr, mg, dw = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "0.22 0.10 0.45",
        "expected": "CLEAR"
      },
      {
        "input": "0.22 0.15 0.30",
        "expected": "COLLISION_RISK"
      }
    ]
  },
  {
    "id": 96,
    "title": "MoveIt 2 Euclidean 3D Waypoint Path Length",
    "category": "ros2",
    "categoryName": "ROS 2 & IoT Robotics",
    "difficulty": "Medium",
    "statement": "Read `N`, then `N` lines of `x y z`. Print total 3D Euclidean polyline path distance to 2 decimals.",
    "hint": "Sum math.sqrt(dx^2 + dy^2 + dz^2) across consecutive points.",
    "starterPython": "import math\nn = int(input())\npts = [tuple(map(float, input().split())) for _ in range(n)]",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "3\n0 0 0\n3 4 0\n3 4 5",
        "expected": "10.00"
      }
    ]
  },
  {
    "id": 97,
    "title": "ROS 2 Topic Frequency Bandwidth Estimator",
    "category": "ros2",
    "categoryName": "ROS 2 & IoT Robotics",
    "difficulty": "Medium",
    "statement": "Read message size in bytes and publishing rate Hz. Output required Kbps (`bits/sec / 1000`) to 1 decimal.",
    "hint": "(bytes * 8 * Hz) / 1000.0.",
    "starterPython": "sz, hz = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1500 20",
        "expected": "240.0"
      },
      {
        "input": "250 100",
        "expected": "200.0"
      }
    ]
  },
  {
    "id": 98,
    "title": "Fleet JSON Telemetry Battery Alert",
    "category": "ros2",
    "categoryName": "ROS 2 & IoT Robotics",
    "difficulty": "Easy",
    "statement": "Read `bot_id batt_pct temp_c`. Print `ALERT` if `batt_pct < 20` or `temp_c > 65`, else `NOMINAL`.",
    "hint": "Simple edge health threshold monitor.",
    "starterPython": "bid, b, t = input().split(); b, t = float(b), float(t)",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "bot01 15 40",
        "expected": "ALERT"
      },
      {
        "input": "bot02 82 42",
        "expected": "NOMINAL"
      }
    ]
  },
  {
    "id": 99,
    "title": "Static TF2 Laser Scanner Offset Calculator",
    "category": "ros2",
    "categoryName": "ROS 2 & IoT Robotics",
    "difficulty": "Medium",
    "statement": "Robot pose is `(rx, ry)` facing `yaw = 0` deg. Laser is mounted `(lx, ly)` meters ahead of `base_link`. Print world laser coords `wx wy` (2 decimals).",
    "hint": "Add mount offset vector to robot pose.",
    "starterPython": "rx, ry, lx, ly = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "2.5 1.0 0.18 0.0",
        "expected": "2.68 1.00"
      }
    ]
  },
  {
    "id": 100,
    "title": "Multi-Robot Task Nearest-Free Allocation",
    "category": "ros2",
    "categoryName": "ROS 2 & IoT Robotics",
    "difficulty": "Hard",
    "statement": "Read target `(tx, ty)`, then number of robots `N`, then `N` lines of `id x y idle(0/1)`. Print `id` of closest idle robot or `BUSY` if none idle.",
    "hint": "Pick minimum squared distance among robots with idle == 1.",
    "starterPython": "tx, ty = map(float, input().split())\nn = int(input())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "5 5\n3\nR1 1 1 0\nR2 4 4 1\nR3 10 10 1",
        "expected": "R2"
      },
      {
        "input": "5 5\n1\nR1 4 4 0",
        "expected": "BUSY"
      }
    ]
  }
];
