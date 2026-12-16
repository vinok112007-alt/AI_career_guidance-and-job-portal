/* =========================================================
   IoT & SMART SYSTEMS REAL CURRICULUM, PROJECTS, RESOURCES
   All external URLs verified live via search & HTTP checks
   ========================================================= */

window.IOT_PORTAL_DATA = {
    roadmapSteps: [
        {
            step: 1,
            icon: "fa-microchip",
            title: "Basics of Electronics",
            bullets: "Components, Circuits, Sensors",
            level: "Beginner",
            details: "Understand Ohm's Law, voltage dividers, pull-up/down resistors, breadboard prototyping, ADC resolution, and safety limits (3.3V ESP32 logic vs 5V sensors).",
            milestones: [
                "Measure voltage, current, and continuity safely with a multimeter",
                "Calculate LED current-limiting resistor and voltage divider for 3.3V ADC",
                "Wire capacitive vs resistive sensors with decoupling capacitors",
                "Use flyback diodes and optoisolated relays for inductive motor/pump loads"
            ],
            docTitle: "Arduino Electronics & Multimeter Guide",
            docUrl: "https://docs.arduino.cc/"
        },
        {
            step: 2,
            icon: "fa-code",
            title: "Embedded Systems",
            bullets: "C, AVR, Arduino, ESP32",
            level: "Beginner",
            details: "Master pointers, fixed-width integers (uint8_t, uint32_t), bitwise GPIO register manipulation, timers, PWM, interrupts, and FreeRTOS task separation.",
            milestones: [
                "Set, clear, toggle, and mask peripheral register bits in Embedded C",
                "Read ADC raw counts and convert to millivolts / physical units",
                "Implement debounced button interrupts and non-blocking millis() scheduling",
                "Build a ring buffer and NMEA/UART serial parser in C"
            ],
            docTitle: "Beej's Guide to C & Espressif ESP-IDF",
            docUrl: "https://beej.us/guide/bgc/"
        },
        {
            step: 3,
            icon: "fa-wifi",
            title: "IoT Fundamentals",
            bullets: "Protocols, Sensors, Connectivity",
            level: "Intermediate",
            details: "Connect edge devices reliably using UART, I2C, SPI, Wi-Fi, BLE, and publish structured JSON telemetry via MQTT & HTTP/REST.",
            milestones: [
                "Wire I2C (SDA/SCL + pull-ups) and SPI buses to multi-sensor nodes",
                "Design MQTT topic hierarchies (e.g. home/living/sensor/temp) with QoS 0/1/2",
                "Handle Wi-Fi disconnects, backoff retries, and Last Will & Testament (LWT)",
                "Test real-time telemetry ingestion on ThingSpeak or Eclipse Mosquitto"
            ],
            docTitle: "MQTT Official Specification & Mosquitto Docs",
            docUrl: "https://mqtt.org/"
        },
        {
            step: 4,
            icon: "fa-cloud",
            title: "Smart Systems",
            bullets: "Home, Health, Industry",
            level: "Intermediate",
            details: "Architect automated closed-loop smart home, healthcare wearable, and smart agriculture nodes with cloud rules engines and edge inference.",
            milestones: [
                "Build threshold + hysteresis automation rules without relay chatter",
                "Stream live device states to Home Assistant, ThingsBoard, or AWS IoT Core",
                "Apply deep-sleep duty cycling on ESP32 for solar/battery nodes",
                "Deploy lightweight anomaly classification with Edge Impulse TinyML"
            ],
            docTitle: "Home Assistant & ThingsBoard Documentation",
            docUrl: "https://www.home-assistant.io/docs/"
        },
        {
            step: 5,
            icon: "fa-rocket",
            title: "Real-World Applications",
            bullets: "Edge AI, OTA, Security, Fleet",
            level: "Advanced",
            details: "Secure production IoT fleets using TLS certificates, signed OTA firmware updates, hardware watchdogs, and end-to-end validation.",
            milestones: [
                "Configure TLS/X.509 mutual authentication for AWS IoT Core",
                "Enable dual-partition OTA updates with rollback protection in ESP-IDF",
                "Stress-test packet loss, sensor disconnect, and brownout recovery",
                "Publish circuit schematic, BOM, firmware repo, and test evidence"
            ],
            docTitle: "AWS IoT Core Developer Guide",
            docUrl: "https://docs.aws.amazon.com/iot/latest/developerguide/what-is-aws-iot.html"
        }
    ],

    trendingSlides: [
        {
            id: "robot-car",
            icon: "fa-car-side",
            badge: "HOT HARDWARE",
            title: "Build a Smart Robot Car",
            subtitle: "IoT + ESP32/Arduino Obstacle & Wi-Fi Rover",
            projectId: "smart-robot-car",
            summary: "Control dual DC motors via L298N H-Bridge PWM, read HC-SR04 ultrasonic distance in real time, and stream obstacle telemetry over WebSockets."
        },
        {
            id: "weather-aqi-node",
            icon: "fa-cloud-sun-rain",
            badge: "REAL-TIME TELEMETRY",
            title: "ESP32 Weather & AQI Monitor",
            subtitle: "DHT22 + PMS5003 + Live Open-Meteo Sync",
            projectId: "weather-aqi-node",
            summary: "Sample temperature, humidity, and PM2.5 particulate density, apply a moving-average filter in C, and push JSON payloads to ThingSpeak."
        },
        {
            id: "mqtt-relay-hub",
            icon: "fa-house-signal",
            badge: "SMART HOME",
            title: "MQTT Smart Home Relay Hub",
            subtitle: "ESP32 + Mosquitto + Home Assistant",
            projectId: "smart-home-automation",
            summary: "Automate appliances safely using optoisolated relays, retained MQTT states, and hysteresis fan/light rules."
        },
        {
            id: "tinyml-vibration",
            icon: "fa-wave-square",
            badge: "AI + IOT",
            title: "TinyML Motor Fault Detector",
            subtitle: "ESP32 + MPU6050 + Edge Impulse",
            projectId: "tinyml-vibration",
            summary: "Capture 3-axis accelerometer vibration bursts via I2C and run on-device anomaly inference without constant cloud bandwidth."
        }
    ],

    modules: [
        {
            id: "embedded-systems",
            colorClass: "mod-purple",
            icon: "fa-microchip",
            title: "Embedded Systems",
            subtitle: "C / C++ Microcontrollers",
            level: "Beginner",
            duration: "4 Weeks · 25 C Labs",
            overview: "Build rock-solid firmware skills in C11 for 32-bit microcontrollers (ESP32, STM32) and 8-bit AVR (Arduino Uno). Learn memory layout, volatile registers, bitwise masks, interrupts, and FreeRTOS.",
            keyTopics: [
                "Fixed-width integers (<stdint.h>), endianness, and struct packing for telemetry packets",
                "Bitwise register manipulation: SET_BIT, CLEAR_BIT, TOGGLE_BIT, and READ_BIT macros",
                "Interrupt Service Routines (ISR), volatile flags, and lock-free ring buffers",
                "FreeRTOS task scheduling, queues, mutexes, and ESP-IDF component structure"
            ],
            cCode: `#include <stdio.h>
#include <stdint.h>

#define SET_BIT(reg, k)   ((reg) |= (1U << (k)))
#define CLEAR_BIT(reg, k) ((reg) &= ~(1U << (k)))

int main(void) {
    uint32_t gpio_out = 0x00;
    SET_BIT(gpio_out, 2);   // Turn ON Status LED on GPIO2
    SET_BIT(gpio_out, 5);   // Enable Relay Pin GPIO5
    CLEAR_BIT(gpio_out, 2); // Toggle OFF GPIO2
    printf("GPIO_OUT=0x%02X\\n", gpio_out);
    return 0;
}`,
            links: [
                { label: "Beej's Guide to C Programming", url: "https://beej.us/guide/bgc/" },
                { label: "Espressif ESP-IDF Official Guide", url: "https://docs.espressif.com/projects/esp-idf/en/stable/esp32/" },
                { label: "Mastering the FreeRTOS Kernel", url: "https://www.freertos.org/Documentation/02-Kernel/07-Books-and-manual/01-RTOS_book" }
            ]
        },
        {
            id: "iot-fundamentals",
            colorClass: "mod-blue",
            icon: "fa-wifi",
            title: "IoT Fundamentals",
            subtitle: "Sensors, Actuators, Protocols",
            level: "Beginner",
            duration: "4 Weeks · Protocols & Buses",
            overview: "Master the complete perception-to-network stack: analog/digital sensors, I2C/SPI/UART hardware buses, Wi-Fi/BLE networking, and lightweight messaging over MQTT & HTTP.",
            keyTopics: [
                "UART framing, baud rates, NMEA GPS sentences, and checksum verification",
                "I2C open-drain SDA/SCL addressing, pull-up sizing, and ACK/NACK debugging",
                "SPI full-duplex MOSI/MISO/SCK/CS timing and clock polarity/phase modes",
                "MQTT pub/sub broker architecture, QoS levels, retained messages, and Eclipse Mosquitto"
            ],
            cCode: `#include <stdio.h>
#include <stdint.h>

/* 12-bit ESP32 ADC count (0..4095) -> Soil moisture % (dry=3200, wet=1400) */
int main(void) {
    int adc = 2120;
    int pct = (3200 - adc) * 100 / (3200 - 1400);
    if (pct < 0) pct = 0;
    if (pct > 100) pct = 100;
    printf("ADC=%d Moisture=%d%%\\n", adc, pct);
    return 0;
}`,
            links: [
                { label: "MQTT.org Official Protocol", url: "https://mqtt.org/" },
                { label: "Eclipse Mosquitto Documentation", url: "https://mosquitto.org/documentation/" },
                { label: "Random Nerd Tutorials (ESP32)", url: "https://randomnerdtutorials.com/" }
            ]
        },
        {
            id: "smart-home-systems",
            colorClass: "mod-green",
            icon: "fa-house-chimney",
            title: "Smart Home Systems",
            subtitle: "Automation & Control",
            level: "Intermediate",
            duration: "3 Weeks · Closed-Loop Control",
            overview: "Engineer reliable home and building automation using hysteresis thresholds, PID feedback, optoisolated AC/DC switching, local-first Home Assistant integration, and power fail-safe recovery.",
            keyTopics: [
                "Hysteresis control loops to prevent relay chattering near setpoints",
                "Optoisolated relays, flyback diodes, and power rail separation for pumps/motors",
                "Integrating ESP32/ESPHome devices cleanly into Home Assistant dashboards",
                "Brownout detection, hardware watchdog timers, and safe default pin states"
            ],
            cCode: `#include <stdio.h>

/* Thermostat with 2C hysteresis band */
int main(void) {
    double temp = 31.2;
    int fan_on = 0;
    if (!fan_on && temp >= 30.0) fan_on = 1;
    else if (fan_on && temp <= 28.0) fan_on = 0;
    printf("Temp=%.1fC Fan=%s\\n", temp, fan_on ? "ON" : "OFF");
    return 0;
}`,
            links: [
                { label: "Home Assistant Official Docs", url: "https://www.home-assistant.io/docs/" },
                { label: "AM2302 / DHT22 Sensor Datasheet (PDF)", url: "https://cdn-shop.adafruit.com/datasheets/Digital+humidity+and+temperature+sensor+AM2302.pdf" },
                { label: "Arduino Official Documentation", url: "https://docs.arduino.cc/" }
            ]
        },
        {
            id: "iot-cloud-platforms",
            colorClass: "mod-amber",
            icon: "fa-cloud-arrow-up",
            title: "IoT Cloud Platforms",
            subtitle: "AWS, Firebase, ThingsBoard",
            level: "Intermediate",
            duration: "4 Weeks · Fleet & Telemetry",
            overview: "Stream telemetry at scale into cloud IoT platforms, store time-series readings, build real-time alert rules, and manage device shadows using AWS IoT Core, ThingsBoard, and Firebase.",
            keyTopics: [
                "AWS IoT Core Device Shadows, MQTT Rules Engine, and X.509 device identity",
                "ThingsBoard open-source rule chains, telemetry dashboards, and RPC commands",
                "Firebase Realtime Database synchronization for mobile & web IoT controllers",
                "MathWorks ThingSpeak HTTP/MQTT channels for sensor analytics"
            ],
            cCode: `#include <stdio.h>

int main(void) {
    const char *device = "ESP32-NODE-01";
    double temp_c = 29.4;
    int aqi = 48;
    printf("{\\"device\\":\\"%s\\",\\"tempC\\":%.1f,\\"aqi\\":%d}\\n", device, temp_c, aqi);
    return 0;
}`,
            links: [
                { label: "AWS IoT Core Developer Guide", url: "https://docs.aws.amazon.com/iot/latest/developerguide/what-is-aws-iot.html" },
                { label: "ThingsBoard Documentation", url: "https://thingsboard.io/docs/" },
                { label: "Firebase Realtime Database Docs", url: "https://firebase.google.com/docs/database" }
            ]
        },
        {
            id: "ai-iot-integration",
            colorClass: "mod-pink",
            icon: "fa-brain",
            title: "AI & IoT Integration",
            subtitle: "Machine Learning with IoT",
            level: "Advanced",
            duration: "4 Weeks · TinyML & Edge AI",
            overview: "Run machine learning directly on low-power microcontrollers (TinyML) using Edge Impulse, quantized int8 neural models, DSP feature extraction, and predictive maintenance pipelines.",
            keyTopics: [
                "Collecting balanced time-series accelerometer & audio datasets cleanly",
                "FFT spectral features and sliding-window RMS filtering in C",
                "Int8 quantization and deploying C++ inference libraries onto ESP32",
                "Hybrid Edge-to-Cloud alerts when anomaly confidence crosses thresholds"
            ],
            cCode: `#include <stdio.h>

/* Simple moving average + anomaly spike detector in C */
int main(void) {
    int samples[5] = {102, 105, 101, 104, 240};
    int sum = 0;
    for (int i = 0; i < 4; i++) sum += samples[i];
    int baseline = sum / 4;
    int delta = samples[4] - baseline;
    printf("Baseline=%d Latest=%d Spike=%s\\n", baseline, samples[4], delta > 50 ? "ALERT" : "NORMAL");
    return 0;
}`,
            links: [
                { label: "Edge Impulse Documentation", url: "https://docs.edgeimpulse.com/" },
                { label: "Espressif Technical Documents", url: "https://www.espressif.com/en/support/documents/technical-documents" },
                { label: "C Language Reference (cppreference)", url: "https://en.cppreference.com/w/c/language" }
            ]
        }
    ],

    cPresets: {
        hello: {
            label: "Hello IoT Device Banner",
            stdin: "",
            code: `#include <stdio.h>

int main(void) {
    printf("Hello IoT!\\n");
    printf("Node: ESP32-SMART-01 | Protocol: MQTT v5\\n");
    return 0;
}`
        },
        bitmask: {
            label: "GPIO Register Bitmask",
            stdin: "10 0",
            code: `#include <stdio.h>
#include <stdint.h>

int main(void) {
    uint32_t gpio = 0;
    int pin = 0;
    if (scanf("%u %d", &gpio, &pin) == 2) {
        gpio |= (1U << pin);
        printf("Updated GPIO Register = %u (0x%X)\\n", gpio, gpio);
    }
    return 0;
}`
        },
        adc: {
            label: "12-bit ADC Millivolt Scaling",
            stdin: "2048 3300",
            code: `#include <stdio.h>

int main(void) {
    int adc_raw, vref_mv;
    if (scanf("%d %d", &adc_raw, &vref_mv) == 2) {
        int mv = (adc_raw * vref_mv) / 4095;
        printf("ADC=%d -> Voltage=%d mV\\n", adc_raw, mv);
    }
    return 0;
}`
        },
        moving_avg: {
            label: "Sensor Noise Moving Average",
            stdin: "5\n210 215 220 218 217",
            code: `#include <stdio.h>

int main(void) {
    int n, x, sum = 0;
    if (scanf("%d", &n) != 1 || n <= 0) return 0;
    for (int i = 0; i < n; i++) {
        scanf("%d", &x);
        sum += x;
    }
    printf("Filtered Average = %.2f\\n", (double)sum / n);
    return 0;
}`
        },
        ring_buf: {
            label: "Telemetry Ring Buffer",
            stdin: "4\n10 20 30 40 50 60",
            code: `#include <stdio.h>

int main(void) {
    int cap, val, buf[64], head = 0, count = 0;
    if (scanf("%d", &cap) != 1 || cap <= 0) return 0;
    while (scanf("%d", &val) == 1) {
        buf[head] = val;
        head = (head + 1) % cap;
        if (count < cap) count++;
    }
    int start = (head - count + cap) % cap;
    for (int i = 0; i < count; i++) {
        printf("%d%s", buf[(start + i) % cap], i + 1 < count ? " " : "\\n");
    }
    return 0;
}`
        }
    },

    projects: [
        {
            id: "smart-irrigation",
            icon: "fa-seedling",
            title: "Smart Irrigation System",
            level: "Beginner · ESP32 + ADC",
            featured: true,
            summary: "Automated drip watering using capacitive soil moisture sensing, weather check, and relay pump safety cutoff.",
            hardware: ["ESP32 DevKit v1", "Capacitive Soil Moisture Sensor v1.2", "5V Optoisolated Relay Module", "5V Submersible Mini Pump + Flyback Diode", "DHT22 Ambient Sensor"],
            wiring: [
                "Soil Moisture AOUT -> ESP32 GPIO34 (ADC1_CH6, 3.3V powered)",
                "DHT22 DATA -> GPIO4 (with 10k pull-up to 3.3V)",
                "Relay IN -> GPIO26 (powered from separate 5V rail with common GND)"
            ],
            cSnippet: `#include <stdio.h>

int main(void) {
    int moisture_pct = 28; // Read from calibrated ADC
    int rain_forecast = 0; // Synced from Open-Meteo
    int pump_on = (moisture_pct < 35 && !rain_forecast);
    printf("Moisture=%d%% Rain=%d -> Pump=%s\\n", moisture_pct, rain_forecast, pump_on ? "ON" : "OFF");
    return 0;
}`,
            docUrl: "https://randomnerdtutorials.com/"
        },
        {
            id: "smart-home-automation",
            icon: "fa-house-signal",
            title: "Smart Home Automation",
            level: "Intermediate · MQTT + Home Assistant",
            featured: true,
            summary: "Control lights, fans, and climate rules locally over Wi-Fi + MQTT with retained device state recovery.",
            hardware: ["ESP32-WROOM-32", "4-Channel Opto Relay Board", "BME280 / DHT22 Sensor", "PIR Motion Sensor HC-SR501", "Local Raspberry Pi / PC running Mosquitto"],
            wiring: [
                "BME280 SDA/SCL -> GPIO21 / GPIO22 (I2C 3.3V)",
                "PIR OUT -> GPIO27 (Rising-edge interrupt)",
                "Relay IN1..IN4 -> GPIO16, GPIO17, GPIO18, GPIO19"
            ],
            cSnippet: `#include <stdio.h>

int main(void) {
    int motion = 1;
    double temp_c = 30.8;
    printf("MQTT -> {\\"light\\":%d,\\"fan\\":%d}\\n", motion, temp_c >= 30.0 ? 1 : 0);
    return 0;
}`,
            docUrl: "https://www.home-assistant.io/docs/"
        },
        {
            id: "health-monitoring",
            icon: "fa-heart-pulse",
            title: "Health Monitoring System",
            level: "Intermediate · I2C + Cloud Alerts",
            featured: true,
            summary: "Wearable vitals node measuring heart rate, SpO2, and body temperature with threshold emergency alerting.",
            hardware: ["ESP32 / ESP32-S3", "MAX30102 Pulse Oximeter (I2C)", "DS18B20 / MLX90614 Temp Sensor", "0.96\" OLED SSD1306", "LiPo Battery + TP4056 Charger"],
            wiring: [
                "MAX30102 + SSD1306 shared I2C -> SDA GPIO21, SCL GPIO22 (address 0x57 & 0x3C)",
                "DS18B20 DQ -> GPIO14 with 4.7k pull-up resistor",
                "Alert Buzzer -> GPIO25 (PWM tone)"
            ],
            cSnippet: `#include <stdio.h>

int main(void) {
    int bpm = 124, spo2 = 93;
    int alert = (bpm > 120 || bpm < 45 || spo2 < 94);
    printf("BPM=%d SpO2=%d%% Status=%s\\n", bpm, spo2, alert ? "ALERT" : "NORMAL");
    return 0;
}`,
            docUrl: "https://thingsboard.io/docs/"
        },
        {
            id: "smart-robot-car",
            icon: "fa-car-side",
            title: "Build a Smart Robot Car",
            level: "Beginner · PWM + Ultrasonic",
            featured: false,
            summary: "Wi-Fi teleoperated rover with automatic ultrasonic emergency braking and PWM speed ramps.",
            hardware: ["ESP32 / Arduino + ESP-01", "L298N Dual H-Bridge Motor Driver", "HC-SR04 Ultrasonic Sensor", "4WD Robot Chassis + 18650 Pack"],
            wiring: [
                "HC-SR04 TRIG -> GPIO5, ECHO -> GPIO18 (use 1k/2k voltage divider for 3.3V safety)",
                "L298N ENA/ENB -> PWM GPIO12/13, IN1..IN4 -> GPIO14,27,26,25"
            ],
            cSnippet: `#include <stdio.h>

int main(void) {
    int distance_cm = 18;
    printf("Dist=%dcm -> Command=%s\\n", distance_cm, distance_cm < 25 ? "BRAKE_AND_TURN" : "CRUISE_FORWARD");
    return 0;
}`,
            docUrl: "https://docs.arduino.cc/"
        },
        {
            id: "weather-aqi-node",
            icon: "fa-cloud-sun-rain",
            title: "ESP32 Weather & AQI Monitor",
            level: "Intermediate · UART + ThingSpeak",
            featured: false,
            summary: "Air quality and atmospheric telemetry node correlating local PM2.5 UART frames with cloud weather stations.",
            hardware: ["ESP32 DevKit", "PMS5003 PM2.5 Laser Sensor (UART)", "BME280 Pressure/Temp/Humidity", "Solar Panel + LiFePO4 Battery"],
            wiring: [
                "PMS5003 TX -> ESP32 RX2 (GPIO16, 9600 baud)",
                "BME280 -> I2C GPIO21/GPIO22"
            ],
            cSnippet: `#include <stdio.h>

int main(void) {
    int pm25 = 42;
    const char *band = pm25 <= 12 ? "GOOD" : pm25 <= 35 ? "MODERATE" : "UNHEALTHY_SENSITIVE";
    printf("PM2.5=%d ug/m3 Band=%s\\n", pm25, band);
    return 0;
}`,
            docUrl: "https://thingspeak.mathworks.com/channels/12397"
        },
        {
            id: "tinyml-vibration",
            icon: "fa-wave-square",
            title: "TinyML Motor Fault Detector",
            level: "Advanced · Edge AI + I2C",
            featured: false,
            summary: "Sample 3-axis accelerometer RMS vibration and flag abnormal bearing wear directly on the microcontroller.",
            hardware: ["ESP32-S3", "MPU6050 / ADXL345 IMU (I2C)", "Industrial Cooling Fan Test Rig"],
            wiring: [
                "MPU6050 SDA/SCL -> GPIO8/GPIO9 (ESP32-S3 I2C)",
                "INT -> GPIO4 for Data Ready FIFO burst read"
            ],
            cSnippet: `#include <stdio.h>

int main(void) {
    int peak_mg = 480;
    printf("Vibration=%dmg -> %s\\n", peak_mg, peak_mg > 350 ? "BEARING_ANOMALY" : "HEALTHY");
    return 0;
}`,
            docUrl: "https://docs.edgeimpulse.com/"
        }
    ],

    resources: [
        {
            category: "ebooks",
            type: "Free E-Book",
            title: "Beej's Guide to C Programming",
            source: "beej.us",
            description: "Complete practical guide covering C pointers, structs, memory safety, and bit manipulation.",
            url: "https://beej.us/guide/bgc/"
        },
        {
            category: "ebooks",
            type: "Free Technical Book",
            title: "Mastering the FreeRTOS Kernel",
            source: "freertos.org",
            description: "Official hands-on book on real-time tasks, queues, mutexes, timers, and ISR safety.",
            url: "https://www.freertos.org/Documentation/02-Kernel/07-Books-and-manual/01-RTOS_book"
        },
        {
            category: "ebooks",
            type: "Step-by-Step Notes",
            title: "Random Nerd Tutorials — ESP32 Guides",
            source: "randomnerdtutorials.com",
            description: "Hundreds of illustrated ESP32 Wi-Fi, MQTT, BLE, pinout, and sensor tutorials.",
            url: "https://randomnerdtutorials.com/"
        },
        {
            category: "ebooks",
            type: "Language Reference",
            title: "C Language & Standard Library Reference",
            source: "cppreference.com",
            description: "Authoritative C11 syntax, stdint, bitwise rules, and standard library documentation.",
            url: "https://en.cppreference.com/w/c/language"
        },
        {
            category: "videos",
            type: "Video Course Search",
            title: "ESP32 & IoT Smart Systems Full Course",
            source: "YouTube",
            description: "Hands-on ESP32 hardware wiring, Wi-Fi servers, MQTT, and smart automation videos.",
            url: "https://www.youtube.com/results?search_query=ESP32+IoT+smart+systems+full+course"
        },
        {
            category: "videos",
            type: "Video Tutorials",
            title: "Embedded C Bitwise, Pointers & Registers",
            source: "YouTube",
            description: "Deep-dive video lessons on embedded firmware register programming and memory.",
            url: "https://www.youtube.com/results?search_query=embedded+C+pointers+bitwise+registers+tutorial"
        },
        {
            category: "videos",
            type: "Video Tutorials",
            title: "MQTT, Mosquitto & Home Assistant Lab",
            source: "YouTube",
            description: "Step-by-step smart home automation video walkthroughs with ESP32 and MQTT.",
            url: "https://www.youtube.com/results?search_query=ESP32+MQTT+Home+Assistant+smart+home+tutorial"
        },
        {
            category: "videos",
            type: "Video Tutorials",
            title: "FreeRTOS Tasks, Queues & Interrupts",
            source: "YouTube",
            description: "Multitasking firmware architecture tutorials for ESP32 and ARM Cortex-M.",
            url: "https://www.youtube.com/results?search_query=FreeRTOS+ESP32+tasks+queues+interrupts+tutorial"
        },
        {
            category: "datasheets",
            type: "Official Datasheet Portal",
            title: "Espressif ESP32 Technical Documents & Datasheets",
            source: "espressif.com",
            description: "Official silicon datasheets, hardware design guidelines, and errata for ESP32/S3/C3.",
            url: "https://www.espressif.com/en/support/documents/technical-documents"
        },
        {
            category: "datasheets",
            type: "Framework Docs",
            title: "ESP-IDF Programming Guide (Official)",
            source: "docs.espressif.com",
            description: "Official Espressif SDK documentation for GPIO, ADC, I2C, SPI, Wi-Fi, BLE, and OTA.",
            url: "https://docs.espressif.com/projects/esp-idf/en/stable/esp32/"
        },
        {
            category: "datasheets",
            type: "Sensor Datasheet PDF",
            title: "DHT22 / AM2302 Digital Temp & Humidity PDF",
            source: "Adafruit / Aosong",
            description: "Pinout, timing diagram, operating voltage (3.3–5.5V), and accuracy curves.",
            url: "https://cdn-shop.adafruit.com/datasheets/Digital+humidity+and+temperature+sensor+AM2302.pdf"
        },
        {
            category: "datasheets",
            type: "Platform & Protocol Docs",
            title: "MQTT.org Standard & Eclipse Mosquitto",
            source: "mqtt.org / mosquitto.org",
            description: "Official MQTT v3.1.1 / v5.0 protocol overview and Mosquitto broker configuration.",
            url: "https://mqtt.org/"
        },
        {
            category: "datasheets",
            type: "Cloud & Edge Docs",
            title: "ThingsBoard, AWS IoT Core, Firebase & Edge Impulse",
            source: "thingsboard.io",
            description: "Official rule chains, telemetry APIs, device shadows, and TinyML deployment docs.",
            url: "https://thingsboard.io/docs/"
        },
        {
            category: "datasheets",
            type: "Arduino Official Docs",
            title: "Arduino Docs & Hardware Guides",
            source: "docs.arduino.cc",
            description: "Pinouts, Wire (I2C), SPI, Serial, and microcontroller starter documentation.",
            url: "https://docs.arduino.cc/"
        },
        {
            category: "community",
            type: "Official Forum",
            title: "Espressif ESP32 Official Developer Forum",
            source: "esp32.com",
            description: "Ask ESP-IDF, Wi-Fi/BLE, ADC calibration, and PCB hardware questions directly.",
            url: "https://www.esp32.com/"
        },
        {
            category: "community",
            type: "Community Q&A",
            title: "Arduino Official Community Forum",
            source: "forum.arduino.cc",
            description: "Active hardware debugging, sensor wiring checks, and sketch troubleshooting.",
            url: "https://forum.arduino.cc/"
        },
        {
            category: "community",
            type: "Engineering Q&A",
            title: "Electrical Engineering StackExchange",
            source: "electronics.stackexchange.com",
            description: "Peer-reviewed answers on flyback diodes, pull-up resistors, power rails, and EMI.",
            url: "https://electronics.stackexchange.com/"
        },
        {
            category: "community",
            type: "Open-Source Code",
            title: "Espressif ESP-IDF GitHub Repository",
            source: "github.com",
            description: "Inspect official C drivers, FreeRTOS examples, and release changelogs.",
            url: "https://github.com/espressif/esp-idf"
        }
    ],

    career: {
        roles: [
            { title: "IoT Firmware Engineer", skills: "Embedded C, ESP-IDF / STM32, FreeRTOS, I2C/SPI/UART, OTA & Debugging", focus: "Low-level microcontroller code, power budgets, and reliable peripheral drivers." },
            { title: "IoT Cloud & Backend Engineer", skills: "MQTT, AWS IoT Core / Azure IoT, Python / Node.js, Time-Series DB, REST", focus: "Ingesting device fleets, device shadows, rule engines, and alert pipelines." },
            { title: "Smart Systems / Edge AI Engineer", skills: "C/C++, Python, Edge Impulse TinyML, Signal Filtering, Home Assistant", focus: "Deploying lightweight ML and closed-loop smart automation onto edge MCUs." },
            { title: "Hardware & Validation Engineer", skills: "Multimeter, Logic Analyzer, Schematics, Relay/Power Isolation, Automated QA", focus: "Validating board voltage limits, disconnect recovery, and EMI resilience." }
        ],
        certifications: [
            { title: "Cisco NetAcad: Introduction to IoT & Digital Transformation", provider: "Cisco Networking Academy (Free Online Course)", url: "https://www.netacad.com/courses/iot/introduction-iot-digital-transformation" },
            { title: "AWS Skill Builder: AWS IoT Learning Plan Foundations", provider: "AWS Skill Builder (Free Online Course)", url: "https://skillbuilder.aws/learn/course/external/view/elearning/aws-iot-learning-plan-foundations" },
            { title: "AWS Skill Builder: Getting Started with AWS IoT", provider: "AWS Skill Builder (Digital Course)", url: "https://skillbuilder.aws/learn/course/external/view/elearning/getting-started-with-aws-iot" },
            { title: "Microsoft Certified: Azure IoT Developer Specialty (AZ-220)", provider: "Microsoft Learn (Online Course & Exam)", url: "https://learn.microsoft.com/en-us/credentials/certifications/exams/az-220/" },
            { title: "Internet of Things Specializations", provider: "Coursera", url: "https://www.coursera.org/search?query=internet%20of%20things" }
        ],
        interviewQA: [
            { q: "Why must a global flag shared between an ISR and main loop be declared volatile in C?", a: "Because the compiler might otherwise cache the variable in a CPU register during optimization and miss updates triggered asynchronously inside the interrupt service routine. Note: volatile prevents compiler optimization, while critical sections/atomics prevent race conditions." },
            { q: "Why should ESP32 never power a 5V DC water pump directly from a GPIO pin?", a: "ESP32 GPIO pins source/sink only ~20–40 mA at 3.3V. A pump draws hundreds of mA and creates inductive voltage spikes when turned off, so you must isolate it with an optoisolated relay or MOSFET + flyback diode across the motor terminals." },
            { q: "Compare MQTT vs HTTP for battery-powered IoT sensor nodes.", a: "HTTP is request-response with larger headers and TCP setup overhead per call. MQTT keeps a lightweight persistent pub/sub connection (2-byte fixed header), supports QoS 0/1/2 and Last Will & Testament, and drastically lowers bandwidth and wake time for telemetry fleets." },
            { q: "Why do I2C SDA and SCL lines require pull-up resistors?", a: "I2C uses open-drain/open-collector drivers that can only pull lines LOW. External pull-up resistors (commonly 4.7k or 10k to 3.3V) bring the bus back HIGH when idle; without them, transitions fail or stay stuck low." }
        ]
    },

    certQuiz: [
        {
            q: "Which C qualifier prevents the compiler from caching a memory-mapped peripheral register value across reads?",
            options: ["const", "volatile", "static", "register"],
            answer: 1
        },
        {
            q: "In an I2C bus connecting an ESP32 and a BME280 sensor, which two signal lines carry clock and data?",
            options: ["MOSI & MISO", "TX & RX", "SCL & SDA", "TRIG & ECHO"],
            answer: 2
        },
        {
            q: "Which C expression safely sets bit 4 of a uint32_t register reg without changing other bits?",
            options: ["reg = (1U << 4)", "reg |= (1U << 4)", "reg &= ~(1U << 4)", "reg ^= (1U << 4)"],
            answer: 1
        },
        {
            q: "Why do we add a hysteresis band (e.g., ON at 30C, OFF at 28C) in smart thermostat relays?",
            options: ["To reduce I2C baud rate", "To prevent rapid relay chattering near the threshold", "To bypass pull-up resistors", "To increase flash memory"],
            answer: 1
        },
        {
            q: "Which protocol feature notifies subscribers automatically if an IoT node disconnects unexpectedly?",
            options: ["MQTT Last Will and Testament (LWT)", "HTTP GET query string", "UART Stop Bit", "SPI Chip Select"],
            answer: 0
        },
        {
            q: "What is the purpose of a flyback diode across a DC relay coil or mini water pump?",
            options: ["Increase Wi-Fi RSSI", "Clamp inductive reverse-voltage spikes safely", "Convert 3.3V to 12V", "Calibrate the ADC"],
            answer: 1
        },
        {
            q: "On a 12-bit ADC (0..4095) with 3.3V reference, approximately what voltage corresponds to count 2048?",
            options: ["0.33 V", "1.65 V", "2.50 V", "3.30 V"],
            answer: 1
        },
        {
            q: "Why should capacitive soil moisture sensors be preferred over bare resistive probes in long-term irrigation?",
            options: ["They run without power", "They prevent electrolytic corrosion of the probe in wet soil", "They measure barometric pressure", "They eliminate the microcontroller"],
            answer: 1
        }
    ]
};

