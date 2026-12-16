/* Auto-generated & 100% test-verified 100 EV Power & Electronics Problems */
window.EV_CODING_100 = [
  {
    "id": 1,
    "title": "HV DC Bus Traction Current",
    "category": "circuits",
    "categoryName": "Circuit Analysis (DC/AC)",
    "difficulty": "Easy",
    "statement": "Read traction power `P_kW` and bus voltage `V_dc` (V). Print DC bus current in Amperes (2 decimals).",
    "hint": "I = (P_kW * 1000) / V_dc.",
    "starterPython": "p_kw, v = map(float, input().split())",
    "starterCpp": "#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main(){ double p,v; cin>>p>>v; return 0; }",
    "testCases": [
      {
        "input": "80 400",
        "expected": "200.00"
      },
      {
        "input": "160 800",
        "expected": "200.00"
      }
    ]
  },
  {
    "id": 2,
    "title": "EV HV Pre-Charge Delay (5 Tau)",
    "category": "circuits",
    "categoryName": "Circuit Analysis (DC/AC)",
    "difficulty": "Easy",
    "statement": "Read pre-charge resistor `R_ohm` and DC-link capacitance `C_uF`. Print full 99% pre-charge duration `5 * R * C` in milliseconds (2 decimals).",
    "hint": "5 * R_ohm * (C_uF * 1e-6) * 1000.",
    "starterPython": "r, c_uf = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "68 2200",
        "expected": "748.00"
      },
      {
        "input": "100 1000",
        "expected": "500.00"
      }
    ]
  },
  {
    "id": 3,
    "title": "Pre-Charge Peak Inrush Current",
    "category": "circuits",
    "categoryName": "Circuit Analysis (DC/AC)",
    "difficulty": "Easy",
    "statement": "Read pack voltage `V_pack` and pre-charge resistor `R_ohm`. Print initial peak surge current I = V / R (2 decimals).",
    "hint": "Limit resistor inrush well below relay pulse rating.",
    "starterPython": "v, r = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "400 50",
        "expected": "8.00"
      },
      {
        "input": "800 100",
        "expected": "8.00"
      }
    ]
  },
  {
    "id": 4,
    "title": "3-Phase Balanced Motor AC Real Power (kW)",
    "category": "circuits",
    "categoryName": "Circuit Analysis (DC/AC)",
    "difficulty": "Easy",
    "statement": "Read line-to-line voltage `V_LL` (V), line current `I_L` (A), and power factor `PF`. Print 3-phase real power in kW (2 decimals).",
    "hint": "P_kW = sqrt(3) * V_LL * I_L * PF / 1000.",
    "starterPython": "import math\nvll, il, pf = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "240 100 0.85",
        "expected": "35.33"
      },
      {
        "input": "400 150 0.90",
        "expected": "93.53"
      }
    ]
  },
  {
    "id": 5,
    "title": "Y-Connected Line-to-Line From Phase RMS",
    "category": "circuits",
    "categoryName": "Circuit Analysis (DC/AC)",
    "difficulty": "Easy",
    "statement": "Read Y-phase RMS voltage `V_ph`. Print line-to-line voltage `sqrt(3) * V_ph` to 2 decimals.",
    "hint": "Multiply phase RMS by sqrt(3).",
    "starterPython": "import math\nvph = float(input())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "230",
        "expected": "398.37"
      },
      {
        "input": "120",
        "expected": "207.85"
      }
    ]
  },
  {
    "id": 6,
    "title": "DC-Link Capacitor RMS Ripple Current",
    "category": "circuits",
    "categoryName": "Circuit Analysis (DC/AC)",
    "difficulty": "Medium",
    "statement": "Read inverter DC current `I_dc` and PWM duty cycle `D` (0..1). Print RMS capacitor ripple `I_dc * sqrt(D*(1 - D))` (2 decimals).",
    "hint": "Peak ripple occurs at D=0.5.",
    "starterPython": "import math\nidc, d = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "100 0.5",
        "expected": "50.00"
      },
      {
        "input": "80 0.2",
        "expected": "32.00"
      }
    ]
  },
  {
    "id": 7,
    "title": "LC Input Filter Corner Frequency (Hz)",
    "category": "circuits",
    "categoryName": "Circuit Analysis (DC/AC)",
    "difficulty": "Medium",
    "statement": "Read inductance `L_uH` and capacitance `C_uF`. Print resonant frequency `1 / (2*pi*sqrt(L*C))` in Hz (1 decimal).",
    "hint": "Convert uH (1e-6) and uF (1e-6) to Henries/Farads.",
    "starterPython": "import math\nl_uh, c_uf = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "100 100",
        "expected": "1591.5"
      },
      {
        "input": "250 40",
        "expected": "1591.5"
      }
    ]
  },
  {
    "id": 8,
    "title": "Cable Copper I\u00b2R Loss Drop",
    "category": "circuits",
    "categoryName": "Circuit Analysis (DC/AC)",
    "difficulty": "Easy",
    "statement": "Read EV charging current `I` (A) and round-trip cable resistance `R` (Ohm). Output power lost as heat in Watts (2 decimals) and voltage drop `I*R` (2 decimals).",
    "hint": "P = I^2 * R; dV = I * R.",
    "starterPython": "i, r = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "32 0.05",
        "expected": "51.20 1.60"
      },
      {
        "input": "50 0.02",
        "expected": "50.00 1.00"
      }
    ]
  },
  {
    "id": 9,
    "title": "Charger Total Harmonic Distortion (THD %)",
    "category": "circuits",
    "categoryName": "Circuit Analysis (DC/AC)",
    "difficulty": "Medium",
    "statement": "Read fundamental RMS current `I1` followed by harmonic magnitudes `I3 I5 I7` on line 2. Output `%THD = 100 * sqrt(sum(Ih^2)) / I1` to 2 decimals.",
    "hint": "RMS sum of harmonics over fundamental.",
    "starterPython": "import math\ni1 = float(input())\nh = list(map(float, input().split()))",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "100\n3 4 0",
        "expected": "5.00"
      },
      {
        "input": "50\n6 8 0",
        "expected": "20.00"
      }
    ]
  },
  {
    "id": 10,
    "title": "HV Bus Contactor Weld / Shunt Resistor Check",
    "category": "circuits",
    "categoryName": "Circuit Analysis (DC/AC)",
    "difficulty": "Easy",
    "statement": "Read current `I` (A) and shunt `R_mOhm` (milliohms). Print shunt sense output in mV (2 decimals).",
    "hint": "V_mV = I * R_mOhm.",
    "starterPython": "i, r_mo = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "150 0.2",
        "expected": "30.00"
      },
      {
        "input": "200 0.5",
        "expected": "100.00"
      }
    ]
  },
  {
    "id": 11,
    "title": "3-Phase Reactive Power (kVAR)",
    "category": "circuits",
    "categoryName": "Circuit Analysis (DC/AC)",
    "difficulty": "Easy",
    "statement": "Read apparent power `S_kVA` and real power `P_kW`. Print reactive power `Q = sqrt(S^2 - P^2)` (2 decimals).",
    "hint": "Power triangle: S^2 = P^2 + Q^2.",
    "starterPython": "import math\ns, p = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "50 40",
        "expected": "30.00"
      },
      {
        "input": "100 80",
        "expected": "60.00"
      }
    ]
  },
  {
    "id": 12,
    "title": "Battery Internal ESR Voltage Sag",
    "category": "circuits",
    "categoryName": "Circuit Analysis (DC/AC)",
    "difficulty": "Medium",
    "statement": "Read open-circuit pack voltage `V_ocv`, ESR resistance `R_int` (Ohm), and peak discharge `I_load` (A). Output terminal voltage `V_term = V_ocv - I_load * R_int` (2 decimals).",
    "hint": "Subtract internal I*R drop.",
    "starterPython": "voc, r, il = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "380 0.08 250",
        "expected": "360.00"
      },
      {
        "input": "52 0.02 100",
        "expected": "50.00"
      }
    ]
  },
  {
    "id": 13,
    "title": "HV Snubber RC Clamping Time",
    "category": "circuits",
    "categoryName": "Circuit Analysis (DC/AC)",
    "difficulty": "Easy",
    "statement": "Read snubber resistance `R` (Ohms) and capacitance `C_nF` (nanofarads). Print tau in microseconds (2 decimals).",
    "hint": "tau_us = R * C_nF * 1e-3.",
    "starterPython": "r, c_nf = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "10 220",
        "expected": "2.20"
      },
      {
        "input": "47 100",
        "expected": "4.70"
      }
    ]
  },
  {
    "id": 14,
    "title": "Onboard Charger Isolation Guard Check",
    "category": "circuits",
    "categoryName": "Circuit Analysis (DC/AC)",
    "difficulty": "Medium",
    "statement": "Read HV-to-chassis isolation resistance `R_kOhm` and bus voltage `V_dc`. Print `PASS` if `R_kOhm / V_dc >= 0.5` (i.e. >= 500 Ohm/V EV safety rule), else `ISOLATION_FAULT`.",
    "hint": "ISO 6469 requires >= 500 Ohm/Volt DC isolation.",
    "starterPython": "r_k, v = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "250 400",
        "expected": "PASS"
      },
      {
        "input": "150 400",
        "expected": "ISOLATION_FAULT"
      }
    ]
  },
  {
    "id": 15,
    "title": "Star-Delta Motor Stator Current Stepdown",
    "category": "circuits",
    "categoryName": "Circuit Analysis (DC/AC)",
    "difficulty": "Hard",
    "statement": "Starting an AC motor in Star cuts starting current to `1/3` of Delta line current. Given Delta start surge `I_delta`, print Star start current (2 decimals).",
    "hint": "Divide Delta line start surge by 3.",
    "starterPython": "id_a = float(input())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "300",
        "expected": "100.00"
      },
      {
        "input": "450",
        "expected": "150.00"
      }
    ]
  },
  {
    "id": 16,
    "title": "EV Fuse I\u00b2t Thermal Clear Check",
    "category": "circuits",
    "categoryName": "Circuit Analysis (DC/AC)",
    "difficulty": "Medium",
    "statement": "Read short-circuit fault `I_fault` (A) and clear time `t_sec` (s) vs fuse rating `melt_I2t`. Output `BLOWN` if `I_fault^2 * t_sec >= melt_I2t`, else `HOLD`.",
    "hint": "Compare thermal energy I^2 * t against melting limit.",
    "starterPython": "ifa, ts, lim = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1000 0.05 40000",
        "expected": "BLOWN"
      },
      {
        "input": "200 0.01 40000",
        "expected": "HOLD"
      }
    ]
  },
  {
    "id": 17,
    "title": "AC Charger Power Factor Calculator",
    "category": "circuits",
    "categoryName": "Circuit Analysis (DC/AC)",
    "difficulty": "Easy",
    "statement": "Read real power `P_kW` and apparent `S_kVA`. Output power factor `P / S` to 3 decimals.",
    "hint": "PF = P / S.",
    "starterPython": "p, s = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "6.6 7.2",
        "expected": "0.917"
      },
      {
        "input": "11.0 11.2",
        "expected": "0.982"
      }
    ]
  },
  {
    "id": 18,
    "title": "Buck DC-DC Steady-State Duty Cycle",
    "category": "power-electronics",
    "categoryName": "Power Electronics & Converters",
    "difficulty": "Easy",
    "statement": "Read `Vin Vout` (Buck Vout <= Vin). Print required duty percentage `(Vout / Vin) * 100` to 2 decimals.",
    "hint": "D = Vout / Vin.",
    "starterPython": "vin, vout = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "48 12",
        "expected": "25.00"
      },
      {
        "input": "400 12",
        "expected": "3.00"
      }
    ]
  },
  {
    "id": 19,
    "title": "Boost DC-DC Output Voltage (CCM)",
    "category": "power-electronics",
    "categoryName": "Power Electronics & Converters",
    "difficulty": "Easy",
    "statement": "Read `Vin` and duty cycle `D` (`0 < D < 1`). Output Boost `Vout = Vin / (1 - D)` to 2 decimals.",
    "hint": "Vout = Vin / (1 - D).",
    "starterPython": "vin, d = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "24 0.6",
        "expected": "60.00"
      },
      {
        "input": "400 0.5",
        "expected": "800.00"
      }
    ]
  },
  {
    "id": 20,
    "title": "Buck Converter Inductor Sizing (\u00b5H)",
    "category": "power-electronics",
    "categoryName": "Power Electronics & Converters",
    "difficulty": "Medium",
    "statement": "Read `Vin Vout f_kHz delta_I`. Print required inductance `L_uH = ((Vout * (1 - Vout/Vin)) / (f_kHz*1000 * delta_I)) * 1e6` to 2 decimals.",
    "hint": "Buck inductor ripple equation.",
    "starterPython": "vin, vout, fkhz, di = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "48 12 100 2.0",
        "expected": "45.00"
      },
      {
        "input": "24 12 50 1.5",
        "expected": "80.00"
      }
    ]
  },
  {
    "id": 21,
    "title": "SiC MOSFET Conduction Loss (W)",
    "category": "power-electronics",
    "categoryName": "Power Electronics & Converters",
    "difficulty": "Easy",
    "statement": "Read phase RMS current `I_rms` (A) and datasheet `Rds_mOhm` (milliohms). Print switch conduction power loss `I^2 * R` in Watts (2 decimals).",
    "hint": "Convert mOhm to Ohm (divide by 1000).",
    "starterPython": "irms, r_mo = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "150 4.0",
        "expected": "90.00"
      },
      {
        "input": "80 5.0",
        "expected": "32.00"
      }
    ]
  },
  {
    "id": 22,
    "title": "Half-Bridge Dead-Time Compare Guard",
    "category": "power-electronics",
    "categoryName": "Power Electronics & Converters",
    "difficulty": "Medium",
    "statement": "Read PWM counter period ticks `TOP` and dead-time fraction `dt_pct` (0..10%). Output reduced active HIGH compare tick ceiling `round(TOP * (1 - dt_pct/100))`.",
    "hint": "Subtract dead-time percentage from period ticks.",
    "starterPython": "top, dt = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1000 2.5",
        "expected": "975"
      },
      {
        "input": "2000 5.0",
        "expected": "1900"
      }
    ]
  },
  {
    "id": 23,
    "title": "SPWM vs SVPWM Peak Line-to-Line Voltage",
    "category": "power-electronics",
    "categoryName": "Power Electronics & Converters",
    "difficulty": "Easy",
    "statement": "Read HV DC bus voltage `Vdc`. Print max fundamental RMS line-to-line voltage for SPWM (`0.612 * Vdc`) and SVPWM (`0.707 * Vdc`) to 1 decimal.",
    "hint": "SVPWM gains +15.47% over SPWM.",
    "starterPython": "vdc = float(input())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "400",
        "expected": "244.8 282.8"
      },
      {
        "input": "800",
        "expected": "489.6 565.6"
      }
    ]
  },
  {
    "id": 24,
    "title": "Switching Frequency Period (\u00b5s)",
    "category": "power-electronics",
    "categoryName": "Power Electronics & Converters",
    "difficulty": "Easy",
    "statement": "Read switching frequency `f_kHz`. Print period in microseconds to 2 decimals.",
    "hint": "T_us = 1000 / f_kHz.",
    "starterPython": "f = float(input())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "40",
        "expected": "25.00"
      },
      {
        "input": "100",
        "expected": "10.00"
      }
    ]
  },
  {
    "id": 25,
    "title": "MOSFET Switching Energy Loss Power (W)",
    "category": "power-electronics",
    "categoryName": "Power Electronics & Converters",
    "difficulty": "Medium",
    "statement": "Read turn-on + turn-off energy `(Eon_mJ + Eoff_mJ)` and switching frequency `f_kHz`. Output switching loss in Watts (`(E_total_mJ * 1e-3) * (f_kHz * 1e3) = E_total_mJ * f_kHz`) to 2 decimals.",
    "hint": "mJ * kHz directly cancels to Watts!",
    "starterPython": "eon, eoff, fkhz = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1.2 0.8 50",
        "expected": "100.00"
      },
      {
        "input": "0.5 0.5 20",
        "expected": "20.00"
      }
    ]
  },
  {
    "id": 26,
    "title": "Single-Phase EV Rectifier Output Ripple Peak-to-Peak",
    "category": "power-electronics",
    "categoryName": "Power Electronics & Converters",
    "difficulty": "Medium",
    "statement": "Read load current `I_dc`, AC mains freq `f_ac` (50/60 Hz => full-bridge 2*f_ac ripple), and cap `C_uF`. Print `dV = I_dc / (2 * f_ac * C_F)` to 2 decimals.",
    "hint": "C_F = C_uF * 1e-6.",
    "starterPython": "idc, fac, c_uf = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "10 50 4700",
        "expected": "21.28"
      },
      {
        "input": "5 60 2200",
        "expected": "18.94"
      }
    ]
  },
  {
    "id": 27,
    "title": "Thermal Junction Temperature Heatsink Sizing",
    "category": "power-electronics",
    "categoryName": "Power Electronics & Converters",
    "difficulty": "Medium",
    "statement": "Read ambient temp `Tamb`, total transistor loss `P_loss` (W), and thermal resistance `Rth_ja` (\u00b0C/W). Print junction temp `Tj = Tamb + P_loss * Rth_ja` (1 decimal) and `SAFE` if < 150\u00b0C else `OVERTEMP`.",
    "hint": "Compute Tj = Tamb + P * Rth.",
    "starterPython": "ta, p, rth = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "40 80 1.1",
        "expected": "128.0 SAFE"
      },
      {
        "input": "45 120 1.0",
        "expected": "165.0 OVERTEMP"
      }
    ]
  },
  {
    "id": 28,
    "title": "IGBT Gate Driver Peak Charge Current",
    "category": "power-electronics",
    "categoryName": "Power Electronics & Converters",
    "difficulty": "Easy",
    "statement": "Read gate drive swing `dV_g` (e.g. 20V from -5V to +15V) and total gate resistance `Rg` (Ohm). Print peak gate turn-on current (2 decimals).",
    "hint": "I_peak = dV_g / Rg.",
    "starterPython": "dv, rg = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "20 4.7",
        "expected": "4.26"
      },
      {
        "input": "15 3.0",
        "expected": "5.00"
      }
    ]
  },
  {
    "id": 29,
    "title": "Buck-Boost Non-Inverting Voltage Calculator",
    "category": "power-electronics",
    "categoryName": "Power Electronics & Converters",
    "difficulty": "Hard",
    "statement": "Read `Vin` and duty `D` (`0..1`). For an ideal inverting/buck-boost magnitude `Vout = Vin * D / (1 - D)`. Print output voltage to 2 decimals.",
    "hint": "Vout = Vin * D / (1 - D).",
    "starterPython": "vin, d = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "48 0.5",
        "expected": "48.00"
      },
      {
        "input": "48 0.25",
        "expected": "16.00"
      }
    ]
  },
  {
    "id": 30,
    "title": "Inverter Efficiency Percentage Calculator",
    "category": "power-electronics",
    "categoryName": "Power Electronics & Converters",
    "difficulty": "Medium",
    "statement": "Read DC input `(Vdc, Idc)` and 3-phase mechanical output `P_mech_kW`. Output inverter+motor combined efficiency percentage `(P_mech_W / P_dc_W) * 100` to 1 decimal.",
    "hint": "Divide P_out by (Vdc * Idc) * 100.",
    "starterPython": "vdc, idc, pm = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "400 100 37.2",
        "expected": "93.0"
      },
      {
        "input": "800 120 90.0",
        "expected": "93.8"
      }
    ]
  },
  {
    "id": 31,
    "title": "3-Phase SVPWM Sector Classifier",
    "category": "power-electronics",
    "categoryName": "Power Electronics & Converters",
    "difficulty": "Medium",
    "statement": "Read rotor electrical angle in degrees `[0, 360)`. Print Space Vector PWM hexagon sector `1..6` (`int(angle // 60) + 1`).",
    "hint": "Hexagon is divided into six 60-degree sectors.",
    "starterPython": "ang = float(input())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "45",
        "expected": "1"
      },
      {
        "input": "130",
        "expected": "3"
      },
      {
        "input": "310",
        "expected": "6"
      }
    ]
  },
  {
    "id": 32,
    "title": "SCR / Thyristor Soft-Start Firing Angle Delay (\u00b5s)",
    "category": "power-electronics",
    "categoryName": "Power Electronics & Converters",
    "difficulty": "Easy",
    "statement": "On 50Hz AC mains (half-cycle = 10,000 \u00b5s = 180\u00b0), read firing delay angle `alpha_deg`. Output delay in microseconds (1 decimal).",
    "hint": "(alpha_deg / 180.0) * 10000.",
    "starterPython": "a = float(input())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "90",
        "expected": "5000.0"
      },
      {
        "input": "45",
        "expected": "2500.0"
      }
    ]
  },
  {
    "id": 33,
    "title": "Diode Bridge Conduction Loss (4-Diode AC)",
    "category": "power-electronics",
    "categoryName": "Power Electronics & Converters",
    "difficulty": "Easy",
    "statement": "Read average DC output current `I_dc` and single diode forward drop `Vf`. Since 2 diodes always conduct in series, print bridge loss `2 * Vf * I_dc` (2 decimals).",
    "hint": "Multiply 2 * Vf * I_dc.",
    "starterPython": "idc, vf = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "16 0.9",
        "expected": "28.80"
      },
      {
        "input": "30 1.0",
        "expected": "60.00"
      }
    ]
  },
  {
    "id": 34,
    "title": "Buck Converter Boundary Inductance (CCM/DCM)",
    "category": "power-electronics",
    "categoryName": "Power Electronics & Converters",
    "difficulty": "Hard",
    "statement": "Read `R_load D f_kHz`. Critical inductance `L_crit = ((1 - D) * R_load) / (2 * f_kHz * 1000)` in \u00b5H (2 decimals).",
    "hint": "Below L_crit, converter enters Discontinuous Conduction Mode (DCM).",
    "starterPython": "r, d, fkhz = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "10 0.4 100",
        "expected": "30.00"
      },
      {
        "input": "12 0.25 50",
        "expected": "90.00"
      }
    ]
  },
  {
    "id": 35,
    "title": "Synchronous Motor Speed RPM",
    "category": "machines",
    "categoryName": "Electric Machines & FOC",
    "difficulty": "Easy",
    "statement": "Read electrical frequency `f_hz` and total pole count `P`. Output synchronous speed `120 * f_hz / P` integer rounded.",
    "hint": "N = 120 * f / Poles.",
    "starterPython": "f, p = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "120 8",
        "expected": "1800"
      },
      {
        "input": "100 4",
        "expected": "3000"
      }
    ]
  },
  {
    "id": 36,
    "title": "EV Motor Mechanical Shaft Power (kW)",
    "category": "machines",
    "categoryName": "Electric Machines & FOC",
    "difficulty": "Easy",
    "statement": "Read shaft torque `tau` (N\u00b7m) and speed `rpm`. Output shaft mechanical power in kW to 2 decimals.",
    "hint": "P_kW = tau * (2 * pi * rpm / 60) / 1000.",
    "starterPython": "import math\ntau, rpm = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "250 3000",
        "expected": "78.54"
      },
      {
        "input": "200 1500",
        "expected": "31.42"
      }
    ]
  },
  {
    "id": 37,
    "title": "Induction Motor Percent Rotor Slip",
    "category": "machines",
    "categoryName": "Electric Machines & FOC",
    "difficulty": "Easy",
    "statement": "Read synchronous stator speed `Ns` and measured rotor speed `Nr`. Output percentage slip `(Ns - Nr) / Ns * 100` to 2 decimals.",
    "hint": "Slip% = (Ns - Nr) / Ns * 100.",
    "starterPython": "ns, nr = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1800 1746",
        "expected": "3.00"
      },
      {
        "input": "1500 1440",
        "expected": "4.00"
      }
    ]
  },
  {
    "id": 38,
    "title": "BLDC Back-EMF Voltage at Speed",
    "category": "machines",
    "categoryName": "Electric Machines & FOC",
    "difficulty": "Medium",
    "statement": "Read motor velocity constant `Kv` (RPM/Volt) and rotor speed `rpm`. Print generated phase-to-phase Back-EMF `rpm / Kv` to 2 decimals.",
    "hint": "Back-EMF = RPM / Kv.",
    "starterPython": "kv, rpm = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "100 4800",
        "expected": "48.00"
      },
      {
        "input": "18 3600",
        "expected": "200.00"
      }
    ]
  },
  {
    "id": 39,
    "title": "FOC Clarke Transform (abc -> alpha, beta)",
    "category": "machines",
    "categoryName": "Electric Machines & FOC",
    "difficulty": "Medium",
    "statement": "Read phase currents `Ia Ib` (balanced `Ic = -(Ia+Ib)`). Print stationary `I_alpha I_beta` where `I_alpha = Ia`, `I_beta = (Ia + 2*Ib)/sqrt(3)` to 2 decimals.",
    "hint": "Amplitude-invariant Clarke transform.",
    "starterPython": "import math\nia, ib = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "10 -5",
        "expected": "10.00 0.00"
      },
      {
        "input": "12 0",
        "expected": "12.00 6.93"
      }
    ]
  },
  {
    "id": 40,
    "title": "FOC Park Rotation Transform (alpha,beta -> d,q)",
    "category": "machines",
    "categoryName": "Electric Machines & FOC",
    "difficulty": "Hard",
    "statement": "Read `I_alpha I_beta theta_deg`. Output rotating frame currents `Id Iq` to 2 decimals.",
    "hint": "Id = a*cos(th) + b*sin(th); Iq = -a*sin(th) + b*cos(th).",
    "starterPython": "import math\na, b, th = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "10 0 90",
        "expected": "0.00 -10.00"
      },
      {
        "input": "10 0 0",
        "expected": "10.00 0.00"
      }
    ]
  },
  {
    "id": 41,
    "title": "Inverse Park Voltage Synthesis (Vd, Vq -> Valpha, Vbeta)",
    "category": "machines",
    "categoryName": "Electric Machines & FOC",
    "difficulty": "Medium",
    "statement": "Read `Vd Vq theta_deg`. Transform back to stationary frame `Valpha Vbeta` (2 decimals).",
    "hint": "Va = Vd*cos(th) - Vq*sin(th); Vb = Vd*sin(th) + Vq*cos(th).",
    "starterPython": "import math\nvd, vq, th = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "0 100 90",
        "expected": "-100.00 0.00"
      },
      {
        "input": "100 0 0",
        "expected": "100.00 0.00"
      }
    ]
  },
  {
    "id": 42,
    "title": "PMSM Base Speed vs Field Weakening Check",
    "category": "machines",
    "categoryName": "Electric Machines & FOC",
    "difficulty": "Medium",
    "statement": "Read `Vdc Ke_V_per_krpm rpm`. Estimate peak Back-EMF `(rpm/1000)*Ke`. Print `CONSTANT_TORQUE` if `Bemf <= 0.9*Vdc` else `FLUX_WEAKENING`.",
    "hint": "Above ~90% Vdc modulation limit, negative Id weakens flux.",
    "starterPython": "vdc, ke, rpm = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "400 80 3000",
        "expected": "CONSTANT_TORQUE"
      },
      {
        "input": "400 80 5000",
        "expected": "FLUX_WEAKENING"
      }
    ]
  },
  {
    "id": 43,
    "title": "Motor Torque Constant Kt From Kv",
    "category": "machines",
    "categoryName": "Electric Machines & FOC",
    "difficulty": "Easy",
    "statement": "Using SI ideal machine relation `Kt (N\u00b7m/A) = 60 / (2 * pi * Kv)`, read `Kv` (RPM/V) and print `Kt` to 4 decimals.",
    "hint": "Kt = 9.5493 / Kv.",
    "starterPython": "import math\nkv = float(input())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "100",
        "expected": "0.0955"
      },
      {
        "input": "50",
        "expected": "0.1910"
      }
    ]
  },
  {
    "id": 44,
    "title": "EV Axle Reduction Gearbox Wheel Force",
    "category": "machines",
    "categoryName": "Electric Machines & FOC",
    "difficulty": "Easy",
    "statement": "Read motor torque `tau` (N\u00b7m), single-speed reduction `gear_ratio`, tire radius `r_m` (m), and gearbox efficiency `eta`. Print tractive tire push force (N) to 1 decimal.",
    "hint": "F = (tau * gear_ratio * eta) / r_m.",
    "starterPython": "t, g, r, e = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "200 9.0 0.32 0.96",
        "expected": "5400.0"
      },
      {
        "input": "150 8.0 0.30 0.95",
        "expected": "3800.0"
      }
    ]
  },
  {
    "id": 45,
    "title": "Mechanical vs Electrical Rotor Angle Conversion",
    "category": "machines",
    "categoryName": "Electric Machines & FOC",
    "difficulty": "Medium",
    "statement": "Read mechanical shaft degrees `theta_m` and pole pairs `pp`. Print wrapped electrical degrees `[0, 360)` to 1 decimal.",
    "hint": "theta_e = (theta_m * pole_pairs) % 360.",
    "starterPython": "tm, pp = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "30 4",
        "expected": "120.0"
      },
      {
        "input": "100 4",
        "expected": "40.0"
      }
    ]
  },
  {
    "id": 46,
    "title": "BLDC 6-Step Hall Sensor Commutation Decoder",
    "category": "machines",
    "categoryName": "Electric Machines & FOC",
    "difficulty": "Easy",
    "statement": "Read 3 Hall sensor bits `h1 h2 h3`. If valid state (not `0 0 0` and not `1 1 1`), print Hall integer `4*h1 + 2*h2 + h3`, else `FAULT`.",
    "hint": "000 and 111 indicate open/shorted Hall harness.",
    "starterPython": "h1, h2, h3 = map(int, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1 0 1",
        "expected": "5"
      },
      {
        "input": "0 0 0",
        "expected": "FAULT"
      },
      {
        "input": "1 1 1",
        "expected": "FAULT"
      }
    ]
  },
  {
    "id": 47,
    "title": "Motor Stator Phase Copper Temp Correction",
    "category": "machines",
    "categoryName": "Electric Machines & FOC",
    "difficulty": "Medium",
    "statement": "Copper resistance increases by 0.393%/\u00b0C above 20\u00b0C: `R_hot = R20 * (1 + 0.00393*(T - 20))`. Read `R20_mOhm T` and print hot mOhm to 2 decimals.",
    "hint": "Standard IEC copper temp coefficient 0.00393.",
    "starterPython": "r20, t = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "10.0 120",
        "expected": "13.93"
      },
      {
        "input": "20.0 20",
        "expected": "20.00"
      }
    ]
  },
  {
    "id": 48,
    "title": "Sine-Triangle Modulation Index Check",
    "category": "machines",
    "categoryName": "Electric Machines & FOC",
    "difficulty": "Hard",
    "statement": "Read desired peak AC phase voltage `V_pk` and DC bus `Vdc`. Compute modulation index `m = 2 * V_pk / Vdc` (2 decimals) and print `LINEAR` if `<= 1.0` else `OVERMOD`.",
    "hint": "Standard SPWM saturates above m = 1.0.",
    "starterPython": "vpk, vdc = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "180 400",
        "expected": "0.90 LINEAR"
      },
      {
        "input": "230 400",
        "expected": "1.15 OVERMOD"
      }
    ]
  },
  {
    "id": 49,
    "title": "EV Top Speed From Max Motor RPM",
    "category": "machines",
    "categoryName": "Electric Machines & FOC",
    "difficulty": "Medium",
    "statement": "Read max motor `rpm`, gear ratio `G`, and tire diameter `D_m` (m). Print top road speed in km/h (1 decimal).",
    "hint": "kmh = (rpm / G) * (pi * D_m) * 60 / 1000.",
    "starterPython": "import math\nrpm, g, d = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "12000 9.0 0.65",
        "expected": "163.4"
      },
      {
        "input": "8000 8.0 0.60",
        "expected": "113.1"
      }
    ]
  },
  {
    "id": 50,
    "title": "Motor Torque Ripple Peak Percentage",
    "category": "machines",
    "categoryName": "Electric Machines & FOC",
    "difficulty": "Easy",
    "statement": "Read `T_max` and `T_min` N\u00b7m. Print torque ripple `% = (T_max - T_min) / ((T_max + T_min)/2) * 100` to 1 decimal.",
    "hint": "Divide spread by average torque.",
    "starterPython": "tmax, tmin = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "110 90",
        "expected": "20.0"
      },
      {
        "input": "204 196",
        "expected": "4.0"
      }
    ]
  },
  {
    "id": 51,
    "title": "Active Short-Circuit Rotor Drag Warning",
    "category": "machines",
    "categoryName": "Electric Machines & FOC",
    "difficulty": "Medium",
    "statement": "Read rotor `rpm` and inverter state bit `asc_active`. Print `HIGH_DRAG_FAULT` if `asc_active == 1` and `rpm > 1500`, else `SAFE`.",
    "hint": "Check safety state.",
    "starterPython": "rpm, asc = map(int, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "2500 1",
        "expected": "HIGH_DRAG_FAULT"
      },
      {
        "input": "800 1",
        "expected": "SAFE"
      }
    ]
  },
  {
    "id": 52,
    "title": "Lithium-Ion Series-Parallel Pack Voltage & kWh",
    "category": "bms",
    "categoryName": "Battery Management Systems",
    "difficulty": "Easy",
    "statement": "Read `S_series P_parallel V_cell Ah_cell`. Print pack nominal voltage (1 decimal) and total energy kWh (2 decimals).",
    "hint": "V_pack = S * V_cell; Ah = P * Ah_cell; kWh = V_pack * Ah / 1000.",
    "starterPython": "s, p, v, ah = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "96 4 3.7 5.0",
        "expected": "355.2 7.10"
      },
      {
        "input": "108 10 3.7 15.0",
        "expected": "399.6 59.94"
      }
    ]
  },
  {
    "id": 53,
    "title": "BMS Coulomb Counting SoC Step Update",
    "category": "bms",
    "categoryName": "Battery Management Systems",
    "difficulty": "Easy",
    "statement": "Read `soc_start_pct current_A hours_dt capacity_Ah` (positive current = discharge). Print updated clamped SoC percentage `[0, 100]` to 2 decimals.",
    "hint": "soc_new = soc_start - (current * hours / cap) * 100.",
    "starterPython": "soc, amps, hrs, cap = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "80 25 2.0 100",
        "expected": "30.00"
      },
      {
        "input": "40 -20 1.5 100",
        "expected": "70.00"
      }
    ]
  },
  {
    "id": 54,
    "title": "BMS Passive Bleed Resistor Dissipation",
    "category": "bms",
    "categoryName": "Battery Management Systems",
    "difficulty": "Easy",
    "statement": "Read top cell voltage `V_cell` and bleed resistor `R_bleed` (Ohm). Print bleed current in mA (1 decimal) and resistor heat in mW (1 decimal).",
    "hint": "I = V / R; P = V^2 / R.",
    "starterPython": "v, r = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "4.2 42",
        "expected": "100.0 420.0"
      },
      {
        "input": "3.6 36",
        "expected": "100.0 360.0"
      }
    ]
  },
  {
    "id": 55,
    "title": "Cell Voltage Delta Spread Check",
    "category": "bms",
    "categoryName": "Battery Management Systems",
    "difficulty": "Easy",
    "statement": "Read cell voltages in millivolts separated by spaces. Print spread `max - min` and `BALANCE` if spread > 20 mV else `OK`.",
    "hint": "Check difference between highest and lowest series cell.",
    "starterPython": "cells = list(map(int, input().split()))",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "4120 4155 4118 4192",
        "expected": "74 BALANCE"
      },
      {
        "input": "4150 4155 4160 4148",
        "expected": "12 OK"
      }
    ]
  },
  {
    "id": 56,
    "title": "LFP / NMC Cell Over- & Under-Voltage Interlock",
    "category": "bms",
    "categoryName": "Battery Management Systems",
    "difficulty": "Medium",
    "statement": "Read `v_cell_mV v_min_mV v_max_mV`. Print `OV_TRIP` if `>= v_max`, `UV_TRIP` if `<= v_min`, else `NORMAL`.",
    "hint": "Compare against hard BMS protection ceilings.",
    "starterPython": "v, vmin, vmax = map(int, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "4250 2800 4220",
        "expected": "OV_TRIP"
      },
      {
        "input": "2700 2800 4220",
        "expected": "UV_TRIP"
      },
      {
        "input": "3750 2800 4220",
        "expected": "NORMAL"
      }
    ]
  },
  {
    "id": 57,
    "title": "Battery State of Health (SoH %)",
    "category": "bms",
    "categoryName": "Battery Management Systems",
    "difficulty": "Easy",
    "statement": "Read remaining pack `Q_now_Ah` and factory original `Q_rated_Ah`. Output SoH percentage to 1 decimal and `REPLACE` if < 80.0 else `HEALTHY`.",
    "hint": "SoH = (Q_now / Q_rated) * 100.",
    "starterPython": "qn, qr = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "88 100",
        "expected": "88.0 HEALTHY"
      },
      {
        "input": "76 100",
        "expected": "76.0 REPLACE"
      }
    ]
  },
  {
    "id": 58,
    "title": "DC Fast Charger C-Rate Calculator",
    "category": "bms",
    "categoryName": "Battery Management Systems",
    "difficulty": "Medium",
    "statement": "Read pack `energy_kWh` and DC fast charger `power_kW`. Output effective average C-rate `power_kW / energy_kWh` to 2 decimals.",
    "hint": "1C means full charge in 1 hour; 2C in 30 mins.",
    "starterPython": "kwh, kw = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "60 150",
        "expected": "2.50"
      },
      {
        "input": "50 25",
        "expected": "0.50"
      }
    ]
  },
  {
    "id": 59,
    "title": "Liquid Cooling Pump Delta-T Thermal Heat Rejected",
    "category": "bms",
    "categoryName": "Battery Management Systems",
    "difficulty": "Easy",
    "statement": "Read coolant flow rate `m_dot_kgs`, specific heat `Cp = 3800` J/(kg\u00b7K), and `(T_out - T_in)`. Print kW thermal heat removed (2 decimals).",
    "hint": "Q_dot = m_dot * Cp * dT / 1000.",
    "starterPython": "md, cp, dt = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "0.25 3800 6.0",
        "expected": "5.70"
      },
      {
        "input": "0.4 3800 5.0",
        "expected": "7.60"
      }
    ]
  },
  {
    "id": 60,
    "title": "Open-Circuit Voltage Linear Piecewise SoC Lookup",
    "category": "bms",
    "categoryName": "Battery Management Systems",
    "difficulty": "Hard",
    "statement": "Given NMC voltage range `3.0V` (0%) to `4.2V` (100%), read resting cell voltage `V_ocv` and estimate SoC % clamped to 0..100 (1 decimal).",
    "hint": "Scale linearly between 3.0V and 4.2V.",
    "starterPython": "v = float(input())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "3.6",
        "expected": "50.0"
      },
      {
        "input": "4.2",
        "expected": "100.0"
      },
      {
        "input": "2.9",
        "expected": "0.0"
      }
    ]
  },
  {
    "id": 61,
    "title": "Zero-Degree Lithium Charge Derating Rule",
    "category": "bms",
    "categoryName": "Battery Management Systems",
    "difficulty": "Medium",
    "statement": "Read pack min cell temp `temp_c` and nominal max charge `I_max`. If `temp_c <= 0`, output `0.0` (block plating!); if `0 < temp_c < 15`, allow `0.3 * I_max`; else allow `I_max` (1 decimal).",
    "hint": "Lithium plating ruins cold cells if fast-charged below 0\u00b0C.",
    "starterPython": "t, im = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "-2 100",
        "expected": "0.0"
      },
      {
        "input": "8 100",
        "expected": "30.0"
      },
      {
        "input": "25 100",
        "expected": "100.0"
      }
    ]
  },
  {
    "id": 62,
    "title": "Parallel Cell Current Mismatch Split",
    "category": "bms",
    "categoryName": "Battery Management Systems",
    "difficulty": "Medium",
    "statement": "Two parallel cells share total 100A inversely to resistance `R1 R2`: `I1 = I_tot * R2 / (R1 + R2)`, `I2 = I_tot - I1`. Read `I_tot R1 R2` and print `I1 I2` (2 decimals).",
    "hint": "Current divider rule.",
    "starterPython": "it, r1, r2 = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "100 0.02 0.03",
        "expected": "60.00 40.00"
      },
      {
        "input": "80 0.01 0.01",
        "expected": "40.00 40.00"
      }
    ]
  },
  {
    "id": 63,
    "title": "Pack Cycle Energy Throughput MWh",
    "category": "bms",
    "categoryName": "Battery Management Systems",
    "difficulty": "Easy",
    "statement": "Read pack `kWh` and completed full equivalent cycles `N`. Output lifetime delivered MWh (2 decimals).",
    "hint": "MWh = (kWh * N) / 1000.",
    "starterPython": "kwh, n = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "60 1500",
        "expected": "90.00"
      },
      {
        "input": "75 1000",
        "expected": "75.00"
      }
    ]
  },
  {
    "id": 64,
    "title": "Series Pack Total Cell Count Calculator",
    "category": "bms",
    "categoryName": "Battery Management Systems",
    "difficulty": "Easy",
    "statement": "Read required `V_bus` and cell nominal voltage `V_cell`, plus desired `kWh` and single cell `Wh_cell`. Print `S_series P_parallel` (rounded integers).",
    "hint": "S = round(V_bus / V_cell); Total_cells = round((kWh*1000) / Wh_cell); P = round(Total_cells / S).",
    "starterPython": "vb, vc, kwh, whc = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "400 3.7 7.104 18.5",
        "expected": "108 4"
      },
      {
        "input": "48 3.2 2.4 80",
        "expected": "15 2"
      }
    ]
  },
  {
    "id": 65,
    "title": "Internal Pack Resistance Heating (kW)",
    "category": "bms",
    "categoryName": "Battery Management Systems",
    "difficulty": "Medium",
    "statement": "With `N_series` series cells each having ESR `r_mOhm` divided by `P_parallel`, read `N P r_mOhm I_pack`. Print heat `I_pack^2 * R_pack` in Watts (1 decimal).",
    "hint": "R_pack = (N * r_mOhm / 1000) / P.",
    "starterPython": "n, p, rmo, ip = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "96 4 2.0 200",
        "expected": "1920.0"
      },
      {
        "input": "20 2 3.0 50",
        "expected": "75.0"
      }
    ]
  },
  {
    "id": 66,
    "title": "CC-CV Charging Phase Transition Detector",
    "category": "bms",
    "categoryName": "Battery Management Systems",
    "difficulty": "Medium",
    "statement": "Read `v_max_cell_mV v_cv_threshold_mV i_charge_A i_cutoff_A`. Print `CV_COMPLETE` if `v >= v_cv` and `i <= i_cutoff`; `CV_PHASE` if `v >= v_cv`; else `CC_PHASE`.",
    "hint": "Standard Constant-Current -> Constant-Voltage Li-ion charge profile.",
    "starterPython": "v, vt, i, ic = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "4200 4200 1.2 2.0",
        "expected": "CV_COMPLETE"
      },
      {
        "input": "4200 4200 15.0 2.0",
        "expected": "CV_PHASE"
      },
      {
        "input": "3850 4200 50.0 2.0",
        "expected": "CC_PHASE"
      }
    ]
  },
  {
    "id": 67,
    "title": "10%->80% EV Fast Charge Minutes Estimator",
    "category": "bms",
    "categoryName": "Battery Management Systems",
    "difficulty": "Hard",
    "statement": "Read usable battery `kWh` and average charger `kW`. Output time in minutes to charge from 10% to 80% (`0.70 * kWh / kW * 60`) to 1 decimal.",
    "hint": "Multiply 70% capacity kWh by 60/kW.",
    "starterPython": "kwh, kw = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "60 150",
        "expected": "16.8"
      },
      {
        "input": "75 180",
        "expected": "17.5"
      }
    ]
  },
  {
    "id": 68,
    "title": "NTC Thermistor Beta Temperature Estimate (\u00b0C)",
    "category": "bms",
    "categoryName": "Battery Management Systems",
    "difficulty": "Easy",
    "statement": "Read thermistor Kelvin inverse step simplified: given `R_now R0 B_const` at `T0=298.15K`, compute `T_C = 1 / (1/298.15 + math.log(R_now/R0)/B_const) - 273.15` to 1 decimal.",
    "hint": "Steinhart-Hart Beta equation.",
    "starterPython": "import math\nr, r0, b = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "10000 10000 3950",
        "expected": "25.0"
      },
      {
        "input": "3600 10000 3950",
        "expected": "49.9"
      }
    ]
  },
  {
    "id": 69,
    "title": "J1772 1kHz Control Pilot Duty to Max Amps",
    "category": "control",
    "categoryName": "EV Control & Charging",
    "difficulty": "Easy",
    "statement": "Read 1kHz CP duty percentage `D` (`10 <= D <= 85`: `amps = D * 0.6`; `85 < D <= 96`: `amps = (D - 64) * 2.5`; else `0`). Print amps (1 decimal).",
    "hint": "Standard SAE J1772 PWM current signaling rule.",
    "starterPython": "d = float(input())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "50",
        "expected": "30.0"
      },
      {
        "input": "90",
        "expected": "65.0"
      },
      {
        "input": "5",
        "expected": "0.0"
      }
    ]
  },
  {
    "id": 70,
    "title": "Regenerative Braking Kinetic Energy Captured (kJ)",
    "category": "control",
    "categoryName": "EV Control & Charging",
    "difficulty": "Easy",
    "statement": "Read vehicle mass `m` (kg), initial speed `v1` (m/s), final speed `v2` (m/s), and regen efficiency `eta`. Print kJ recaptured into battery (2 decimals).",
    "hint": "E_kJ = 0.5 * m * (v1^2 - v2^2) * eta / 1000.",
    "starterPython": "m, v1, v2, e = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1500 20 5 0.7",
        "expected": "196.88"
      },
      {
        "input": "1000 10 0 0.8",
        "expected": "40.00"
      }
    ]
  },
  {
    "id": 71,
    "title": "Regenerative Torque Cutoff at High SoC",
    "category": "control",
    "categoryName": "EV Control & Charging",
    "difficulty": "Easy",
    "statement": "Read requested regen torque `T_req`, current `soc_pct`. Scale linearly from `100%` at `<=90% SoC` down to `0%` at `100% SoC`. Print allowed torque (1 decimal).",
    "hint": "Factor = clamp((100 - soc)/10, 0, 1).",
    "starterPython": "tr, soc = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "100 85",
        "expected": "100.0"
      },
      {
        "input": "100 95",
        "expected": "50.0"
      },
      {
        "input": "100 100",
        "expected": "0.0"
      }
    ]
  },
  {
    "id": 72,
    "title": "CAN Bus Arbitration Highest-Priority ID",
    "category": "control",
    "categoryName": "EV Control & Charging",
    "difficulty": "Medium",
    "statement": "Read hex CAN arbitration IDs separated by spaces. Lowest numerical ID wins bus arbitration! Print winning ID verbatim.",
    "hint": "Pick min key by int(x, 16).",
    "starterPython": "ids = input().split()",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "0x201 0x105 0x4A0",
        "expected": "0x105"
      },
      {
        "input": "0x7E0 0x0FF 0x312",
        "expected": "0x0FF"
      }
    ]
  },
  {
    "id": 73,
    "title": "Dual-Channel EV Accelerator Pedal Plausibility",
    "category": "control",
    "categoryName": "EV Control & Charging",
    "difficulty": "Easy",
    "statement": "EV accelerator carries dual opposing sensors `s1 s2` (sum must equal 5.0V within \u00b10.25V). Print `OK` if `|s1 + s2 - 5.0| <= 0.25`, else `APPS_FAULT`.",
    "hint": "Safety APPS dual-channel check per ISO 26262.",
    "starterPython": "s1, s2 = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1.8 3.2",
        "expected": "OK"
      },
      {
        "input": "2.5 1.1",
        "expected": "APPS_FAULT"
      }
    ]
  },
  {
    "id": 74,
    "title": "AC Wallbox Level-2 Charging Power (kW)",
    "category": "control",
    "categoryName": "EV Control & Charging",
    "difficulty": "Easy",
    "statement": "Read single/3-phase `phases` (1 or 3), RMS phase voltage `V`, and amp limit `I`. Print `P_kW` to 2 decimals.",
    "hint": "P_kW = phases * V * I / 1000.",
    "starterPython": "ph, v, i = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1 230 32",
        "expected": "7.36"
      },
      {
        "input": "3 230 16",
        "expected": "11.04"
      }
    ]
  },
  {
    "id": 75,
    "title": "OCPP Dynamic Load-Balancing Station Cap",
    "category": "control",
    "categoryName": "EV Control & Charging",
    "difficulty": "Medium",
    "statement": "Site feeder cap is `P_site_kW`, divided equally across `N` active cars, capped at charger max `P_max_kW`. Print per-car kW (1 decimal).",
    "hint": "min(P_max, P_site / max(1, N)).",
    "starterPython": "ps, n, pm = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "50 4 22",
        "expected": "12.5"
      },
      {
        "input": "50 2 22",
        "expected": "22.0"
      }
    ]
  },
  {
    "id": 76,
    "title": "Throttle Pedal Quadratic Drive Curve Map",
    "category": "control",
    "categoryName": "EV Control & Charging",
    "difficulty": "Medium",
    "statement": "Read normalized throttle fraction `x` (0..1) and `T_max`. Output smooth low-speed quadratic torque `T_max * x^2` to 1 decimal.",
    "hint": "x^2 smooths launch feel cleanly.",
    "starterPython": "x, tm = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "0.5 200",
        "expected": "50.0"
      },
      {
        "input": "1.0 200",
        "expected": "200.0"
      }
    ]
  },
  {
    "id": 77,
    "title": "One-Pedal Drive Coast vs Brake Threshold",
    "category": "control",
    "categoryName": "EV Control & Charging",
    "difficulty": "Easy",
    "statement": "Read pedal fraction `p` (0..1). If `p < 0.25`, output `REGEN`, elif `p <= 0.35`, output `COAST`, else output `ACCEL`.",
    "hint": "Map 3 one-pedal zones.",
    "starterPython": "p = float(input())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "0.10",
        "expected": "REGEN"
      },
      {
        "input": "0.30",
        "expected": "COAST"
      },
      {
        "input": "0.75",
        "expected": "ACCEL"
      }
    ]
  },
  {
    "id": 78,
    "title": "Brake Light Switch Force Latch During Regen",
    "category": "control",
    "categoryName": "EV Control & Charging",
    "difficulty": "Medium",
    "statement": "According to UNECE regs, brake lamps must light whenever EV regen decel `a_mps2 >= 1.3`. Print `LIGHT_ON` if `a_mps2 >= 1.3`, else `LIGHT_OFF`.",
    "hint": "Check threshold 1.3 m/s^2.",
    "starterPython": "a = float(input())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1.8",
        "expected": "LIGHT_ON"
      },
      {
        "input": "0.7",
        "expected": "LIGHT_OFF"
      }
    ]
  },
  {
    "id": 79,
    "title": "EVSE Session Energy Cost Billing",
    "category": "control",
    "categoryName": "EV Control & Charging",
    "difficulty": "Medium",
    "statement": "Read delivered `kWh` and tariff `rate_per_kWh`. Print total cost to 2 decimals.",
    "hint": "Multiply kWh by tariff.",
    "starterPython": "kwh, rate = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "42.5 12.0",
        "expected": "510.00"
      },
      {
        "input": "18.0 8.5",
        "expected": "153.00"
      }
    ]
  },
  {
    "id": 80,
    "title": "HVIL (High Voltage Interlock Loop) Sense",
    "category": "control",
    "categoryName": "EV Control & Charging",
    "difficulty": "Medium",
    "statement": "Read HVIL loop return continuity `bit` (0/1) and main contactor request `req` (0/1). Output `HV_ON` only when both equal 1, else `HV_OFF`.",
    "hint": "Opened orange HV connector breaks HVIL loop immediately.",
    "starterPython": "hvil, req = map(int, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1 1",
        "expected": "HV_ON"
      },
      {
        "input": "0 1",
        "expected": "HV_OFF"
      }
    ]
  },
  {
    "id": 81,
    "title": "Vehicle Torque Vectoring Left-Right Split",
    "category": "control",
    "categoryName": "EV Control & Charging",
    "difficulty": "Hard",
    "statement": "Read total rear axle torque `T_tot` and steer bias `delta` (-0.5..+0.5). Outer right wheel receives `0.5*T_tot*(1 + delta)`, left gets remainder. Print `T_left T_right` (1 decimal).",
    "hint": "Differential torque vectoring assists cornering.",
    "starterPython": "t, d = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "200 0.2",
        "expected": "80.0 120.0"
      },
      {
        "input": "200 0.0",
        "expected": "100.0 100.0"
      }
    ]
  },
  {
    "id": 82,
    "title": "CAN Frame Standard 11-Bit Bus Load Check",
    "category": "control",
    "categoryName": "EV Control & Charging",
    "difficulty": "Medium",
    "statement": "Read `frames_per_sec` (each worst-case 130 bits) and bus `baud_kbps`. Output bus utilization `% = (fps * 130) / (baud_kbps * 1000) * 100` (1 decimal).",
    "hint": "Keep CAN load well below 60%.",
    "starterPython": "fps, bk = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1000 500",
        "expected": "26.0"
      },
      {
        "input": "2000 500",
        "expected": "52.0"
      }
    ]
  },
  {
    "id": 83,
    "title": "Brake-Over-Accelerator (BOS) Safety Override",
    "category": "control",
    "categoryName": "EV Control & Charging",
    "difficulty": "Easy",
    "statement": "Read `brake_pressed` (0/1) and `throttle_pct`. If `brake_pressed == 1`, force throttle to `0`, else keep `throttle_pct`.",
    "hint": "Brake always overrides throttle.",
    "starterPython": "b, th = map(int, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1 85",
        "expected": "0"
      },
      {
        "input": "0 60",
        "expected": "60"
      }
    ]
  },
  {
    "id": 84,
    "title": "OBC Grid Frequency Lock Check",
    "category": "control",
    "categoryName": "EV Control & Charging",
    "difficulty": "Easy",
    "statement": "Read measured grid AC frequency `f_hz`. Print `GRID_OK` if `49.5 <= f_hz <= 60.5`, else `FREQ_FAULT`.",
    "hint": "Standard 50/60Hz tolerance window.",
    "starterPython": "f = float(input())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "50.0",
        "expected": "GRID_OK"
      },
      {
        "input": "45.0",
        "expected": "FREQ_FAULT"
      }
    ]
  },
  {
    "id": 85,
    "title": "Aerodynamic Drag Force at Speed",
    "category": "hybrid",
    "categoryName": "Hybrid Powertrains & Range",
    "difficulty": "Easy",
    "statement": "Read air density `1.225`, `CdA` (m\u00b2), and vehicle speed `v_mps`. Print aerodynamic drag force `0.5 * rho * CdA * v^2` (1 decimal).",
    "hint": "Quadratic velocity drag law.",
    "starterPython": "rho, cda, v = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1.225 0.65 25",
        "expected": "248.8"
      },
      {
        "input": "1.225 0.60 30",
        "expected": "330.8"
      }
    ]
  },
  {
    "id": 86,
    "title": "Rolling Resistance Drag Force",
    "category": "hybrid",
    "categoryName": "Hybrid Powertrains & Range",
    "difficulty": "Easy",
    "statement": "Read `Crr mass_kg slope_deg`. Print `Crr * mass * 9.81 * cos(slope)` in Newtons (1 decimal).",
    "hint": "Use math.cos(math.radians(slope_deg)).",
    "starterPython": "import math\ncrr, m, th = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "0.012 1600 0",
        "expected": "188.4"
      },
      {
        "input": "0.010 1500 0",
        "expected": "147.2"
      }
    ]
  },
  {
    "id": 87,
    "title": "Total EV Road-Load Shaft Power (kW)",
    "category": "hybrid",
    "categoryName": "Hybrid Powertrains & Range",
    "difficulty": "Medium",
    "statement": "Read `mass_kg v_mps crr cd_a slope_deg`. Output wheel tractive power `((F_roll + F_aero + F_grade) * v) / 1000` to 2 decimals.",
    "hint": "Sum rolling, aero, and climbing grade resistance then multiply by v.",
    "starterPython": "import math\nm, v, crr, cda, th = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1650 25 0.012 0.65 0",
        "expected": "11.08"
      },
      {
        "input": "1650 20 0.012 0.65 5",
        "expected": "35.27"
      }
    ]
  },
  {
    "id": 88,
    "title": "EV Range From Wh/km Consumption",
    "category": "hybrid",
    "categoryName": "Hybrid Powertrains & Range",
    "difficulty": "Easy",
    "statement": "Read usable battery `kWh` and average consumption `wh_per_km`. Output estimated range in km (rounded integer).",
    "hint": "Range = (kWh * 1000) / wh_per_km.",
    "starterPython": "kwh, wh = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "60 150",
        "expected": "400"
      },
      {
        "input": "40 160",
        "expected": "250"
      }
    ]
  },
  {
    "id": 89,
    "title": "P&O Solar MPPT Duty Adjustment Step",
    "category": "hybrid",
    "categoryName": "Hybrid Powertrains & Range",
    "difficulty": "Medium",
    "statement": "Read `v_now i_now v_prev p_prev duty step`. Update duty using Perturb & Observe (`p_now = v_now * i_now`) and print updated duty (3 decimals).",
    "hint": "If power rose with higher V, keep pushing duty in same direction; reverse otherwise.",
    "starterPython": "vn, inow, vp, pp, d, st = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "40 5 38 180 0.40 0.02",
        "expected": "0.380"
      },
      {
        "input": "38 4 40 190 0.40 0.02",
        "expected": "0.380"
      }
    ]
  },
  {
    "id": 90,
    "title": "Power-Split (e-CVT) Planetary Speed Equation",
    "category": "hybrid",
    "categoryName": "Hybrid Powertrains & Range",
    "difficulty": "Medium",
    "statement": "Planetary Willis law: `(Z_ring + Z_sun) * w_carrier = Z_ring * w_ring + Z_sun * w_sun`. Read `Zr Zs w_carrier w_ring`. Output generator sun speed `w_sun` (1 decimal).",
    "hint": "w_sun = ((Zr + Zs)*wc - Zr*wr) / Zs.",
    "starterPython": "zr, zs, wc, wr = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "78 30 2000 1500",
        "expected": "3300.0"
      },
      {
        "input": "78 30 1500 1500",
        "expected": "1500.0"
      }
    ]
  },
  {
    "id": 91,
    "title": "MPGe Energy Equivalency Converter",
    "category": "hybrid",
    "categoryName": "Hybrid Powertrains & Range",
    "difficulty": "Easy",
    "statement": "EPA defines 1 gallon gasoline = 33.7 kWh. Read vehicle consumption `kWh_per_100miles`. Print equivalent `MPGe = 100 * 33.7 / kWh_per_100miles` to 1 decimal.",
    "hint": "Divide 3370 by kWh per 100 miles.",
    "starterPython": "kwh = float(input())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "28.0",
        "expected": "120.4"
      },
      {
        "input": "33.7",
        "expected": "100.0"
      }
    ]
  },
  {
    "id": 92,
    "title": "Series HEV Fuel Tank + Battery Combined Range",
    "category": "hybrid",
    "categoryName": "Hybrid Powertrains & Range",
    "difficulty": "Easy",
    "statement": "Read EV battery range `km_ev`, fuel tank liters `L`, and generator efficiency range `km_per_L`. Output total range km (1 decimal).",
    "hint": "km_ev + L * km_per_L.",
    "starterPython": "ke, l, kpl = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "85 35 22",
        "expected": "855.0"
      },
      {
        "input": "60 40 20",
        "expected": "860.0"
      }
    ]
  },
  {
    "id": 93,
    "title": "PHEV Utility Factor (Electric Km Ratio)",
    "category": "hybrid",
    "categoryName": "Hybrid Powertrains & Range",
    "difficulty": "Medium",
    "statement": "Read annual EV km `d_ev` and ICE km `d_ice`. Output electric fraction percentage `(d_ev / (d_ev + d_ice)) * 100` to 1 decimal.",
    "hint": "Standard PHEV electric share metric.",
    "starterPython": "dev, dice = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "7500 2500",
        "expected": "75.0"
      },
      {
        "input": "6000 4000",
        "expected": "60.0"
      }
    ]
  },
  {
    "id": 94,
    "title": "Hydrogen FCEV Fuel Cell Stack Power",
    "category": "hybrid",
    "categoryName": "Hybrid Powertrains & Range",
    "difficulty": "Easy",
    "statement": "Read H2 mass consumed `g_per_sec` (lower heating value `120 kJ/g`) and fuel cell efficiency `eta`. Output electrical kW generated (2 decimals).",
    "hint": "P_kW = g_per_sec * 120 * eta.",
    "starterPython": "gs, eta = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1.2 0.55",
        "expected": "79.20"
      },
      {
        "input": "1.0 0.60",
        "expected": "72.00"
      }
    ]
  },
  {
    "id": 95,
    "title": "HEV Engine Start/Stop Torque Threshold",
    "category": "hybrid",
    "categoryName": "Hybrid Powertrains & Range",
    "difficulty": "Medium",
    "statement": "Read driver `T_req`, EV continuous max `T_ev_max`, and `soc_pct`. Print `ICE_ENGAGE` if `T_req > T_ev_max` or `soc_pct < 20`, else `EV_ONLY`.",
    "hint": "Hybrid supervisory VCU mode selector.",
    "starterPython": "tr, tev, soc = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "120 150 55",
        "expected": "EV_ONLY"
      },
      {
        "input": "180 150 60",
        "expected": "ICE_ENGAGE"
      },
      {
        "input": "80 150 15",
        "expected": "ICE_ENGAGE"
      }
    ]
  },
  {
    "id": 96,
    "title": "Solar Panel Array Daily kWh Harvest",
    "category": "hybrid",
    "categoryName": "Hybrid Powertrains & Range",
    "difficulty": "Easy",
    "statement": "Read PV array peak `kWp`, peak sun hours `PSH`, and system performance ratio `PR`. Print daily kWh (2 decimals).",
    "hint": "E_day = kWp * PSH * PR.",
    "starterPython": "kwp, psh, pr = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "10 5.5 0.80",
        "expected": "44.00"
      },
      {
        "input": "5 4.0 0.85",
        "expected": "17.00"
      }
    ]
  },
  {
    "id": 97,
    "title": "V2G (Vehicle-to-Grid) Home Backup Hours",
    "category": "hybrid",
    "categoryName": "Hybrid Powertrains & Range",
    "difficulty": "Medium",
    "statement": "Read usable EV reserve `kWh` above 20% floor and home average load `load_kW`. Print backup hours (1 decimal).",
    "hint": "Reserve kWh divided by load kW.",
    "starterPython": "kwh, load = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "48 1.5",
        "expected": "32.0"
      },
      {
        "input": "36 2.0",
        "expected": "18.0"
      }
    ]
  },
  {
    "id": 98,
    "title": "Drive-Cycle Piecewise Total Energy (Wh)",
    "category": "hybrid",
    "categoryName": "Hybrid Powertrains & Range",
    "difficulty": "Hard",
    "statement": "Read `N` (1-second steps), then `N` power values in kW (`>0` drain, `<0` regen). Print net pack energy used in Wh (`sum(kW) * 1000 / 3600`) to 2 decimals.",
    "hint": "1 kW for 1 sec = 1000 / 3600 Wh.",
    "starterPython": "n = int(input())\np = list(map(float, input().split()))",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "4\n18.0 18.0 -9.0 9.0",
        "expected": "10.00"
      }
    ]
  },
  {
    "id": 99,
    "title": "CO2 Emissions Saved Over Petrol Car (kg)",
    "category": "hybrid",
    "categoryName": "Hybrid Powertrains & Range",
    "difficulty": "Easy",
    "statement": "Petrol cars emit ~0.18 kg CO2/km; grid EV charging ~0.06 kg/km. Read `km_driven`. Print net kg CO2 saved (1 decimal).",
    "hint": "km * (0.18 - 0.06).",
    "starterPython": "km = float(input())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "1000",
        "expected": "120.0"
      },
      {
        "input": "15000",
        "expected": "1800.0"
      }
    ]
  },
  {
    "id": 100,
    "title": "Grade Climbing Acceleration Thrust Deficit Check",
    "category": "hybrid",
    "categoryName": "Hybrid Powertrains & Range",
    "difficulty": "Easy",
    "statement": "Read available wheel thrust `F_wheel` (N) vs required road load `F_road` (N). Output `CLIMB_OK` if `F_wheel >= F_road` else `STALL`.",
    "hint": "Compare tractive force vs total drag+grade.",
    "starterPython": "fw, fr = map(float, input().split())",
    "starterCpp": "#include <iostream>\nusing namespace std;\nint main(){ return 0; }",
    "testCases": [
      {
        "input": "5200 4100",
        "expected": "CLIMB_OK"
      },
      {
        "input": "3200 4100",
        "expected": "STALL"
      }
    ]
  }
];
