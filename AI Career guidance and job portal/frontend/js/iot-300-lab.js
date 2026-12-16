/**
 * ============================================================================
 * IoT TECHNICAL PRACTICE LAB — 304 RUNNABLE PYTHON & EMBEDDED C CHALLENGES
 * 8 Specialized Tracks x 38 Unique Problems Each = 304 Total Questions
 * ============================================================================
 */
window.IOT_300_LAB = (function () {
  const TRACKS = [
    "IoT Programming Challenges",
    "Sensor & Actuator Interfacing",
    "IoT Communication Protocols",
    "IoT Cloud Integration",
    "IoT Automation & Logic",
    "IoT Debugging & Troubleshooting",
    "AI & Edge Computing Practice",
    "IoT Security & Testing"
  ];

  function cCode(body, printStmt) {
    return `#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    ${body}\n    ${printStmt}\n    return 0;\n}\n`;
  }

  function makeTrack(prefix, cat, count, templates) {
    const list = [];
    for (let i = 0; i < count; i++) {
      const v = i + 1;
      const tpl = templates[i % templates.length];
      const spec = tpl.build(v);
      list.push({
        id: `${prefix}_${v}`,
        cat,
        lang: spec.lang,
        title: tpl.title(v),
        diff: i % 3 === 0 ? "Easy" : (i % 3 === 1 ? "Medium" : "Hard"),
        prompt: spec.prompt,
        starter: spec.starter,
        sol: spec.sol,
        expected: spec.expected,
        hint: spec.hint
      });
    }
    return list;
  }

  // 1. IoT Programming Challenges (38) — C/C++, Arduino, ESP32, MicroPython, Sensor Processing
  const t1 = makeTrack("iotp", TRACKS[0], 38, [
    {
      title: (v) => `ESP32 12-bit ADC1 Voltage & Threshold Alarm (#${v})`,
      build: (v) => {
        const raw = 1200 + (v * 97) % 2700;
        const mv = Math.floor((raw * 3300) / 4095);
        const state = mv > 2200 ? "HIGH_ALARM" : "NORMAL";
        return {
          lang: "c",
          prompt: `Scale ESP32 12-bit ADC1 raw=${raw} (3300mV ref) and print '${mv} mV ${state}'.`,
          starter: cCode(`uint32_t raw = ${raw}U;\n    uint32_t mv = 0;`, `printf("%u mV %s\\n", mv, (mv > 2200U) ? "HIGH_ALARM" : "NORMAL");`),
          sol: cCode(`uint32_t raw = ${raw}U;\n    uint32_t mv = (raw * 3300U) / 4095U;`, `printf("%u mV %s\\n", mv, (mv > 2200U) ? "HIGH_ALARM" : "NORMAL");`),
          expected: `${mv} mV ${state}`,
          hint: "Compute mv = (raw * 3300U) / 4095U before comparing threshold."
        };
      }
    },
    {
      title: (v) => `MicroPython Non-Blocking Sensor Loop Delta (#${v})`,
      build: (v) => {
        const prev = 10000, now = 10000 + 400 + (v % 5) * 300, interval = 1000;
        const fire = (now - prev) >= interval ? "PUBLISH" : "WAIT";
        return {
          lang: "python",
          prompt: `Compute non-blocking ticks_diff(now=${now}, prev=${prev}) against interval=${interval} -> print '${fire}'.`,
          starter: `prev = ${prev}\nnow = ${now}\ninterval = ${interval}\nprint("WAIT")`,
          sol: `prev = ${prev}\nnow = ${now}\ninterval = ${interval}\nprint("PUBLISH" if (now - prev) >= interval else "WAIT")`,
          expected: fire,
          hint: "Compare elapsed difference (now - prev) >= interval instead of blocking sleep."
        };
      }
    },
    {
      title: (v) => `Arduino Soil Moisture Map & Clamp 0-100% (#${v})`,
      build: (v) => {
        const dry = 3200, wet = 1200, raw = 1100 + (v * 131) % 2200;
        let pct = Math.floor(((dry - raw) * 100) / (dry - wet));
        if (pct < 0) pct = 0;
        if (pct > 100) pct = 100;
        return {
          lang: "c",
          prompt: `Map capacitive moisture raw=${raw} (dry=${dry}->0%, wet=${wet}->100%) clamped cleanly [0,100].`,
          starter: cCode(`int raw=${raw}, dry=3200, wet=1200, pct=0;`, `printf("%d%%\\n", pct);`),
          sol: cCode(`int raw=${raw}, dry=3200, wet=1200;\n    int pct = ((dry - raw) * 100) / (dry - wet);\n    if (pct < 0) pct = 0; if (pct > 100) pct = 100;`, `printf("%d%%\\n", pct);`),
          expected: `${pct}%`,
          hint: "Always clamp mapped analog outputs to protect against dry/submerged overshoot."
        };
      }
    },
    {
      title: (v) => `Sensor Moving Average Glitch Filter in Python (#${v})`,
      build: (v) => {
        const base = 24 + (v % 6);
        const vals = [base, base + 1, base + 2, base + 1];
        const avg = (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2);
        return {
          lang: "python",
          prompt: `Average 4 valid temperature samples ${JSON.stringify(vals)} rounded to 2 decimals (${avg}).`,
          starter: `samples = ${JSON.stringify(vals)}\nprint("0.00")`,
          sol: `samples = ${JSON.stringify(vals)}\nprint(f"{sum(samples)/len(samples):.2f}")`,
          expected: avg,
          hint: "Use f-string :.2f formatting on sum(samples)/len(samples)."
        };
      }
    },
    {
      title: (v) => `ESP8266 GPIO Bitmask Multi-Sensor Enable (#${v})`,
      build: (v) => {
        const pinA = v % 4, pinB = (v % 4) + 4;
        const mask = ((1 << pinA) | (1 << pinB)) >>> 0;
        return {
          lang: "c",
          prompt: `Build GPIO output enable bitmask for pins ${pinA} and ${pinB} -> print 0x${mask.toString(16).toUpperCase().padStart(2, "0")}.`,
          starter: cCode(`uint32_t mask = 0;`, `printf("0x%02X\\n", mask);`),
          sol: cCode(`uint32_t mask = (1U << ${pinA}) | (1U << ${pinB});`, `printf("0x%02X\\n", mask);`),
          expected: `0x${mask.toString(16).toUpperCase().padStart(2, "0")}`,
          hint: "Combine shifted bits with bitwise OR."
        };
      }
    }
  ]);

  // 2. Sensor & Actuator Interfacing Practice (38)
  const t2 = makeTrack("iots", TRACKS[1], 38, [
    {
      title: (v) => `HC-SR04 Ultrasonic Echo to Centimeters (#${v})`,
      build: (v) => {
        const echoUs = 600 + (v * 143) % 4500;
        const cm = ((echoUs * 0.0343) / 2.0).toFixed(1);
        return {
          lang: "python",
          prompt: `Convert ultrasonic round-trip echo=${echoUs} us (speed 0.0343 cm/us) to distance cm (${cm} cm).`,
          starter: `echo_us = ${echoUs}\ndist_cm = 0.0\nprint(f"{dist_cm:.1f} cm")`,
          sol: `echo_us = ${echoUs}\ndist_cm = (echo_us * 0.0343) / 2.0\nprint(f"{dist_cm:.1f} cm")`,
          expected: `${cm} cm`,
          hint: "Remember to divide round-trip travel time by 2."
        };
      }
    },
    {
      title: (v) => `Servo Motor 50Hz PWM Pulse Mapping (#${v})`,
      build: (v) => {
        const deg = (v * 15) % 181;
        const us = Math.floor(1000 + (deg * 1000) / 180);
        return {
          lang: "c",
          prompt: `Map servo target angle ${deg} deg (0->1000us, 180->2000us) -> print ${us} us.`,
          starter: cCode(`int deg = ${deg}, us = 0;`, `printf("%d us\\n", us);`),
          sol: cCode(`int deg = ${deg};\n    int us = 1000 + (deg * 1000) / 180;`, `printf("%d us\\n", us);`),
          expected: `${us} us`,
          hint: "Linearly map 0-180 deg across 1000-2000 microsecond pulse width."
        };
      }
    },
    {
      title: (v) => `Optocoupler Active-LOW Relay State Safety (#${v})`,
      build: (v) => {
        const wantOn = v % 2;
        const pinLevel = wantOn ? "LOW" : "HIGH";
        return {
          lang: "c",
          prompt: `An optocoupler relay triggers ON when GPIO is LOW (active-low). Given wantOn=${wantOn}, print pin level ${pinLevel}.`,
          starter: cCode(`int wantOn = ${wantOn};`, `printf("%s\\n", "UNKNOWN");`),
          sol: cCode(`int wantOn = ${wantOn};`, `printf("%s\\n", wantOn ? "LOW" : "HIGH");`),
          expected: pinLevel,
          hint: "Initialize active-low relay GPIOs HIGH before switching to OUTPUT mode."
        };
      }
    },
    {
      title: (v) => `PIR Motion Sensor Cool-Down Debounce (#${v})`,
      build: (v) => {
        const elapsed = 12 + (v % 3) * 15, hold = 30;
        const lamp = elapsed < hold ? "LAMP_ON" : "LAMP_OFF";
        return {
          lang: "python",
          prompt: `PIR hold timer is ${hold}s; seconds since last trigger=${elapsed}s -> print ${lamp}.`,
          starter: `elapsed = ${elapsed}\nhold = ${hold}\nprint("LAMP_OFF")`,
          sol: `elapsed = ${elapsed}\nhold = ${hold}\nprint("LAMP_ON" if elapsed < hold else "LAMP_OFF")`,
          expected: lamp,
          hint: "Keep actuator active while elapsed < hold_window."
        };
      }
    },
    {
      title: (v) => `NTC Thermistor / LM35 Celsius Conversion (#${v})`,
      build: (v) => {
        const mv = 210 + (v * 13) % 350;
        const tempC = (mv / 10.0).toFixed(1);
        return {
          lang: "python",
          prompt: `LM35 outputs 10mV per deg C. Convert Vout=${mv}mV to Celsius (${tempC} C).`,
          starter: `mv = ${mv}\nprint(f"{0.0:.1f} C")`,
          sol: `mv = ${mv}\nprint(f"{mv / 10.0:.1f} C")`,
          expected: `${tempC} C`,
          hint: "Divide millivolts by 10.0 for LM35 linear output."
        };
      }
    }
  ]);

  // 3. IoT Communication Protocol Practice (38)
  const t3 = makeTrack("iotc", TRACKS[2], 38, [
    {
      title: (v) => `MQTT Single-Level (+) vs Multi-Level (#) Filter (#${v})`,
      build: (v) => {
        const zone = `z${(v % 4) + 1}`;
        const topic = `plant/${zone}/pump/temp`;
        const matchPlus = "FALSE"; // plant/+/temp does NOT match 4 levels!
        const matchHash = "TRUE";
        return {
          lang: "python",
          prompt: `Does 'plant/+/temp' match '${topic}', and does 'plant/#' match? Print 'FALSE TRUE'.`,
          starter: `topic = "${topic}"\nprint("CHECK")`,
          sol: `parts = "${topic}".split("/")\np = (len(parts) == 3 and parts[0] == "plant" and parts[2] == "temp")\nh = parts[0] == "plant"\nprint(("TRUE" if p else "FALSE"), ("TRUE" if h else "FALSE"))`,
          expected: `${matchPlus} ${matchHash}`,
          hint: "`+` matches strictly ONE path segment; `#` matches all remaining descendants."
        };
      }
    },
    {
      title: (v) => `MQTT Telemetry JSON Topic + Payload Builder (#${v})`,
      build: (v) => {
        const id = 100 + v, temp = 22 + (v % 10);
        return {
          lang: "python",
          prompt: `Construct topic 'devices/node${id}/telemetry' and compact JSON '{"id":${id},"t":${temp}}'.`,
          starter: `import json\nnode_id = ${id}\ntemp = ${temp}\nprint("")`,
          sol: `import json\nnode_id = ${id}\ntemp = ${temp}\nprint(f"devices/node{node_id}/telemetry " + json.dumps({"id": node_id, "t": temp}, separators=(",", ":")))`,
          expected: `devices/node${id}/telemetry {"id":${id},"t":${temp}}`,
          hint: "Strip whitespace with separators=(',', ':') to reduce RF airtime."
        };
      }
    },
    {
      title: (v) => `CoAP 4-Byte Fixed Header Encoder (#${v})`,
      build: (v) => {
        const mid = 0x1000 + v;
        return {
          lang: "c",
          prompt: `Pack CoAP Version=1, Type=CON(0), TKL=0, Code=GET(1), MsgID=0x${mid.toString(16).toUpperCase()} -> print header hex.`,
          starter: cCode(`uint8_t ver=1, type=0, tkl=0, code=1; uint16_t mid=0x${mid.toString(16).toUpperCase()}U;\n    uint8_t b0 = 0;`, `printf("%02X %02X %04X\\n", b0, code, mid);`),
          sol: cCode(`uint8_t ver=1, type=0, tkl=0, code=1; uint16_t mid=0x${mid.toString(16).toUpperCase()}U;\n    uint8_t b0 = (uint8_t)((ver << 6) | (type << 4) | tkl);`, `printf("%02X %02X %04X\\n", b0, code, mid);`),
          expected: `40 01 ${mid.toString(16).toUpperCase()}`,
          hint: "CoAP byte 0 places Ver at [7:6], Type at [5:4], TKL at [3:0]."
        };
      }
    },
    {
      title: (v) => `LoRaWAN Duty-Cycle Cooldown Window (1% EU868 #${v})`,
      build: (v) => {
        const airtimeMs = 60 + (v % 6) * 40;
        const offMs = airtimeMs * 99;
        return {
          lang: "python",
          prompt: `With 1% ISM duty-cycle cap and uplink airtime=${airtimeMs}ms, compute mandatory quiet window (${offMs} ms).`,
          starter: `airtime_ms = ${airtimeMs}\nprint(0)`,
          sol: `airtime_ms = ${airtimeMs}\nprint(airtime_ms * 99)`,
          expected: `${offMs}`,
          hint: "1% TX means 99% off-time: quiet_ms = airtime_ms * 99."
        };
      }
    }
  ]);

  // 4. IoT Cloud Integration Practice (38)
  const t4 = makeTrack("iotcl", TRACKS[3], 38, [
    {
      title: (v) => `AWS Device Shadow Desired-vs-Reported Delta (#${v})`,
      build: (v) => {
        const desired = 22 + (v % 6), reported = 26;
        const action = desired !== reported ? `DELTA:${desired - reported}` : "SYNCED";
        return {
          lang: "python",
          prompt: `Given shadow desired.target=${desired} and reported.target=${reported}, print delta status '${action}'.`,
          starter: `desired = ${desired}\nreported = ${reported}\nprint("")`,
          sol: `desired = ${desired}\nreported = ${reported}\nprint(f"DELTA:{desired - reported}" if desired != reported else "SYNCED")`,
          expected: action,
          hint: "Cloud shadows compute desired minus reported deltas automatically on reconnect."
        };
      }
    },
    {
      title: (v) => `ThingSpeak 15-Second Upload Gate Guard (#${v})`,
      build: (v) => {
        const sinceLast = 8 + (v % 4) * 5;
        const act = sinceLast >= 15 ? "HTTP_POST_OK" : "RATE_LIMITED";
        return {
          lang: "python",
          prompt: `ThingSpeak free tier allows 1 POST every 15s. Elapsed=${sinceLast}s -> print ${act}.`,
          starter: `elapsed = ${sinceLast}\nprint("RATE_LIMITED")`,
          sol: `elapsed = ${sinceLast}\nprint("HTTP_POST_OK" if elapsed >= 15 else "RATE_LIMITED")`,
          expected: act,
          hint: "Enforce >= 15000 ms elapsed between ThingSpeak channel POSTs."
        };
      }
    },
    {
      title: (v) => `AWS IoT Core SQL Rule Filter Simulation (#${v})`,
      build: (v) => {
        const temp = 75 + (v % 12);
        const route = temp > 80 ? "TRIGGER_SNS_ALERT" : "STORE_TSDB_ONLY";
        return {
          lang: "python",
          prompt: `Evaluate AWS Rule 'WHERE temp > 80' for temp=${temp} -> print '${route}'.`,
          starter: `msg = {"temp": ${temp}}\nprint("")`,
          sol: `msg = {"temp": ${temp}}\nprint("TRIGGER_SNS_ALERT" if msg["temp"] > 80 else "STORE_TSDB_ONLY")`,
          expected: route,
          hint: "Route high-severity threshold alerts cleanly separately from cold storage."
        };
      }
    },
    {
      title: (v) => `MQTT Offline Batch Compaction Counter (#${v})`,
      build: (v) => {
        const spooled = 15 + v, batchSize = 5;
        const batches = Math.ceil(spooled / batchSize);
        return {
          lang: "python",
          prompt: `Flushing ${spooled} offline flash records in batches of ${batchSize} needs how many HTTP/MQTT uploads (${batches})?`,
          starter: `import math\nspooled = ${spooled}\nprint(0)`,
          sol: `import math\nspooled = ${spooled}\nprint(math.ceil(spooled / ${batchSize}))`,
          expected: `${batches}`,
          hint: "Batch telemetry arrays after outages to cut cloud message costs."
        };
      }
    }
  ]);

  // 5. IoT Automation & Problem Solving (38)
  const t5 = makeTrack("iota", TRACKS[4], 38, [
    {
      title: (v) => `Smart Irrigation Rain + Soil Lockout Logic (#${v})`,
      build: (v) => {
        const soil = 20 + (v % 3) * 15;
        const rain = v % 2;
        const valve = (!rain && soil < 35) ? "VALVE_OPEN" : "VALVE_CLOSED";
        return {
          lang: "python",
          prompt: `Open valve ONLY if NOT raining (rain=${rain}) AND soil=${soil}% < 35%. Print ${valve}.`,
          starter: `rain = ${rain}\nsoil = ${soil}\nprint("VALVE_CLOSED")`,
          sol: `rain = ${rain}\nsoil = ${soil}\nprint("VALVE_OPEN" if (not rain and soil < 35) else "VALVE_CLOSED")`,
          expected: valve,
          hint: "Rain detection always overrides dry soil setpoints safely."
        };
      }
    },
    {
      title: (v) => `Thermostat Hysteresis Anti-Chatter Control (#${v})`,
      build: (v) => {
        const temp = 24 + (v % 5), acOn = v % 2;
        let next = acOn;
        if (!acOn && temp >= 27) next = 1;
        else if (acOn && temp <= 24) next = 0;
        return {
          lang: "c",
          prompt: `AC switches ON >=27C and OFF <=24C. Given temp=${temp}, prev=${acOn}, print next state (${next}).`,
          starter: cCode(`int temp=${temp}, ac=${acOn};`, `printf("%d\\n", ac);`),
          sol: cCode(`int temp=${temp}, ac=${acOn};\n    if (!ac && temp >= 27) ac = 1; else if (ac && temp <= 24) ac = 0;`, `printf("%d\\n", ac);`),
          expected: `${next}`,
          hint: "Hysteresis deadband (24..27C) stops relays from buzzing rapidly."
        };
      }
    },
    {
      title: (v) => `Water Tank Float Level Dry-Run Pump Protection (#${v})`,
      build: (v) => {
        const sumpEmpty = v % 3 === 0 ? 1 : 0;
        const topFull = v % 2;
        const pump = (!sumpEmpty && !topFull) ? "PUMP_ON" : "PUMP_SAFE_OFF";
        return {
          lang: "python",
          prompt: `Run pump ONLY if sumpEmpty=${sumpEmpty}==0 AND topFull=${topFull}==0. Print ${pump}.`,
          starter: `sump_empty = ${sumpEmpty}\ntop_full = ${topFull}\nprint("PUMP_SAFE_OFF")`,
          sol: `sump_empty = ${sumpEmpty}\ntop_full = ${topFull}\nprint("PUMP_ON" if (not sump_empty and not top_full) else "PUMP_SAFE_OFF")`,
          expected: pump,
          hint: "Protecting against dry-run saves pump motors when intake water disappears."
        };
      }
    },
    {
      title: (v) => `Smart Grid Peak Load Shedding Shed Trigger (#${v})`,
      build: (v) => {
        const watts = 3100 + (v % 4) * 300;
        const cmd = watts > 3500 ? "SHED_EV_CHARGER" : "KEEP_ALL_LOADS";
        return {
          lang: "python",
          prompt: `Home smart meter draw=${watts}W exceeds 3500W breaker limit? Print '${cmd}'.`,
          starter: `watts = ${watts}\nprint("KEEP_ALL_LOADS")`,
          sol: `watts = ${watts}\nprint("SHED_EV_CHARGER" if watts > 3500 else "KEEP_ALL_LOADS")`,
          expected: cmd,
          hint: "Automated load shedding prevents main breaker trips cleanly."
        };
      }
    }
  ]);

  // 6. IoT Debugging & Troubleshooting (38)
  const t6 = makeTrack("iotd", TRACKS[5], 38, [
    {
      title: (v) => `DHT22 Checksum Packet Validation Guard (#${v})`,
      build: (v) => {
        const b = [0x02, 0x10, 0x01, 0x20];
        const sum = (b[0] + b[1] + b[2] + b[3]) & 0xFF;
        const chk = v % 2 === 0 ? sum : (sum ^ 1);
        const exp = chk === sum ? "CRC_OK" : "DISCARD_RETRY";
        return {
          lang: "c",
          prompt: `Verify 8-bit sum of {0x02,0x10,0x01,0x20} against rx_chk=0x${chk.toString(16).toUpperCase()} -> ${exp}.`,
          starter: cCode(`uint8_t b[4]={0x02,0x10,0x01,0x20}, rx=0x${chk.toString(16).toUpperCase()}U;\n    uint8_t ok = 0;`, `printf("%s\\n", ok ? "CRC_OK" : "DISCARD_RETRY");`),
          sol: cCode(`uint8_t b[4]={0x02,0x10,0x01,0x20}, rx=0x${chk.toString(16).toUpperCase()}U;\n    uint8_t sum=(uint8_t)(b[0]+b[1]+b[2]+b[3]);\n    uint8_t ok = (sum == rx);`, `printf("%s\\n", ok ? "CRC_OK" : "DISCARD_RETRY");`),
          expected: exp,
          hint: "Discard corrupted 1-wire frames before feeding them to cloud alerts."
        };
      }
    },
    {
      title: (v) => `ESP32 Heap Fragmentation Leak Detector (#${v})`,
      build: (v) => {
        const heap = 42000 - (v % 4) * 9000;
        const status = heap < 20000 ? "LOW_HEAP_RESET_SOON" : "HEAP_HEALTHY";
        return {
          lang: "python",
          prompt: `Check free_heap=${heap} bytes against critical TLS threshold 20000 -> print ${status}.`,
          starter: `free_heap = ${heap}\nprint("HEAP_HEALTHY")`,
          sol: `free_heap = ${heap}\nprint("LOW_HEAP_RESET_SOON" if free_heap < 20000 else "HEAP_HEALTHY")`,
          expected: status,
          hint: "mTLS handshakes need ~30-40KB contiguous heap; monitor heap continuously."
        };
      }
    },
    {
      title: (v) => `MQTT Keepalive Ping Timeout Calculation (#${v})`,
      build: (v) => {
        const ka = 30 + (v % 3) * 15;
        const dropSec = Math.floor(ka * 1.5);
        return {
          lang: "python",
          prompt: `With MQTT keepalive=${ka}s, broker disconnects silent clients after 1.5x (${dropSec}s). Print ${dropSec}.`,
          starter: `keepalive = ${ka}\nprint(0)`,
          sol: `keepalive = ${ka}\nprint(int(keepalive * 1.5))`,
          expected: `${dropSec}`,
          hint: "MQTT spec triggers broker disconnect after 1.5 * keepalive seconds of silence."
        };
      }
    },
    {
      title: (v) => `Battery Power Spike Current Root Cause Check (#${v})`,
      build: (v) => {
        const ua = 15 + (v % 2) * 3200;
        const diag = ua > 500 ? "GPIO_PULLUP_LEAK" : "DEEP_SLEEP_OK";
        return {
          lang: "python",
          prompt: `Measured ESP32 sleep current=${ua} uA (target <50 uA) -> print ${diag}.`,
          starter: `sleep_ua = ${ua}\nprint("")`,
          sol: `sleep_ua = ${ua}\nprint("GPIO_PULLUP_LEAK" if sleep_ua > 500 else "DEEP_SLEEP_OK")`,
          expected: diag,
          hint: "Unexpected milliamp sleep draw usually traces to external sensor pull-ups or active LDOs."
        };
      }
    }
  ]);

  // 7. AI & Edge Computing Practice (38)
  const t7 = makeTrack("iotai", TRACKS[6], 38, [
    {
      title: (v) => `TinyML Sliding-Window Majority Anomaly Filter (#${v})`,
      build: (v) => {
        const preds = v % 2 === 0 ? [1, 0, 1, 1, 0] : [1, 0, 0, 0, 1];
        const hits = preds.reduce((a, b) => a + b, 0);
        const alert = hits >= 3 ? "ANOMALY_CONFIRMED" : "NOISE_IGNORED";
        return {
          lang: "python",
          prompt: `Debouncing 5 Edge AI windows ${JSON.stringify(preds)}: fire ONLY if >=3 positives -> ${alert}.`,
          starter: `preds = ${JSON.stringify(preds)}\nprint("NOISE_IGNORED")`,
          sol: `preds = ${JSON.stringify(preds)}\nprint("ANOMALY_CONFIRMED" if sum(preds) >= 3 else "NOISE_IGNORED")`,
          expected: alert,
          hint: "3-of-5 voting cuts transient sensor false positives cleanly."
        };
      }
    },
    {
      title: (v) => `Int8 Quantization Linear Mapping (#${v})`,
      build: (v) => {
        const x = 0.25 + (v % 4) * 0.2, scale = 0.01, zp = -128;
        const q = Math.round(x / scale) + zp;
        return {
          lang: "python",
          prompt: `Quantize float x=${x.toFixed(2)} with scale=${scale}, zero_point=${zp} -> print int8 (${q}).`,
          starter: `x = ${x.toFixed(2)}\nscale = ${scale}\nzp = ${zp}\nprint(0)`,
          sol: `x = ${x.toFixed(2)}\nscale = ${scale}\nzp = ${zp}\nq = max(-128, min(127, round(x / scale) + zp))\nprint(q)`,
          expected: `${q}`,
          hint: "TFLite quantization formula: q = round(real / scale) + zero_point."
        };
      }
    },
    {
      title: (v) => `Edge RMS Vibration Energy Threshold (#${v})`,
      build: (v) => {
        const a = [3, 4, 0], ss = a[0]*a[0] + a[1]*a[1] + a[2]*a[2];
        const rms = Math.sqrt(ss / 3.0).toFixed(2);
        return {
          lang: "python",
          prompt: `Compute 3-axis RMS vibration sqrt((x^2+y^2+z^2)/3) for [3,4,0] -> ${rms}.`,
          starter: `import math\naxes = [3, 4, 0]\nprint("0.00")`,
          sol: `import math\naxes = [3, 4, 0]\nrms = math.sqrt(sum(v*v for v in axes) / len(axes))\nprint(f"{rms:.2f}")`,
          expected: rms,
          hint: "RMS captures overall mechanical vibration severity across axes."
        };
      }
    },
    {
      title: (v) => `Z-Score Live Edge Outlier Detector (#${v})`,
      build: (v) => {
        const val = 58 + (v % 5) * 4, mean = 50.0, std = 4.0;
        const z = (val - mean) / std;
        const out = z > 2.5 ? "OUTLIER" : "IN_BOUNDS";
        return {
          lang: "python",
          prompt: `Compute Z-score (val=${val}, mean=50, std=4) and flag OUTLIER if Z > 2.5 -> ${out}.`,
          starter: `val, mean, std = ${val}, 50.0, 4.0\nprint("IN_BOUNDS")`,
          sol: `val, mean, std = ${val}, 50.0, 4.0\nz = (val - mean) / std\nprint("OUTLIER" if z > 2.5 else "IN_BOUNDS")`,
          expected: out,
          hint: "Lightweight Z-score checks require zero matrix libraries on 8/32-bit MCUs."
        };
      }
    }
  ]);

  // 8. IoT Security & Testing Practice (38)
  const t8 = makeTrack("iotsec", TRACKS[7], 38, [
    {
      title: (v) => `Monotonic Anti-Replay Command Seq Check (#${v})`,
      build: (v) => {
        const last = 100, rx = v % 2 === 0 ? 105 : 98;
        const res = rx > last ? "ACCEPT_CMD" : "REJECT_REPLAY";
        return {
          lang: "c",
          prompt: `Last accepted seq=${last}, incoming packet seq=${rx}. Check strictly monotonic -> ${res}.`,
          starter: cCode(`uint32_t last=${last}U, rx=${rx}U;`, `printf("%s\\n", "ACCEPT_CMD");`),
          sol: cCode(`uint32_t last=${last}U, rx=${rx}U;`, `printf("%s\\n", (rx > last) ? "ACCEPT_CMD" : "REJECT_REPLAY");`),
          expected: res,
          hint: "Update last_seq atomically in NVS only after valid signature & rx > last."
        };
      }
    },
    {
      title: (v) => `MQTT ACL Thing-Topic Isolation Validator (#${v})`,
      build: (v) => {
        const thing = `esp_${10 + v}`;
        const pubTopic = v % 2 === 0 ? `devices/${thing}/temp` : `devices/esp_999/temp`;
        const verdict = pubTopic.startsWith(`devices/${thing}/`) ? "ALLOW" : "DENY_UNAUTHORIZED";
        return {
          lang: "python",
          prompt: `Enforce broker ACL for client='${thing}' publishing to '${pubTopic}' -> print ${verdict}.`,
          starter: `thing = "${thing}"\ntopic = "${pubTopic}"\nprint("DENY_UNAUTHORIZED")`,
          sol: `thing = "${thing}"\ntopic = "${pubTopic}"\nprint("ALLOW" if topic.startswith(f"devices/{thing}/") else "DENY_UNAUTHORIZED")`,
          expected: verdict,
          hint: "Bind client certificate ThingName strictly into allowed MQTT topic prefixes."
        };
      }
    },
    {
      title: (v) => `X.509 Certificate Expiration Window Audit (#${v})`,
      build: (v) => {
        const daysLeft = 20 + (v % 3) * 30;
        const action = daysLeft <= 30 ? "TRIGGER_CSR_ROTATE" : "CERT_VALID";
        return {
          lang: "python",
          prompt: `Device cert expires in ${daysLeft} days (rotate threshold <=30d) -> print ${action}.`,
          starter: `days_left = ${daysLeft}\nprint("CERT_VALID")`,
          sol: `days_left = ${daysLeft}\nprint("TRIGGER_CSR_ROTATE" if days_left <= 30 else "CERT_VALID")`,
          expected: action,
          hint: "Rotate fleet certificates automatically weeks before expiration hits."
        };
      }
    },
    {
      title: (v) => `Firmware Password / Hardcoded Secret Scanner (#${v})`,
      build: (v) => {
        const line = v % 2 === 0 ? 'const char *SSID = nvs_get("ssid");' : 'const char *API_KEY = "sk_live_hardcoded123";';
        const res = line.includes("sk_live_") ? "VULN_HARDCODED_SECRET" : "CLEAN_NVS_LOAD";
        return {
          lang: "python",
          prompt: `Scan firmware snippet '${line}' for hardcoded live secrets -> print ${res}.`,
          starter: `code_line = ${JSON.stringify(line)}\nprint("")`,
          sol: `code_line = ${JSON.stringify(line)}\nprint("VULN_HARDCODED_SECRET" if "sk_live_" in code_line else "CLEAN_NVS_LOAD")`,
          expected: res,
          hint: "Provision runtime keys into encrypted NVS or hardware Secure Elements instead of code literals."
        };
      }
    }
  ]);

  const ALL = [...t1, ...t2, ...t3, ...t4, ...t5, ...t6, ...t7, ...t8].map((p, idx) => ({ ...p, num: idx + 1 }));
  return { tracks: TRACKS, problems: ALL };
})();
