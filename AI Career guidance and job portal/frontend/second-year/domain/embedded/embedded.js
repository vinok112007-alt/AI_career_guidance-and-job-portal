const curriculum = [
    {
        stage: "01", name: "Programming & circuits", weeks: [
            ["C foundations", "Types, expressions, control flow, functions; compile small programs with warnings enabled."],
            ["Arrays, pointers & memory", "Arrays, pointers, strings, structs, stack vs heap, lifetime and safe bounds."],
            ["Bitwise C & build workflow", "Masks, shifts, enums, header/source files, compiler flags and Git basics."],
            ["Electricity & components", "Voltage, current, resistance, Ohm's law, LEDs, resistors, polarity and multimeter safety."]
        ]
    },
    {
        stage: "02", name: "Digital & microcontrollers", weeks: [
            ["Digital logic", "Binary and hexadecimal, logic gates, truth tables, flip-flops and combinational logic."],
            ["MCU architecture", "CPU, registers, flash, SRAM, memory map, clock, reset and reading a board datasheet."],
            ["GPIO & safe wiring", "Input/output modes, pull-up/down resistors, debouncing and board voltage limits."],
            ["Timers, PWM & interrupts", "Timer concepts, PWM duty cycle, interrupt service routines and shared-state basics."]
        ]
    },
    {
        stage: "03", name: "Peripherals & protocols", weeks: [
            ["ADC & sensor sampling", "Resolution, reference voltage, quantisation, sampling and sensor calibration."],
            ["UART & serial debugging", "Baud rate, framing, logs, serial monitors and interpreting a simple device protocol."],
            ["I2C in practice", "Addressing, ACK/NACK, pull-ups, bus scanning and reading a sensor register map."],
            ["SPI & interface trade-offs", "Clock polarity/phase, chip select, throughput trade-offs and bus troubleshooting."]
        ]
    },
    {
        stage: "04", name: "Firmware engineering", weeks: [
            ["Drivers & modular firmware", "Separate application logic, hardware abstraction and peripheral drivers."],
            ["Debugging & test habits", "Breakpoints, watch expressions, serial traces, assertions and reproduce-before-fix."],
            ["Reliability & fault handling", "Timeouts, invalid input, watchdog purpose, error states and safe recovery."],
            ["Power, datasheets & constraints", "Sleep modes, current budgets, timing budgets, errata and component limits."]
        ]
    },
    {
        stage: "05", name: "RTOS & connected devices", weeks: [
            ["Concurrency foundations", "Tasks, scheduling, priorities, blocking, race conditions and deterministic timing."],
            ["FreeRTOS building blocks", "Queues, semaphores, mutexes, task notifications and stack sizing concepts."],
            ["ESP-IDF foundations", "Configure an ESP32 project with Espressif's official framework and component model."],
            ["Device communication", "Wi-Fi/BLE concepts, network failure paths, credentials handling and message boundaries."]
        ]
    },
    {
        stage: "06", name: "Projects & placement", weeks: [
            ["Capstone design & scope", "Write requirements, choose accessible hardware, draw a block diagram and identify risks."],
            ["Integrate & validate", "Build sensor-to-output behaviour; test normal, edge, disconnect and recovery cases."],
            ["Portfolio & technical explanation", "Publish setup steps, wiring, test evidence, design decisions and known limitations."],
            ["Placement revision & mock interview", "Revise C, electronics, MCU, interfaces, RTOS; solve aptitude questions and explain projects aloud."]
        ]
    }
];

const resources = [
    { title: "Arduino analog input notes", source: "Arduino Documentation", category: "hardware", kind: "Official notes", description: "ADC readings, input pins and pull-ups from Arduino's microcontroller documentation.", url: "https://docs.arduino.cc/learn/microcontrollers/analog-input/" },
    { title: "Arduino I2C protocol guide", source: "Arduino Documentation", category: "hardware", kind: "Official notes", description: "I2C wiring, SDA/SCL, Wire library usage and example sensor connections.", url: "https://docs.arduino.cc/learn/communication/wire/" },
    { title: "Arduino multimeter basics", source: "Arduino Documentation", category: "hardware", kind: "Official notes", description: "How to use a multimeter to measure voltage, resistance, continuity and current safely.", url: "https://docs.arduino.cc/learn/electronics/multimeter-basics/" },
    { title: "C language reference", source: "cppreference", category: "firmware", kind: "Language reference", description: "C language syntax and semantics reference. Use alongside compiler practice and course notes.", url: "https://en.cppreference.com/w/c/language" },
    { title: "ESP-IDF Programming Guide", source: "Espressif Systems", category: "firmware", kind: "Official framework docs", description: "Official documentation for ESP32-series chips, project setup, APIs and hardware guides.", url: "https://docs.espressif.com/projects/esp-idf/en/stable/esp32/" },
    { title: "FreeRTOS: beginner's guide", source: "FreeRTOS / AWS", category: "rtos", kind: "Official RTOS docs", description: "Start with RTOS concepts and guided material from the FreeRTOS project.", url: "https://www.freertos.org/Documentation/01-FreeRTOS-quick-start/01-Beginners-guide/00-Overview" },
    { title: "Mastering the FreeRTOS Kernel", source: "FreeRTOS / AWS", category: "rtos", kind: "Free technical book", description: "Hands-on guide to the real-time kernel, with a maintained online edition and downloadable formats.", url: "https://www.freertos.org/Documentation/02-Kernel/07-Books-and-manual/01-RTOS_book" },
    { title: "Zephyr: getting started", source: "Zephyr Project", category: "rtos", kind: "Official RTOS docs", description: "A second RTOS ecosystem to explore after learning MCU and scheduling fundamentals.", url: "https://docs.zephyrproject.org/latest/develop/getting_started/index.html" },
    { title: "GDB user manual", source: "GNU Project", category: "firmware", kind: "Tool documentation", description: "Learn the debugger's core commands for breakpoints, stepping, inspection and backtraces.", url: "https://sourceware.org/gdb/current/onlinedocs/gdb.html/" },
    { title: "Arduino: microcontroller tutorials", source: "YouTube search", category: "video", kind: "Topic video search", description: "Open current results for Arduino's official learning channel and MCU tutorial topics.", url: "https://www.youtube.com/results?search_query=Arduino+official+microcontroller+tutorial+GPIO+ADC+PWM" },
    { title: "UART, I2C & SPI explained", source: "YouTube search", category: "video", kind: "Topic video search", description: "Find visual explanations of serial buses; compare them with the official protocol notes above.", url: "https://www.youtube.com/results?search_query=UART+I2C+SPI+protocol+explained+embedded+systems" },
    { title: "FreeRTOS task & queue tutorials", source: "YouTube search", category: "video", kind: "Topic video search", description: "Current video results for task scheduling, queues and synchronization fundamentals.", url: "https://www.youtube.com/results?search_query=FreeRTOS+tasks+queues+semaphores+tutorial" }
];

const modules = [
    { id: 1, title: "Embedded Systems Basics", level: "Beginner", icon: "fa-microchip", summary: "What makes a computer embedded, and how firmware connects inputs, processing and outputs.", concepts: ["Embedded vs general-purpose systems; dedicated function and constraints", "Input → compute → output architecture and hardware/firmware boundary", "Timing, memory, energy, cost and reliability as design constraints", "Read a board overview and identify its MCU, power input and peripherals"], weeks: ["Embedded system anatomy and block diagrams", "Requirements, latency and resource limits", "Board, MCU and toolchain orientation", "Build and explain a tiny input-to-output behaviour"], lab: "Draw a block diagram for a digital thermometer: sensor, MCU, display, power and data flow. Label which parts are hardware and firmware.", sources: [{ label: "Arduino getting started guide", url: "https://docs.arduino.cc/learn/starting-guide/getting-started-arduino/" }, { label: "Embedded systems topic videos", url: "https://www.youtube.com/results?search_query=embedded+systems+introduction+microcontroller+block+diagram" }] },
    { id: 2, title: "Microcontrollers & ARM", level: "Beginner", icon: "fa-memory", summary: "Understand MCU cores, registers, memory, GPIO, clocks and the board datasheet.", concepts: ["CPU core, registers, program counter and instruction execution", "Flash, SRAM, memory map, reset and clock source", "GPIO direction, logic levels, pull resistors and pin multiplexing", "Use the exact board datasheet and pinout; never assume voltage tolerance"], weeks: ["MCU architecture and memory map", "GPIO inputs, outputs and pull resistors", "Clocks, reset and pin configuration", "Read a real board datasheet and pinout"], lab: "Choose an available board. Find its MCU model, logic voltage, flash/RAM sizes and one GPIO limit in its manufacturer documentation; note the source page.", sources: [{ label: "Arduino digital pins and GPIO notes", url: "https://docs.arduino.cc/learn/microcontrollers/digital-pins/" }, { label: "Microcontroller fundamentals video search", url: "https://www.youtube.com/results?search_query=ARM+Cortex-M+microcontroller+architecture+registers+memory+map" }] },
    { id: 3, title: "C Programming for Embedded", level: "Beginner", icon: "fa-code", summary: "Build a careful C foundation for constrained devices, peripheral registers and reliable firmware.", concepts: ["Fixed-width integer types, arrays, pointers, structs and function boundaries", "Bit masks and shifts for setting, clearing and checking register bits", "const and volatile: what they mean and what they do not guarantee", "Compiler warnings, integer promotions, bounds and undefined behaviour"], weeks: ["Types, control flow, functions and compiler warnings", "Pointers, arrays, structs and object lifetime", "Bitwise masks and fixed-width integer types", "volatile, const and safe peripheral access concepts"], lab: "Write and test C functions that set, clear and test one bit in a uint32_t value. Add boundary cases and compile with warnings enabled.", sources: [{ label: "C language reference", url: "https://en.cppreference.com/w/c/language" }, { label: "Embedded C bitwise programming videos", url: "https://www.youtube.com/results?search_query=embedded+C+bitwise+operations+pointers+volatile" }] },
    { id: 4, title: "Digital Electronics", level: "Beginner", icon: "fa-wave-square", summary: "Learn binary logic and practical circuit concepts needed to connect firmware to pins safely.", concepts: ["Binary/hex conversion, Boolean operators and truth tables", "Combinational logic, latches and flip-flops at an introductory level", "Voltage, current, resistance, Ohm's law and power dissipation", "Floating inputs, pull-ups, current limiting and safe measurement"], weeks: ["Number systems and logic gates", "Boolean expressions and truth tables", "Voltage, current, resistance and LEDs", "Pull-ups, switches and reading a simple schematic"], lab: "Create a truth table for a two-input alarm condition. Separately calculate an LED current-limiting resistor from the actual LED and board specifications before wiring.", sources: [{ label: "Arduino multimeter basics", url: "https://docs.arduino.cc/learn/electronics/multimeter-basics/" }, { label: "Digital logic fundamentals video search", url: "https://www.youtube.com/results?search_query=digital+logic+gates+truth+tables+beginner+electronics" }] },
    { id: 5, title: "Sensors & Actuators", level: "Beginner", icon: "fa-tower-broadcast", summary: "Acquire signals from sensors and drive outputs while respecting electrical and timing limits.", concepts: ["Analog vs digital sensors; units, range and calibration", "ADC resolution/reference and noise-aware sampling", "PWM output and the difference between signal control and load power", "Transistor/driver use for loads beyond a GPIO pin's rating"], weeks: ["Digital and analog sensor interfaces", "ADC readings, reference and calibration", "PWM, servo and motor control concepts", "Filtering, thresholding and measurement error"], lab: "Record a sensor's datasheet range and interface. Design a sampling table with units, valid range and an explicit invalid/disconnected reading state.", sources: [{ label: "Arduino microcontroller and analog notes", url: "https://docs.arduino.cc/learn/microcontrollers/analog-input/" }, { label: "Arduino motors and sensors videos", url: "https://www.youtube.com/results?search_query=Arduino+sensor+ADC+PWM+servo+motor+beginner+tutorial" }] },
    { id: 6, title: "Interfacing Techniques", level: "Intermediate", icon: "fa-sliders", summary: "Connect displays, keypads and loads through appropriate interfaces and well-separated drivers.", concepts: ["Separate application logic from peripheral-driver code", "LCD/display and keypad scan concepts; debounce mechanical switches", "ADC/DAC roles and when a DAC is distinct from PWM", "Output-driver stages, protection and manufacturer current limits"], weeks: ["Digital input: switches, keys and debouncing", "Displays and character/graphic output concepts", "ADC/DAC and signal conversion", "Drivers for relays, motors and other loads"], lab: "Plan a keypad-to-display menu: sketch input events, menu states, display updates and invalid-key behaviour before writing driver code.", sources: [{ label: "Arduino LCD and electronics guides", url: "https://docs.arduino.cc/learn/electronics/lcd-displays/" }, { label: "Embedded display and keypad video search", url: "https://www.youtube.com/results?search_query=microcontroller+LCD+keypad+interfacing+debouncing+tutorial" }] },
    { id: 7, title: "Communication Protocols", level: "Intermediate", icon: "fa-satellite-dish", summary: "Compare UART, I2C and SPI, inspect timing and diagnose bus-level failures.", concepts: ["UART asynchronous framing, baud rate and TX/RX wiring", "I2C addressing, ACK/NACK, SDA/SCL and pull-up resistors", "SPI clock, chip select, data lines and mode compatibility", "Protocol choice based on topology, throughput, pins and device support"], weeks: ["UART framing and serial logs", "I2C transactions and bus checks", "SPI mode, chip select and data flow", "Compare protocols and diagnose a no-response device"], lab: "Create a protocol comparison sheet using one real peripheral datasheet: wires, topology, supported speed, address/chip-select and one failure symptom.", sources: [{ label: "Arduino I2C protocol guide", url: "https://docs.arduino.cc/learn/communication/wire/" }, { label: "UART, I2C and SPI explained videos", url: "https://www.youtube.com/results?search_query=UART+I2C+SPI+protocol+comparison+embedded" }] },
    { id: 8, title: "RTOS & Embedded OS", level: "Advanced", icon: "fa-clock", summary: "Structure time-sensitive firmware with tasks, synchronization and bounded resource use.", concepts: ["Tasks, priorities, preemption, blocking and scheduling behaviour", "Queues for passing data; mutexes and semaphores for synchronization", "Race conditions, priority inversion and shared-state risks", "Stack sizing, timing assumptions and watchdog/failure behaviour"], weeks: ["Concurrency and scheduling basics", "FreeRTOS tasks, delays and priorities", "Queues, mutexes and semaphores", "Timing, stack and failure-path review"], lab: "Design a producer/consumer sensor pipeline. Specify queue item, queue-full behaviour, task priorities and how a slow consumer is handled.", sources: [{ label: "FreeRTOS beginner's guide", url: "https://www.freertos.org/Documentation/01-FreeRTOS-quick-start/01-Beginners-guide/00-Overview" }, { label: "Mastering the FreeRTOS Kernel", url: "https://www.freertos.org/Documentation/02-Kernel/07-Books-and-manual/01-RTOS_book" }] },
    { id: 9, title: "IoT & Advanced Embedded", level: "Advanced", icon: "fa-cloud", summary: "Connect a device using its vendor framework, and plan for security and unreliable networks.", concepts: ["ESP-IDF project setup, components and target configuration", "Wi-Fi/BLE connectivity and network loss/retry states", "Device identity, credential handling and least exposure of secrets", "Telemetry boundaries, message validation and edge processing"], weeks: ["ESP-IDF project and component structure", "Wi-Fi/BLE concepts and connectivity states", "Device-to-service messaging concepts", "Security, recovery and power review"], lab: "Write a connection-state diagram with disconnected, connecting, connected and retry states. Do not put credentials in source control.", sources: [{ label: "Espressif ESP-IDF Programming Guide", url: "https://docs.espressif.com/projects/esp-idf/en/stable/esp32/" }, { label: "Arduino IoT Cloud introduction", url: "https://docs.arduino.cc/learn/starting-guide/arduino-iot-cloud/" }] }
];

modules.push({
    id: 10,
    title: "C Programming & Practice",
    level: "Beginner",
    icon: "fa-code",
    summary: "Learn C fundamentals, then solve 100 progressively harder coding problems with a real C compiler.",
    concepts: ["C program structure, types, operators, decisions and loops", "Functions, arrays, strings, pointers and structs", "Bitwise operations, memory safety and standard input/output", "Problem-solving patterns with test cases and complexity reasoning"],
    weeks: ["Types, expressions, conditions and loops", "Functions, arrays and strings", "Pointers, structs and bitwise operations", "Solve C challenges and explain time/space complexity"],
    lab: "Choose five problems from different topics. Write, compile and run each solution; add one edge case beyond the provided tests and note why it matters.",
    sources: [
        { label: "C language reference", url: "https://en.cppreference.com/w/c/language" },
        { label: "C programming video lessons", url: "https://www.youtube.com/results?search_query=C+programming+tutorial+beginner+arrays+pointers+functions" }
    ]
});

window.EMBEDDED_MODULES = modules;

const projects = [
    { title: "GPIO status light and button", level: "Beginner · GPIO", accent: "#22ddff", summary: "Read a button and control an LED with defined input state and visible feedback.", steps: ["Check the board pinout and logic voltage", "Add a pull resistor or supported internal pull-up", "Debounce the button and document observed behaviour"] },
    { title: "Sensor measurement logger", level: "Beginner · ADC", accent: "#ffbd4a", summary: "Sample one sensor, validate its range and report readings with units over serial.", steps: ["Read the sensor datasheet and wiring requirements", "Convert raw readings and label units", "Handle disconnected or out-of-range readings"] },
    { title: "I2C display instrument", level: "Intermediate · I2C", accent: "#38d9a9", summary: "Read a supported I2C sensor and display a measured value with clear status.", steps: ["Identify address and voltage from device documentation", "Confirm SDA/SCL and pull-up requirements", "Test ACK, timeout and missing-device cases"] },
    { title: "RTOS sensor pipeline", level: "Intermediate · FreeRTOS", accent: "#bd75ff", summary: "Separate sampling and reporting tasks with a queue and explicit full-queue behaviour.", steps: ["Define task periods and queue item type", "Choose priorities and synchronization deliberately", "Measure and document observed timing on your target"] },
    { title: "Connected environmental monitor", level: "Advanced · ESP-IDF", accent: "#4e9fff", summary: "Connect a real sensor node and handle network loss without blocking acquisition forever.", steps: ["Use the board's official ESP-IDF setup", "Keep sensor sampling independent of network retry", "Document credential handling, reconnect and test evidence"] }
];

const plannerSessions = [
    ["Read and outline", "Study one module's notes; write three concepts in your own words."],
    ["C practice", "Compile a short C exercise with warnings; test a boundary case."],
    ["Hardware or simulator lab", "Run the selected module's lab and record what you actually observe."],
    ["Debug and document", "Reproduce one issue, inspect evidence and write the fix or remaining question."],
    ["Review and explain", "Answer a quiz question and explain one project design choice aloud."]
];

const questions = [
    { topic: "C & memory", prompt: "What is the primary purpose of the volatile qualifier for a memory-mapped peripheral register?", options: ["It makes access atomic", "It tells the compiler the value may change outside normal program flow", "It stores the variable in flash", "It prevents interrupts"], answer: 1, explanation: "A peripheral or ISR may change the value independently, so volatile prevents the compiler from assuming it remains unchanged. It does not make access atomic." },
    { topic: "Digital logic", prompt: "An 8-bit unsigned register contains 0x35. What is the result of setting bit 3 with value |= (1u << 3)?", options: ["0x3D", "0x35", "0x2D", "0xBD"], answer: 0, explanation: "0x35 is 0011 0101. OR-ing with 0000 1000 sets bit 3 and gives 0011 1101, or 0x3D." },
    { topic: "Electronics", prompt: "A 5 V source drives an LED with a 2 V forward drop at 10 mA. By Ohm's law, what resistor is approximately needed?", options: ["30 ohms", "300 ohms", "500 ohms", "700 ohms"], answer: 1, explanation: "The resistor drops 3 V. R = V / I = 3 V / 0.01 A = 300 ohms. Check actual LED and resistor ratings in a real circuit." },
    { topic: "Protocols", prompt: "Which two signal lines are normally used by I2C for data and clock?", options: ["MOSI and MISO", "TX and RX", "SDA and SCL", "CLK and CS"], answer: 2, explanation: "I2C uses SDA for serial data and SCL for serial clock. The bus also requires suitable pull-ups for the selected voltage and devices." },
    { topic: "MCU fundamentals", prompt: "Why is a pull-up or pull-down often used on a digital input?", options: ["To prevent a disconnected input from floating", "To increase the CPU clock", "To convert analog to digital", "To reduce flash usage"], answer: 0, explanation: "A defined pull resistor keeps an un-driven input at a known logic level instead of allowing a floating, noise-sensitive value." },
    { topic: "RTOS", prompt: "What is a common reason to use a queue between two RTOS tasks?", options: ["Transfer data safely between producer and consumer tasks", "Disable the scheduler permanently", "Replace all interrupts", "Increase the microcontroller's RAM"], answer: 0, explanation: "A queue provides a synchronization mechanism for passing data between tasks. Queue capacity and blocking behaviour still need design." },
    { topic: "Quantitative aptitude", prompt: "A periodic sensor task runs every 20 ms. How many times does it run in one second?", options: ["20", "40", "50", "200"], answer: 2, explanation: "One second is 1000 ms, so 1000 / 20 = 50 task periods per second." },
    { topic: "Quantitative aptitude", prompt: "A 12-bit ADC uses a 3.3 V reference. Approximately what voltage step corresponds to one count using 2^12 levels?", options: ["0.081 mV", "0.806 mV", "8.06 mV", "80.6 mV"], answer: 1, explanation: "3.3 V / 4096 is about 0.000806 V, or 0.806 mV per count. Actual endpoint conventions can affect the exact conversion." }
];

const STORAGE_KEY = "careerGuide.embeddedSystems.progress.v1";
let completed = readProgress();
let activeQuestion = 0;
let selectedAnswer = null;
let answerLocked = false;
let quizFinished = false;
let score = 0;
let answered = 0;
const completedModules = readSet("careerGuide.embeddedSystems.modules.v1", 9);
const completedProjects = readSet("careerGuide.embeddedSystems.projects.v1", 5);
const completedSessions = readSet("careerGuide.embeddedSystems.sessions.v1", 5);
let bestQuizScore = Number(localStorage.getItem("careerGuide.embeddedSystems.quizBest.v1")) || 0;

function readSet(key, max) {
    try {
        const values = JSON.parse(localStorage.getItem(key) || "[]");
        return new Set(Array.isArray(values) ? values.filter(value => Number.isInteger(value) && value >= 1 && value <= max) : []);
    } catch {
        return new Set();
    }
}

function saveSet(key, values) {
    try { localStorage.setItem(key, JSON.stringify([...values].sort((a, b) => a - b))); } catch { /* Keep this session usable if browser storage is unavailable. */ }
}

function readProgress() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        return new Set(Array.isArray(saved) ? saved.filter(value => Number.isInteger(value) && value >= 1 && value <= 24) : []);
    } catch {
        return new Set();
    }
}

function renderRoadmap() {
    const root = document.getElementById("roadmapGrid");
    root.innerHTML = curriculum.map((stage, stageIndex) => {
        const startWeek = stageIndex * 4 + 1;
        const done = stage.weeks.filter((_, offset) => completed.has(startWeek + offset)).length;
        const rows = stage.weeks.map(([title, detail], offset) => {
            const week = startWeek + offset;
            return `<label class="week-row"><span class="week-no">W${String(week).padStart(2, "0")}</span><span class="week-content"><strong>${title}</strong><small>${detail}</small></span><input type="checkbox" data-week="${week}" aria-label="Mark week ${week}: ${title} complete" ${completed.has(week) ? "checked" : ""}></label>`;
        }).join("");
        return `<article class="stage-card"><div class="stage-top"><span class="stage-kicker">STAGE ${stage.stage} / WEEKS ${String(startWeek).padStart(2, "0")}–${String(startWeek + 3).padStart(2, "0")}</span><span class="stage-count">${done}/4 DONE</span></div><h3>${stage.name}</h3><p>${stageIndex < 4 ? "Learn the concept, then verify it with a small experiment or code exercise." : "Apply the concepts, record evidence, and practise explaining your decisions."}</p><div class="week-list">${rows}</div></article>`;
    }).join("");
    root.querySelectorAll("input[data-week]").forEach(input => input.addEventListener("change", () => {
        const week = Number(input.dataset.week);
        if (input.checked) completed.add(week); else completed.delete(week);
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...completed].sort((a, b) => a - b))); } catch { /* Progress remains available for this page session. */ }
        updateProgress();
        renderRoadmap();
    }));
    updateProgress();
}

function updateProgress() {
    const moduleCount = completedModules.size;
    const projectCount = completedProjects.size;
    const percent = Math.round((moduleCount + projectCount) / 15 * 100);
    document.getElementById("progressPercent").textContent = `${percent}%`;
    document.getElementById("progressBar").style.width = `${percent}%`;
    document.getElementById("completedCount").textContent = moduleCount;
    document.getElementById("projectDoneCount").textContent = projectCount;
    document.getElementById("projectsHeadingCount").textContent = projectCount;
    document.getElementById("quizBestScore").textContent = bestQuizScore ? `${bestQuizScore} / ${questions.length}` : "--";
    document.getElementById("plannerProgress").textContent = `${completedSessions.size} of ${plannerSessions.length} sessions checked`;
    const next = curriculum.flatMap((stage, index) => stage.weeks.map(([title], offset) => ({ week: index * 4 + offset + 1, title }))).find(item => !completed.has(item.week));
    document.getElementById("nextMilestone").textContent = next ? `Week ${String(next.week).padStart(2, "0")} · ${next.title}` : "All milestones complete";
}

function renderModules(level = "all", query = "") {
    const root = document.getElementById("moduleGrid");
    const normalized = query.trim().toLowerCase();
    const accents = ["#20dfff", "#ffbd42", "#a979ff", "#28e4a5", "#22dfff", "#ffb93d", "#b36cff", "#30e9a1", "#28aaff", "#ff74c8"];
    const matching = modules.filter(module => (level === "all" || module.level === level) && (!normalized || `${module.title} ${module.summary} ${module.concepts.join(" ")} ${module.weeks.join(" ")}`.toLowerCase().includes(normalized)));
    root.innerHTML = matching.length ? matching.map(module => `<button class="module-card" type="button" data-module="${module.id}" style="--module-accent:${accents[module.id - 1]}"><span class="module-icon"><i class="fa-solid ${module.icon}"></i></span><span class="module-copy"><span class="module-meta">MODULE ${module.id} · ${module.level.toUpperCase()}</span><strong>${module.title}</strong><span>${module.summary}</span></span><span class="module-arrow"><i class="fa-solid fa-arrow-right"></i></span><span class="module-status">${completedModules.has(module.id) ? "COMPLETED" : "NOT STARTED"}</span></button>`).join("") : `<div class="empty-state">No modules match this search. Try another keyword or level.</div>`;
    root.querySelectorAll("[data-module]").forEach(button => {
        button.addEventListener("click", () => openModule(Number(button.dataset.module)));
        button.addEventListener("pointermove", event => {
            if (event.pointerType === "touch") return;
            const bounds = button.getBoundingClientRect();
            button.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
            button.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
        });
        button.addEventListener("pointerleave", () => {
            button.style.removeProperty("--pointer-x");
            button.style.removeProperty("--pointer-y");
        });
    });
}

function openModule(moduleId) {
    if (!modules.some(module => module.id === moduleId)) return;
    if (moduleId === 10) {
        window.location.href = "../../../coding-practice/coding-dashboard.html?language=c";
        return;
    }
    window.location.href = `module.html?id=${moduleId}`;
}

function renderProjects() {
    const root = document.getElementById("projectGrid");
    root.innerHTML = projects.map((project, index) => `<article class="project-card" style="--project-accent:${project.accent}"><span class="project-level">PROJECT 0${index + 1} · ${project.level}</span><h3>${project.title}</h3><p>${project.summary}</p><ol class="project-steps">${project.steps.map(step => `<li>${step}</li>`).join("")}</ol><label class="project-check"><input type="checkbox" data-project="${index + 1}" ${completedProjects.has(index + 1) ? "checked" : ""}> I completed this project</label></article>`).join("");
    root.querySelectorAll("[data-project]").forEach(input => input.addEventListener("change", () => {
        const id = Number(input.dataset.project);
        if (input.checked) completedProjects.add(id); else completedProjects.delete(id);
        saveSet("careerGuide.embeddedSystems.projects.v1", completedProjects);
        updateProgress();
    }));
}

function renderPlanner() {
    const root = document.getElementById("plannerGrid");
    root.innerHTML = plannerSessions.map(([title, detail], index) => `<label class="planner-card"><input type="checkbox" data-session="${index + 1}" ${completedSessions.has(index + 1) ? "checked" : ""}><span><strong>${title}</strong><small>${detail}</small></span></label>`).join("");
    root.querySelectorAll("[data-session]").forEach(input => input.addEventListener("change", () => {
        const id = Number(input.dataset.session);
        if (input.checked) completedSessions.add(id); else completedSessions.delete(id);
        saveSet("careerGuide.embeddedSystems.sessions.v1", completedSessions);
        updateProgress();
    }));
}

function renderResources(filter = "all", query = "") {
    const root = document.getElementById("resourceGrid");
    const normalized = query.trim().toLowerCase();
    const matching = resources.filter(item => (filter === "all" || item.category === filter) && (!normalized || `${item.title} ${item.source} ${item.description} ${item.kind}`.toLowerCase().includes(normalized)));
    root.innerHTML = matching.length ? matching.map(item => `<article class="resource-card"><div class="resource-meta"><span class="resource-tag">${item.kind}</span><span>${item.source}</span></div><h3>${item.title}</h3><p>${item.description}</p><a href="${item.url}" target="_blank" rel="noopener noreferrer">Open source <i class="fa-solid fa-arrow-up-right-from-square"></i></a></article>`).join("") : `<div class="empty-state">No resources match that search. Try another topic.</div>`;
}

function renderQuestion() {
    const item = questions[activeQuestion];
    selectedAnswer = null;
    answerLocked = false;
    quizFinished = false;
    document.getElementById("quizCounter").textContent = `QUESTION ${String(activeQuestion + 1).padStart(2, "0")} / ${String(questions.length).padStart(2, "0")} · ${item.topic.toUpperCase()}`;
    document.getElementById("quizProgress").style.width = `${activeQuestion / questions.length * 100}%`;
    document.getElementById("questionText").textContent = item.prompt;
    document.getElementById("quizFeedback").textContent = "";
    document.getElementById("quizFeedback").className = "quiz-feedback";
    document.getElementById("quizScore").textContent = `Score: ${score} / ${answered}`;
    document.getElementById("nextQuestion").disabled = true;
    document.getElementById("nextQuestion").innerHTML = activeQuestion === questions.length - 1 ? "Finish check <i class=\"fa-solid fa-check\"></i>" : "Check answer <i class=\"fa-solid fa-arrow-right\"></i>";
    document.getElementById("answerList").innerHTML = item.options.map((option, index) => `<button class="answer-option" data-answer="${index}"><span class="answer-letter">${String.fromCharCode(65 + index)}</span>${option}</button>`).join("");
    document.querySelectorAll(".answer-option").forEach(button => button.addEventListener("click", () => {
        if (answerLocked) return;
        selectedAnswer = Number(button.dataset.answer);
        document.querySelectorAll(".answer-option").forEach(option => option.classList.toggle("selected", option === button));
        document.getElementById("nextQuestion").disabled = false;
    }));
}

function submitAnswer() {
    const item = questions[activeQuestion];
    const feedback = document.getElementById("quizFeedback");
    if (quizFinished) {
        activeQuestion = 0;
        score = 0;
        answered = 0;
        renderQuestion();
        return;
    }
    if (!answerLocked) {
        if (selectedAnswer === null) return;
        answerLocked = true;
        answered += 1;
        if (selectedAnswer === item.answer) score += 1;
        document.querySelectorAll(".answer-option").forEach((button, index) => {
            button.disabled = true;
            if (index === item.answer) button.classList.add("correct");
            else if (index === selectedAnswer) button.classList.add("incorrect");
        });
        feedback.textContent = `${selectedAnswer === item.answer ? "Correct. " : "Not quite. "}${item.explanation}`;
        feedback.classList.add(selectedAnswer === item.answer ? "good" : "bad");
        document.getElementById("quizScore").textContent = `Score: ${score} / ${answered}`;
        document.getElementById("nextQuestion").innerHTML = activeQuestion === questions.length - 1 ? "See result <i class=\"fa-solid fa-chart-simple\"></i>" : "Next question <i class=\"fa-solid fa-arrow-right\"></i>";
        return;
    }
    if (activeQuestion < questions.length - 1) {
        activeQuestion += 1;
        renderQuestion();
        return;
    }
    document.getElementById("quizCounter").textContent = "CHECK COMPLETE";
    document.getElementById("quizProgress").style.width = "100%";
    document.getElementById("questionText").textContent = `You scored ${score} out of ${questions.length}.`;
    document.getElementById("answerList").innerHTML = "";
    bestQuizScore = Math.max(bestQuizScore, score);
    try { localStorage.setItem("careerGuide.embeddedSystems.quizBest.v1", String(bestQuizScore)); } catch { /* The current quiz result remains visible for this session. */ }
    updateProgress();
    feedback.textContent = score === questions.length ? "Excellent. Revisit the source notes and try explaining each answer from first principles." : "Review the explanations above, then retake the check to reinforce the concepts.";
    feedback.className = "quiz-feedback good";
    quizFinished = true;
    document.getElementById("nextQuestion").innerHTML = "Try again <i class=\"fa-solid fa-rotate-right\"></i>";
}

function updateClock() {
    const now = new Date();
    const time = new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(now);
    const date = new Intl.DateTimeFormat(undefined, { weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(now);
    document.getElementById("localClock").textContent = time;
    document.getElementById("snapshotTime").textContent = time;
    document.getElementById("snapshotDate").textContent = date;
}

function updateConnection() {
    const label = document.getElementById("networkStatus");
    label.textContent = navigator.onLine ? "BROWSER ONLINE" : "OFFLINE · SAVED PROGRESS AVAILABLE";
    label.previousElementSibling.style.background = navigator.onLine ? "var(--lime)" : "var(--orange)";
}

if (document.getElementById("moduleGrid")) {
document.querySelectorAll(".resource-tab").forEach(button => button.addEventListener("click", () => {
    document.querySelectorAll(".resource-tab").forEach(tab => tab.classList.toggle("active", tab === button));
    renderResources(button.dataset.filter, document.getElementById("resourceSearch").value);
}));
document.getElementById("resourceSearch").addEventListener("input", event => {
    renderResources(document.querySelector(".resource-tab.active").dataset.filter, event.target.value);
});
document.querySelectorAll(".module-filter").forEach(button => button.addEventListener("click", () => {
    document.querySelectorAll(".module-filter").forEach(filter => filter.classList.toggle("active", filter === button));
    renderModules(button.dataset.level, document.getElementById("globalSearch").value);
}));
document.getElementById("globalSearch").addEventListener("input", event => {
    renderModules(document.querySelector(".module-filter.active").dataset.level, event.target.value);
    renderResources("all", event.target.value);
});
document.getElementById("nextQuestion").addEventListener("click", submitAnswer);
document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
document.querySelectorAll(".side-nav a").forEach(link => link.addEventListener("click", () => document.getElementById("sidebar").classList.remove("open")));
document.querySelectorAll(".side-nav a").forEach(link => link.addEventListener("click", () => {
    document.querySelectorAll(".side-nav a").forEach(item => item.classList.toggle("active", item === link));
}));
document.querySelector(".hero").addEventListener("pointermove", event => {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
});
document.querySelector(".hero").addEventListener("pointerleave", event => {
    event.currentTarget.style.removeProperty("--pointer-x");
    event.currentTarget.style.removeProperty("--pointer-y");
});
window.addEventListener("online", updateConnection);
window.addEventListener("offline", updateConnection);

renderModules();
renderProjects();
renderPlanner();
renderRoadmap();
renderResources();
renderQuestion();
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
        });
    }, { threshold: .12 });
    document.querySelectorAll(".section-heading,.stage-card,.project-card,.role-card,.placement-panel,.planner-card,.resource-card,.atlas-image,.quick-access-grid > a").forEach((item, index) => {
        item.classList.add("reveal-on-scroll");
        item.style.setProperty("--reveal-delay", `${index % 6 * 55}ms`);
        revealObserver.observe(item);
    });
} else {
    document.querySelectorAll(".section-heading,.stage-card,.project-card,.role-card,.placement-panel,.planner-card,.resource-card,.atlas-image,.quick-access-grid > a").forEach(item => item.classList.add("is-visible"));
}
updateClock();
updateConnection();
setInterval(updateClock, 1000);
}