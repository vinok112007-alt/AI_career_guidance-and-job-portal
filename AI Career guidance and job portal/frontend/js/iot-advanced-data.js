/**
 * ============================================================================
 * IoT & SMART SYSTEMS — 3RD & 4TH YEAR ADVANCED CURRICULUM, PROJECTS,
 * INTERNSHIPS, COMPANY REFERRALS & VERIFIED RESOURCES
 * ============================================================================
 */
window.IOT_ADV_DATA = {
  modules3rd: [
    {
      id: "iot3-arch",
      number: "01",
      title: "Advanced IoT Architecture & System Design",
      level: "Intermediate",
      duration: "3 Weeks · System Design",
      topicsLine: "IoT Architecture, Device-to-Cloud Communication, IoT Gateway, Edge Architecture",
      subtitle: "4-Stage Reference Stack · Device-to-Cloud Pipelines · Edge Gateways",
      heroDescription: "Design resilient production IoT architectures bridging constrained microcontroller endpoints, intelligent local Edge Gateways with offline Flash spooling, and scalable Cloud ingestion planes.",
      stats: [
        { label: "Layers", value: "4-Stage Reference" },
        { label: "Pattern", value: "Gateway + Shadow" },
        { label: "Resilience", value: "Offline Ring Buffer" },
        { label: "Target", value: "Fleet Scale" }
      ],
      chapters: [
        { num: "CHAPTER 01", title: "4-Stage IoT Architecture & Edge-Cloud Partitioning", summary: "Separate Perception (MCUs/sensors), Local Connectivity (BLE/Zigbee/LoRa), Edge Gateway Aggregation (Raspberry Pi/Industrial Linux), and Cloud Ingestion (MQTT Broker + TSDB).", bullets: ["Keep latency-critical control loops (<20ms) on the Edge MCU/Gateway, never waiting on WAN roundtrips", "Implement store-and-forward SQLite/LittleFS ring buffers so intermittent internet loses zero telemetry", "Design Device Shadows / Digital Twins syncing desired vs reported states asynchronously"], callout: "Rule: Never assume constant cloud Wi-Fi; hardware safety relays and thresholds must always run locally." },
        { num: "CHAPTER 02", title: "Device-to-Cloud Connectivity & Thundering Herd Defense", summary: "Scale gracefully from 1 prototype ESP32 to 10,000 field units with clean onboarding and reconnect backoff.", bullets: ["Use Truncated Exponential Backoff + Random Jitter when reconnecting after site power failures", "Compact telemetry schemas (CBOR/Protobuf or concise JSON) shrink cellular & battery overhead by 60%+", "Track device health heartbeats (uptime_s, free_heap, rssi_dbm, fw_version, reset_reason)"], callout: "Pro Tip: Always separate control-plane RPC commands from high-frequency telemetry topics." }
      ],
      specsTitle: "Edge vs Gateway vs Cloud Partitioning",
      specsHeaders: ["Tier", "Hardware Target", "Latency", "Primary Workloads"],
      specsRows: [
        ["Endpoint Node", "ESP32 / STM32WL", "< 5 ms", "Sensor sampling, PWM actuators, deep sleep"],
        ["Edge Gateway", "RPi / ARM Linux", "10-50 ms", "BLE/Modbus bridging, store-and-forward, TinyML"],
        ["Cloud Plane", "AWS IoT / Azure", "100-500 ms", "Fleet shadows, TSDB storage, OTA jobs, Grafana"]
      ],
      pitfalls: ["Blocking sensor loops synchronously on cloud HTTP uploads", "Using hardcoded static reconnect intervals causing broker storms", "Omitting non-volatile crash/reset diagnostics"],
      cCode: "#include <stdio.h>\n#include <stdint.h>\nint main(void) {\n    uint32_t base_ms = 500U;\n    for (int attempt = 0; attempt < 5; attempt++) {\n        uint32_t wait_ms = base_ms << attempt;\n        printf(\"Reconnect Attempt %d -> Backoff %u ms\\n\", attempt + 1, wait_ms);\n    }\n    return 0;\n}\n",
      practicalLab: { title: "Gateway Store-and-Forward Architecture Blueprint", steps: ["Sketch a 4-stage diagram for 20 warehouse BLE sensors -> 1 Linux Gateway -> Cloud MQTT Broker.", "Define NVS/SQLite FIFO overflow strategy keeping latest alerts when full.", "Implement exponential backoff retry logic in C/Python."], verification: "Simulate a 60-second network disconnect and confirm all queued packets flush chronologically upon recovery." },
      quiz: { question: "Why should an IoT Edge Gateway use exponential backoff WITH random jitter after a site power outage?", options: ["To prevent all 10,000 devices from flooding the MQTT TLS handshake endpoint at the exact same millisecond", "To make Wi-Fi channels transmit faster than speed of light", "To bypass TLS certificate validation", "To erase Flash memory safely"], answer: 0, explanation: "Jitter spreads simultaneous reconnect storms evenly across seconds, preventing 'thundering herd' outages." },
      resources: [
        { title: "AWS IoT Well-Architected Lens", type: "Architecture Docs", desc: "Official cloud-to-edge IoT architectural pillars & fleet scaling blueprints.", url: "https://docs.aws.amazon.com/wellarchitected/latest/iot-lens/welcome.html" },
        { title: "Microsoft Azure IoT Reference Architecture", type: "Official Guide", desc: "Subsystem breakdown for gateways, stream processing, and twins.", url: "https://learn.microsoft.com/en-us/azure/architecture/reference-architectures/iot" },
        { title: "IoT System Design Tutorials", type: "Video Search", desc: "Deep walkthroughs on device gateways, shadows & cloud pipelines.", url: "https://www.youtube.com/results?search_query=IoT+system+architecture+device+to+cloud+edge+gateway" }
      ]
    },
    {
      id: "iot3-prog",
      number: "02",
      title: "Advanced Embedded & IoT Programming",
      level: "Intermediate",
      duration: "3 Weeks · ESP32 / MicroPython",
      topicsLine: "ESP32, ESP8266, Arduino Advanced Programming, MicroPython, Embedded C",
      subtitle: "ESP-IDF Dual-Core FreeRTOS · IRAM ISRs · MicroPython asyncio · NVS",
      heroDescription: "Upgrade from single-file Arduino loops to non-blocking dual-core ESP32 ESP-IDF C11, MicroPython uasyncio coroutines, hardware timers, IRAM_ATTR interrupts, and heap-safe buffers.",
      stats: [
        { label: "Targets", value: "ESP32 / ESP8266" },
        { label: "Languages", value: "Embedded C / Python" },
        { label: "OS", value: "Dual-Core FreeRTOS" },
        { label: "Storage", value: "NVS + LittleFS" }
      ],
      chapters: [
        { num: "CHAPTER 01", title: "Dual-Core ESP32, IRAM_ATTR & ADC1 Rules", summary: "Pin Wi-Fi/MQTT tasks cleanly to Core 0 and time-critical ADC/PID loops to Core 1 while avoiding hardware pitfalls.", bullets: ["Always attach analog sensors to ADC1 (GPIO32-39); ADC2 is unavailable whenever Wi-Fi is active", "Tag interrupt routines with IRAM_ATTR so Flash NVS commits never stall or crash ISRs", "Eliminate Arduino dynamic String heap fragmentation by sizing static char[] buffers with snprintf()"], callout: "Critical Pitfall: Avoid connecting sensors to ESP32 strapping pins (GPIO0, GPIO2, GPIO12, GPIO15) blindly!" },
        { num: "CHAPTER 02", title: "MicroPython uasyncio & Non-Blocking Embedded Loops", summary: "Run concurrent sensor sampling, OLED UI updates, and MQTT heartbeats cleanly on ESP32/ESP8266 using MicroPython async tasks.", bullets: ["Replace time.sleep() with await uasyncio.sleep_ms() so tasks yield deterministically", "Store Wi-Fi configs and calibration thresholds safely in LittleFS JSON or ESP32 NVS", "Profile free heap continuously using gc.collect() / esp_get_free_heap_size()"], callout: "Battery Rule: Measure deep-sleep current across GPIO pull-ups so floating pins never leak milliamps." }
      ],
      specsTitle: "ESP32 vs ESP8266 Quick Hardware Reference",
      specsHeaders: ["Feature", "ESP8266", "ESP32", "Engineering Note"],
      specsRows: [
        ["CPU Cores", "1x Xtensa L106 @ 80-160MHz", "2x Xtensa LX6 @ 240MHz", "Dual core isolates Wi-Fi from app"],
        ["Radios", "Wi-Fi 2.4GHz only", "Wi-Fi + Classic BT + BLE", "Supports BLE Wi-Fi provisioning"],
        ["ADC Pins", "1x 10-bit pin (A0)", "18x 12-bit channels (ADC1/2)", "Use ADC1 when Wi-Fi enabled"]
      ],
      pitfalls: ["Using ADC2 pins alongside Wi-Fi", "Calling blocking delay() or Serial prints inside ISRs", "Using Arduino String += concatenation inside infinite telemetry loops"],
      cCode: "#include <stdio.h>\n#include <stdint.h>\nint main(void) {\n    uint32_t adc1_raw = 2048U;\n    uint32_t mv = (adc1_raw * 3300U) / 4095U;\n    printf(\"ESP32 ADC1 Reading: %u mV\\n\", mv);\n    return 0;\n}\n",
      practicalLab: { title: "Dual-Task ESP32 Non-Blocking Telemetry & NVS Config", steps: ["Configure Core 1 sampling DHT/ADC every 500ms into a FreeRTOS queue.", "Configure Core 0 draining queue into formatted snprintf JSON payloads.", "Store device ID & threshold in NVS/LittleFS surviving reboots."], verification: "Verify free heap stays 100% constant over 1,000 telemetry iterations." },
      quiz: { question: "Why must you use ESP32 ADC1 channels (GPIO32-39) instead of ADC2 when Wi-Fi is active?", options: ["The Wi-Fi subsystem shares and locks ADC2 hardware during RF calibration and TX", "ADC1 supports 12V direct input without voltage dividers", "ADC2 only runs in MicroPython", "ADC1 automatically disables watchdogs"], answer: 0, explanation: "Using ADC1 avoids Wi-Fi resource conflicts cleanly across both Arduino-ESP32 and ESP-IDF." },
      resources: [
        { title: "Espressif ESP-IDF Official Docs", type: "Official Framework", desc: "Complete ESP32 RTOS, ADC, GPIO, NVS & Wi-Fi API reference.", url: "https://docs.espressif.com/projects/esp-idf/en/stable/esp32/" },
        { title: "MicroPython ESP32 Quick Reference", type: "Language Docs", desc: "Pinouts, uasyncio, PWM, ADC & Wi-Fi guides for MicroPython.", url: "https://docs.micropython.org/en/latest/esp32/quickref.html" },
        { title: "ESP32 Deep Programming Guides", type: "Video Search", desc: "FreeRTOS dual-core, IRAM ISRs & NVS tutorials.", url: "https://www.youtube.com/results?search_query=ESP32+ESP-IDF+FreeRTOS+MicroPython+advanced+tutorial" }
      ]
    },
    {
      id: "iot3-wireless",
      number: "03",
      title: "Wireless Communication Technologies",
      level: "Intermediate",
      duration: "2 Weeks · RF & Mesh",
      topicsLine: "Wi-Fi, Bluetooth LE, Zigbee, LoRaWAN, NB-IoT",
      subtitle: "BLE GATT · Zigbee/Thread 802.15.4 · LoRaWAN SF7-SF12 · Cellular NB-IoT",
      heroDescription: "Evaluate range, bandwidth, link budget, duty-cycle regulations, and multi-year battery budgets across Wi-Fi, Bluetooth Low Energy, Zigbee/Thread mesh, sub-GHz LoRaWAN, and licensed NB-IoT.",
      stats: [
        { label: "Short Range", value: "Wi-Fi / BLE 5" },
        { label: "Mesh", value: "Zigbee / Thread" },
        { label: "LPWAN", value: "LoRaWAN (15 km)" },
        { label: "Cellular", value: "NB-IoT / LTE-M" }
      ],
      chapters: [
        { num: "CHAPTER 01", title: "BLE 5.x GATT Architecture & Mesh Topologies", summary: "Understand BLE GAP advertising, GATT Services/Characteristics, Notify vs Indicate, and self-healing Zigbee/Thread IEEE 802.15.4 meshes.", bullets: ["Tune BLE Connection Interval & Slave Latency to run coin cells for months", "Thread brings native IPv6 addressing to 802.15.4 meshes without proprietary translators", "Avoid metal enclosures and copper pours underneath 2.4 GHz PCB chip/meander antennas"], callout: "RF Tip: Keep 2.4 GHz antenna clearance zones 100% free of copper pours on all PCB layers." },
        { num: "CHAPTER 02", title: "LoRaWAN Sub-GHz & Cellular NB-IoT Link Budgets", summary: "Select Spreading Factors (SF7-SF12) and Class A/B/C devices cleanly for farms, cities, and underground utilities.", bullets: ["Higher LoRa Spreading Factor stretches range to 10+ km while sharply increasing airtime energy", "Use OTAA dynamic join keys instead of hardcoded ABP keys to protect sequence counters", "NB-IoT penetrates basements & rural meters via licensed carrier towers with PSM/eDRX sleep"], callout: "Design Check: Compute airtime * TX current * daily uplinks before guaranteeing a 5-year battery claim." }
      ],
      specsTitle: "IoT Wireless Radio Comparison Matrix",
      specsHeaders: ["Technology", "Frequency", "Typical Range", "Battery Profile"],
      specsRows: [
        ["Wi-Fi / Wi-Fi 6", "2.4 / 5 GHz", "30-80 m", "High TX (use TWT/Deep Sleep)"],
        ["Bluetooth LE 5", "2.4 GHz", "10-100 m", "Very Low (Months-Years)"],
        ["Zigbee / Thread", "2.4 GHz", "20-100 m (Mesh)", "Low-Medium (Router mains)"],
        ["LoRaWAN Class A", "865/868/915 MHz", "2-15 km", "Ultra Low (5+ Years)"],
        ["NB-IoT / LTE-M", "Licensed Cellular", "Carrier Wide", "Low (PSM/eDRX)"]
      ],
      pitfalls: ["Ignoring regional duty-cycle limits on ISM LoRa bands", "Using ABP instead of OTAA in production", "Streaming bulky uncompressed JSON over low-rate LoRaWAN"],
      cCode: "#include <stdio.h>\nint main(void) {\n    int tx_dbm = 14, ant_gain = 2, path_loss = 135, rx_sens = -137;\n    int rssi = tx_dbm + ant_gain - path_loss;\n    printf(\"Est RSSI: %d dBm | Link Margin: %d dB\\n\", rssi, rssi - rx_sens);\n    return 0;\n}\n",
      practicalLab: { title: "Multi-Radio Selection & Link Margin Calculator", steps: ["Compare BLE vs LoRaWAN vs NB-IoT for a 5 km agricultural soil monitor.", "Verify OTAA DevEUI/AppEUI/AppKey provisioning parameters.", "Calculate link margin and daily mAh budget across SF7 vs SF10."], verification: "Achieve >= 15 dB fade margin at SF9 under realistic path-loss budgets." },
      quiz: { question: "Which LoRaWAN device class keeps power consumption lowest by opening brief RX windows strictly after each uplink?", options: ["Class A", "Class C", "Wi-Fi SoftAP", "Modbus Master"], answer: 0, explanation: "Class A sleeps continuously except when transmitting an uplink and briefly listening during RX1/RX2." },
      resources: [
        { title: "Semtech LoRaWAN Developer Portal", type: "Official Specs", desc: "Spreading factors, OTAA joins, regional parameters & calculators.", url: "https://lora-developers.semtech.com/" },
        { title: "Bluetooth SIG GATT Specifications", type: "Official Standard", desc: "Assigned UUIDs, Services, Characteristics & GAP profiles.", url: "https://www.bluetooth.com/specifications/specs/" },
        { title: "LoRaWAN, BLE & Zigbee Courses", type: "Video Search", desc: "Hands-on radio testing and power budget comparisons.", url: "https://www.youtube.com/results?search_query=LoRaWAN+BLE+Zigbee+NB-IoT+comparison+ESP32" }
      ]
    },
    {
      id: "iot3-proto",
      number: "04",
      title: "IoT Networking & Communication Protocols",
      level: "Intermediate",
      duration: "3 Weeks · Messaging",
      topicsLine: "MQTT, CoAP, HTTP/HTTPS, WebSockets, TCP/IP, REST APIs",
      subtitle: "MQTT v5 Pub/Sub · CoAP UDP/DTLS · WebSockets · REST Integration",
      heroDescription: "Master transport trade-offs across TCP/TLS vs UDP/DTLS: engineer reliable MQTT QoS, LWT, wildcards, CoAP Observe resources, WebSockets real-time dashboards, and REST webhooks.",
      stats: [
        { label: "Pub/Sub", value: "MQTT v5" },
        { label: "Constrained", value: "CoAP (RFC 7252)" },
        { label: "Live UI", value: "WSS WebSockets" },
        { label: "APIs", value: "REST / TLS 1.3" }
      ],
      chapters: [
        { num: "CHAPTER 01", title: "MQTT Pub/Sub Deep Dive (QoS, LWT, Retain, Wildcards)", summary: "Design scalable topic hierarchies (site/zone/device/metric) with fault-tolerant Last Will & Testament alerts.", bullets: ["QoS 0=fire-and-forget, QoS 1=at-least-once (requires idempotent handlers), QoS 2=exactly-once 4-step", "Never set Retain=true on one-shot actuator commands (`relay/toggle`)—use it only for state (`status/online`)", "Wildcards: `+` matches one topic level; `#` matches remaining subtree strictly at end"], callout: "Best Practice: Keep keepalive intervals matched to carrier NAT timeouts (typically 45-60s)." },
        { num: "CHAPTER 02", title: "CoAP, HTTP REST & Real-Time WebSockets", summary: "Contrast lightweight UDP CoAP confirmable messages against standard HTTPS REST APIs and bidirectional WebSockets.", bullets: ["CoAP uses compact 4-byte binary headers over UDP ideal for sleepy mesh nodes", "Sync MCU time via SNTP first before checking HTTPS/MQTT TLS server certificates", "Bridge MQTT telemetry into browser dashboards via MQTT-over-WebSockets (wss://)"], callout: "Gotcha: TLS fails on freshly booted MCUs stuck at epoch 1970 unless SNTP updates time first!" }
      ],
      specsTitle: "MQTT vs CoAP vs HTTP Protocol Cheat-Sheet",
      specsHeaders: ["Protocol", "Transport", "Header Overhead", "Best Fit"],
      specsRows: [
        ["MQTT v5", "TCP / TLS (1883/8883)", "2+ bytes fixed", "Fleet telemetry, shadow & RPC"],
        ["CoAP", "UDP / DTLS (5683/5684)", "4 bytes fixed", "Battery mesh & NB-IoT"],
        ["HTTP/HTTPS", "TCP / TLS (80/443)", "100+ bytes text", "OTA downloads, REST config"],
        ["WebSockets", "TCP / TLS (WSS)", "2-14 bytes frame", "Live browser UI streaming"]
      ],
      pitfalls: ["Retaining trigger commands in MQTT", "Hardcoding duplicate client_id causing endless kick loops", "Skipping SNTP time sync before TLS verification"],
      cCode: "#include <stdio.h>\nint main(void) {\n    const char *topic = \"plant/line1/esp04/temp\";\n    printf(\"MQTT Publish -> Topic: %s | QoS: 1 | Payload: {\\\"c\\\":31.4}\\n\", topic);\n    return 0;\n}\n",
      practicalLab: { title: "Mosquitto TLS MQTT + LWT Failover Lab", steps: ["Configure local Eclipse Mosquitto broker with username/TLS or ACL topic restriction.", "Connect simulated/ESP32 publisher registering LWT `devices/node1/status = OFFLINE`.", "Kill publisher network abruptly and observe instant broker LWT broadcast."], verification: "Subscriber logs LWT OFFLINE cleanly after 1.5x keepalive timeout." },
      quiz: { question: "What MQTT feature notifies monitoring dashboards automatically when a sensor crashes or loses power abruptly?", options: ["Last Will and Testament (LWT)", "Retain Flag only", "CoAP Piggyback ACK", "DHCP Lease Renewal"], answer: 0, explanation: "The broker publishes the pre-registered LWT message if keepalive expires without a clean DISCONNECT." },
      resources: [
        { title: "Eclipse Mosquitto Documentation", type: "Broker Docs", desc: "mosquitto.conf, TLS, ACL rules, bridges & mosquitto_pub/sub CLI.", url: "https://mosquitto.org/documentation/" },
        { title: "MQTT Version 5.0 OASIS Spec", type: "Official Spec", desc: "Clean start, session expiry, properties & reason codes.", url: "https://mqtt.org/" },
        { title: "CoAP & MQTT Protocol Comparisons", type: "Video Search", desc: "Wire-level packet captures and Wireshark inspections.", url: "https://www.youtube.com/results?search_query=MQTT+vs+CoAP+vs+WebSockets+IoT+ESP32" }
      ]
    },
    {
      id: "iot3-cloud",
      number: "05",
      title: "IoT Cloud & Platform Development",
      level: "Intermediate",
      duration: "3 Weeks · AWS / Azure / TB",
      topicsLine: "AWS IoT Core, Azure IoT Hub, ThingsBoard, Device Management",
      subtitle: "AWS IoT Rules · Azure IoT Hub Twins · ThingsBoard RPC · Provisioning",
      heroDescription: "Integrate embedded devices seamlessly into managed enterprise IoT clouds—connecting X.509 mTLS hardware to AWS IoT Core Rules, Azure IoT Hub Twins, and ThingsBoard Rule Chains.",
      stats: [
        { label: "AWS", value: "IoT Core + Rules" },
        { label: "Microsoft", value: "Azure IoT Hub" },
        { label: "Open Platform", value: "ThingsBoard" },
        { label: "Ops", value: "Shadows & Jobs" }
      ],
      chapters: [
        { num: "CHAPTER 01", title: "AWS IoT Core: Things, Policies, Shadows & Rules", summary: "Route incoming mTLS MQTT payloads directly into serverless storage and alerts without managing broker clusters.", bullets: ["Write strict IAM/IoT policy variables (`${iot:Connection.Thing.ThingName}`) isolating per-device topics", "Use SQL Rules Engine to forward alerts cleanly to Lambda, DynamoDB, SNS, or S3", "Orchestrate phased OTA firmware rollouts natively via AWS IoT Jobs"], callout: "Security Tip: Never attach wildcards (`iot:*` on `*`) to production device certificates." },
        { num: "CHAPTER 02", title: "Azure IoT Hub & ThingsBoard Device Management", summary: "Manage device lifecycles, telemetry dashboards, and bidirectional RPC commands across open-source and Azure stacks.", bullets: ["Azure DPS automates zero-touch provisioning into regional IoT Hubs using X.509 attestation", "ThingsBoard Rule Chains enrich incoming payloads, raise threshold alarms, and push dashboard RPCs", "Compare synchronous Direct Methods vs asynchronous Twin/Shadow desired properties"], callout: "Ops Rule: Tag devices with hardware_rev, location & customer_tier for safe canary targeting." }
      ],
      specsTitle: "Major IoT Cloud Platforms At-a-Glance",
      specsHeaders: ["Platform", "Auth Model", "Twin / State", "Routing Engine"],
      specsRows: [
        ["AWS IoT Core", "X.509 mTLS / SigV4", "Device Shadows", "SQL Rules -> AWS Services"],
        ["Azure IoT Hub", "SAS Token / X.509", "Device Twins + Tags", "Message Routing -> Functions"],
        ["ThingsBoard", "Token / X.509 / MQTT", "Client/Shared Attrs", "Visual Rule Chain Nodes"]
      ],
      pitfalls: ["Sharing one certificate across multiple physical devices", "Forgetting cloud message size billing boundaries", "Polling twins too aggressively after reconnects"],
      cCode: "#include <stdio.h>\nint main(void) {\n    printf(\"{\\\"state\\\":{\\\"reported\\\":{\\\"pump\\\":\\\"ON\\\",\\\"fw\\\":\\\"3.1.0\\\"}}}\\n\");\n    return 0;\n}\n",
      practicalLab: { title: "Cloud Rule Chain & Shadow Sync Prototype", steps: ["Register a virtual/ESP32 device in ThingsBoard Demo or AWS IoT Core Sandbox.", "Publish JSON `{temp: 42.5, humidity: 58}` every 15s.", "Configure a Rule Trigger firing an Alarm whenever `temp > 40.0`."], verification: "Observe real-time cloud widget updates and desired-to-reported RPC acknowledgment." },
      quiz: { question: "Which AWS IoT Core policy variable restricts a connected device so it can publish ONLY to its own Thing topic?", options: ["${iot:Connection.Thing.ThingName}", "Allow All (*)", "Plaintext API key in query string", "Static IP whitelist only"], answer: 0, explanation: "Using `${iot:Connection.Thing.ThingName}` enforces per-certificate topic isolation automatically across millions of nodes." },
      resources: [
        { title: "AWS IoT Core Developer Guide", type: "Official Docs", desc: "Policies, Shadows, Rules SQL, Jobs & Fleet Indexing.", url: "https://docs.aws.amazon.com/iot/latest/developerguide/what-is-aws-iot.html" },
        { title: "Azure IoT Hub Documentation", type: "Official Docs", desc: "Device Twins, Direct Methods, DPS & SDKs.", url: "https://learn.microsoft.com/en-us/azure/iot-hub/" },
        { title: "ThingsBoard Documentation", type: "Platform Docs", desc: "Dashboards, Rule Engine, MQTT/HTTP APIs & RPC.", url: "https://thingsboard.io/docs/" }
      ]
    },
    {
      id: "iot3-data",
      number: "06",
      title: "Real-Time Data Processing & Analytics",
      level: "Intermediate",
      duration: "2 Weeks · Streams & Grafana",
      topicsLine: "Sensor Data Collection, Data Streaming, Time-Series Databases, Grafana",
      subtitle: "Telegraf / MQTT Pipelines · InfluxDB / TimescaleDB · Grafana Dashboards",
      heroDescription: "Transform noisy raw sensor frames into clean time-series streams stored in InfluxDB/TimescaleDB, downsampled automatically, and visualized in live Grafana operational dashboards.",
      stats: [
        { label: "Ingestion", value: "Telegraf / Kafka" },
        { label: "Storage", value: "InfluxDB / Timescale" },
        { label: "UI", value: "Grafana Alerts" },
        { label: "Cleanliness", value: "Deadbands & EMA" }
      ],
      chapters: [
        { num: "CHAPTER 01", title: "Sensor Collection, Filtering & Streaming Pipelines", summary: "Clean outliers at the edge before streaming high-cardinality telemetry into time-series pipelines.", bullets: ["Apply Median + EMA filtering to reject transient electromagnetic ADC spikes", "Avoid high-cardinality tag explosions (never put raw timestamps or float values as DB tags)", "Stream MQTT -> Telegraf/Node-RED -> InfluxDB 2.x / TimescaleDB cleanly"], callout: "Cardinality Rule: Keep indexed tags low-cardinality (device_id, site, zone); keep sensor floats as fields." },
        { num: "CHAPTER 02", title: "Time-Series Retention, Rollups & Grafana Hysteresis", summary: "Build dashboards that stay snappy over years of data while eliminating false flapping threshold alerts.", bullets: ["Downsample 1-sec telemetry into 5-min min/mean/max/p95 retention buckets", "Implement hysteresis bands (Alert ON >80C, Clear OFF <75C) with evaluation hold windows", "Compute throughput, anomaly rates, and uptime KPIs live via Flux / PromQL / SQL"], callout: "Ops Rule: Persist end-to-end latency timestamps (`device_ts` vs `ingest_ts`) to detect pipeline lag." }
      ],
      specsTitle: "IoT Telemetry Pipeline Components",
      specsHeaders: ["Stage", "Tooling", "Data Format", "Purpose"],
      specsRows: [
        ["Collector", "Telegraf / MQTT Bridge", "JSON / Line Protocol", "Subscribe topics & batch inserts"],
        ["TSDB", "InfluxDB / TimescaleDB", "Time-indexed chunks", "10x compression & fast range queries"],
        ["Visualizer", "Grafana", "Panels & Alert Rules", "Live KPIs, FFTs & Slack/Email alerts"]
      ],
      pitfalls: ["Indexing unique float values as database tags (OOM crash)", "Querying raw 100 Hz tables across 1-year browser ranges without rollups", "Alerting without hysteresis"],
      cCode: "#include <stdio.h>\nint main(void) {\n    double ema = 25.0, samples[4] = {26.0, 27.0, 99.0, 26.5};\n    for (int i = 0; i < 4; i++) {\n        if (samples[i] > 60.0) continue; // Reject glitch\n        ema = 0.25 * samples[i] + 0.75 * ema;\n    }\n    printf(\"Filtered Telemetry EMA: %.2f C\\n\", ema);\n    return 0;\n}\n",
      practicalLab: { title: "MQTT -> InfluxDB -> Grafana Live Telemetry Stack", steps: ["Publish simulated 1 Hz temperature/voltage readings cleanly via MQTT.", "Write Telegraf config inserting metrics into InfluxDB/TimescaleDB.", "Build Grafana panel showing EMA, min/max rollups & hysteresis alarm."], verification: "Verify historical zoom over 10k points renders in <300ms." },
      quiz: { question: "Why must you NEVER store high-cardinality unique values (like raw UUIDs per reading or float measurements) as InfluxDB Tags?", options: ["Tags are indexed in RAM; unbounded unique tag values blow up series cardinality and crash the database", "Tags cannot store numbers", "Grafana blocks tags from plotting", "Tags delete Flash wear leveling"], answer: 0, explanation: "Store static metadata (`site`, `device_id`) as Tags and numeric measurements as non-indexed Fields." },
      resources: [
        { title: "InfluxDB Time-Series Docs", type: "TSDB Docs", desc: "Line protocol, schema cardinality design & Flux downsampling.", url: "https://docs.influxdata.com/" },
        { title: "Grafana Official Documentation", type: "Visualization Docs", desc: "Time-series dashboards, transformations & alert hysteresis.", url: "https://grafana.com/docs/" },
        { title: "IoT InfluxDB Grafana Tutorials", type: "Video Search", desc: "Build complete MQTT + Telegraf + InfluxDB + Grafana stacks.", url: "https://www.youtube.com/results?search_query=MQTT+Telegraf+InfluxDB+Grafana+IoT+dashboard" }
      ]
    },
    {
      id: "iot3-auto",
      number: "07",
      title: "Smart Automation & Control Systems",
      level: "Intermediate",
      duration: "2 Weeks · Control & Relays",
      topicsLine: "Relay Control, Actuators, PID Control, Automation Logic, Industrial IoT",
      subtitle: "Isolated Relay Drivers · Closed-Loop PID · Interlocks · IIoT Actuation",
      heroDescription: "Design safe, deterministic smart automation hardware and firmware driving relays, servos, pumps, and heaters with galvanic isolation, anti-windup PID loops, and safety interlocks.",
      stats: [
        { label: "Drivers", value: "Opto + Flyback" },
        { label: "Control", value: "PID Anti-Windup" },
        { label: "Logic", value: "Fail-Safe FSM" },
        { label: "Voltage", value: "3.3V -> 24V/AC" }
      ],
      chapters: [
        { num: "CHAPTER 01", title: "Safe Relay, MOSFET & Actuator Hardware Driving", summary: "Bridge fragile 3.3V MCU pins safely to inductive coils, solenoids, and AC loads without resets or burnt silicon.", bullets: ["Place flyback diodes (1N4007) across every DC relay/solenoid coil to clamp -L(dI/dt) voltage spikes", "Separate dirty 12V/24V actuator ground returns cleanly from analog sensor ADC grounds", "Verify Active-LOW vs Active-HIGH optocoupler relay module default states at MCU reset boot!"], callout: "Safety Crucial: Add hardware float switches / thermal cutoffs so a stuck MCU never floods a tank or overheats." },
        { num: "CHAPTER 02", title: "PID Loops, Interlocks & Local Automation Rules", summary: "Replace chattering bang-bang thermostats with tuned PID SSR/PWM control and deterministic fail-safe interlocks.", bullets: ["Clamp Integral accumulator bounds cleanly (anti-windup) whenever actuator output saturates at 0% or 100%", "Enforce maximum run-time safety timeouts (e.g., max pump duration 10 min) independent of cloud connectivity", "Track explicit Automation Finite State Machines (IDLE -> FILLING -> FULL -> FAULT)"], callout: "Chatter Prevention: Always add deadband hysteresis around bang-bang relay setpoints." }
      ],
      specsTitle: "Actuator Driver Selection & Protection",
      specsHeaders: ["Load Type", "Driver Stage", "Mandatory Protection", "Typical Freq"],
      specsRows: [
        ["AC Pump / Heater", "Opto-Relay / Zero-Cross SSR", "Flyback + Snubber + Thermal Fuse", "On/Off or 1-10 Hz SSR"],
        ["DC Motor / Fan", "N-MOSFET / H-Bridge", "Schottky Flyback + Gate Pulldown", "20-25 kHz PWM"],
        ["Hobby Servo", "5V Dedicated Buck Rail", "Shared Signal GND + Bulk Cap", "50 Hz (1-2 ms pulse)"]
      ],
      pitfalls: ["Powering servos/relays directly from ESP32 3.3V LDO pin", "Omitting flyback diodes causing random brownout resets on relay turn-off", "Integral windup overshoot in PID heating loops"],
      cCode: "#include <stdio.h>\nint main(void) {\n    double set=60.0, cur=52.0, err=set-cur, kp=2.5, ki=0.1, integ=10.0;\n    double out = kp*err + ki*integ;\n    if (out > 100.0) out = 100.0; if (out < 0.0) out = 0.0;\n    printf(\"PID Clamped Heater PWM: %.1f%%\\n\", out);\n    return 0;\n}\n",
      practicalLab: { title: "Fail-Safe PID Thermal & Relay Automation Controller", steps: ["Design an active-low safe boot GPIO initializer keeping relays OFF at reset.", "Implement PID with integral clamping and derivative-on-measurement.", "Add a hardware/timer failsafe turning outputs OFF if sensor disconnects."], verification: "Disconnect simulated sensor mid-run and observe immediate FAULT safe shutdown." },
      quiz: { question: "Why must every inductive DC relay coil or solenoid driven by a microcontroller transistor include a reverse-biased Flyback Diode?", options: ["To safely dissipate the high-voltage inductive kickback spike (-L dI/dt) when switched OFF", "To double the AC mains frequency", "To boost Wi-Fi RSSI signal", "To convert analog inputs into I2C"], answer: 0, explanation: "Without a flyback diode, switching off coil current creates hundreds of volts that destroy drivers or reset MCUs." },
      resources: [
        { title: "PID Without a PhD (Embedded Control)", type: "Control Guide", desc: "Classic practical guide to embedded proportional-integral-derivative tuning.", url: "https://www.wescottdesign.com/articles/pid/pidWithoutAPhd.pdf" },
        { title: "Arduino Relay & Motor Driver Guides", type: "Hardware Docs", desc: "Safe isolation, transistors, MOSFETs & power rails.", url: "https://docs.arduino.cc/learn/electronics/transistors/" },
        { title: "Embedded PID & Relay Safety Tutorials", type: "Video Search", desc: "Wiring relays cleanly with optocouplers, flybacks & PID tuning.", url: "https://www.youtube.com/results?search_query=ESP32+relay+flyback+diode+PID+control+automation" }
      ]
    },
    {
      id: "iot3-sec",
      number: "08",
      title: "IoT Security & Device Management",
      level: "Advanced",
      duration: "2 Weeks · TLS & Safe OTA",
      topicsLine: "Device Authentication, Encryption, Secure Communication, OTA Updates",
      subtitle: "mTLS X.509 Identity · Flash Encryption · A/B Rollback OTA · ACLs",
      heroDescription: "Protect connected devices from eavesdropping, spoofed firmware, and botnet hijacking with per-device X.509 mTLS credentials, encrypted flash secrets, and crash-proof A/B OTA updates.",
      stats: [
        { label: "Auth", value: "X.509 mTLS" },
        { label: "Transport", value: "TLS 1.3 / DTLS" },
        { label: "Updates", value: "A/B Rollback OTA" },
        { label: "Storage", value: "Flash Encryption" }
      ],
      chapters: [
        { num: "CHAPTER 01", title: "Device Identity, mTLS & Flash Secret Protection", summary: "Eliminate hardcoded shared fleet passwords and unencrypted Flash credentials.", bullets: ["Store unique device private keys inside Hardware Secure Elements (ATECC608) or encrypted NVS", "Sync RTC via SNTP before opening mTLS sockets so X.509 expiration checks succeed", "Enforce least-privilege MQTT broker ACLs restricting each node strictly to its own Thing topic"], callout: "OWASP IoT #1 Rule: Never ship default Telnet/SSH credentials or shared fleet API secrets." },
        { num: "CHAPTER 02", title: "Fail-Safe Signed A/B OTA Updates", summary: "Upgrade deployed devices over Wi-Fi/Cellular safely even if power drops mid-flash.", bullets: ["Dual OTA partitions (`ota_0`/`ota_1`) let running code write incoming firmware to the inactive slot", "Verify SHA-256 + ECDSA signature before marking the new slot bootable", "New firmware runs health/MQTT self-checks before clearing pending-verify—else bootloader auto-reverts!"], callout: "Golden Rule: Never overwrite the currently running partition in-place over WAN!" }
      ],
      specsTitle: "IoT Device Threat & Mitigation Matrix",
      specsHeaders: ["Attack Vector", "Risk", "Production Mitigation"],
      specsRows: [
        ["Plaintext Firmware Keys", "Fleet-wide impersonation", "Unique X.509 certs + Flash Encryption / Secure Element"],
        ["Unauthenticated HTTP OTA", "Malicious botnet firmware", "HTTPS + ECDSA Signature Verify + Anti-Rollback"],
        ["Exposed UART/JTAG Pins", "Physical flash memory dump", "Disable production shells + eFuse debug lockout"]
      ],
      pitfalls: ["Using HTTP instead of HTTPS/TLS for firmware downloads", "Skipping signature checks on OTA images", "Forgetting to call `mark_app_valid` after reboot (causes endless revert!)"],
      cCode: "#include <stdio.h>\nint main(void) {\n    int sig_ok = 1, active_slot = 0, next_slot = 1 - active_slot;\n    if (sig_ok) printf(\"ECDSA Verified -> Staging OTA in Slot %d with rollback guard\\n\", next_slot);\n    return 0;\n}\n",
      practicalLab: { title: "Simulated Signed A/B OTA Rollback Check", steps: ["Configure dual OTA partition layout (`ota_0` & `ota_1`).", "Verify SHA-256 signature validation gate prior to swap.", "Trigger a simulated Wi-Fi failure in new firmware confirming bootloader auto-rollback."], verification: "Device recovers cleanly back to golden `ota_0` within 1 watchdog reset." },
      quiz: { question: "How do dual A/B OTA partitions protect an IoT device if power cuts out at 60% download?", options: ["The active partition remains untouched while downloading into the inactive partition; boot stays intact", "It doubles Wi-Fi bandwidth automatically", "It disables Watchdog timers permanently", "It moves bootloader into cloud RAM"], answer: 0, explanation: "Keeping two app slots ensures partial/corrupted downloads never touch the currently bootable image." },
      resources: [
        { title: "OWASP Internet of Things Top 10", type: "Security Standard", desc: "Top vulnerabilities and defensive checklists for IoT ecosystems.", url: "https://owasp.org/www-project-internet-of-things/" },
        { title: "ESP-IDF Native OTA & Rollback Docs", type: "Official Docs", desc: "Dual partition swaps, HTTPS OTA & app rollback APIs.", url: "https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-reference/system/ota.html" },
        { title: "IoT TLS mTLS & OTA Security Talks", type: "Video Search", desc: "Walkthroughs on X.509 provisioning and flash encryption.", url: "https://www.youtube.com/results?search_query=ESP32+mTLS+AWS+IoT+secure+OTA+rollback" }
      ]
    }
  ],

  modules4th: [
    {
      id: "iot4-iiot",
      number: "01",
      title: "Industrial IoT & Industry 4.0",
      level: "Advanced",
      duration: "3 Weeks · Industry 4.0",
      topicsLine: "IIoT Architecture, OPC UA, Modbus, Industrial Gateways",
      subtitle: "OPC UA Information Models · Modbus RS-485 · OT/IT DMZ · OEE Metrics",
      heroDescription: "Modernize brownfield shop floors cleanly—bridging ruggedized Modbus RTU/TCP PLCs, OPC UA pub/sub models, OEE KPIs, and Purdue-model OT/IT security segmentation.",
      stats: [
        { label: "Fieldbus", value: "Modbus RS-485/TCP" },
        { label: "Standard", value: "OPC UA" },
        { label: "Security", value: "IEC 62443 DMZ" },
        { label: "KPI", value: "Live OEE" }
      ],
      chapters: [
        { num: "CHAPTER 01", title: "Modbus RTU/TCP vs OPC UA in Brownfield Factories", summary: "Extract machine metrics from legacy PLCs safely while transitioning toward self-describing encrypted OPC UA.", bullets: ["Modbus maps coils/registers by numeric offset with no encryption—keep it strictly behind OT VLANs", "OPC UA models machines hierarchically with built-in X.509 certs, browsing & semantic units", "Poll PLCs read-only via Industrial Gateways using galvanic RS-485/Ethernet isolation"], callout: "Factory Rule: Never allow direct cloud connections directly from Level-1 safety PLCs." },
        { num: "CHAPTER 02", title: "Real-Time OEE & Purdue Model Network Segmentation", summary: "Turn spindle speeds, cycle counts & fault codes into live Overall Equipment Effectiveness dashboards.", bullets: ["OEE = Availability * Performance * Quality calculated in real time on Edge Gateways", "Purdue Level 3.5 Industrial DMZ isolates corporate IT breaches from factory actuators", "Validate RS-485 120-Ohm end terminations and CRC-16 checks against heavy VFD motor EMI"], callout: "Field Tip: Wait for UART Transmission Complete (`TC`), not just `TXE`, before dropping RS-485 DE." }
      ],
      specsTitle: "Industrial Fieldbus & OT Protocols",
      specsHeaders: ["Protocol", "Media", "Semantic Metadata", "Security"],
      specsRows: [
        ["Modbus RTU", "RS-485 Twisted Pair", "None (Flat 16-bit regs)", "Physical isolation / CRC-16"],
        ["Modbus TCP", "Ethernet Port 502", "None", "OT Firewall / VPN"],
        ["OPC UA", "TCP / UDP PubSub", "Full Type Nodes & Browse", "X.509 TLS + Signing"]
      ],
      pitfalls: ["Exposing Modbus Port 502 directly to internet", "Missing RS-485 ground reference or termination resistors", "Polling PLCs faster than PLC scan cycle allows"],
      cCode: "#include <stdio.h>\nint main(void) {\n    double avail = 0.92, perf = 0.88, qual = 0.98;\n    printf(\"Factory OEE Score: %.1f%%\\n\", avail * perf * qual * 100.0);\n    return 0;\n}\n",
      practicalLab: { title: "Modbus-to-OPC UA Read-Only Edge Bridge", steps: ["Poll simulated Modbus holding registers (RPM, Amps, FaultCode).", "Map raw uint16 registers into scaled OPC UA semantic nodes.", "Publish OEE state via TLS MQTT across an isolated gateway boundary."], verification: "Verify CRC checks reject injected noise frames cleanly without halting the bridge." },
      quiz: { question: "Which industrial standard replaces flat Modbus numeric registers with hierarchical semantic models and built-in X.509 encryption?", options: ["OPC UA", "Classic RS-232", "Telnet", "Unsecured UDP Broadcast"], answer: 0, explanation: "OPC UA is Industry 4.0's vendor-neutral, encrypted interoperability backbone." },
      resources: [
        { title: "OPC Foundation OPC UA Overview", type: "Official Standard", desc: "Information modeling, PubSub & security specifications.", url: "https://opcfoundation.org/about/opc-technologies/opc-ua/" },
        { title: "Modbus Organization Protocol Specs", type: "Official Specs", desc: "RTU/TCP frame formats, function codes & CRC specs.", url: "https://modbus.org/specs.php" },
        { title: "IIoT Industry 4.0 & OPC UA Guides", type: "Video Search", desc: "Practical PLC gateway, Node-RED & SCADA tutorials.", url: "https://www.youtube.com/results?search_query=Industry+4.0+IIoT+OPC+UA+Modbus+gateway+tutorial" }
      ]
    },
    {
      id: "iot4-edge",
      number: "02",
      title: "Edge Computing & Fog Computing",
      level: "Advanced",
      duration: "2 Weeks · Fog / Containers",
      topicsLine: "Edge Architecture, Edge Processing, Edge Gateways, Distributed Computing",
      subtitle: "AWS Greengrass · Azure IoT Edge · Local Containers · Fog Consensus",
      heroDescription: "Push cloud containers, local Pub/Sub brokers, and deterministic rule engines onto Linux Edge & Fog Gateways so factories and clinics run seamlessly offline.",
      stats: [
        { label: "Runtime", value: "Docker / Greengrass" },
        { label: "Latency", value: "< 15 ms Local" },
        { label: "Bandwidth", value: "80% Saved" },
        { label: "Sync", value: "Store & Forward" }
      ],
      chapters: [
        { num: "CHAPTER 01", title: "Edge Gateway Containers & Bandwidth Offloading", summary: "Run containerized pre-processing, compression, and local alarms at the factory or building edge.", bullets: ["Transmit high-level anomaly summaries & 1-min aggregates instead of raw kHz streams", "Use AWS IoT Greengrass / Azure IoT Edge to deploy remote Docker updates securely", "Maintain local Mosquitto / Zenoh Pub/Sub running independently during WAN outages"], callout: "Cost Win: Downsampling + filtering at the edge can slash cellular/cloud ingest bills by 80%." },
        { num: "CHAPTER 02", title: "Distributed Fog Synchronization & Conflict Resolution", summary: "Coordinate multiple gateways cleanly using vector timestamps and idempotent replay queues.", bullets: ["Timestamp every event with synchronized PTP/NTP UTC epoch + monotonic seq", "Design bounded disk-backed dead-letter rings preventing SD/eMMC card exhaustion", "Use read-only SquashFS rootfs + OverlayFS partitions for industrial power-loss immunity"], callout: "Storage Tip: Set explicit max MB disk quotas on edge spool databases so logs never fill `/var`." }
      ],
      specsTitle: "Edge vs Fog Engineering Patterns",
      specsHeaders: ["Pattern", "Where It Runs", "Bandwidth Impact", "Fault Tolerance"],
      specsRows: [
        ["Stream Filter & Batch", "Gateway / MCU", "Drops redundant samples", "RAM/Flash ring buffer"],
        ["Containerized Edge", "AWS Greengrass / K3s", "Local inference only", "Watchdog + A/B rootfs"],
        ["Multi-Node Fog", "Site Server Cluster", "Aggregates multi-zone", "Local Mosquitto + SQLite"]
      ],
      pitfalls: ["SD card wear-out from high-rate unbuffered SQLite writes", "Letting unbounded spool files crash Linux disk", "Hardcoding cloud DNS failures blocking local control"],
      cCode: "#include <stdio.h>\nint main(void) {\n    int raw_kb = 1200, edge_batch_kb = 96;\n    printf(\"Edge Bandwidth Reduction: %d%% saved\\n\", ((raw_kb - edge_batch_kb) * 100) / raw_kb);\n    return 0;\n}\n",
      practicalLab: { title: "Containerized Offline-First Edge Gateway", steps: ["Deploy local Eclipse Mosquitto + Python pre-processor container on Linux/RPi.", "Compute 10-second averages & spike alerts locally.", "Queue summary JSONs in SQLite when upstream cloud bridge disconnects."], verification: "Toggle network off/on cleanly confirming zero lost alerts and instant local control." },
      quiz: { question: "What primary reliability gain does Fog/Edge Computing add to a Smart Factory compared to pure cloud actuation?", options: ["Machines continue filtering, alerting, and shutting down faults in <15ms even when WAN internet drops", "Sensors no longer need power supplies", "SQLite replaces MQTT brokers", "TLS keys become unnecessary"], answer: 0, explanation: "Localizing intelligence removes WAN dependency from safety and production-critical control loops." },
      resources: [
        { title: "AWS IoT Greengrass V2 Docs", type: "Official Docs", desc: "Edge component deployment, local IPC & shadow sync.", url: "https://docs.aws.amazon.com/greengrass/v2/developerguide/what-is-iot-greengrass.html" },
        { title: "Azure IoT Edge Documentation", type: "Official Docs", desc: "Edge Hub, modules & offline container operations.", url: "https://learn.microsoft.com/en-us/azure/iot-edge/" },
        { title: "Edge & Fog IoT Architectures", type: "Video Search", desc: "Greengrass, K3s & industrial gateway deployments.", url: "https://www.youtube.com/results?search_query=edge+computing+fog+computing+AWS+Greengrass+IoT" }
      ]
    },
    {
      id: "iot4-ai",
      number: "03",
      title: "AI, ML & Edge Intelligence",
      level: "Advanced",
      duration: "3 Weeks · TinyML & PdM",
      topicsLine: "TinyML, Predictive Maintenance, Anomaly Detection, TensorFlow Lite",
      subtitle: "TensorFlow Lite Micro · Int8 Quantization · Predictive Maintenance · Anomaly Scoring",
      heroDescription: "Run real-time acoustic, vibration, and anomaly detection neural networks directly inside 32 KB-256 KB microcontrollers using TensorFlow Lite Micro, CMSIS-NN, and Int8 quantization.",
      stats: [
        { label: "Runtime", value: "TFLite Micro" },
        { label: "Precision", value: "Int8 Quantized" },
        { label: "Use Case", value: "Predictive Maint." },
        { label: "Inference", value: "< 15 ms On-Device" }
      ],
      chapters: [
        { num: "CHAPTER 01", title: "TinyML Pipeline & Int8 Quantization on Edge Nodes", summary: "Compress Keras neural networks 4x to fit deterministic tensor_arena Flash/SRAM budgets without malloc().", bullets: ["Use Full-Integer Int8 Post-Training Quantization exploiting Cortex-M DSP/SIMD instructions", "Eliminate heap leaks cleanly by sizing a static `uint8_t tensor_arena[]` at compile time", "Extract domain features (FFT frequency bins, MFCC spectrograms) before feeding tiny 1D/2D-CNNs"], callout: "Design Check: Always validate quantized Int8 accuracy against unseen physical test hardware." },
        { num: "CHAPTER 02", title: "Predictive Maintenance & Majority-Vote Anomaly Filtering", summary: "Detect bearing wear, pump cavitation, or grid surges early without false alarm fatigue.", bullets: ["Train unsupervised Autoencoders on healthy machine signatures when fault data is scarce", "Apply sliding-window majority voting (3 of 5 windows) before publishing cloud maintenance tickets", "Support remote OTA model weight replacement independently or via A/B app slots"], callout: "Bandwidth Win: Edge TinyML sends 50-byte alert events instead of megabytes of raw accelerometer streams!" }
      ],
      specsTitle: "Cloud ML vs Edge TinyML Trade-Offs",
      specsHeaders: ["Metric", "Cloud Inference", "Edge Gateway (Pi)", "MCU TinyML (ESP32/STM32)"],
      specsRows: [
        ["Inference Latency", "200-1000 ms", "5-25 ms", "1-15 ms"],
        ["Memory Footprint", "Gigabytes", "100+ MB", "16-120 KB static SRAM"],
        ["Privacy & Offline", "Requires raw upload", "100% Local", "100% Local, ultra-low power"]
      ],
      pitfalls: ["Forgetting feature normalization parity between Python training and C firmware", "Undersizing `kTensorArenaSize` causing runtime init failure", "Triggering alerts on single outlier frames"],
      cCode: "#include <stdio.h>\n#include <stdint.h>\nint main(void) {\n    int8_t score = 92; // Int8 quantized probability\n    printf(\"TinyML Inference: %s (Int8 Confidence: %d/127)\\n\", score > 80 ? \"ANOMALY\" : \"NORMAL\", score);\n    return 0;\n}\n",
      practicalLab: { title: "Quantized Int8 Bearing Vibration Detector", steps: ["Train tiny 1D-CNN/Autoencoder on FFT accelerometer slices in Python.", "Export Int8 `.tflite` -> C byte array via `xxd -i`.", "Implement 3-of-5 debounced anomaly alert publishing via MQTT."], verification: "Verify arena stays <= 24 KB SRAM and inference runs in <15 ms." },
      quiz: { question: "Why do TinyML engineers apply sliding-window majority voting (e.g., 3 out of 5 consecutive frames) before raising an IoT alert?", options: ["To reject single transient bumps/noise spikes and drastically reduce false maintenance alarms", "To bypass Int8 quantization", "To increase Flash memory capacity", "To disable I2C pull-up resistors"], answer: 0, explanation: "Temporal debouncing across consecutive windows ensures reliable real-world industrial alerting." },
      resources: [
        { title: "TensorFlow Lite for Microcontrollers", type: "Official ML Docs", desc: "C++ interpreter, arena sizing & CMSIS-NN hardware ops.", url: "https://www.tensorflow.org/lite/microcontrollers" },
        { title: "Edge Impulse Developer Platform", type: "TinyML Toolchain", desc: "End-to-end sensor dataset capture, DSP FFT & Int8 export.", url: "https://docs.edgeimpulse.com/docs" },
        { title: "TinyML & Predictive Maintenance Guides", type: "Video Search", desc: "Deploy anomaly models cleanly onto ESP32 and STM32.", url: "https://www.youtube.com/results?search_query=TinyML+TensorFlow+Lite+Micro+predictive+maintenance+ESP32" }
      ]
    },
    {
      id: "iot4-cloudeng",
      number: "04",
      title: "Advanced IoT Cloud Engineering",
      level: "Advanced",
      duration: "3 Weeks · Serverless Fleets",
      topicsLine: "AWS IoT Core, Azure IoT, Cloud Deployment, Serverless IoT",
      subtitle: "Kinesis / Event Hubs · Lambda Ingestion · Terraform IaC · DLQ Pipelines",
      heroDescription: "Architect high-throughput, serverless IoT backends ingesting thousands of messages per second using Infrastructure-as-Code, Kinesis/Event Hub stream buffering, DLQs, and Hot/Warm/Cold storage tiers.",
      stats: [
        { label: "IaC", value: "Terraform" },
        { label: "Streams", value: "Kinesis / EventHub" },
        { label: "Tiers", value: "Hot / Warm / Cold" },
        { label: "Ops", value: "Auto-Scale" }
      ],
      chapters: [
        { num: "CHAPTER 01", title: "High-Throughput Ingestion & Backpressure Streams", summary: "Buffer burst telemetry storms smoothly without dropping packets or throttling databases.", bullets: ["Put Kinesis / Kafka / Azure Event Hubs between MQTT Rules and write-heavy TSDBs", "Configure Dead-Letter Queues (SQS DLQ) + alarms to quarantine corrupt device schemas", "Automate full IoT topic rules, policies & Lambdas cleanly via Terraform Infrastructure-as-Code"], callout: "Scale Tip: Batch 50-100 stream events per Lambda invocation to slash serverless bills 20x." },
        { num: "CHAPTER 02", title: "Multi-Tier Storage & Cost Optimization", summary: "Balance millisecond query dashboards against petabyte-scale multi-year retention budgets.", bullets: ["Hot Tier (DynamoDB / Timestream Memory) powers live alerts and 7-day queries", "Cold Tier (S3 Parquet via Kinesis Firehose) stores years of telemetry pennies per GB", "Estimate IoT Core 5KB packet metering units upfront to prevent surprise bills"], callout: "FinOps Tip: Batch 1-minute summaries at the edge instead of publishing 1 Hz redundant rows." }
      ],
      specsTitle: "Serverless IoT Ingestion Tiers",
      specsHeaders: ["Layer", "AWS Component", "Azure Equivalent", "Key Responsibility"],
      specsRows: [
        ["Broker", "AWS IoT Core", "Azure IoT Hub", "mTLS termination & pub/sub"],
        ["Buffer Stream", "Kinesis / SQS", "Event Hubs", "Burst shock absorption & replay"],
        ["Compute", "AWS Lambda", "Azure Functions", "Enrich, validate & alert"],
        ["Archive", "S3 Parquet", "Azure Data Lake", "Cheap cold ML datasets"]
      ],
      pitfalls: ["Writing 1-by-1 unbatched rows directly from Lambda into SQL", "No Dead-Letter Queue for malformed firmware payloads", "Creating cloud consoles manually without Terraform state"],
      cCode: "#include <stdio.h>\nint main(void) {\n    int nodes = 5000, msgs_per_day = 288; // every 5 min\n    long monthly = (long)nodes * msgs_per_day * 30L;\n    printf(\"Fleet Volume: %ld msgs/month (~%ld batch Lambda runs)\\n\", monthly, monthly / 100L);\n    return 0;\n}\n",
      practicalLab: { title: "Serverless IaC IoT Ingestion Blueprint", steps: ["Author Terraform resource definitions for IoT Topic Rule + SQS DLQ + TSDB bucket.", "Simulate 500 concurrent device JSON bursts checking DLQ malformed handling.", "Verify batch firehose compaction ratios."], verification: "Zero unhandled stream failures and <500ms alert trigger latency." },
      quiz: { question: "Why do large serverless IoT architectures place Kinesis / Event Hubs between the MQTT broker and downstream databases?", options: ["To absorb massive traffic spikes smoothly, enable batch writes, and protect databases from overload", "To turn off TLS certificates", "To eliminate device IDs", "To slow down sensor ADC sampling"], answer: 0, explanation: "Decoupling ingestion streams prevents fleet reconnect storms from overwhelming storage backends." },
      resources: [
        { title: "AWS IoT Fleet & Serverless Reference", type: "Cloud Patterns", desc: "End-to-end serverless telemetry ingestion & FinOps best practices.", url: "https://docs.aws.amazon.com/iot/latest/developerguide/iot-rules.html" },
        { title: "Terraform AWS IoT Provider Docs", type: "IaC Docs", desc: "Automate Things, Policies, Rules & Jobs declaratively.", url: "https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/iot_topic_rule" },
        { title: "Serverless IoT Cloud Engineering", type: "Video Search", desc: "Kinesis, Lambda, Event Hubs & scalable fleet tutorials.", url: "https://www.youtube.com/results?search_query=AWS+IoT+Core+serverless+Kinesis+Terraform+scalable+architecture" }
      ]
    },
    {
      id: "iot4-city",
      number: "05",
      title: "Smart City & Smart Infrastructure",
      level: "Intermediate",
      duration: "2 Weeks · Urban / Agri / Grid",
      topicsLine: "Smart Traffic, Smart Grid, Smart Agriculture, Smart Environment",
      subtitle: "Smart Grids (AMI) · Traffic Preemption · Precision Agri · Air Quality Mesh",
      heroDescription: "Architect city-wide civic systems including V2I adaptive traffic corridors, Smart Grid AMI meters, solar soil-moisture irrigation networks, and municipal PM2.5 environmental monitoring.",
      stats: [
        { label: "Traffic", value: "V2I Adaptive" },
        { label: "Energy", value: "Smart Grid AMI" },
        { label: "Agri", value: "Solar Soil Mesh" },
        { label: "Env", value: "PM2.5 / Flood" }
      ],
      chapters: [
        { num: "CHAPTER 01", title: "Smart Grid AMI, Streetlights & Adaptive Traffic", summary: "Combine high-reliability power telemetry, tamper protection, and urban safety fail-safes.", bullets: ["Compute True Power (W), Apparent Power (VA) & Power Factor from mains voltage/current phase", "Coordinate LoRaWAN NEMA streetlights with pedestrian radar dimming to slash energy 55%+", "Enforce hardware fail-safe conflict monitors on all smart traffic controllers (never permit conflicting greens!)"], callout: "Public Safety Rule: Smart traffic actuators must retain deterministic hardware red-flash fallbacks." },
        { num: "CHAPTER 02", title: "Precision Agriculture & Municipal Environmental Networks", summary: "Design rugged outdoor IP67 solar nodes tracking soil moisture, river levels, and urban AQI.", bullets: ["Gate solenoid irrigation valves with local max-runtime timers + inline Hall flow verification", "Wake LoRaWAN weather/flood stations via ultrasonic level threshold interrupts immediately", "Pair automated sensor drift cross-checks across neighboring urban PM2.5 stations"], callout: "Field Ops: Conformal-coat outdoor PCBs and seal cable glands against monsoon condensation." }
      ],
      specsTitle: "Smart City Subsystems & Radio Fit",
      specsHeaders: ["Vertical", "Primary Sensors", "Preferred Radio", "Critical Fail-Safe"],
      specsRows: [
        ["Smart Traffic", "Radar / Edge Vision / Loop", "Fiber + 5G/V2I", "Hardware signal conflict monitor"],
        ["Smart Grid", "CT Clamps / Voltage / Tamper", "RF Mesh / NB-IoT", "Last-gasp outage supercap"],
        ["Smart Agri", "Capacitive Soil / Flow / Rain", "LoRaWAN Solar", "Valve timeout + rain lockout"],
        ["Air & Flood", "Laser PM2.5 / Ultrasonic", "LoRaWAN / NB-IoT", "Local flash log + flood siren"]
      ],
      pitfalls: ["Leaving outdoor enclosures unvented causing condensation shorts", "Irrigating blindly during active rainfall", "Using non-isolated mains CT sensors safely"],
      cCode: "#include <stdio.h>\nint main(void) {\n    double v_rms = 230.0, i_rms = 4.2, real_w = 880.0;\n    double va = v_rms * i_rms;\n    printf(\"Smart Meter -> VA: %.1f | W: %.1f | PF: %.2f\\n\", va, real_w, real_w / va);\n    return 0;\n}\n",
      practicalLab: { title: "Weather-Aware Smart City Lighting & Irrigation Logic", steps: ["Combine ambient lux/PIR occupancy + rain lockout + soil threshold FSM.", "Implement energy KPIs logging estimated kWh & liters saved.", "Simulate mains surge / valve stuck-open safety escalation."], verification: "Confirm emergency lockout blocks irrigation automatically during high rain alerts." },
      quiz: { question: "How does a Smart Grid AMI electricity meter manage to send an 'Outage Detected' alert AFTER mains power drops?", options: ["An onboard supercapacitor supplies enough millisecond hold-up energy to transmit a Last-Gasp radio packet", "It uses residual light from nearby buildings", "MQTT brokers guess power loss instantly in 1 ms", "Smart meters run strictly on AA batteries"], answer: 0, explanation: "Supercapacitors give meters critical hold-up time to report exact power-fail timestamps cleanly." },
      resources: [
        { title: "Open-Source Smart City Protocols (FIWARE)", type: "Smart City Docs", desc: "NGSI-LD context models for traffic, air quality, lighting & utilities.", url: "https://fiware.org/" },
        { title: "The Things Network Smart Agriculture", type: "Field Guides", desc: "Real-world LoRaWAN solar city & farming deployments.", url: "https://www.thethingsnetwork.org/docs/" },
        { title: "Smart City & Grid IoT Engineering", type: "Video Search", desc: "Traffic control, AMI smart meters & city IoT case studies.", url: "https://www.youtube.com/results?search_query=smart+city+smart+grid+smart+agriculture+IoT+architecture" }
      ]
    },
    {
      id: "iot4-sec",
      number: "06",
      title: "IoT Cybersecurity & Privacy",
      level: "Advanced",
      duration: "3 Weeks · Hardening & Pentest",
      topicsLine: "Secure Boot, TLS, Device Identity, Vulnerability Assessment",
      subtitle: "Secure Boot v2 · Hardware RoT · Cert Rotation · Binwalk Pentesting",
      heroDescription: "Audit and harden commercial IoT devices against physical flash extraction, MitM downgrades, replay attacks, and insecure firmware binaries with eFuse Secure Boot, TrustZone, and automated cert rotation.",
      stats: [
        { label: "Boot Chain", value: "Secure Boot v2" },
        { label: "Crypto", value: "ECC P-256 / AES-GCM" },
        { label: "Audit", value: "Binwalk / Pentest" },
        { label: "Compliance", value: "GDPR / CRA Ready" }
      ],
      chapters: [
        { num: "CHAPTER 01", title: "Hardware Root of Trust, Secure Boot & Flash Encryption", summary: "Bind physical hardware permanently to signed firmware so rogue binaries never execute.", bullets: ["Burn Secure Boot v2 public key digest + AES-XTS Flash key into irreversible eFuse registers", "Verify ECDSA signatures on every boot stage before jumping into main application code", "Store telemetry and health data minimizing PII exposure in edge caches (GDPR/Privacy by Design)"], callout: "Security Depth: Combine Hardware Secure Elements (ATECC608) with eFuse Secure Boot." },
        { num: "CHAPTER 02", title: "Firmware Reverse-Engineering Audits & Cert Rotation", summary: "Find vulnerabilities like a security auditor before shipping 50,000 units into customer networks.", bullets: ["Run `binwalk -Me` + `strings` to confirm zero hardcoded secrets, root shells, or legacy CVEs", "Protect wireless commands against Replay Attacks using monotonic sequence counters or nonces", "Automate cloud-initiated X.509 CSR certificate rotation weeks before expiry"], callout: "Audit Checklist: Confirm JTAG/SWD and UART root consoles are locked in production images." }
      ],
      specsTitle: "Hardware vs Network IoT Hardening",
      specsHeaders: ["Layer", "Audit Tool / Test", "Hardening Control"],
      specsRows: [
        ["Hardware / PCB", "Probe UART/JTAG pads", "Blow eFuse debug disable & cover test points"],
        ["Firmware Image", "binwalk & strings scan", "Strip symbols, encrypt Flash, sign with ECDSA"],
        ["Network / Cloud", "Wireshark / MQTT ACL probe", "TLS 1.3 mTLS, ECC certs & strict `${ThingName}` ACLs"]
      ],
      pitfalls: ["Pinning short-lived leaf TLS certs without OTA fallback", "Reusing AES-GCM IV nonces after reboot", "Shipping open telnet/debug UART ports in PVT"],
      cCode: "#include <stdio.h>\n#include <stdint.h>\nint main(void) {\n    uint32_t last_seq = 42U, rx_seq = 42U;\n    printf(\"Command Check: %s\\n\", (rx_seq > last_seq) ? \"ACCEPT\" : \"DROP_REPLAY_ATTACK\");\n    return 0;\n}\n",
      practicalLab: { title: "Firmware Vulnerability Scan & Anti-Replay Gate", steps: ["Inspect compiled binary symbols (`strings` / `nm`) verifying zero leaked keys.", "Implement monotonic replay guard dropping stale sequence commands.", "Verify automated TLS certificate expiration alert & renewal flow."], verification: "Replayed packet is logged as security anomaly and ignored deterministically." },
      quiz: { question: "Why is ECDSA (P-256) strongly preferred over RSA-2048 inside microcontroller mTLS IoT fleets?", options: ["Equivalent cryptographic strength with ~10x faster handshakes, much smaller keys/certs, and lower battery draw", "RSA is incompatible with TCP", "ECDSA requires zero Random Number Generators", "ECDSA skips certificate signatures"], answer: 0, explanation: "Compact elliptic-curve keys save scarce Flash, bandwidth, and battery milliseconds on every handshake." },
      resources: [
        { title: "ESP32 Security Guide (Boot + Flash Enc)", type: "Official Docs", desc: "Secure Boot v2, Flash Encryption & eFuse hardening steps.", url: "https://docs.espressif.com/projects/esp-idf/en/stable/esp32/security/security.html" },
        { title: "NIST Cybersecurity for IoT Program", type: "Standards", desc: "Baseline device identity, updates & data protection guidelines.", url: "https://www.nist.gov/itl/applied-cybersecurity/nist-cybersecurity-iot-program" },
        { title: "IoT Firmware Pentesting & Security", type: "Video Search", desc: "Binwalk extraction, UART probing & Secure Boot hardening.", url: "https://www.youtube.com/results?search_query=IoT+security+binwalk+firmware+analysis+secure+boot+TLS" }
      ]
    },
    {
      id: "iot4-twin",
      number: "07",
      title: "Digital Twin & IoT Simulation",
      level: "Advanced",
      duration: "2 Weeks · Live Sync",
      topicsLine: "Digital Twin Architecture, Real-Time Synchronization, Simulation",
      subtitle: "Eclipse Ditto · DTDL Models · State Reconciliation · Virtual Testbeds",
      heroDescription: "Build synchronized live Digital Twins mirroring physical assets in real time—tracking telemetry deltas, physics simulation drift, out-of-order jitter recovery, and Wokwi/QEMU virtual hardware CI.",
      stats: [
        { label: "Standard", value: "Eclipse Ditto / DTDL" },
        { label: "Sync", value: "Desired vs Reported" },
        { label: "Simulation", value: "Wokwi / Hardware CI" },
        { label: "Ops", value: "What-If Testing" }
      ],
      chapters: [
        { num: "CHAPTER 01", title: "Digital Twin Schema Modeling & Bi-Directional Sync", summary: "Represent physical pumps, robots, and HVAC zones as strongly typed digital objects with live telemetry + history.", bullets: ["Model Telemetry, Properties & Commands cleanly using DTDL (Digital Twins Definition Language) or Ditto", "Handle out-of-order WAN arrivals using monotonic edge timestamps instead of server arrival clocks", "Trigger physical actuators indirectly by mutating `desired` Twin attributes"], callout: "Sync Pattern: Always compute `delta = desired - reported` so offline nodes converge automatically." },
        { num: "CHAPTER 02", title: "Virtual IoT Simulation (Wokwi, Cooja, Eclipse Ditto)", summary: "Validate 100+ simulated nodes and disaster edge cases in CI before buying a single physical PCB.", bullets: ["Run ESP32/STM32 firmware inside Wokwi CI workflows verifying UART & MQTT protocol traces", "Feed live twin telemetry into physics/thermal simulations to catch cooling inefficiency early", "Replay production incident traces cleanly against Twin models"], callout: "CI Win: Catch race conditions and watchdog deadlocks in automated virtual hardware nightly." }
      ],
      specsTitle: "Digital Twin & IoT Simulation Stack",
      specsHeaders: ["Component", "Ecosystem Tool", "Primary Role"],
      specsRows: [
        ["Twin Engine", "Eclipse Ditto / Azure DT", "Live asset state, ACLs & graph relationships"],
        ["Modeling", "DTDL / WoT Thing Desc.", "Standardized telemetry, property & command schema"],
        ["MCU Simulator", "Wokwi / QEMU / Cooja", "Automated firmware CI without physical boards"]
      ],
      pitfalls: ["Overwriting fresher state with delayed out-of-order packets", "Treating static 3D CAD renders as Digital Twins without live bi-directional telemetry", "Ignoring network jitter during actuator feedback loops"],
      cCode: "#include <stdio.h>\nint main(void) {\n    int desired_rpm = 1800, reported_rpm = 1200;\n    int delta = desired_rpm - reported_rpm;\n    printf(\"Twin Delta: %+d RPM -> Converging actuator setpoint...\\n\", delta);\n    return 0;\n}\n",
      practicalLab: { title: "Synchronized Twin Delta Controller & Simulator", steps: ["Define JSON Twin model with `{desired_temp, reported_temp, seq_ts}`.", "Implement stale-packet rejection when `incoming_ts < current_ts`.", "Test automated convergence after simulated offline setpoint changes."], verification: "Twin converges smoothly to zero delta with stale delayed updates ignored." },
      quiz: { question: "How does a Digital Twin prevent delayed, out-of-order network packets from overwriting newer physical sensor readings?", options: ["Compare monotonic device sequence numbers / timestamps and discard updates older than stored state", "Disable Wi-Fi acknowledgments", "Delete historical databases hourly", "Always overwrite blindly on server clock"], answer: 0, explanation: "Vector/device timestamp ordering ensures eventual consistency across jittery wireless links." },
      resources: [
        { title: "Eclipse Ditto Digital Twin Framework", type: "Open-Source Docs", desc: "Device-as-a-service twins, policies & WebSocket/MQTT sync.", url: "https://eclipse.dev/ditto/" },
        { title: "Azure Digital Twins DTDL Specs", type: "Modeling Language", desc: "JSON-LD schema modeling telemetry, properties & relationships.", url: "https://learn.microsoft.com/en-us/azure/digital-twins/" },
        { title: "Wokwi ESP32 & IoT Simulation", type: "Simulator Docs", desc: "Simulate ESP32, sensors, Wi-Fi & MQTT directly in CI/browser.", url: "https://docs.wokwi.com/" }
      ]
    },
    {
      id: "iot4-scale",
      number: "08",
      title: "Large-Scale IoT System Development",
      level: "Advanced",
      duration: "2 Weeks · Fleet & Load Ops",
      topicsLine: "Device Provisioning, Fleet Management, Scalability, Load Testing",
      subtitle: "Zero-Touch DPS/JITP · Canary Fleet Rings · MQTT Load Testing · FinOps",
      heroDescription: "Scale confidently from 10 lab kits to 100,000+ deployed units with automated factory JITP provisioning, staged Canary OTA deployment rings, and distributed MQTT load benchmarking.",
      stats: [
        { label: "Onboarding", value: "Zero-Touch JITP" },
        { label: "Rollouts", value: "Canary Rings" },
        { label: "Benchmark", value: "100k Conn Test" },
        { label: "Reliability", value: "SLAs & Alerts" }
      ],
      chapters: [
        { num: "CHAPTER 01", title: "Zero-Touch Provisioning & Canary Fleet Rings", summary: "Automate fleet registration securely and protect production devices against faulty OTA builds.", bullets: ["Sign unique factory leaf certs under a Fleet Intermediate CA for Just-In-Time Provisioning", "Roll firmware through staged rings: Internal Lab (0.1%) -> Canary (2%) -> Pilot (15%) -> GA (100%)", "Configure automated abort rules halting global OTA immediately if device disconnect rates spike >3%"], callout: "Scale Principle: Never deploy an untested firmware binary simultaneously to 100% of your fleet!" },
        { num: "CHAPTER 02", title: "Distributed Load Testing & Broker Bottleneck Profiling", summary: "Stress-test connection storms, retained topic memory, and QoS 1 throughput before launch day.", bullets: ["Simulate 10k-50k simultaneous mTLS connections using Locust / emqx-bench", "Tune OS file descriptor limits (`ulimit -n`), ephemeral TCP ports & broker cluster sharding", "Verify failover behavior cleanly when one availability-zone broker node restarts"], callout: "Ops Tip: Measure p99 publish-to-ingest latency under simulated 3x peak load." }
      ],
      specsTitle: "Canary Fleet Rollout Stages",
      specsHeaders: ["Ring", "Target Scope", "Soak Time", "Auto-Abort Gate"],
      specsRows: [
        ["Ring 0 (Lab)", "Internal Test Bench", "24 hrs", "Any WDT crash / heap leak"],
        ["Ring 1 (Canary)", "1-2% Friendly Fleet", "48 hrs", "> 1% reconnect or OTA failure"],
        ["Ring 2 (GA)", "Staged Waves (50/min)", "Continuous", "> 3% disconnect anomaly"]
      ],
      pitfalls: ["Manual certificate provisioning per unit past 50 devices", "Pushing un-staged OTA globally causing fleet bricking", "Testing only 1 device locally then crashing at 10,000 connections"],
      cCode: "#include <stdio.h>\nint main(void) {\n    int total = 10000, canary = total * 2 / 100, fails = 4;\n    double pct = (fails * 100.0) / canary;\n    printf(\"Canary (2%% = %d units) Failure Rate: %.1f%% -> %s\\n\", canary, pct, pct > 1.0 ? \"HALT_OTA\" : \"PROMOTE_GA\");\n    return 0;\n}\n",
      practicalLab: { title: "MQTT Fleet Load Benchmark & Canary Gate", steps: ["Spin up local broker & run parallel Python/Node virtual devices publishing QoS 1.", "Measure memory, CPU & message drop rate at 1,000+ msg/sec.", "Implement canary abort logic halting rollout above 1% disconnect threshold."], verification: "Load harness passes 60-second burst test with zero dropped QoS 1 acknowledgments." },
      quiz: { question: "Why should large IoT fleets deploy OTA firmware updates via Canary Rings instead of updating all 50,000 devices at once?", options: ["If a subtle hardware bug exists, Canary bounds blast radius to ~1-2% and auto-halts before bricking the whole fleet", "Canary doubles device SRAM", "Canary avoids signing OTA images", "It converts HTTP into CoAP"], answer: 0, explanation: "Staged Canary rings catch real-world field edge cases safely before mass rollout." },
      resources: [
        { title: "AWS IoT Fleet Provisioning Docs", type: "Official Docs", desc: "Claim certificates, JITP templates & IoT Jobs staged rollouts.", url: "https://docs.aws.amazon.com/iot/latest/developerguide/iot-provision.html" },
        { title: "EMQX Scalable MQTT Benchmarking", type: "Load Testing", desc: "Tuning Linux sockets, clustering & millions of MQTT clients.", url: "https://www.emqx.io/docs/en/latest/" },
        { title: "Fleet Management & Canary OTA", type: "Video Search", desc: "Production fleet onboarding, monitoring & safe deployments.", url: "https://www.youtube.com/results?search_query=IoT+fleet+management+canary+OTA+provisioning+scale" }
      ]
    },
    {
      id: "iot4-robotics",
      number: "09",
      title: "Robotics & IoT Integration",
      level: "Advanced",
      duration: "2 Weeks · ROS 2 & Fusion",
      topicsLine: "IoT Robotics, Remote Control, Autonomous Monitoring, Sensor Fusion",
      subtitle: "ROS 2 Fleet Bridge · Complementary/Kalman Fusion · Teleop Safety · Autonomy",
      heroDescription: "Connect autonomous mobile robots (AMRs), inspection drones, and rovers to cloud IoT fleet managers using ROS 2, low-latency WebRTC/MQTT teleoperation, and IMU Sensor Fusion.",
      stats: [
        { label: "Middleware", value: "ROS 2 + MQTT" },
        { label: "Fusion", value: "IMU Complementary" },
        { label: "Safety", value: "Dead-Man Timer" },
        { label: "Control", value: "Teleop + Nav" }
      ],
      chapters: [
        { num: "CHAPTER 01", title: "Sensor Fusion (Gyro + Accel) & Odometry Estimation", summary: "Combine high-frequency gyroscope rates with drift-free accelerometer vectors cleanly.", bullets: ["Apply Complementary Filter (`angle = 0.98*(angle + gyro*dt) + 0.02*accel_angle`) for smooth real-time tilt", "Combine wheel encoders + IMU via Extended Kalman Filter (EKF) eliminating slip errors", "Sample IMUs synchronously over SPI/DMA rather than slow blocking I2C loops"], callout: "Safety Crucial: Always enforce a 300ms 'Dead-Man Switch' stopping robot motors if teleop heartbeat stops!" },
        { num: "CHAPTER 02", title: "Bridging ROS 2 Autonomous Robots to Cloud IoT", summary: "Keep local navigation loops inside ROS 2 DDS while streaming compact fleet health to cloud dashboards.", bullets: ["Never route high-rate Lidar/camera scans blindly over WAN MQTT—keep perception 100% onboard", "Bridge compressed battery, pose `(x, y, yaw)` & mission status cleanly to AWS/ThingsBoard", "Handle remote E-Stop & mission waypoint overrides with idempotent sequence checks"], callout: "Architecture Rule: Onboard obstacle avoidance (Lidar/Ultrasonic) ALWAYS overrides remote cloud velocity!" }
      ],
      specsTitle: "Connected Robotics Control & Telemetry Split",
      specsHeaders: ["Stream", "Bus / Protocol", "Rate", "Priority"],
      specsRows: [
        ["Motor PID & Safety Stop", "CAN / MCU Hardware Timer", "1000 Hz", "Hard Real-Time / Local"],
        ["Lidar / EKF Odometry", "ROS 2 DDS (Local Ethernet)", "20-50 Hz", "Onboard Autonomy"],
        ["Fleet Pose & Battery", "TLS MQTT / Zenoh Bridge", "1 Hz", "Cloud Fleet Manager"]
      ],
      pitfalls: ["No dead-man timeout causing runaway robots when Wi-Fi drops during teleop", "Letting cloud latency delay obstacle braking", "Integrating raw gyroscope without drift correction"],
      cCode: "#include <stdio.h>\nint main(void) {\n    double angle = 10.0, gyro_rate = 5.0, dt = 0.02, accel_ang = 12.0;\n    angle = 0.98 * (angle + gyro_rate * dt) + 0.02 * accel_ang;\n    printf(\"Fused Complementary Tilt Angle: %.3f deg\\n\", angle);\n    return 0;\n}\n",
      practicalLab: { title: "Robot Dead-Man Teleop & Complementary IMU Node", steps: ["Implement complementary filter fusing gyro + accelerometer at 50 Hz.", "Add a 300ms command-watchdog dropping PWM speed to 0 on lost MQTT/UDP packets.", "Publish compact 1 Hz JSON robot pose `{x, y, bat_v, mode}` to cloud dashboard."], verification: "Cut simulated Wi-Fi stream mid-drive and verify motors halt cleanly within 300 ms." },
      quiz: { question: "What MUST happen automatically if a cloud teleoperated IoT robot loses its heartbeat command packet for >300 ms?", options: ["A local hardware/firmware dead-man watchdog stops all drive motors immediately", "The robot accelerates blindly until reconnection", "The gyroscope shuts down permanently", "It broadcasts its private TLS key over UDP"], answer: 0, explanation: "Local dead-man fail-safes guarantee physical safety regardless of wireless dropouts." },
      resources: [
        { title: "ROS 2 Documentation (QoS & Bridges)", type: "Robotics Docs", desc: "DDS Quality of Service profiles, Nav2 & micro-ROS for MCUs.", url: "https://docs.ros.org/" },
        { title: "micro-ROS Embedded Framework", type: "MCU Robotics", desc: "Run ROS 2 nodes directly inside STM32 / ESP32 FreeRTOS firmware.", url: "https://micro.ros.org/" },
        { title: "IoT Robotics & Sensor Fusion Guides", type: "Video Search", desc: "Complementary/Kalman filters, ROS 2 & ESP32 rover teleop.", url: "https://www.youtube.com/results?search_query=ROS2+ESP32+IoT+robotics+sensor+fusion+MQTT" }
      ]
    },
    {
      id: "iot4-prod",
      number: "10",
      title: "IoT Product Development & Deployment",
      level: "Intermediate",
      duration: "2 Weeks · EVT to PVT Ship",
      topicsLine: "System Integration, Prototype Development, Testing, Deployment, Documentation",
      subtitle: "BOM Optimization · Enclosure RF Tuning · Automated QA · Fleet Docs",
      heroDescription: "Take an IoT invention smoothly from messy breadboard prototype to certified, manufacturable product across EVT, DVT, PVT test fixtures, RF enclosure checks, and customer onboarding docs.",
      stats: [
        { label: "Lifecycle", value: "EVT -> DVT -> PVT" },
        { label: "QA", value: "Pogo-Pin Rig" },
        { label: "Compliance", value: "FCC / CE / RoHS" },
        { label: "Ship", value: "Docs & BOM" }
      ],
      chapters: [
        { num: "CHAPTER 01", title: "EVT -> DVT -> PVT & Automated Factory Test Fixtures", summary: "Replace fragile jumper wires with manufacturable enclosures, RF clearance, and 15-second factory QA.", bullets: ["EVT proves core schematic & Wi-Fi/LoRa range; DVT tests environmental drops, thermals & RF inside final plastic!", "Build a Python + PySerial pogo-pin test jig auto-flashing firmware, burning cert UIDs & testing ADCs", "Keep BOM components dual-sourced avoiding single-vendor stockout delays"], callout: "RF Warning: Carbon-filled black plastics or metallic paint attenuate 2.4 GHz Wi-Fi/BLE severely—re-test RSSI inside final enclosures!" },
        { num: "CHAPTER 02", title: "Production Documentation, Field Support & Handover", summary: "Create unmistakable engineering & end-user guides that slash support tickets.", bullets: ["Document exact voltage limits, LED blink error codes & factory-reset button sequences", "Version schematics, Gerber zip releases, firmware Semantic Versions & API schemas cleanly in Git", "Verify non-technical BLE onboarding works cleanly within 60 seconds out of the box"], callout: "Portfolio Rule: Publish clean wiring diagrams, real power/latency measurements & failure-mode tests." }
      ],
      specsTitle: "IoT Hardware Launch Readiness Checklist",
      specsHeaders: ["Phase", "Deliverable", "Pass Criterion"],
      specsRows: [
        ["EVT", "First Custom PCB + Firmware", "Power rails clean, sensors & radio communicate"],
        ["DVT", "Final Enclosure + Pre-EMC", "RSSI, thermal, brownout & rain/IP tests pass"],
        ["PVT", "Factory Pogo Jig + Cert Provisioning", "100% pilot batch passes automated <20s QC"]
      ],
      pitfalls: ["Testing Wi-Fi range only on open desk without the metal/plastic case", "Shipping with no LED error codes or physical factory reset path", "Single-sourcing obscure chips during PCB design"],
      cCode: "#include <stdio.h>\nint main(void) {\n    int vcc_mv = 3310, rssi = -54;\n    int pass = (vcc_mv >= 3200 && vcc_mv <= 3400 && rssi > -70);\n    printf(\"PVT Factory QC Test: %s (3V3=%dmV, RSSI=%ddBm)\\n\", pass ? \"PASS\" : \"FAIL\", vcc_mv, rssi);\n    return 0;\n}\n",
      practicalLab: { title: "Complete Product BOM, Test Jig Spec & Onboarding Guide", steps: ["Author a complete BOM with part numbers, power budget & enclosure constraints.", "Write a factory self-test CLI returning JSON pass/fail across ADC, I2C, Flash & Wi-Fi RSSI.", "Document LED status codes and 3-step customer BLE Wi-Fi setup."], verification: "Automated QA pass criteria validate hardware health in <15 seconds." },
      quiz: { question: "Why must wireless IoT devices be re-tested for RSSI and range inside their FINAL enclosure during DVT?", options: ["Plastics, carbon additives, batteries, and metal screws detune PCB antennas and block RF signals", "Enclosures double flash memory clock rates", "HTTP automatically turns into MQTT inside plastic", "Enclosures bypass Secure Boot keys"], answer: 0, explanation: "Nearby dielectrics and conductors shift antenna resonance, requiring matching network tuning during DVT." },
      resources: [
        { title: "Memfault Field Deployment & Bring-Up", type: "Engineering Blog", desc: "EVT/DVT/PVT hardware bring-up, OTA QA & fleet telemetry metrics.", url: "https://interrupt.memfault.com/" },
        { title: "FCC / CE Wireless Certification Basics", type: "Compliance Guide", desc: "Pre-certified RF modules vs custom chip-down certification costs.", url: "https://www.ti.com/lit/an/swra640/swra640.pdf" },
        { title: "IoT Hardware Product Launch Guides", type: "Video Search", desc: "From breadboard prototype to PCB enclosure & manufacturing.", url: "https://www.youtube.com/results?search_query=IoT+product+development+EVT+DVT+PVT+manufacturing+testing" }
      ]
    }
  ],

  projects3rd: [
    { id: "iot3-p1", level: "Intermediate", title: "ESP32 FreeRTOS Multi-Sensor MQTT + TLS Gateway", summary: "Sample DHT22/BME280 + ADC sensors on Core 1, buffer during Wi-Fi drops in LittleFS, and publish authenticated MQTT JSON on Core 0.", stack: ["ESP32", "MQTT TLS", "FreeRTOS", "LittleFS"], repoUrl: "https://github.com/espressif/esp-idf", docUrl: "https://docs.espressif.com/projects/esp-idf/en/stable/esp32/" },
    { id: "iot3-p2", level: "Intermediate", title: "AWS IoT Core Device Shadow Smart Irrigation System", summary: "Schedule-aware ESP32 controller syncing soil moisture, rain sensor lockout & valve runtime watchdogs cleanly with AWS Device Shadows.", stack: ["AWS IoT Core", "Device Shadow", "Relay Watchdog", "MQTT"], repoUrl: "https://github.com/aws/aws-iot-device-sdk-embedded-C", docUrl: "https://docs.aws.amazon.com/iot/latest/developerguide/what-is-aws-iot.html" },
    { id: "iot3-p3", level: "Intermediate", title: "LoRaWAN Solar Air-Quality & Weather Telemetry Node", summary: "Ultra-low-power deep-sleep LoRaWAN OTAA station transmitting compressed CBOR temperature, pressure & PM2.5 frames every 15 minutes.", stack: ["LoRaWAN OTAA", "Deep Sleep", "CBOR", "Solar"], repoUrl: "https://github.com/Lora-net/LoRaMac-node", docUrl: "https://lora-developers.semtech.com/" },
    { id: "iot3-p4", level: "Intermediate", title: "Mosquitto + Telegraf + InfluxDB + Grafana Smart Lab", summary: "Self-hosted edge analytics pipeline ingesting live room sensors with continuous downsampling rollups and hysteresis threshold alerts.", stack: ["Mosquitto", "InfluxDB", "Grafana", "Telegraf"], repoUrl: "https://github.com/eclipse/mosquitto", docUrl: "https://grafana.com/docs/" },
    { id: "iot3-p5", level: "Intermediate", title: "MicroPython BLE + Wi-Fi Smart Energy Plug (PZEM-004T)", summary: "Monitor AC RMS Voltage, Current, Watts & Power Factor in MicroPython with instant relay overload cutoff and WebSocket UI.", stack: ["MicroPython", "PZEM-004T", "BLE GATT", "Energy"], repoUrl: "https://github.com/micropython/micropython", docUrl: "https://docs.micropython.org/en/latest/esp32/quickref.html" },
    { id: "iot3-p6", level: "Intermediate", title: "ESP32 Signed Dual-Partition OTA Firmware Updater", summary: "Production-style A/B partition OTA updater checking SHA-256 hashes and triggering safe automatic rollback on failed boot check.", stack: ["ESP-OTA", "A/B Slots", "Rollback", "HTTPS"], repoUrl: "https://github.com/espressif/esp-idf", docUrl: "https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-reference/system/ota.html" },
    { id: "iot3-p7", level: "Intermediate", title: "ThingsBoard Visual Rule Engine Smart Cold-Chain Monitor", summary: "Track vaccine/food freezer temps over Wi-Fi/MQTT with ThingsBoard alarm chains, SMS webhooks & interactive telemetry widgets.", stack: ["ThingsBoard", "Rule Chains", "MQTT", "Cold-Chain"], repoUrl: "https://github.com/thingsboard/thingsboard", docUrl: "https://thingsboard.io/docs/" },
    { id: "iot3-p8", level: "Intermediate", title: "Ultrasonic + Servo Smart Parking & Automated Boom Barrier", summary: "Non-blocking multi-bay parking occupancy tracker publishing live spot availability to cloud REST APIs with local fail-safe gates.", stack: ["HC-SR04", "Servo PWM", "REST API", "Smart Parking"], repoUrl: "https://github.com/arduino-libraries", docUrl: "https://docs.arduino.cc/learn/" }
  ],

  projects4th: [
    { id: "iot4-p1", level: "Industry Capstone", title: "Industry 4.0 Modbus-RS485 to OPC UA & AWS IoT Edge Bridge", summary: "Galvanically isolated industrial gateway polling shop-floor PLCs, computing live OEE KPIs locally, and bridging securely to cloud historians.", stack: ["OPC UA", "Modbus RTU", "Greengrass", "OEE"], repoUrl: "https://github.com/open62541/open62541", docUrl: "https://opcfoundation.org/about/opc-technologies/opc-ua/" },
    { id: "iot4-p2", level: "Industry Capstone", title: "TinyML Predictive Motor Bearing Maintenance Node (TFLM)", summary: "Run Int8 quantized FFT vibration anomaly inference directly on ESP32/STM32 emitting instant MQTT alerts with 90% bandwidth savings.", stack: ["TensorFlow Lite Micro", "Int8 FFT", "Anomaly ML", "MQTT"], repoUrl: "https://github.com/tensorflow/tflite-micro", docUrl: "https://www.tensorflow.org/lite/microcontrollers" },
    { id: "iot4-p3", level: "Industry Capstone", title: "Eclipse Ditto Bi-Directional Digital Twin Fleet Platform", summary: "Real-time virtual twin engine reconciling desired vs reported states, rejecting stale jitter frames & syncing simulated hardware CI.", stack: ["Eclipse Ditto", "Digital Twin", "DTDL", "Wokwi CI"], repoUrl: "https://github.com/eclipse-ditto/ditto", docUrl: "https://eclipse.dev/ditto/" },
    { id: "iot4-p4", level: "Industry Capstone", title: "ROS 2 Autonomous Inspection Rover + Cloud IoT Fleet Ops", summary: "Micro-ROS + IMU Complementary Fusion + 300ms dead-man safety watchdog streaming 1 Hz pose/battery to a central ThingsBoard fleet map.", stack: ["ROS 2", "micro-ROS", "Sensor Fusion", "Dead-Man Safety"], repoUrl: "https://github.com/micro-ROS/micro_ros_esp_idf_component", docUrl: "https://micro.ros.org/" },
    { id: "iot4-p5", level: "Industry Capstone", title: "Zero-Touch Provisioning & Canary A/B OTA Fleet Manager (Terraform)", summary: "Full IaC AWS IoT Core pipeline with JITP X.509 onboarding, Kinesis streaming, SQS DLQ & automated <1%-abort Canary OTA rings.", stack: ["Terraform", "AWS JITP", "Kinesis", "Canary OTA"], repoUrl: "https://github.com/aws-samples", docUrl: "https://docs.aws.amazon.com/iot/latest/developerguide/iot-provision.html" },
    { id: "iot4-p6", level: "Industry Capstone", title: "Secure Boot v2 + Flash-Encrypted Smart EV Charger Node (OCPP/MQTT)", summary: "Hardened ESP32-S3 charger controller enforcing eFuse Secure Boot, AES-XTS Flash encryption, relay contact welding check & billing logs.", stack: ["Secure Boot v2", "AES-XTS", "OCPP / MQTT", "EV Charger"], repoUrl: "https://github.com/espressif/esp-idf", docUrl: "https://docs.espressif.com/projects/esp-idf/en/stable/esp32/security/security.html" },
    { id: "iot4-p7", level: "Industry Capstone", title: "Smart Grid AMI Load Disaggregation & Last-Gasp Outage Meter", summary: "CT-clamp True Power / PF analyzer detecting inductive motor faults with supercapacitor outage alert burst over MQTT/NB-IoT.", stack: ["Smart Grid AMI", "Power Factor", "Supercap", "NB-IoT"], repoUrl: "https://github.com/openenergymonitor/EmonLib", docUrl: "https://learn.microsoft.com/en-us/azure/iot-hub/" },
    { id: "iot4-p8", level: "Industry Capstone", title: "Smart City V2I Emergency Preemption & Air-Quality Corridor", summary: "Multi-node LoRaWAN air/noise mesh + hardware-interlocked traffic priority simulator optimizing emergency response times.", stack: ["V2I Corridor", "LoRaWAN", "Safety Interlock", "Smart City"], repoUrl: "https://github.com/TheThingsNetwork", docUrl: "https://www.thethingsnetwork.org/docs/" },
    { id: "iot4-p9", level: "Industry Capstone", title: "100-Wearable Hospital BLE Mesh Gateway with Clinical Alerts", summary: "Multi-gateway ESP32 BLE scanner forwarding deduplicated SpO2/Heart-Rate packets with store-and-forward offline nurse alarms.", stack: ["BLE GATT", "Edge Deduplication", "Offline Alert", "MedTech"], repoUrl: "https://github.com/espressif/esp-idf", docUrl: "https://www.bluetooth.com/specifications/specs/" },
    { id: "iot4-p10", level: "Industry Capstone", title: "Thread / Matter Native IPv6 Smart Home Border Router", summary: "Self-healing IEEE 802.15.4 Thread mesh network exposing local lighting & thermostat controls cleanly across mobile Matter ecosystems.", stack: ["Thread IPv6", "Matter", "802.15.4", "Border Router"], repoUrl: "https://github.com/project-chip/connectedhomeip", docUrl: "https://openthread.io/" },
    { id: "iot4-p11", level: "Industry Capstone", title: "Dockerized Multi-Tenant MQTT Load Testing & Chaos Harness", summary: "Distributed benchmark simulating 25,000 virtual TLS IoT nodes, sudden reconnect storms & p99 broker latency dashboards.", stack: ["MQTT Load Test", "Docker Swarm", "p99 Latency", "Chaos"], repoUrl: "https://github.com/emqx/emqtt-bench", docUrl: "https://www.emqx.io/docs/en/latest/" },
    { id: "iot4-p12", level: "Industry Capstone", title: "Automated Pogo-Pin PVT Factory QC Jig & Onboarding App", summary: "Complete hardware bring-up fixture auto-flashing firmware, burning X.509 certs, testing rails/RSSI in 12s, and exporting QC logs.", stack: ["PySerial QC", "EVT/DVT/PVT", "BLE Onboarding", "Docs"], repoUrl: "https://github.com/espressif/esptool", docUrl: "https://interrupt.memfault.com/" }
  ],

  internships3rd: [
    { id: "ii3-1", company: "Espressif Systems", role: "IoT Firmware & ESP-IDF Intern", track: "MCU / Wi-Fi / BLE", focus: "ESP32 Wi-Fi/BLE sample applications, Matter smart-home demos & C SDK validation.", tags: ["ESP32", "ESP-IDF", "BLE/Wi-Fi"], applyUrl: "https://www.espressif.com/en/company/careers" },
    { id: "ii3-2", company: "Bosch India (RBEI)", role: "Connected Products & IoT Intern", track: "Smart Systems", focus: "Sensor telemetry prototyping, MQTT cloud bridges & embedded diagnostics.", tags: ["MQTT", "Sensors", "Embedded C"], applyUrl: "https://www.bosch.in/careers/students-and-graduates/" },
    { id: "ii3-3", company: "Siemens Digital Industries", role: "Industrial IoT & Edge Intern", track: "Industry 4.0", focus: "MindSphere/Industrial Edge dashboards, Modbus/OPC UA gateway telemetry scripts.", tags: ["IIoT", "OPC UA", "Python"], applyUrl: "https://jobs.siemens.com/careers" },
    { id: "ii3-4", company: "Honeywell Technology", role: "Smart Building Automation Intern", track: "Control & Cloud", focus: "HVAC sensor telemetry, BACnet/Modbus gateways & Azure IoT telemetry checks.", tags: ["Azure IoT", "Automation", "PID"], applyUrl: "https://careers.honeywell.com/us/en/students-and-graduates" },
    { id: "ii3-5", company: "Cisco Systems", role: "IoT Networking & Edge Intern", track: "LoRa / Gateways", focus: "Industrial routers, LoRaWAN/MQTT ingestion testing & Python network tools.", tags: ["Networking", "MQTT/CoAP", "Linux"], applyUrl: "https://jobs.cisco.com/jobs/Home" },
    { id: "ii3-6", company: "Schneider Electric", role: "Smart Grid & Energy IoT Intern", track: "Energy Tech", focus: "EcoStruxure power metering prototypes, RS-485 testing & cloud visualization.", tags: ["Smart Grid", "Modbus", "Grafana"], applyUrl: "https://www.se.com/ww/en/about-us/careers/students-and-graduates/" }
  ],

  internships4th: [
    { id: "ii4-1", company: "Cisco IoT / Edge", role: "IoT Systems Software Engineer (FTE/Intern)", track: "Industrial Networking", focus: "Large-scale IoT gateway software, edge security, TLS & Linux container ops.", tags: ["Edge Linux", "TLS/mTLS", "Python/C"], applyUrl: "https://jobs.cisco.com/" },
    { id: "ii4-2", company: "Siemens", role: "Industrial IoT Edge & Digital Twin Eng", track: "Industry 4.0", focus: "OPC UA factory bridges, predictive maintenance ML & edge gateway deployments.", tags: ["OPC UA", "Edge AI", "Digital Twin"], applyUrl: "https://jobs.siemens.com/" },
    { id: "ii4-3", company: "Honeywell", role: "Connected Cloud & Firmware Engineer", track: "Smart Infrastructure", focus: "Safe building/aviation telemetry, Azure IoT Hub Twins & secure OTA systems.", tags: ["Azure IoT", "Secure OTA", "C++"], applyUrl: "https://careers.honeywell.com/" },
    { id: "ii4-4", company: "Bosch Global Software", role: "Connected IoT & Matter Firmware Eng", track: "Consumer & Auto IoT", focus: "BLE/Matter/Thread connected devices, ESP32/STM32 low-power & cloud rules.", tags: ["Matter", "BLE", "FreeRTOS"], applyUrl: "https://www.bosch.in/careers/" },
    { id: "ii4-5", company: "Amazon AWS IoT", role: "Embedded / Cloud Support Engineer (IoT)", track: "Cloud IoT", focus: "AWS IoT Core mTLS architectures, Greengrass edge fleets & serverless streams.", tags: ["AWS IoT Core", "Greengrass", "Terraform"], applyUrl: "https://www.amazon.jobs/" },
    { id: "ii4-6", company: "Schneider Electric", role: "R&D Smart Energy & Firmware Eng", track: "Smart Grid", focus: "AMI smart meters, cybersecurity IEC 62443 & edge analytics.", tags: ["Smart Grid", "Modbus", "Cybersecurity"], applyUrl: "https://www.se.com/ww/en/about-us/careers/" },
    { id: "ii4-7", company: "GE Vernova", role: "Grid Edge & Predix IoT Engineer", track: "Energy & Wind", focus: "Substation telemetry, edge fault analytics & industrial TSDB pipelines.", tags: ["IIoT", "Time-Series", "OPC UA"], applyUrl: "https://careers.gevernova.com/" },
    { id: "ii4-8", company: "Qualcomm", role: "IoT Wi-Fi / BLE / Edge AI Engineer", track: "Silicon & Edge", focus: "Connected camera/wearable SoCs, TinyML acceleration & Matter/Wi-Fi 6.", tags: ["Wi-Fi 6", "TinyML", "Embedded C"], applyUrl: "https://careers.qualcomm.com/" }
  ],

  referrals4th: [
    { id: "ir-1", company: "Cisco Systems", tier: "Enterprise Networking", role: "Software Engineer - IoT Gateways", stack: ["Linux Edge", "MQTT/CoAP", "Security"], tip: "Know TCP/TLS handshakes, CoAP vs MQTT, Linux sockets & container edge gateways.", portalUrl: "https://jobs.cisco.com/" },
    { id: "ir-2", company: "Siemens", tier: "Industry 4.0 Leader", role: "IIoT / Digital Twin Developer", stack: ["OPC UA", "Modbus", "Docker/Influx"], tip: "Highlight OPC UA modeling, Purdue OT/IT security & real-time OEE edge pipelines.", portalUrl: "https://jobs.siemens.com/" },
    { id: "ir-3", company: "Honeywell", tier: "Smart Infrastructure", role: "Connected Firmware / Cloud Eng", stack: ["Azure IoT", "Secure OTA", "C/Python"], tip: "Prepare Device Twin sync, flyback relay safety, A/B rollback & TLS pinning trade-offs.", portalUrl: "https://careers.honeywell.com/" },
    { id: "ir-4", company: "Bosch Global Software", tier: "Connected Mobility & IoT", role: "Embedded IoT / Matter Engineer", stack: ["ESP32/STM32", "BLE/Thread", "TinyML"], tip: "Be ready to explain ADC1/Wi-Fi conflicts, BLE GATT & Int8 TFLM anomaly detection.", portalUrl: "https://www.bosch.in/careers/" },
    { id: "ir-5", company: "Amazon AWS IoT", tier: "Hyperscaler Cloud IoT", role: "Cloud / IoT Solutions Engineer", stack: ["AWS IoT Core", "Greengrass", "Lambda"], tip: "Master mTLS policy `${ThingName}`, JITP provisioning, Kinesis batching & Canary Jobs.", portalUrl: "https://www.amazon.jobs/" },
    { id: "ir-6", company: "Schneider Electric", tier: "Smart Energy & Grid", role: "Embedded Power & IIoT Engineer", stack: ["Smart Grid", "RS-485", "IEC 62443"], tip: "Showcase power-factor math, RS-485 DE timing & supercapacitor outage last-gasp.", portalUrl: "https://www.se.com/ww/en/about-us/careers/" },
    { id: "ir-7", company: "GE Vernova", tier: "Industrial Grid Tech", role: "Grid Automation & Edge Engineer", stack: ["OPC UA", "InfluxDB", "Predictive ML"], tip: "Demonstrate vibration/current anomaly pipelines & offline store-and-forward resiliency.", portalUrl: "https://careers.gevernova.com/" },
    { id: "ir-8", company: "PTC (ThingWorx)", tier: "IIoT Platform Leader", role: "IoT Application & Twin Engineer", stack: ["Digital Twin", "REST/MQTT", "Grafana"], tip: "Discuss DTDL/Twin modeling, out-of-order timestamp handling & fleet scalability.", portalUrl: "https://www.ptc.com/en/about/careers" },
    { id: "ir-9", company: "Qualcomm", tier: "IoT Silicon Giant", role: "Connected SoC Firmware Eng", stack: ["Wi-Fi 6 TWT", "BLE 5", "Embedded C"], tip: "Explain FreeRTOS core pinning, IRAM_ATTR, heap safety & low-power RF sleep.", portalUrl: "https://careers.qualcomm.com/" },
    { id: "ir-10", company: "Ather Energy / Ola Electric", tier: "Connected EV IoT", role: "Connected Vehicle Telemetry Eng", stack: ["CAN -> MQTT", "Signed OTA", "TSDB"], tip: "Show CAN-to-cloud ring buffering, dead-man safety watchdogs & cellular CBOR.", portalUrl: "https://www.atherenergy.com/careers" }
  ]
};
