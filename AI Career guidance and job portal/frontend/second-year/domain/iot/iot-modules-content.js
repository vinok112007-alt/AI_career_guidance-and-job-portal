/* =========================================================
   DEEP CURRICULUM CONTENT FOR ALL 5 IoT COURSE MODULES
   Includes Chapters, Spec Tables, Failure Modes, Live C Labs,
   Hands-On Practical Labs, Quizzes & Verified Online Resources
   ========================================================= */

window.IOT_MODULES_CONTENT = {
    "embedded-systems": {
        id: "embedded-systems",
        number: "01",
        title: "Embedded Systems",
        subtitle: "C / C++ Microcontrollers · Registers, Memory & FreeRTOS",
        level: "Beginner",
        duration: "4 Weeks · 25 C Labs",
        heroDescription: "Master bare-metal and RTOS firmware engineering in Embedded C11. Understand fixed-width integers, peripheral register bit manipulation, interrupt-safe volatile flags, ring buffers, and deterministic FreeRTOS task architectures for ESP32, STM32, and AVR MCUs.",
        stats: [
            { label: "Core Chapters", value: "6 Deep Guides" },
            { label: "Practice Target", value: "25+ C Labs" },
            { label: "Target MCUs", value: "ESP32 / STM32 / AVR" },
            { label: "Standard", value: "ANSI C11 / ESP-IDF" }
        ],
        chapters: [
            {
                num: "CHAPTER 01",
                title: "Microcontroller Memory Map & Fixed-Width Types",
                summary: "Embedded CPUs address Flash (program code & const lookup tables), SRAM (stack, heap, static globals), and Memory-Mapped I/O (MMIO peripheral registers). Mixing unportable int sizes across 8-bit AVR and 32-bit ARM/Xtensa causes subtle overflow bugs.",
                bullets: [
                    "Always include <stdint.h> and use uint8_t, uint16_t, uint32_t, int32_t for hardware frames and protocol headers",
                    "Keep large constant arrays (fonts, calibration tables) in Flash using const instead of wasting limited SRAM",
                    "Avoid unbounded malloc()/free() inside control loops on microcontrollers; prefer static ring buffers to eliminate heap fragmentation",
                    "Understand little-endian vs big-endian byte order when unpacking 16/32-bit sensor registers over I2C/SPI"
                ],
                callout: "Engineering Rule: Never assume sizeof(int) == 4 on every MCU. AVR Arduino uses 16-bit int, whereas ESP32 and STM32 use 32-bit int."
            },
            {
                num: "CHAPTER 02",
                title: "Bitwise Register Manipulation & GPIO Control",
                summary: "Microcontroller peripherals are controlled by reading and writing individual bits inside 32-bit hardware registers without disturbing neighboring configuration bits.",
                bullets: [
                    "Set bit k: reg |= (1U << k) — switches pin or interrupt enable bit ON",
                    "Clear bit k: reg &= ~(1U << k) — switches bit OFF cleanly",
                    "Toggle bit k: reg ^= (1U << k) — flips an LED or heartbeat status pin",
                    "Check bit k: (reg >> k) & 1U — tests hardware status flags like TX_EMPTY or DATA_READY",
                    "Extract multi-bit fields with a shifted mask: (reg >> pos) & 0x0FU"
                ],
                callout: "Safety Tip: Always shift an unsigned literal (1U << 31), never signed (1 << 31), to avoid undefined behavior in C11."
            },
            {
                num: "CHAPTER 03",
                title: "The volatile Qualifier, Interrupts (ISR) & Debouncing",
                summary: "Hardware interrupts react within microseconds to button presses, timer ticks, or UART RX bytes. Variables shared between an ISR and main() require volatile and minimal ISR execution time.",
                bullets: [
                    "volatile tells the compiler the variable can change outside normal program flow (e.g. ISR or DMA), disabling unsafe register caching",
                    "Keep ISRs short: set a volatile flag or push a byte to a ring buffer; run heavy printf/Wi-Fi logic inside the main loop or RTOS task",
                    "Use IRAM_ATTR on ESP32 ISR functions so they execute cleanly even while Flash cache is busy",
                    "Debounce mechanical switches (10–30 ms hold time) using state tracking rather than delay() inside an ISR"
                ],
                callout: "Interview Fact: volatile does NOT make multi-byte reads/writes atomic on an 8-bit MCU—disable interrupts briefly or use atomic primitives when copying 16/32-bit shared counters."
            },
            {
                num: "CHAPTER 04",
                title: "Timers, PWM & Non-Blocking Scheduling",
                summary: "Blocking delay(1000) freezes sensor sampling, serial parsing, and Wi-Fi keepalives. Real firmware uses hardware timer ticks and elapsed-time comparisons.",
                bullets: [
                    "Non-blocking periodic trigger: if ((uint32_t)(now_ms - last_ms) >= period_ms) works cleanly even across 32-bit timer rollover",
                    "PWM (Pulse Width Modulation) varies duty cycle (0–100%) at fixed frequency (e.g. 50 Hz servo, 20 kHz quiet motor drive)",
                    "Use hardware LEDC / Timer PWM channels on ESP32 instead of software bit-banging for jitter-free output",
                    "Arm a hardware Watchdog Timer (WDT) so a hung peripheral bus automatically resets the device safely"
                ],
                callout: "Wraparound Math: Unsigned subtraction (now_ms - last_ms) automatically handles uint32_t millis() rollover every 49.7 days!"
            },
            {
                num: "CHAPTER 05",
                title: "Pointers, Structs & Ring Buffers for Serial Telemetry",
                summary: "Sensor packets arrive asynchronously byte-by-byte over UART or SPI. Circular FIFO ring buffers prevent packet loss cleanly with O(1) push and pop operations.",
                bullets: [
                    "Write to buf[head] and advance head = (head + 1) % CAP; read from tail = (tail + 1) % CAP",
                    "Distinguish full vs empty cleanly using a count field or power-of-two capacity masking (& (CAP - 1))",
                    "Use bounded string helpers (snprintf, safe_copy) so corrupted UART frames never cause stack buffer overflows",
                    "Pass structs by const pointer (const SensorPacket *pkt) to save stack memory and copy cycles"
                ],
                callout: "Power-of-Two Trick: When ring buffer size is 64 or 256, (idx + 1) & (CAP - 1) compiles to a fast bitwise AND instead of integer division."
            },
            {
                num: "CHAPTER 06",
                title: "FreeRTOS Tasks, Queues & ESP-IDF Architecture",
                summary: "ESP32 ships with dual Xtensa/RISC-V cores running FreeRTOS natively inside ESP-IDF, letting networking run independently from deterministic sensor sampling.",
                bullets: [
                    "Create dedicated tasks with xTaskCreatePinnedToCore() for sensor acquisition vs MQTT telemetry publishing",
                    "Pass sensor readings safely between tasks via xQueueSend() / xQueueReceive() instead of unprotected globals",
                    "Protect shared I2C/SPI bus peripherals using a FreeRTOS Mutex (xSemaphoreCreateMutex)",
                    "Monitor stack high-water marks (uxTaskGetStackHighWaterMark) to size task stacks reliably"
                ],
                callout: "ESP-IDF Golden Rule: Never hold an I2C mutex while blocking on a slow HTTP/Wi-Fi retry—copy telemetry into a queue first."
            }
        ],
        tableTitle: "Embedded C Bitwise & Hardware Type Reference",
        tableHeaders: ["Operation / Type", "C Expression / Header", "Bit Width / Effect", "Typical Firmware Use"],
        tableRows: [
            ["uint8_t / uint32_t", "#include <stdint.h>", "Exact 8-bit / 32-bit unsigned", "Register values, byte buffers, packet frames"],
            ["Set Bit K", "reg |= (1U << k);", "Forces bit k to 1", "Enable GPIO output or peripheral clock"],
            ["Clear Bit K", "reg &= ~(1U << k);", "Forces bit k to 0", "Clear interrupt pending flag or LED off"],
            ["Toggle Bit K", "reg ^= (1U << k);", "Inverts bit k (0↔1)", "Heartbeat status LED blink"],
            ["Read Bit K", "(reg >> k) & 1U", "Returns 0 or 1", "Poll button input or FIFO ready status"],
            ["volatile uint8_t", "volatile uint8_t flag;", "Disables compiler register caching", "Shared flag updated inside an ISR"]
        ],
        pitfalls: [
            { title: "Using delay() Inside Control Loops", detail: "Freezes button response, drops UART frames, and starves Wi-Fi/MQTT keepalives. Always replace with millis()-style non-blocking timestamps or vTaskDelay()." },
            { title: "Unbounded sprintf / strcpy", detail: "Malformed serial strings overwrite adjacent stack variables. Always enforce buffer capacity with snprintf(dst, sizeof(dst), ...)." },
            { title: "Ignoring Pull-Up / Pull-Down", detail: "Floating digital input pins pick up 50/60Hz mains noise and randomly trigger false interrupts. Always enable internal pull-up or external 10k resistor." }
        ],
        cLabTitle: "Live C Firmware Lab: Bitwise GPIO & Safe Ring Buffer Packet Check",
        cLabStdin: "12 2",
        cLabCode: `#include <stdio.h>
#include <stdint.h>

#define SET_BIT(r, k)    ((r) |= (1U << (k)))
#define TOGGLE_BIT(r, k) ((r) ^= (1U << (k)))
#define READ_BIT(r, k)   (((r) >> (k)) & 1U)

int main(void) {
    uint32_t reg = 0;
    int pin = 0;
    if (scanf("%u %d", &reg, &pin) == 2) {
        printf("Initial: %u (bit %d = %u)\\n", reg, pin, READ_BIT(reg, pin));
        SET_BIT(reg, pin);
        printf("After SET: %u (0x%X)\\n", reg, reg);
        TOGGLE_BIT(reg, 5);
        printf("After TOGGLE pin 5: %u (0x%X)\\n", reg, reg);
    }
    return 0;
}`,
        practicalSteps: [
            "Write SET_BIT, CLEAR_BIT, and READ_BIT macros and verify all boundary bit positions (0, 7, 31) in GCC",
            "Compile an 8-element circular ring buffer and verify overwrite behavior when pushing 12 consecutive sensor samples",
            "Read Beej's Guide Chapter on Pointers & Structs and implement a const-pointer packet printer",
            "Complete 10 problems in Category 8 (Bitwise & Register Operations) in the 100 Embedded C Arena"
        ],
        quiz: [
            { q: "Why should (1U << 31) use U instead of plain (1 << 31) in 32-bit Embedded C?", options: ["Signed left-shift into the sign bit is undefined behavior in C11", "U doubles CPU clock speed", "1U stores the variable in EEPROM", "Plain 1 cannot be used with OR"], answer: 0, explain: "Shifting a signed 1 into bit 31 overflows signed int; unsigned 1U makes bitmask shifts portable and standard-compliant." },
            { q: "Where should long printf() formatting and Wi-Fi publishing run relative to a GPIO interrupt?", options: ["Directly inside the ISR", "In a deferred main loop / FreeRTOS task triggered by a volatile flag or queue", "Inside #define macros", "In the bootloader only"], answer: 1, explain: "Keeping ISRs tiny (just latching a flag or pushing to a queue) guarantees deterministic interrupt latency." },
            { q: "Which FreeRTOS primitive safely passes telemetry structs from a sensor task to a Wi-Fi task?", options: ["Delay loop", "xQueueSend / xQueueReceive", "Recursive main()", "Unprotected global char*"], answer: 1, explain: "Queues handle thread-safe copying and task blocking cleanly without race conditions." }
        ],
        resources: [
            { type: "Free E-Book", source: "beej.us", title: "Beej's Guide to C Programming", desc: "Deep coverage of pointers, structs, memory safety, and C idioms.", url: "https://beej.us/guide/bgc/" },
            { type: "Official Docs", source: "docs.espressif.com", title: "ESP-IDF Programming Guide (Stable)", desc: "Official Espressif documentation for GPIO, FreeRTOS, timers, and drivers.", url: "https://docs.espressif.com/projects/esp-idf/en/stable/esp32/" },
            { type: "Free Technical Book", source: "freertos.org", title: "Mastering the FreeRTOS Real Time Kernel", desc: "Complete book on tasks, queues, mutexes, and interrupt synchronization.", url: "https://www.freertos.org/Documentation/02-Kernel/07-Books-and-manual/01-RTOS_book" },
            { type: "Language Reference", source: "cppreference.com", title: "C11 Language & Standard Library Reference", desc: "Authoritative lookup for <stdint.h>, bitwise rules, and stdio.", url: "https://en.cppreference.com/w/c/language" },
            { type: "Video Tutorials", source: "YouTube", title: "Embedded C Bitwise, Pointers & Registers Course", desc: "Hands-on firmware walkthroughs covering registers and memory layout.", url: "https://www.youtube.com/results?search_query=embedded+C+pointers+bitwise+registers+tutorial" },
            { type: "Official Forum", source: "esp32.com", title: "Official ESP32 Hardware & Firmware Forum", desc: "Ask Espressif engineers and builders about ESP-IDF and microcontroller issues.", url: "https://www.esp32.com/" }
        ]
    },

    "iot-fundamentals": {
        id: "iot-fundamentals",
        number: "02",
        title: "IoT Fundamentals",
        subtitle: "Sensors, Actuators, UART / I2C / SPI & MQTT Networking",
        level: "Beginner",
        duration: "4 Weeks · Hardware Buses & Protocols",
        heroDescription: "Connect physical sensors and actuators to the network reliably. Understand analog vs digital acquisition, calibrate 12-bit ADCs, master UART, I2C, and SPI hardware buses, and design resilient MQTT pub/sub telemetry architectures.",
        stats: [
            { label: "Core Chapters", value: "6 Deep Guides" },
            { label: "Protocols", value: "UART · I2C · SPI · MQTT" },
            { label: "Focus", value: "Sensors & Networking" },
            { label: "Level", value: "Beginner → Core" }
        ],
        chapters: [
            {
                num: "CHAPTER 01",
                title: "Analog Sensors, 12-Bit ADC & Noise Filtering",
                summary: "Microcontrollers convert continuous analog voltages (e.g. soil moisture, LDR, thermistor dividers) into discrete digital integers using an Analog-to-Digital Converter (ADC).",
                bullets: [
                    "12-bit ADC maps 0..Vref (3.3V on ESP32) into 0..4095 counts (~0.806 mV per step)",
                    "ESP32 ADC1 pins (GPIO32–GPIO39) work reliably alongside Wi-Fi, whereas ADC2 pins conflict while Wi-Fi TX is active",
                    "Reject electrical noise by taking N oversampled readings and applying a moving-average or median filter in C",
                    "Always clamp converted percentages to [0, 100] and flag out-of-range raw counts as sensor_disconnected"
                ],
                callout: "ESP32 Gotcha: Never connect analog sensors to ADC2 pins when Wi-Fi is enabled—use GPIO32..GPIO39 (ADC1) or an external I2C ADS1115 ADC."
            },
            {
                num: "CHAPTER 02",
                title: "UART Serial Framing & GPS / Sensor Parsing",
                summary: "UART (Universal Asynchronous Receiver-Transmitter) uses two cross-wired lines (TX→RX, RX→TX) plus shared GND with a pre-agreed baud rate such as 9600 or 115200 bps.",
                bullets: [
                    "Standard frame format: 8N1 (1 Start bit, 8 Data bits, No parity, 1 Stop bit)",
                    "Never connect a 5V TX line directly into a 3.3V ESP32 RX pin without a resistive voltage divider or logic level shifter",
                    "Validate framed sensor packets like NMEA GPS ($GPGGA,...*CS) or PMS5003 particulate frames with XOR/sum checksums before trusting values",
                    "Use hardware UART2 (GPIO16/GPIO17 on ESP32) for peripherals so USB UART0 remains free for serial logs"
                ],
                callout: "Debugging Rule: If you see gibberish characters in a serial monitor, verify TX↔RX swap, common GND, and exact matching baud rate first."
            },
            {
                num: "CHAPTER 03",
                title: "I2C Multi-Sensor Bus & Pull-Up Design",
                summary: "I2C connects dozens of sensors (BME280, OLED SSD1306, MPU6050, MAX30102) onto just two open-drain wires: SDA (Data) and SCL (Clock), each identified by a 7-bit address.",
                bullets: [
                    "Because I2C drivers only pull lines LOW, external pull-up resistors (typically 4.7 kΩ to 3.3V) are mandatory on both SDA and SCL",
                    "Run an I2C bus scanner sketch first to verify the exact 7-bit hex address (e.g. 0x76 vs 0x77 for BME280, 0x3C for OLED)",
                    "Handle NACK / timeout errors gracefully in firmware so one unplugged sensor never locks up the entire I2C bus",
                    "Keep I2C wires short (< 30 cm at 400 kHz Fast Mode) to prevent bus capacitance from rounding clock edges"
                ],
                callout: "Bus Lock Recovery: If an I2C slave hangs holding SDA low mid-transaction, toggle SCL 9 times before issuing a STOP condition."
            },
            {
                num: "CHAPTER 04",
                title: "SPI High-Speed Bus & Chip Select",
                summary: "When streaming high-throughput displays (TFT LCD), SD cards, or LoRa transceivers (SX1278), SPI achieves 10–40 MHz full-duplex transfers using four signals.",
                bullets: [
                    "Dedicated lines: MOSI (Controller Out), MISO (Controller In), SCK (Clock), and active-low CS (Chip Select per slave)",
                    "Match Clock Polarity (CPOL) and Clock Phase (CPHA) — Mode 0..3 — cleanly to the peripheral datasheet",
                    "Pull unused CS lines HIGH so multiple SPI devices never drive MISO simultaneously",
                    "Use DMA-backed SPI transactions on ESP32 for tear-free display updates without blocking CPU execution"
                ],
                callout: "Trade-off: I2C saves pins (2 wires for many devices), while SPI gives much higher bandwidth at the cost of 1 CS pin per slave."
            },
            {
                num: "CHAPTER 05",
                title: "MQTT Publish/Subscribe Protocol & Topic Design",
                summary: "MQTT is the backbone protocol of modern IoT. Devices publish small payloads to a central broker (like Eclipse Mosquitto) instead of polling one another directly.",
                bullets: [
                    "Design clean hierarchical topics: facility/zone/device_id/telemetry (avoid leading slashes like /home/...)",
                    "Choose Quality of Service wisely: QoS 0 (at most once, fastest), QoS 1 (at least once with PUBACK), QoS 2 (exactly once)",
                    "Configure Last Will and Testament (LWT) on connect so the broker automatically publishes status='offline' if a node drops power",
                    "Use Retained Messages sparingly on state topics so newly joined dashboards immediately read the latest relay status"
                ],
                callout: "Reconnection Pattern: Use exponential backoff (1s → 2s → 4s → max 30s) when Wi-Fi or MQTT drops rather than hammering the broker in a tight loop."
            },
            {
                num: "CHAPTER 06",
                title: "Power Budgeting, BLE & Wi-Fi Duty Cycling",
                summary: "Active Wi-Fi transmission draws 160–250 mA spikes on an ESP32. Battery and solar smart systems rely on sleep engineering and capacitor decoupling.",
                bullets: [
                    "Place a 100 µF–470 µF electrolytic capacitor near the ESP32 3V3/VIN rail to absorb Wi-Fi TX brownout spikes",
                    "Use esp_deep_sleep_start() between periodic readings (~10–20 µA sleep draw vs ~80 mA active idle)",
                    "Select BLE GATT notifications or ESP-NOW for short-range low-power sensors reporting to a powered gateway",
                    "Always disconnect capacitive voltage dividers or sensor VCC via a MOSFET when sleeping if every microamp matters"
                ],
                callout: "Quick Math: A 2000 mAh Li-Ion cell lasts ~10 hours at 200 mA continuous Wi-Fi, but several months waking 3 seconds every 15 minutes!"
            }
        ],
        tableTitle: "IoT Communication Buses & Network Protocols Comparison",
        tableHeaders: ["Protocol / Bus", "Wires / Medium", "Typical Speed / Range", "Strengths & Best Use Case"],
        tableRows: [
            ["UART", "TX, RX, GND (2 data)", "9,600 – 921,600 bps · Local PCB", "GPS modules, RS-485/Modbus, debug logs, laser PM sensors"],
            ["I2C", "SDA, SCL, GND (+ pull-ups)", "100 kHz / 400 kHz · < 0.5m", "Multi-sensor boards (BME280, OLED, MPU6050) with few pins"],
            ["SPI", "MOSI, MISO, SCK, CS", "1 – 40 MHz · Local PCB", "TFT displays, SD cards, LoRa SX1278 radios, external flash"],
            ["MQTT (TCP/TLS)", "Wi-Fi / Ethernet", "Low overhead (2B header) · Global", "Bi-directional telemetry, smart home hubs, fleet LWT status"],
            ["BLE 5.0", "2.4 GHz Radio", "1–2 Mbps · 10–50m", "Wearables, health patches, phone provisioning, low energy nodes"]
        ],
        pitfalls: [
            { title: "Missing Common Ground (GND)", detail: "Two boards communicating over UART or I2C without connecting GND together have no shared voltage reference, causing random noise and failed reads." },
            { title: "5V Sensor Into 3.3V ESP32 GPIO", detail: "Feeding 5V HC-SR04 ECHO or Arduino TX straight into an ESP32 pin damages the ESD protection diodes. Always add a 1kΩ / 2kΩ voltage divider." },
            { title: "Missing I2C Pull-Up Resistors", detail: "Bare I2C chips without breakout boards won't transition HIGH. Verify ~4.7kΩ pull-ups to 3.3V on both SDA and SCL." }
        ],
        cLabTitle: "Live C Firmware Lab: NMEA-0183 UART Checksum & ADC Moisture Scaling",
        cLabStdin: "$GPGLL,5300.97914,N,00259.98174,E,125926,A*28",
        cLabCode: `#include <stdio.h>
#include <stdint.h>

int main(void) {
    char nmea[256];
    if (scanf("%255s", nmea) != 1) return 0;
    uint8_t cs = 0;
    int i = (nmea[0] == '$') ? 1 : 0;
    for (; nmea[i] != '\\0' && nmea[i] != '*'; i++) {
        cs ^= (uint8_t)nmea[i];
    }
    printf("Computed NMEA XOR Checksum = 0x%02X\\n", cs);
    return 0;
}`,
        practicalSteps: [
            "Read the AM2302/DHT22 Datasheet PDF and record operating voltage, min sampling interval (2s), and accuracy",
            "Run the NMEA XOR checksum validator above and test a second sentence ($GPRMC,081836,A*00 -> 0x0E)",
            "Design a JSON MQTT topic scheme for 3 rooms (living, kitchen, garden) with LWT offline alerts",
            "Solve Problems #65 (Hex Parse), #69 (Telemetry KEY=VALUE), and #70 (NMEA Checksum) in the 100 C Lab"
        ],
        quiz: [
            { q: "Why should ESP32 analog sensors avoid ADC2 pins when Wi-Fi is active?", options: ["ADC2 shares hardware resources with the Wi-Fi driver", "ADC2 is read-only", "ADC2 only supports 12V", "ADC2 disables UART0"], answer: 0, explain: "On ESP32, the Wi-Fi subsystem locks ADC2 channels during RF calibration/TX, so always wire analog sensors to ADC1 (GPIO32-39)." },
            { q: "Which MQTT QoS guarantees the broker acknowledges receipt of telemetry at least once?", options: ["QoS 0", "QoS 1", "QoS -1", "Raw UDP"], answer: 1, explain: "QoS 1 sends PUBLISH and waits for PUBACK (at-least-once delivery), balancing reliability and low overhead." },
            { q: "In SPI communication with 3 peripherals on one MCU, which signal chooses the active peripheral?", options: ["SDA address byte", "Dedicated active-low Chip Select (CS) pin per device", "Baud rate switch", "Stop bit"], answer: 1, explain: "Every SPI target gets its own CS pin pulled LOW only during its transaction." }
        ],
        resources: [
            { type: "Protocol Standard", source: "mqtt.org", title: "MQTT.org Official Protocol & Guides", desc: "Official OASIS MQTT v3.1.1 / v5.0 architecture, QoS, and LWT guides.", url: "https://mqtt.org/" },
            { type: "Broker Docs", source: "mosquitto.org", title: "Eclipse Mosquitto Broker & libmosquitto C API", desc: "Configuration manual, TLS authentication, and C client API.", url: "https://mosquitto.org/documentation/" },
            { type: "Sensor Datasheet PDF", source: "Adafruit / Aosong", title: "DHT22 / AM2302 Temperature & Humidity Datasheet", desc: "Timing protocol, electrical specs, and pull-up circuit diagram.", url: "https://cdn-shop.adafruit.com/datasheets/Digital+humidity+and+temperature+sensor+AM2302.pdf" },
            { type: "Practical Guides", source: "randomnerdtutorials.com", title: "Random Nerd Tutorials — ESP32 Sensors & MQTT", desc: "Tested schematics and firmware guides for I2C, ADC, Wi-Fi, and MQTT.", url: "https://randomnerdtutorials.com/" },
            { type: "Video Tutorials", source: "YouTube", title: "UART, I2C, SPI & MQTT Protocols Explained", desc: "Visual waveform walkthroughs and logic-analyzer protocol debugging.", url: "https://www.youtube.com/results?search_query=UART+I2C+SPI+protocol+explained+embedded+systems" },
            { type: "Hardware Docs", source: "docs.arduino.cc", title: "Arduino Hardware & Wire/SPI Reference", desc: "Official reference for Serial, Wire (I2C), SPI, and pin electrical limits.", url: "https://docs.arduino.cc/" }
        ]
    },

    "smart-home-systems": {
        id: "smart-home-systems",
        number: "03",
        title: "Smart Home Systems",
        subtitle: "Automation, Hysteresis Control, Opto Relays & Home Assistant",
        level: "Intermediate",
        duration: "3 Weeks · Closed-Loop Actuation & Safety",
        heroDescription: "Design dependable smart home, greenhouse, and building automation controllers. Implement hysteresis and discrete PID control loops in C, isolate high-power relays safely from MCU logic, and connect local-first hubs with Home Assistant.",
        stats: [
            { label: "Core Chapters", value: "5 Deep Guides" },
            { label: "Control Logic", value: "Hysteresis · FSM · PID" },
            { label: "Platform", value: "Home Assistant · ESPHome" },
            { label: "Safety", value: "Opto Isolation & WDT" }
        ],
        chapters: [
            {
                num: "CHAPTER 01",
                title: "Hysteresis Control & Anti-Chatter Relays",
                summary: "Comparing a noisy sensor against a single threshold causes relays to click ON/OFF rapidly every second, burning out mechanical contacts and compressors.",
                bullets: [
                    "Add a deadband (hysteresis): turn Cooling Fan ON when Temp >= 30.0°C and turn OFF only when Temp <= 28.0°C",
                    "Enforce a minimum dwell / cooldown timer (e.g. 60 seconds) before restarting pumps or AC compressors",
                    "Maintain explicit FSM state structs so manual app overrides and automated schedules never fight each other",
                    "Store last critical actuator states cleanly or boot into a defined SAFE_OFF default state after power loss"
                ],
                callout: "Hardware Lifespan: Adding a 2°C hysteresis band can reduce mechanical relay switching cycles by 50x–100x!"
            },
            {
                num: "CHAPTER 02",
                title: "Relay Isolation, Flyback Diodes & Power Rails",
                summary: "Switching inductive motors, fans, pumps, or AC loads creates severe back-EMF spikes and ground bounce that crash microcontrollers if wired carelessly.",
                bullets: [
                    "Use optoisolated relay modules with JD-VCC jumper removed when powering coils from an independent 5V supply",
                    "Always place a reverse-biased flyback diode (e.g. 1N4007 / 1N5819) across DC solenoid valves and pump terminals",
                    "Route high-current motor/relay ground returns separately back to the power supply ('star grounding')",
                    "Understand active-LOW vs active-HIGH relay trigger logic so GPIO boot glitches don't pulse appliances ON"
                ],
                callout: "Electrical Safety: Never prototype exposed 230V/120V AC mains wires on a solderless breadboard. Test logic using 5V/12V DC loads or enclosed smart plugs."
            },
            {
                num: "CHAPTER 03",
                title: "Discrete Integer PID & PWM Dimming / Fan Speed",
                summary: "Where ON/OFF relays are too coarse (HVAC blowers, heating pads, motorized blinds), discrete PID control drives smooth PWM duty cycles.",
                bullets: [
                    "Error = Setpoint - Measured; P reacts to current error, I removes steady-state offset, D damps overshoot",
                    "Clamp the integral accumulator ('anti-windup') so prolonged disturbances don't saturate output indefinitely",
                    "Scale floating gains cleanly into fixed-point integer math for fast, deterministic C firmware execution",
                    "Drive MOSFET gates (logic-level like IRLZ44N + 220Ω gate resistor + 10kΩ pull-down) for silent high-frequency PWM loads"
                ],
                callout: "Practice Link: Problem #100 in our Embedded C Lab implements a complete Discrete Integer PID Step!"
            },
            {
                num: "CHAPTER 04",
                title: "Local-First Smart Homes with Home Assistant & ESPHome",
                summary: "Relying purely on external cloud servers breaks light switches whenever internet drops. Local-first architectures keep automation fast (< 20 ms) and private.",
                bullets: [
                    "Run Mosquitto MQTT + Home Assistant locally on a Raspberry Pi or mini-PC on your LAN",
                    "Support MQTT Auto-Discovery JSON payloads so Home Assistant recognizes switches and sensors automatically",
                    "Keep critical rules (e.g., water-leak shutoff or tank overflow cutoff) inside the ESP32 firmware itself as a fail-safe",
                    "Log local automation events alongside weather/AQI triggers cleanly without blocking sensor interrupts"
                ],
                callout: "Design Principle: Cloud dashboards are for analytics and remote viewing; local safety cutoffs belong on the microcontroller."
            },
            {
                num: "CHAPTER 05",
                title: "Watchdogs, Brownout Recovery & Safe Firmware State",
                summary: "Unattended smart home devices run 24/7 for months. Firmware must detect hung buses, brownouts, and sensor disconnects automatically.",
                bullets: [
                    "Enable the Task Watchdog Timer (esp_task_wdt_reset) and feed it ONLY inside healthy completed loop passes",
                    "Keep brownout detection active so voltage sags cleanly reset the MCU instead of executing corrupted flash writes",
                    "Validate DHT22/BME280 checksums and ignore NaN readings—never turn on a heater based on a broken sensor reading of 0°C!",
                    "Inspect reset reasons (esp_reset_reason) on startup and report fault counters over telemetry"
                ],
                callout: "Fail-Safe Rule: On sensor timeout (e.g. NaN temperature), enter SAFE_FAULT mode and turn heaters/pumps OFF immediately."
            }
        ],
        tableTitle: "Smart Home Actuation & Safety Engineering Matrix",
        tableHeaders: ["Load Type", "Recommended Driver", "Protection Needed", "Control Strategy"],
        tableRows: [
            ["LED Strip / DC Fan (12V)", "Logic-level N-MOSFET (IRLZ44N)", "Gate resistor + 10k pull-down + flyback diode", "High-freq PWM (1–25 kHz) + PID"],
            ["5V/12V Submersible Pump", "Opto Relay or MOSFET + separate 5V PSU", "Flyback diode across motor + star GND", "Hysteresis moisture % + max runtime timeout"],
            ["Room Lighting / AC Outlet", "Certified Smart Plug or Opto Relay Module", "Mains fuse, enclosure insulation, active-low check", "MQTT local state + physical wall switch override"],
            ["Solenoid Water Valve", "MOSFET / Relay driver + 12V supply", "Snubber / flyback diode across coil", "Watchdog-protected open timer + leak sensor cutoff"]
        ],
        pitfalls: [
            { title: "Single-Threshold Relay Chatter", detail: "Reading 29.9°C → 30.0°C → 29.9°C causes 60+ relay clicks per minute. Always code a deadband hysteresis interval." },
            { title: "No Maximum Pump Runtime", detail: "If a soil sensor pops out of the pot while reading 0% dry, an unprotected pump floods the room. Add a hard MAX_PUMP_SECONDS cutoff." },
            { title: "ESP32 Strapping Pins on Relays", detail: "Avoid connecting relays directly to GPIO0, GPIO2, GPIO12, GPIO15 without checking boot states—they can flicker or block flash boot." }
        ],
        cLabTitle: "Live C Firmware Lab: Hysteresis Thermostat & Safety Timeout Controller",
        cLabStdin: "30.5 0",
        cLabCode: `#include <stdio.h>

int main(void) {
    double temp = 0.0;
    int fan_on = 0;
    if (scanf("%lf %d", &temp, &fan_on) != 2) return 0;

    if (temp < -40.0 || temp > 125.0) {
        printf("SENSOR_FAULT -> FAN=OFF SAFE_MODE\\n");
        return 0;
    }
    if (!fan_on && temp >= 30.0) fan_on = 1;
    else if (fan_on && temp <= 28.0) fan_on = 0;

    printf("Temp=%.1fC -> Relay State=%s\\n", temp, fan_on ? "FAN_ON" : "FAN_OFF");
    return 0;
}`,
        practicalSteps: [
            "Test the C hysteresis controller above with inputs (29.0 0), (30.5 0), (29.0 1), and (27.5 1)",
            "Draw a safe power isolation schematic separating ESP32 3.3V USB from a 5V pump relay coil + flyback diode",
            "Read the Home Assistant MQTT integration guide and map out 3 device entities (temp sensor, fan switch, alert binary sensor)",
            "Solve Problem #86 (Traffic Light FSM) and #100 (Discrete Integer PID) in the 100 Embedded C Lab"
        ],
        quiz: [
            { q: "Fan starts at 30.0°C and stops at 28.0°C. If currently ON and temperature is 28.7°C, what happens?", options: ["Turns OFF immediately", "Stays ON until <= 28.0°C", "Reboots ESP32", "Toggles every second"], answer: 1, explain: "Inside the [28.0, 30.0] hysteresis band, the actuator retains its current state to prevent chattering." },
            { q: "What happens if an ESP32 reads NaN from a disconnected temperature sensor controlling a room heater?", options: ["It should default to SAFE_OFF and raise a sensor fault", "Turn heater to 100% power", "Ignore NaN and cast to 0°C heating full blast", "Disable Wi-Fi"], answer: 0, explain: "Fail-safe firmware treats NaN/out-of-bounds readings as faults and shuts heaters/pumps OFF." },
            { q: "Why should critical shutoff rules run directly on the MCU rather than only in a cloud rule?", options: ["Local MCU cutoffs still protect hardware within milliseconds if Wi-Fi drops", "Cloud servers cannot compare integers", "MCUs have infinite storage", "It eliminates sensors"], answer: 0, explain: "Wi-Fi outages must never prevent an overflow, over-temperature, or leak cutoff from firing." }
        ],
        resources: [
            { type: "Official Platform Docs", source: "home-assistant.io", title: "Home Assistant Official Documentation", desc: "Local-first smart home automation, MQTT discovery, and YAML rules.", url: "https://www.home-assistant.io/docs/" },
            { type: "Step-by-Step Projects", source: "randomnerdtutorials.com", title: "ESP32 Relay & Smart Home Automation Guides", desc: "Wiring diagrams, web servers, and optoisolated relay builds.", url: "https://randomnerdtutorials.com/" },
            { type: "Video Tutorials", source: "YouTube", title: "ESP32 + MQTT + Home Assistant Smart Home Lab", desc: "Complete walkthrough from ESP32 relay wiring to Home Assistant dashboard.", url: "https://www.youtube.com/results?search_query=ESP32+MQTT+Home+Assistant+smart+home+tutorial" },
            { type: "Hardware Q&A", source: "electronics.stackexchange.com", title: "Electrical Engineering StackExchange", desc: "Expert explanations on flyback diodes, MOSFET drivers, and relay isolation.", url: "https://electronics.stackexchange.com/" },
            { type: "Official Community", source: "forum.arduino.cc", title: "Arduino Community Hardware & Relay Forum", desc: "Troubleshooting power spikes, brownouts, and sensor circuits.", url: "https://forum.arduino.cc/" }
        ]
    },

    "iot-cloud-platforms": {
        id: "iot-cloud-platforms",
        number: "04",
        title: "IoT Cloud Platforms",
        subtitle: "AWS IoT Core, ThingsBoard, Firebase & ThingSpeak",
        level: "Intermediate",
        duration: "4 Weeks · Fleet Telemetry, Shadows & Security",
        heroDescription: "Scale connected prototypes to production cloud fleets. Compare AWS IoT Core, ThingsBoard, Firebase Realtime DB, and MathWorks ThingSpeak, design JSON time-series schemas, sync Device Shadows, and secure connections with TLS X.509 certificates.",
        stats: [
            { label: "Core Chapters", value: "5 Deep Guides" },
            { label: "Platforms", value: "AWS · ThingsBoard · Firebase" },
            { label: "Security", value: "TLS 1.3 & X.509 mTLS" },
            { label: "Live Feed", value: "ThingSpeak + Open-Meteo" }
        ],
        chapters: [
            {
                num: "CHAPTER 01",
                title: "Cloud Telemetry Architecture & Time-Series Payloads",
                summary: "Cloud brokers ingest millions of small sensor messages per minute, route them through Rules Engines, and persist time-series metrics for dashboards and alerts.",
                bullets: [
                    "Send compact structured JSON with deviceId, seq, ts (epoch UTC), and explicit unit fields (tempC, humPct, usAqi)",
                    "Include a monotonic sequence number or timestamps so out-of-order network retries don't corrupt time-series charts",
                    "Never hardcode Wi-Fi passwords or API keys into public GitHub code—use NVS Flash provisioning or environment secrets",
                    "Batch non-urgent readings (e.g. 6 samples per wake cycle) to cut cellular/cloud message costs by 6x"
                ],
                callout: "Live Example: Inspect the MQTT JSON payload box in our Real-Time Telemetry Hub to see a clean production telemetry frame!"
            },
            {
                num: "CHAPTER 02",
                title: "AWS IoT Core: Device Shadows, Policies & Rules Engine",
                summary: "AWS IoT Core is an enterprise managed MQTT/HTTPS broker that authenticates every microcontroller individually using mutually authenticated TLS (X.509 certificates).",
                bullets: [
                    "Device Shadow stores JSON 'desired' (what the mobile app wants) vs 'reported' (what the ESP32 actually executed) states even when offline",
                    "Rules Engine evaluates SQL queries directly on incoming MQTT topics and forwards alerts to Lambda, DynamoDB, or SNS without managing servers",
                    "Attach least-privilege IoT Policies restricting each certificate to publish/subscribe ONLY on its own ${iot:Connection.Thing.ThingName} topic",
                    "Verify the Amazon Root CA server certificate on the MCU to prevent man-in-the-middle spoofing"
                ],
                callout: "Security Check: Never give all 1,000 field devices the exact same shared X.509 certificate—if one device is stolen, you would revoke the entire fleet!"
            },
            {
                num: "CHAPTER 03",
                title: "ThingsBoard Open-Source Rule Chains & RPC",
                summary: "ThingsBoard lets you self-host or run cloud IoT dashboards with visual drag-and-drop Rule Chains, alarm lifecycles, and two-way RPC commands.",
                bullets: [
                    "Authenticate devices using per-device Access Tokens over MQTT (`v1/devices/me/telemetry`) or HTTP",
                    "Create Rule Chain nodes to filter spikes, compute moving averages, trigger alarms, and send email/Slack notifications",
                    "Handle Server-side RPC requests (`v1/devices/me/rpc/request/+`) cleanly inside ESP32 firmware to update thresholds remotely",
                    "Separate Client Attributes (firmware version, chip MAC) from Shared Attributes (sampling interval config)"
                ],
                callout: "Great Portfolio Demo: ThingsBoard runs nicely in Docker locally or cloud, turning raw JSON into clean gauges and alarm tables in minutes."
            },
            {
                num: "CHAPTER 04",
                title: "Firebase Realtime Database & ThingSpeak Channels",
                summary: "For rapid student prototypes, mobile-app sync, and MATLAB/academic telemetry plots, Firebase and MathWorks ThingSpeak eliminate heavy backend setup.",
                bullets: [
                    "Firebase Realtime Database pushes live JSON updates within milliseconds to Android/Flutter/Web apps via WebSockets",
                    "Lock Firebase Security Rules with authenticated UID checks instead of leaving `.read: true, .write: true` open to the internet",
                    "MathWorks ThingSpeak exposes clean REST JSON feeds (like our live Channel #12397 WeatherStation) plus built-in MATLAB cloud analytics",
                    "Mind rate limits: ThingSpeak free channels update once every 15 seconds"
                ],
                callout: "Verify Live: Click 'Open Channel' in our Telemetry Hub to view MathWorks ThingSpeak Public Channel #12397 live in your browser!"
            },
            {
                num: "CHAPTER 05",
                title: "Secure OTA Updates & Fleet Lifecycle",
                summary: "Physical access to deployed sensors is expensive or impossible. Secure Over-The-Air (OTA) firmware updates keep field nodes patched safely.",
                bullets: [
                    "Partition ESP32 Flash with dual OTA slots (ota_0 and ota_1) plus an otadata partition",
                    "Verify cryptographic SHA-256 + ECDSA firmware signatures before flashing an update image",
                    "Use ESP-IDF rollback protection (`esp_ota_mark_app_valid_cancel_rollback`): if new firmware crashes before passing self-check, it reverts automatically",
                    "Ensure adequate flash/heap headroom before starting TLS OTA downloads alongside active sensors"
                ],
                callout: "Golden Rule: Always test an intentional faulty OTA rollback in the lab before shipping OTA to remote field hardware."
            }
        ],
        tableTitle: "IoT Cloud Platform Selection Guide",
        tableHeaders: ["Platform", "Primary Protocol / Auth", "Best Feature", "Ideal Use Case"],
        tableRows: [
            ["AWS IoT Core", "MQTT over TLS 1.2/1.3 (X.509 mTLS)", "Device Shadows + SQL Rules Engine", "Production enterprise fleets, scalable cloud pipelines"],
            ["ThingsBoard", "MQTT / CoAP / HTTP (Access Token / TLS)", "Visual Rule Chains + Built-in Dashboards + RPC", "Industrial telemetry, college capstones, self-hosted dashboards"],
            ["Firebase Realtime DB", "HTTPS REST / WebSocket (Auth Tokens)", "Instant mobile & web UI sync", "Smart home mobile apps (Flutter / React) needing live state"],
            ["MathWorks ThingSpeak", "HTTP / MQTT (Channel Write/Read Keys)", "Zero-setup public/private channels + MATLAB plots", "Environmental & weather sensor loggers, academic data collection"]
        ],
        pitfalls: [
            { title: "Hardcoding API Keys / Wi-Fi Secrets", detail: "Pushing Wi-Fi SSIDs, Firebase secrets, or AWS private keys into GitHub exposes your fleet within minutes. Keep credentials in a git-ignored header or NVS flash." },
            { title: "Polling Cloud Every 200ms", detail: "Exceeds free API quotas, drains batteries, and stalls the MCU TCP stack. Publish on value change (delta) or realistic intervals (15–60s)." },
            { title: "Disabling TLS Cert Verification", detail: "Setting insecure skip-verify in production lets attackers spoof your MQTT broker. Always pin the Root CA certificate." }
        ],
        cLabTitle: "Live C Firmware Lab: Telemetry JSON Frame & KEY=VALUE Parser",
        cLabStdin: "TEMP=29,HUM=68,AQI=108,VOLT=3290\nAQI",
        cLabCode: `#include <stdio.h>
#include <string.h>

int main(void) {
    char packet[256], key[64];
    if (scanf("%255s %63s", packet, key) != 2) return 0;

    char *tok = strtok(packet, ",");
    while (tok) {
        char *eq = strchr(tok, '=');
        if (eq) {
            *eq = '\\0';
            if (strcmp(tok, key) == 0) {
                printf("Matched %s => %s\\n", key, eq + 1);
                return 0;
            }
        }
        tok = strtok(NULL, ",");
    }
    printf("KEY_NOT_FOUND\\n");
    return 0;
}`,
        practicalSteps: [
            "Open the live ThingSpeak Channel #12397 feed link and inspect its 8 sensor field definitions",
            "Run the C KEY=VALUE telemetry parser above with different keys (TEMP, AQI, VOLT, MISSING)",
            "Design a ThingsBoard telemetry JSON payload + Device Shadow desired/reported structure for a Smart Irrigation valve",
            "Explore AWS IoT Core's Device Shadow documentation and review least-privilege policy placeholders"
        ],
        quiz: [
            { q: "What problem does an AWS IoT Device Shadow solve when a solar ESP32 sleeps for 15 minutes?", options: ["It stores the latest desired state so the device receives commands immediately upon waking", "It increases solar panel voltage", "It compiles C code in the cloud", "It replaces GPIO resistors"], answer: 0, explain: "Device Shadows cache desired & reported JSON states persistently while battery-powered hardware sleeps." },
            { q: "Why does dual-partition OTA require rollback protection?", options: ["So a buggy firmware image automatically reverts to the previous working slot if it fails self-tests", "To delete all user files", "To double the Wi-Fi antenna gain", "To disable TLS"], answer: 0, explain: "Rollback keeps remote field devices recoverable even if a newly flashed OTA image crashes before connecting." },
            { q: "Which mistake leaves a Firebase IoT prototype vulnerable to unauthorized tampering?", options: ["Leaving .read and .write security rules set to true without authentication", "Using HTTPS", "Formatting timestamps in UTC", "Sending JSON integers"], answer: 0, explain: "Open test-mode Firebase rules allow anyone on the internet to overwrite device commands." }
        ],
        resources: [
            { type: "Official Platform Docs", source: "thingsboard.io", title: "ThingsBoard IoT Platform Documentation", desc: "Guides for MQTT API, telemetry dashboards, rule chains, and RPC.", url: "https://thingsboard.io/docs/" },
            { type: "Official Cloud Guide", source: "docs.aws.amazon.com", title: "AWS IoT Core Developer Guide", desc: "MQTT message broker, Device Shadows, X.509 certs, and Rules Engine.", url: "https://docs.aws.amazon.com/iot/latest/developerguide/what-is-aws-iot.html" },
            { type: "Realtime DB Docs", source: "firebase.google.com", title: "Firebase Realtime Database Documentation", desc: "JSON synchronization, REST API for MCUs, and security rules.", url: "https://firebase.google.com/docs/database" },
            { type: "Live Public Hardware Feed", source: "thingspeak.mathworks.com", title: "MathWorks ThingSpeak WeatherStation (#12397)", desc: "Inspect real live environmental sensor telemetry and JSON/CSV feeds.", url: "https://thingspeak.mathworks.com/channels/12397" },
            { type: "Cloud Certification", source: "learn.microsoft.com", title: "Microsoft Certified: Azure IoT Developer (AZ-220)", desc: "Official study guide for cloud IoT pipelines, DPS, and edge hubs.", url: "https://learn.microsoft.com/en-us/credentials/certifications/exams/az-220/" }
        ]
    },

    "ai-iot-integration": {
        id: "ai-iot-integration",
        number: "05",
        title: "AI & IoT Integration",
        subtitle: "TinyML, Signal DSP, Edge Impulse & Predictive Maintenance",
        level: "Advanced",
        duration: "4 Weeks · Edge Intelligence & Anomaly Detection",
        heroDescription: "Bring machine intelligence directly onto microcontrollers with kilobytes of RAM. Learn sliding-window DSP features, int8 quantized neural inference (TinyML) via Edge Impulse, anomaly detection in C, and hybrid Edge-to-Cloud escalation.",
        stats: [
            { label: "Core Chapters", value: "5 Deep Guides" },
            { label: "Toolchain", value: "Edge Impulse · TFLite Micro" },
            { label: "Precision", value: "Int8 Quantized Inference" },
            { label: "Use Case", value: "Predictive Maintenance" }
        ],
        chapters: [
            {
                num: "CHAPTER 01",
                title: "Why Edge AI / TinyML Beats Raw Cloud Streaming",
                summary: "Streaming 1 kHz accelerometer or 16 kHz audio raw data continuously over Wi-Fi/LTE drains batteries and saturates bandwidth. Edge inference processes data locally and transmits only events.",
                bullets: [
                    "Sub-millisecond local reaction time (e.g. emergency bearing shutoff or glass-break trigger) without network round-trip latency",
                    "Privacy preservation: raw voice or camera frames never leave the device—only classified labels ('GLASS_BREAK', 'IDLE') travel to the cloud",
                    "Massive bandwidth & power reduction: send 20-byte alert packets instead of megabytes of raw waveforms",
                    "Works reliably in remote mines, farms, or factories with intermittent connectivity"
                ],
                callout: "Latency Target: Keyword spotting or vibration classification typically completes in 5–30 ms directly on an ESP32-S3 or Cortex-M4."
            },
            {
                num: "CHAPTER 02",
                title: "Time-Series Windowing, DSP & Feature Extraction in C",
                summary: "TinyML models rarely inspect single isolated readings—they classify sliding windows of sensor samples summarized by lightweight Digital Signal Processing (DSP).",
                bullets: [
                    "Slice incoming IMU/current streams into overlapping windows (e.g. 128 samples at 100 Hz = 1.28 s window, 50% stride)",
                    "Extract low-cost time-domain features in C: mean, variance, peak-to-peak, RMS energy, and zero-crossing rate",
                    "Compute frequency-domain FFT bins to spot unbalanced motor rotation harmonics clearly",
                    "Apply DC-offset removal and anti-aliasing low-pass filters before feeding features into classifiers"
                ],
                callout: "Pro Tip: Often a well-tuned C threshold on RMS + dominant FFT bin catches 90% of motor faults before you even add a neural network!"
            },
            {
                num: "CHAPTER 03",
                title: "Int8 Quantization & Fitting Models Into MCU SRAM",
                summary: "Desktop PyTorch/TensorFlow models use 32-bit floats and megabytes of RAM. Microcontrollers rely on post-training int8 quantization to shrink models 4x and accelerate math.",
                bullets: [
                    "Convert float32 weights [-w, +w] into signed 8-bit integers (-128..127) using scale + zero_point calibration",
                    "Check Tensor Arena size carefully: keep inference buffers well inside free SRAM alongside Wi-Fi/BLE stacks",
                    "Use ESP32-S3 SIMD vector instructions (ESP-NN / CMSIS-NN on ARM) for fast quantized convolution & dense layers",
                    "Measure real inference time in microseconds and validate confusion matrix accuracy on unseen physical boards"
                ],
                callout: "Memory Reality Check: An ESP32 has ~520 KB SRAM total, and Wi-Fi + TLS can consume 150+ KB—budget your model tensor arena carefully!"
            },
            {
                num: "CHAPTER 04",
                title: "Edge Impulse Workflow: Collect → Train → Deploy C++ SDK",
                summary: "Edge Impulse automates dataset acquisition from real microcontrollers, DSP spectral analysis, neural training, int8 quantization, and exporting clean dependency-free C/C++ libraries.",
                bullets: [
                    "Collect balanced recordings across normal idle, normal loaded, and faulty operating conditions",
                    "Combine Spectral Features (FFT) with a compact Dense Classifier + K-Means Anomaly block",
                    "Notice the Anomaly block! Standard classifiers force every unknown vibration into one known class—an Anomaly detector catches never-seen failures",
                    "Export as an Arduino / ESP-IDF C++ library and invoke `run_classifier()` inside a dedicated FreeRTOS task"
                ],
                callout: "Dataset Trap: Always collect samples on different days/mounts—otherwise models overfit to desk resonance instead of real bearing wear."
            },
            {
                num: "CHAPTER 05",
                title: "Hybrid Edge-to-Cloud MLOps & Confidence Filtering",
                summary: "Single-frame noisy predictions shouldn't page an operator at 3 AM. Robust AIoT pipelines smooth predictions locally and sync metadata to cloud dashboards.",
                bullets: [
                    "Require K consecutive anomalous windows (e.g. 3 of last 4 windows >= 0.80 score) before latching an alarm",
                    "Publish condensed telemetry: `{anomalyScore, topClass, rmsG, tempC}` to ThingsBoard or AWS IoT",
                    "Flag low-confidence 'uncertain' windows (0.45–0.65) for periodic cloud upload to retrain and improve future OTA model updates",
                    "Keep deterministic safety limit switches active in hardware regardless of ML model output"
                ],
                callout: "Safety Architecture: AI informs optimization and predictive maintenance; hardware fuses & deterministic limit checks protect safety."
            }
        ],
        tableTitle: "Edge AI / TinyML Microcontroller Budgeting Guide",
        tableHeaders: ["MCU Target", "Typical SRAM / Flash", "Quantized TinyML Workload", "Best Acceleration"],
        tableRows: [
            ["Arduino Nano / Uno (ATmega328P)", "2 KB SRAM · 32 KB Flash", "DSP thresholds, Z-score anomaly, tiny decision trees", "Fixed-point integer C math only"],
            ["RP2040 (Raspberry Pi Pico)", "264 KB SRAM · 2 MB Flash", "Gesture IMU classifiers, simple audio keywords", "Dual Cortex-M0+ integer DMA pipeline"],
            ["ESP32-WROOM-32", "520 KB SRAM · 4 MB Flash", "Vibration predictive maintenance + MQTT telemetry", "FreeRTOS core separation (Core 0 Wi-Fi, Core 1 DSP)"],
            ["ESP32-S3", "512 KB SRAM + PSRAM + Vector", "Wake-word audio, multi-axis TinyML, camera vision", "ESP-NN SIMD vector acceleration"]
        ],
        pitfalls: [
            { title: "Evaluating Only on Training Samples", detail: "Collecting 100 windows from one 10-second capture gives 99% fake accuracy and fails completely on a real motor. Split by distinct capture sessions." },
            { title: "Forgetting Out-of-Distribution Inputs", detail: "A 2-class classifier without an anomaly detector confidently predicts 'NORMAL' or 'FAULT' when a sensor breaks. Track distance-to-cluster anomaly scores." },
            { title: "SRAM Exhaustion with Wi-Fi + TLS + ML", detail: "Allocating a 120 KB tensor arena alongside TLS handshake buffers causes silent malloc NULL crashes. Check esp_get_free_heap_size()." }
        ],
        cLabTitle: "Live C Firmware Lab: Sliding Window Mean, Variance & Z-Score Anomaly Detector",
        cLabStdin: "6\n100 102 98 101 99 165",
        cLabCode: `#include <stdio.h>
#include <math.h>

int main(void) {
    int n;
    double x[100];
    if (scanf("%d", &n) != 1 || n < 3 || n > 100) return 0;
    for (int i = 0; i < n; i++) scanf("%lf", &x[i]);

    double sum = 0.0;
    for (int i = 0; i < n - 1; i++) sum += x[i];
    double mean = sum / (n - 1);

    double var = 0.0;
    for (int i = 0; i < n - 1; i++) {
        double d = x[i] - mean;
        var += d * d;
    }
    double sd = sqrt(var / (n - 1));
    if (sd < 1e-6) sd = 1.0;
    double z = (x[n - 1] - mean) / sd;
    printf("BaselineMean=%.2f SD=%.2f Latest=%.2f Z=%.2f -> %s\\n",
           mean, sd, x[n - 1], z, (z > 3.0 || z < -3.0) ? "ANOMALY_ALERT" : "NORMAL");
    return 0;
}`,
        practicalSteps: [
            "Note: For MinGW C on Windows, replace sqrt() or test integer variance (sum of squared deviations) right inside the C workbench!",
            "Open Edge Impulse Docs and walk through the Continuous Motion Recognition (accelerometer + FFT + anomaly) guide",
            "Design a 3-window hysteresis debouncer in C so transient bumps don't trigger false predictive-maintenance alarms",
            "Solve Problems #49 (Kadane Peak Window) and #97 (Sliding Window Max) in the 100 Embedded C Lab"
        ],
        quiz: [
            { q: "Why does TinyML convert float32 neural network weights into int8 integers?", options: ["Shrinks flash/RAM size ~4x and runs much faster on microcontroller integer ALUs", "Enables 5G cellular", "Eliminates sampling rate", "Converts I2C to UART"], answer: 0, explain: "Int8 quantization slashes memory footprint by 4x and leverages MCU SIMD/integer multipliers." },
            { q: "Why do predictive maintenance pipelines pair a classifier with an anomaly detection block?", options: ["To detect unfamiliar fault vibrations that weren't in the training classes", "To speed up soldering", "To disable FreeRTOS", "To skip calibration"], answer: 0, explain: "An anomaly detector measures distance from normal clusters rather than forcing unknown inputs into a known label." },
            { q: "Before sending an Edge AI alert over MQTT, why require K consecutive anomalous windows?", options: ["Prevents single-spike electrical glitches from firing false alarms", "Reduces C compiler errors", "Increases relay chatter", "Disables Watchdog"], answer: 0, explain: "Temporal smoothing / voting across consecutive windows makes edge detections robust in noisy environments." }
        ],
        resources: [
            { type: "Edge AI Docs", source: "docs.edgeimpulse.com", title: "Edge Impulse Official TinyML Documentation", desc: "End-to-end guides for sensor data acquisition, DSP blocks, and C++ deployment.", url: "https://docs.edgeimpulse.com/" },
            { type: "Silicon Docs", source: "espressif.com", title: "Espressif Technical Documents (ESP32-S3 / ESP32)", desc: "Official hardware guides, vector instructions, and memory specs.", url: "https://www.espressif.com/en/support/documents/technical-documents" },
            { type: "Platform Integration", source: "thingsboard.io", title: "ThingsBoard Telemetry & Alarm Rules", desc: "Ingest Edge AI anomaly scores and automate maintenance alerts.", url: "https://thingsboard.io/docs/" },
            { type: "C Standard Library", source: "cppreference.com", title: "C Fixed-Point & Math Reference", desc: "Reference for C types, stdint, and signal math utilities.", url: "https://en.cppreference.com/w/c/language" },
            { type: "Video Tutorials", source: "YouTube", title: "TinyML & Edge Impulse on ESP32 Tutorials", desc: "Build real vibration & audio anomaly detectors on ESP32 step by step.", url: "https://www.youtube.com/results?search_query=TinyML+Edge+Impulse+ESP32+tutorial" }
        ]
    }
};

