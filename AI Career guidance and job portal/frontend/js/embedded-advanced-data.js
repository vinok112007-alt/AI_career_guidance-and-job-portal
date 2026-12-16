/**
 * ============================================================================
 * EMBEDDED SYSTEMS — 3RD & 4TH YEAR ADVANCED CURRICULUM, PROJECTS,
 * INTERNSHIPS, COMPANY REFERRALS & ONLINE VERIFIED RESOURCES
 * ============================================================================
 */
window.EMBEDDED_ADV_DATA = {
  modules3rd: [
    {
      id: 1,
      title: "Advanced ARM Architecture",
      level: "Intermediate",
      icon: "fa-microchip",
      topicsLine: "ARM Cortex-M4/M7, STM32, Register Programming, Interrupt Handling",
      summary: "Master Cortex-M4/M7 core pipelines, STM32 clock trees, bare-metal register access, and NVIC interrupt prioritization.",
      concepts: [
        "ARM Cortex-M4/M7 Thumb-2 ISA, FPU/DSP extensions, Core Registers (R0-R12, SP, LR, PC, xPSR) and Dual Stack Pointers (MSP/PSP)",
        "STM32 Memory-Mapped Peripheral Programming via CMSIS structs (RCC->AHB1ENR, GPIOA->MODER, BSRR atomic set/reset)",
        "Nested Vectored Interrupt Controller (NVIC): Preemption Priority vs Subpriority, Tail-Chaining, and ISR Vector Table",
        "Direct Memory Access (DMA) streams, Double-Buffering for zero-CPU-overhead ADC/SPI transfers, and Cache Coherency on Cortex-M7"
      ],
      weeks: [
        "Decode Cortex-M4/M7 Exception Stack Frame and MSP vs PSP switching",
        "Enable STM32 GPIO & Timer peripherals purely using CMSIS register pointers",
        "Configure NVIC priority grouping and measure EXTI interrupt latency",
        "Stream high-speed ADC conversions to SRAM using DMA circular buffers"
      ],
      lab: "Configure STM32F4 TIM2 + DMA + NVIC in CubeIDE or bare-metal CMSIS so a hardware timer triggers ADC conversions at 10 kHz into a 256-sample ping-pong buffer without CPU polling.",
      quiz: {
        prompt: "Why do ARM Cortex-M engineers prefer writing to GPIOx->BSRR instead of read-modify-write on GPIOx->ODR?",
        options: [
          "BSRR provides single-cycle atomic bit set/reset without race conditions across ISRs",
          "BSRR automatically shifts output voltage from 3.3V to 5V",
          "ODR cannot be written from C pointers",
          "BSRR bypasses the RCC peripheral clock enable requirement"
        ],
        answer: 0,
        explanation: "GPIOx->BSRR sets bits [15:0] and resets bits [31:16] atomically in hardware, eliminating ISR read-modify-write corruption."
      },
      sources: [
        { label: "Arm Cortex-M4 Technical Reference", url: "https://developer.arm.com/Processors/Cortex-M4" },
        { label: "STMicroelectronics STM32F4 Manuals", url: "https://www.st.com/en/microcontrollers-microprocessors/stm32f4-series.html" },
        { label: "STM32CubeIDE Official Ecosystem", url: "https://www.st.com/en/development-tools/stm32cubeide.html" },
        { label: "STM32 Bare-Metal Register Videos", url: "https://www.youtube.com/results?search_query=STM32+bare+metal+register+programming+NVIC+DMA" }
      ]
    },
    {
      id: 2,
      title: "Advanced Embedded C & C++",
      level: "Intermediate",
      icon: "fa-code",
      topicsLine: "Pointers, Memory Management, Bit Manipulation, Embedded C++, Optimization",
      summary: "Write deterministic, zero-fragmentation Embedded C/C++ with function pointers, linker script sections, and bitwise drivers.",
      concepts: [
        "Multi-level Pointers, Function Pointer Jump Tables for State Machines, const-correctness, and volatile MMIO registers",
        "Deterministic Memory Management: Custom Static Memory Pools, Stack Canary Guards, and Linker Script (.text, .data, .bss, .isr_vector)",
        "Portable Bit Manipulation Macros, Bit-banding, Struct Packing pitfalls vs Manual Serialization (endian-safe)",
        "Embedded C++17 Zero-Cost Abstractions: constexpr Lookup Tables, Templates, Placement New, and Avoiding RTTI/Exceptions"
      ],
      weeks: [
        "Build O(1) table-driven finite state machines using C function pointers",
        "Inspect ELF sections via arm-none-eabi-size and customize flash/RAM linker placement",
        "Implement fixed-block memory pool allocators replacing dynamic malloc()",
        "Convert a peripheral C driver into a zero-overhead C++ template HAL"
      ],
      lab: "Write a 32-byte fixed-block Static Pool allocator in C11 and verify zero heap leaks across 10,000 allocate/free cycles compiled with -Wall -Wextra -Werror -O2.",
      quiz: {
        prompt: "Which linker output section stores uninitialized global and static variables that startup code zeroes before main()?",
        options: [".bss", ".rodata", ".data", ".isr_vector"],
        answer: 0,
        explanation: "The .bss section holds zero-initialized globals/statics in SRAM; startup code clears it right after copying .data from Flash."
      },
      sources: [
        { label: "cppreference C Language Docs", url: "https://en.cppreference.com/w/c/language" },
        { label: "Embedded C++ Guidelines (ISO)", url: "https://isocpp.org/wiki/faq/embedded-systems" },
        { label: "GNU Linker Scripts Manual", url: "https://sourceware.org/binutils/docs/ld/Scripts.html" },
        { label: "Embedded C Pointers & Optimization", url: "https://www.youtube.com/results?search_query=advanced+embedded+C+C%2B%2B+linker+script+memory+pool" }
      ]
    },
    {
      id: 3,
      title: "RTOS & Multitasking",
      level: "Intermediate",
      icon: "fa-layer-group",
      topicsLine: "FreeRTOS, Tasks, Scheduling, Semaphores, Mutex, Queues",
      summary: "Architect preemptive real-time systems using FreeRTOS tasks, priority inheritance mutexes, queues, and ISR synchronization.",
      concepts: [
        "Preemptive Fixed-Priority vs Cooperative Scheduling, Context Switch (PendSV & SysTick), and Rate Monotonic Analysis",
        "Task Lifecycle (Running, Ready, Blocked, Suspended), Idle Hook Low-Power Hooks, and High-Water Mark Stack Monitoring",
        "Inter-Task IPC: Bounded Deep-Copy Queues, Direct-to-Task Notifications (xTaskNotify), and Event Groups",
        "Synchronization Hazards: Binary/Counting Semaphores vs Priority-Inheritance Mutexes, Deadlocks & Priority Inversion"
      ],
      weeks: [
        "Create deterministic FreeRTOS sensor, DSP, and telemetry tasks with distinct priorities",
        "Use xQueueSendFromISR() + portYIELD_FROM_ISR() for safe ISR-to-task handoff",
        "Solve a classic Priority Inversion bug on an SPI bus using xSemaphoreCreateMutex()",
        "Profile CPU load and stack high-water marks via uxTaskGetStackHighWaterMark()"
      ],
      lab: "Implement a 3-task FreeRTOS pipeline (Sensor ISR -> High-Priority Filter -> Low-Priority Logger) sharing an SPI bus protected by a priority-inheritance Mutex.",
      quiz: {
        prompt: "What must you call instead of xQueueSend() inside a hardware Interrupt Service Routine in FreeRTOS?",
        options: [
          "xQueueSendFromISR() followed by portYIELD_FROM_ISR()",
          "vTaskDelay(1) before xQueueSend()",
          "taskENTER_CRITICAL() only",
          "xQueueCreateStatic()"
        ],
        answer: 0,
        explanation: "ISR variants never block waiting for a queue and signal PendSV cleanly via portYIELD_FROM_ISR if a higher-priority task unblocked."
      },
      sources: [
        { label: "FreeRTOS Kernel API Reference", url: "https://www.freertos.org/a00106.html" },
        { label: "FreeRTOS on ARM Cortex-M Guide", url: "https://www.freertos.org/Using-FreeRTOS-on-Cortex-M-Architectures.html" },
        { label: "Mastering the FreeRTOS Kernel", url: "https://www.freertos.org/Documentation/02-Kernel/07-Books-and-manual/01-RTOS_book" },
        { label: "FreeRTOS Tasks & Mutexes Tutorials", url: "https://www.youtube.com/results?search_query=FreeRTOS+STM32+ESP32+tasks+queues+mutex+priority+inversion" }
      ]
    },
    {
      id: 4,
      title: "Advanced Sensor & Hardware Interfacing",
      level: "Intermediate",
      icon: "fa-wave-square",
      topicsLine: "ADC, DAC, PWM, SPI Sensors, I2C Devices",
      summary: "Acquire high-precision analog & digital signals with SAR ADC oversampling, DAC waveforms, complementary PWM, and I2C/SPI IMUs.",
      concepts: [
        "12-bit/16-bit SAR ADC Sampling Time, Input Impedance, VREF+ Calibration, Oversampling & DMA Circular Buffers",
        "DAC Waveform Generation (Sine/Sawtooth LUT via Timer Trigger) and RC Reconstruction Filtering",
        "Advanced Timer PWM: Dead-Time Insertion, Complementary H-Bridge Drive, Input Capture for Ultrasonic/RPM",
        "High-Speed 6-Axis IMU (SPI MPU6050/ICM42688) & Environmental I2C Multi-Sensor Bus Arbitration"
      ],
      weeks: [
        "Compute ADC LSB step size, SNR bits, and moving-median noise rejection",
        "Generate a 1 kHz sine tone using a DMA-fed DAC lookup table",
        "Configure dead-time complementary PWM channels for safe motor switching",
        "Read 1 kHz accelerometer bursts over 10 MHz SPI with FIFO watermarks"
      ],
      lab: "Interface an I2C OLED display + SPI 6-axis IMU simultaneously, computing real-time pitch/roll complementary filter angles updated at 200 Hz.",
      quiz: {
        prompt: "Why is dead-time inserted between complementary high-side and low-side PWM signals driving a half-bridge?",
        options: [
          "To prevent shoot-through short-circuit while MOSFETs switch off and on",
          "To double the ADC sampling frequency",
          "To increase UART baud rate accuracy",
          "To convert an SPI bus to I2C"
        ],
        answer: 0,
        explanation: "MOSFET turn-off delay can briefly leave both switches conducting simultaneously; dead-time safely avoids a direct rail-to-ground short."
      },
      sources: [
        { label: "Arduino / MCU Analog Input & ADC", url: "https://docs.arduino.cc/learn/microcontrollers/analog-input/" },
        { label: "TI Precision Labs: SAR ADCs", url: "https://www.ti.com/video/series/precision-labs/ti-precision-labs-analog-to-digital-converters-adcs.html" },
        { label: "Analog Devices SPI/I2C Interface Guides", url: "https://www.analog.com/en/resources/technical-articles/i2c-communication-protocol-understanding-i2c-primer-pmbus-and-smbus.html" },
        { label: "STM32 ADC DMA & PWM Interfacing", url: "https://www.youtube.com/results?search_query=STM32+ADC+DMA+PWM+SPI+IMU+tutorial" }
      ]
    },
    {
      id: 5,
      title: "Embedded Communication & Networking",
      level: "Intermediate",
      icon: "fa-network-wired",
      topicsLine: "CAN, UART, SPI, I2C, USB, Ethernet",
      summary: "Design multi-node wired buses from UART DMA ring buffers and CAN 2.0B arbitration to USB CDC/HID and LwIP Ethernet.",
      concepts: [
        "CAN 2.0B Bus Architecture: Differential CANH/CANL Termination (120 Ohm), Bit-Wise Arbitration, Acceptance Filters & Error Frames",
        "High-Throughput UART with Idle-Line Interrupt + DMA Ring Buffer and COBS/SLIP Packet Framing",
        "SPI Modes (CPOL/CPHA 0-3), Daisy-Chaining vs I2C Open-Drain Pull-Up RC Rise Time Calculations",
        "USB 2.0 Full-Speed Descriptors (CDC Virtual COM / HID / MSC) and RMII Ethernet + LwIP TCP/UDP Stack"
      ],
      weeks: [
        "Calculate I2C pull-up resistor min/max bounds for 400 kHz Fast Mode",
        "Decode CAN arbitration IDs and configure STM32 bxCAN acceptance masks",
        "Build zero-copy UART DMA frame parser with CRC-16 Modbus verification",
        "Run an LwIP UDP telemetry server or USB CDC diagnostic shell"
      ],
      lab: "Implement a CAN 2.0B Telemetry Bridge where Node A sends RPM/Temp CAN frames (ID 0x120) and Node B filters ID 0x120 and prints verified CRC metrics over USB CDC.",
      quiz: {
        prompt: "In a standard CAN bus, which frame wins bus arbitration when two nodes transmit simultaneously?",
        options: [
          "The node with the lowest numerical arbitration ID (dominant 0 beats recessive 1)",
          "The node with the highest clock frequency",
          "Both frames collide and corrupt requiring CSMA/CD random backoff",
          "The node closest to the terminator resistor"
        ],
        answer: 0,
        explanation: "CAN uses non-destructive wired-AND arbitration: dominant 0 overwrites recessive 1, so lower numeric IDs win without losing a single bit time."
      },
      sources: [
        { label: "Linux SocketCAN & CAN Docs", url: "https://www.kernel.org/doc/html/latest/networking/can.html" },
        { label: "USB Implementers Forum Specs", url: "https://www.usb.org/documents" },
        { label: "LwIP Lightweight TCP/IP Docs", url: "https://savannah.nongnu.org/projects/lwip/" },
        { label: "CAN Bus & USB Protocol Deep Dive", url: "https://www.youtube.com/results?search_query=CAN+bus+protocol+arbitration+UART+DMA+USB+embedded" }
      ]
    },
    {
      id: 6,
      title: "Embedded Linux Programming",
      level: "Advanced",
      icon: "fa-linux",
      topicsLine: "Linux Kernel Basics, Device Drivers, Shell Scripting, Raspberry Pi",
      summary: "Step up from MCUs to Embedded Linux on Raspberry Pi / ARM SBCs using POSIX sysfs/gpiod, kernel modules, and Bash automation.",
      concepts: [
        "Embedded Linux Boot Flow (ROM -> U-Boot -> Kernel zImage/Image + Device Tree Blob .dtb -> systemd/BusyBox rootfs)",
        "User-Space Hardware Control: libgpiod, /dev/spidev, /dev/i2c-1, mmap() GPIO, and POSIX pthreads",
        "Loadable Kernel Modules (LKM): module_init/exit, Character Device (file_operations), ioctl(), and printk logging",
        "Cross-Compilation Toolchains (aarch64-linux-gnu-gcc), Bash Init Scripts & systemd Service Watchdogs"
      ],
      weeks: [
        "Cross-compile C applications for Raspberry Pi ARM64 and profile via strace",
        "Toggle hardware pins and read I2C sensors cleanly using libgpiod & i2c-tools",
        "Write, insmod, and test a Linux Character Device Driver (/dev/myled)",
        "Automate headless boot logging and health checks with Bash + systemd units"
      ],
      lab: "Write a Linux Character Device Driver (.ko) supporting open(), read(), write() and build a user-space C + Bash systemd service that logs temperature every 5s on Raspberry Pi.",
      quiz: {
        prompt: "What modern Linux interface replaces the deprecated /sys/class/gpio sysfs interface for user-space GPIO control?",
        options: ["libgpiod (/dev/gpiochipN)", "/dev/mem random writes", "ifconfig", "PROCFS interrupts"],
        answer: 0,
        explanation: "libgpiod uses character device ioctl descriptors (/dev/gpiochip0), providing atomic multi-pin updates and clean automatic release on process exit."
      },
      sources: [
        { label: "Linux Kernel Driver API Docs", url: "https://www.kernel.org/doc/html/latest/driver-api/index.html" },
        { label: "Raspberry Pi Linux Documentation", url: "https://www.raspberrypi.com/documentation/computers/linux_kernel.html" },
        { label: "Bootlin Embedded Linux Materials", url: "https://bootlin.com/docs/" },
        { label: "Linux Device Drivers & RPi Embedded", url: "https://www.youtube.com/results?search_query=embedded+linux+device+driver+raspberry+pi+cross+compile" }
      ]
    },
    {
      id: 7,
      title: "PCB Design & Hardware Development",
      level: "Intermediate",
      icon: "fa-ruler-combined",
      topicsLine: "Circuit Design, Schematic Design, PCB Layout, KiCad",
      summary: "Move projects off breadboards into manufacturable 2-layer and 4-layer PCBs in KiCad with clean power integrity and DRC signoff.",
      concepts: [
        "Schematic Capture Best Practices: Hierarchical Sheets, Decoupling Caps (100nF near VDD pins), ESD TVS Diodes & Reset Circuits",
        "4-Layer Stackup Design (Signal / Ground Plane / Power / Signal), Differential Pair Routing (USB D+/D-), and Via Stitching",
        "Buck/LDO Power Supply Layout: Tight Switch-Node Loops, Copper Pours, Thermal Reliefs & Trace Width Current Calculation (IPC-2152)",
        "KiCad ERC/DRC Verification, Custom Footprint Creation from Datasheets, BOM Export & Gerber/Drill Manufacturing Files"
      ],
      weeks: [
        "Capture a full STM32 / ESP32 minimal schematic with USB-C, LDO & SWD header",
        "Create custom KiCad symbols/footprints verified against physical calipers & datasheets",
        "Route a noise-free 2/4-layer PCB with unbroken ground plane and impedance-matched USB",
        "Pass zero-error ERC & DRC and inspect Gerbers in KiCad Gerber Viewer"
      ],
      lab: "Design a complete 4-layer STM32F4 Sensor Carrier PCB in KiCad with USB-C 5V->3.3V buck regulator, SWD tag-connect header, CAN transceiver, and Gerber output.",
      quiz: {
        prompt: "Where should 100 nF ceramic decoupling capacitors be placed relative to an MCU's VDD/VSS pins on a PCB layout?",
        options: [
          "As physically close as possible to each VDD pin with short low-inductance traces to ground",
          "Clustered together at the corner near the USB connector",
          "Only on the back side far from the clock crystal",
          "In series with the SWD debug lines"
        ],
        answer: 0,
        explanation: "Minimizing trace inductance between the decoupling cap and MCU power pin is critical to supply transient high-frequency switching currents."
      },
      sources: [
        { label: "KiCad Official Documentation", url: "https://docs.kicad.org/" },
        { label: "Phil's Lab PCB & STM32 Guides", url: "https://www.youtube.com/results?search_query=KiCad+STM32+PCB+design+tutorial+schematic+layout" },
        { label: "TI High-Speed PCB Layout Guide", url: "https://www.ti.com/lit/an/scaa082a/scaa082a.pdf" },
        { label: "KiCad Standard Footprint Libraries", url: "https://gitlab.com/kicad/libraries" }
      ]
    },
    {
      id: 8,
      title: "Embedded Debugging & Testing",
      level: "Advanced",
      icon: "fa-bug-slash",
      topicsLine: "JTAG, SWD, Logic Analyzer, Oscilloscope, Unit Testing",
      summary: "Diagnose HardFaults, bus glitches, and timing jitter using SWD/GDB, SWO ITM trace, Logic Analyzers, Oscilloscopes, and Unity TDD.",
      concepts: [
        "SWD & JTAG Debug Architecture: OpenOCD + arm-none-eabi-gdb, Hardware Watchpoints, and Cortex-M CFSR/HFSR Fault Decoding",
        "Real-Time Tracing: ARM ITM/SWO printf without UART stalls and Segger RTT Ring-Buffer Telemetry",
        "Hardware Instrumentation: Logic Analyzer Protocol Decoding (SPI/I2C/UART glitches) and Oscilloscope Rise-Time/Overshoot Probing",
        "Embedded Test-Driven Development (TDD): Unity + CMock Host Unit Testing, Ceedling CI Pipelines, and Hardware-in-the-Loop (HIL)"
      ],
      weeks: [
        "Trigger an intentional HardFault and decode CFSR/PC/LR in GDB to pinpoint the line",
        "Capture and decode corrupted I2C ACK/NACK waveforms using a Logic Analyzer",
        "Measure GPIO toggle jitter and power-rail ripple with an Oscilloscope",
        "Mock an HAL SPI driver on Linux/Windows host using Unity & CMock for automated CI tests"
      ],
      lab: "Write a HardFault_Handler in C that dumps R0-R3, LR, PC, xPSR and CFSR over SWO/UART, plus a 10-test Unity suite verifying ring-buffer edge cases.",
      quiz: {
        prompt: "Which ARM Cortex-M register holds the Configurable Fault Status details (UsageFault, BusFault, MemManage) after a crash?",
        options: ["SCB->CFSR (0xE000ED28)", "TIM2->CNT", "ADC1->DR", "GPIOA->IDR"],
        answer: 0,
        explanation: "SCB->CFSR exposes precise sub-bits such as DIVBYZERO, UNALIGNSTR, INVSTATE, and PRECISERR so engineers can isolate root faults fast."
      },
      sources: [
        { label: "GNU GDB Debugger Manual", url: "https://sourceware.org/gdb/current/onlinedocs/gdb.html/" },
        { label: "Interrupt by Memfault: Cortex-M Faults", url: "https://interrupt.memfault.com/blog/cortex-m-hardfault-debug" },
        { label: "ThrowTheSwitch Unity C Test Framework", url: "https://www.throwtheswitch.org/unity" },
        { label: "JTAG SWD Logic Analyzer Debugging", url: "https://www.youtube.com/results?search_query=STM32+SWD+GDB+HardFault+logic+analyzer+debugging" }
      ]
    }
  ],

  modules4th: [
    {
      id: 1,
      title: "Embedded System Architecture & Design",
      level: "Advanced",
      icon: "fa-sitemap",
      topicsLine: "System Architecture, Hardware-Software Co-design, Design Patterns",
      summary: "Architect scalable multi-core products with clean Hardware Abstraction Layers, Active Object patterns, and deterministic timing budgets.",
      concepts: [
        "Hardware-Software Co-Design: Partitioning workloads across MCU, DMA, DSP, and FPGA accelerators for latency & BOM cost",
        "Layered Firmware Architecture: BSP -> HAL -> Middleware -> Active Object Event-Driven Application Layer",
        "Real-Time Design Patterns: State Table, Hierarchical State Machines (HSM), Lock-Free SPSC Ring Buffers & Watchdog Supervision",
        "Deterministic Schedulability, WCET (Worst-Case Execution Time) Analysis, and Power/Thermal Margin Budgets"
      ],
      weeks: [
        "Perform HW/SW partitioning & BOM trade study for an industrial smart controller",
        "Design a decoupled C HAL + HSM Active Object framework testable off-target",
        "Calculate worst-case CPU utilization and RAM heap/stack safety margins",
        "Write an Architecture Decision Record (ADR) & System Sequence Specification"
      ],
      lab: "Architect an event-driven Active Object state machine in C supporting off-target Linux simulation and on-target STM32/ESP32 execution via swapped BSP headers.",
      quiz: {
        prompt: "What does the Active Object concurrency pattern replace in complex RTOS firmware?",
        options: [
          "Ad-hoc shared-memory mutex locking with isolated threads communicating strictly via async event queues",
          "All hardware interrupts with 1-second busy waits",
          "Flash memory with external SD cards",
          "Typedef structs with void pointers only"
        ],
        answer: 0,
        explanation: "Each Active Object encapsulates private state + event queue + thread, eliminating race conditions and priority inversion hazards."
      },
      sources: [
        { label: "Quantum Leaps Active Object Patterns", url: "https://www.state-machine.com/active-object-pattern" },
        { label: "Embedded Artistry Firmware Architecture", url: "https://embeddedartistry.com/fieldatlas/" },
        { label: "DO-178C / MISRA C Coding Guidelines", url: "https://www.misra.org.uk/" },
        { label: "Embedded Firmware Architecture Talks", url: "https://www.youtube.com/results?search_query=embedded+system+architecture+design+patterns+HAL+active+object" }
      ]
    },
    {
      id: 2,
      title: "Advanced Embedded Linux & Device Drivers",
      level: "Advanced",
      icon: "fa-linux",
      topicsLine: "Linux Kernel, Driver Development, Yocto, Buildroot",
      summary: "Build production custom Embedded Linux BSP distributions with Yocto/BitBake, Buildroot, Device Tree Overlays, and Platform Drivers.",
      concepts: [
        "Yocto Project Architecture: Poky, BitBake Recipes (.bb/.bbappend), Custom Meta-Layers, SDK Generation & PR-Server",
        "Buildroot Fast Rootfs Generation: BusyBox, kconfig, Dropbear SSH, and Minimal 8 MB Read-Only SquashFS Images",
        "Linux Device Tree (.dts/.dtsi) & Overlays (.dtbo): Bindings, Pinmux (pinctrl), Platform Drivers & probe() Lifecycle",
        "Kernel Concurrency & Subsystems: Spinlocks vs Mutexes, Workqueues, Threaded IRQs & IIO Sensor Framework"
      ],
      weeks: [
        "Create a custom Yocto meta-layer appending a kernel defconfig and systemd app recipe",
        "Compare Buildroot vs Yocto boot time and image footprint on ARM SBCs",
        "Write a Platform Driver binding to a custom compatible Device Tree node",
        "Use threaded IRQs and kfifo in kernel space to stream deterministic events"
      ],
      lab: "Write a Yocto BitBake recipe (.bb) packaging a cross-compiled C daemon + systemd service plus a custom Device Tree Overlay mapping a GPIO LED and IRQ key.",
      quiz: {
        prompt: "In Yocto Project, what file extension extends an existing upstream recipe (e.g., adding a patch to linux-yocto) inside your custom meta-layer?",
        options: [".bbappend", ".dtsi", ".ko", ".confx"],
        answer: 0,
        explanation: ".bbappend files cleanly layer patches, files, or configuration overrides onto upstream .bb recipes without forking Poky."
      },
      sources: [
        { label: "Yocto Project Official Documentation", url: "https://docs.yoctoproject.org/" },
        { label: "Buildroot Official User Manual", url: "https://buildroot.org/downloads/manual/manual.html" },
        { label: "OpenSTLinux Yocto MPU Guide", url: "https://wiki.st.com/stm32mpu/wiki/Main_Page" },
        { label: "Yocto & Linux Kernel Driver Course", url: "https://www.youtube.com/results?search_query=Yocto+project+BitBake+Linux+device+tree+platform+driver" }
      ]
    },
    {
      id: 3,
      title: "Automotive Embedded Systems",
      level: "Advanced",
      icon: "fa-car-battery",
      topicsLine: "AUTOSAR Basics, CAN FD, LIN, Automotive ECU",
      summary: "Engineer safety-critical vehicle ECUs using AUTOSAR layered architecture, CAN FD high-rate frames, LIN sub-buses, and UDS diagnostics.",
      concepts: [
        "AUTOSAR Classic Layered Stack: Application SWCs <-> RTE <-> Services (ComM, NvM, DCM/DEM) <-> ECUAL <-> MCAL",
        "CAN FD (Flexible Data-Rate): 64-byte Payloads, Dual Bit-Rate Arbitration vs Data Phase, and BRS/ESI Control Bits",
        "LIN 2.2A Single-Wire Master-Slave Sub-Network: Sync Break, Protected ID & LDF Schedule Tables for Body Electronics",
        "UDS (ISO 14229) Diagnostics (0x10 Session, 0x27 SecurityAccess, 0x22 ReadDataByID) & ISO 26262 ASIL-A to ASIL-D Basics"
      ],
      weeks: [
        "Map an EV Battery/Brake ECU into AUTOSAR SWCs, Ports, and RTE interfaces",
        "Compare Classic CAN 2.0B vs CAN FD throughput and bit-timing constraints",
        "Simulate a LIN bus schedule for door/window actuators with checksum verification",
        "Implement a UDS ISO-14229 ReadDataByIdentifier + DTC reporter on SocketCAN"
      ],
      lab: "Build a Linux SocketCAN CAN-FD ECU Simulator implementing a UDS Service 0x22 diagnostic responder and periodic 64-byte powertrain telemetry frames.",
      quiz: {
        prompt: "What maximum payload size per frame does CAN FD support compared to standard 8-byte Classical CAN?",
        options: ["64 bytes", "16 bytes", "256 bytes", "1024 bytes"],
        answer: 0,
        explanation: "CAN FD expands data payloads up to 64 bytes and switches to a faster data-phase baud rate after arbitration."
      },
      sources: [
        { label: "AUTOSAR Classic Platform Standards", url: "https://www.autosar.org/standards/classic-platform" },
        { label: "Linux SocketCAN CAN-FD Reference", url: "https://www.kernel.org/doc/html/latest/networking/can.html" },
        { label: "ISO 14229 UDS Diagnostics Overview", url: "https://en.wikipedia.org/wiki/Unified_Diagnostic_Services" },
        { label: "AUTOSAR & CAN FD Automotive Tutorials", url: "https://www.youtube.com/results?search_query=AUTOSAR+architecture+CAN+FD+LIN+automotive+ECU" }
      ]
    },
    {
      id: 4,
      title: "Edge AI & TinyML",
      level: "Advanced",
      icon: "fa-brain",
      topicsLine: "TensorFlow Lite Micro, Edge AI, On-device ML",
      summary: "Deploy ultra-low-power neural inference under 64 KB SRAM using Int8 Quantization, CMSIS-NN kernels, and TensorFlow Lite Micro.",
      concepts: [
        "TensorFlow Lite for Microcontrollers (TFLM) Arena Allocator: Zero Dynamic Malloc, FlatBuffer C Arrays & OpResolver",
        "Post-Training Full-Integer (Int8) Quantization & Quantization-Aware Training (QAT) for Cortex-M DSP/SIMD Speedup",
        "CMSIS-NN Accelerated Conv2D / DepthwiseConv2D / FullyConnected Kernels on ARM Cortex-M4/M7/M55",
        "End-to-End Edge Pipelines: Ring-Buffered MFCC Audio Keyword Spotting & IMU Predictive Maintenance Anomaly Scoring"
      ],
      weeks: [
        "Train a lightweight 1D-CNN vibration classifier in Keras and export quantized Int8 .tflite",
        "Convert .tflite model via xxd -i into a Flash-resident C byte array",
        "Size kTensorArenaSize cleanly and benchmark cycles via ARM DWT->CYCCNT",
        "Profile CMSIS-NN acceleration speedup vs reference C++ kernels"
      ],
      lab: "Quantize a 3-class accelerometer gesture/fault CNN to Int8 (<30 KB Flash, <16 KB Arena) and deploy real-time inference using TFLM C++ MicroInterpreter.",
      quiz: {
        prompt: "How does TensorFlow Lite for Microcontrollers avoid heap fragmentation on bare-metal MCUs?",
        options: [
          "It operates entirely inside a single pre-allocated static uint8_t tensor_arena[] buffer",
          "It swaps layers to an external hard drive",
          "It enforces Python garbage collection every 10 ms",
          "It compiles models only for 64-bit servers"
        ],
        answer: 0,
        explanation: "TFLM places all intermediate activations and scratch buffers inside a statically sized tensor_arena array deterministic at compile time."
      },
      sources: [
        { label: "TensorFlow Lite for Microcontrollers", url: "https://www.tensorflow.org/lite/microcontrollers" },
        { label: "TFLM Official GitHub Repository", url: "https://github.com/tensorflow/tflite-micro" },
        { label: "TinyML Foundation Resources", url: "https://www.tinyml.org/" },
        { label: "Edge AI & TinyML STM32/ESP32 Guides", url: "https://www.youtube.com/results?search_query=TensorFlow+Lite+Micro+TinyML+STM32+CMSIS+NN" }
      ]
    },
    {
      id: 5,
      title: "FPGA & Hardware Description Languages",
      level: "Advanced",
      icon: "fa-microchip",
      topicsLine: "Verilog, VHDL, FPGA Architecture, Digital System Design",
      summary: "Design parallel RTL datapaths in Verilog/VHDL, synthesize for LUT/BRAM/DSP FPGA fabrics, and close static timing constraints.",
      concepts: [
        "Synthesizable Verilog/SystemVerilog & VHDL: Blocking (=) vs Non-Blocking (<=) Assignments, Latch Prevention & Parameterized Modules",
        "FPGA Fabric Architecture: 6-Input LUTs, Flip-Flops, Block RAM (BRAM), Hard DSP48 Slices & PLL/MMCM Clock Managers",
        "Clock Domain Crossing (CDC): 2-FF Synchronizers, Async Dual-Clock FIFOs (Gray Code Pointers) & Metastability",
        "RTL Simulation (Verilator / Icarus Verilog + GTKWave), AXI4-Stream Interfaces & Static Timing Analysis (Setup/Hold Slack)"
      ],
      weeks: [
        "Design synchronous Mealy/Moore FSMs and parameterized SPI/UART RTL cores in Verilog",
        "Eliminate CDC metastability with Gray-coded asynchronous FIFOs",
        "Write self-checking testbenches inspecting VCD timing waveforms in GTKWave",
        "Analyze LUT/FF utilization and fix negative Setup Slack after Place & Route"
      ],
      lab: "Write a synthesizable Verilog UART TX/RX + FIFO loopback core with a self-checking testbench verified in Icarus Verilog / Verilator and GTKWave.",
      quiz: {
        prompt: "Which Verilog assignment operator MUST be used inside edge-triggered always @(posedge clk) blocks to infer synchronous flip-flops safely?",
        options: [
          "Non-blocking assignment (<=)",
          "Blocking assignment (=) everywhere",
          "Continuous assign inside always blocks",
          "Floating-point division"
        ],
        answer: 0,
        explanation: "Non-blocking (<=) evaluates all right-hand sides on the clock edge before updating registers concurrently, matching real flip-flop hardware."
      },
      sources: [
        { label: "HDLBits Interactive Verilog Practice", url: "https://hdlbits.01xz.net/" },
        { label: "Verilator Open-Source Simulator Docs", url: "https://verilator.org/guide/latest/" },
        { label: "ZipCPU FPGA & CDC Engineering Blog", url: "https://zipcpu.com/" },
        { label: "Verilog FPGA & Digital Design Videos", url: "https://www.youtube.com/results?search_query=Verilog+FPGA+RTL+design+CDC+testbench+tutorial" }
      ]
    },
    {
      id: 6,
      title: "Embedded Security",
      level: "Advanced",
      icon: "fa-shield-halved",
      topicsLine: "Secure Boot, Firmware Encryption, Cryptography, OTA Security",
      summary: "Harden connected products against firmware tampering and key extraction with Hardware RoT, MCUboot Secure Boot, ECDSA, and encrypted OTA.",
      concepts: [
        "Root of Trust (RoT), Immutable ROM Bootloaders, eFuse/OTP Key Provisioning & Readout Protection (RDP/Flash Encryption)",
        "Secure Boot Chain of Trust using MCUboot: SHA-256 Image Digest + ECDSA P-256 / Ed25519 Signature Verification & Anti-Rollback Counters",
        "Embedded Cryptography via mbedTLS & Hardware AES-GCM/TRNG Accelerators vs Timing Side-Channel Resistance",
        "Authenticated Encrypted OTA Updates (A/B Partition Swap + Automatic Rollback on Watchdog Failure) & ARM TrustZone-M"
      ],
      weeks: [
        "Inspect threat models (JTAG extraction, evil-twin OTA, flash glitching)",
        "Configure MCUboot signed firmware images and test anti-rollback rejection",
        "Encrypt sensor payloads with AES-128-GCM using hardware TRNG nonces",
        "Partition Secure vs Non-Secure memory regions using ARM TrustZone-M (SAU/IDAU)"
      ],
      lab: "Implement an MCUboot-style Firmware Header Validator in C verifying SHA-256 + Anti-Rollback version numbers and automatically reverting a corrupted Slot B update.",
      quiz: {
        prompt: "What security risk does an anti-rollback monotonic version counter stored in OTP/eFuse prevent during Secure Boot?",
        options: [
          "An attacker flashing a legitimately signed OLD firmware binary containing a known vulnerability",
          "A battery brownout during ADC conversion",
          "I2C pull-up resistor overheating",
          "Stack overflow in the Idle task"
        ],
        answer: 0,
        explanation: "Even validly signed old firmware can be exploited if not blocked; monotonic OTP version checks reject downgraded firmware versions."
      },
      sources: [
        { label: "MCUboot Open-Source Secure Boot", url: "https://docs.mcuboot.com/" },
        { label: "Trusted Firmware-M (TF-M / TrustZone)", url: "https://tf-m-user-guide.trustedfirmware.org/" },
        { label: "Mbed TLS Embedded Crypto Docs", url: "https://mbed-tls.readthedocs.io/" },
        { label: "Embedded Security & Secure Boot Talks", url: "https://www.youtube.com/results?search_query=embedded+security+secure+boot+MCUboot+TrustZone+OTA" }
      ]
    },
    {
      id: 7,
      title: "Wireless & Connected Embedded Systems",
      level: "Intermediate",
      icon: "fa-wifi",
      topicsLine: "BLE, Zigbee, LoRaWAN, Wi-Fi, MQTT",
      summary: "Design ultra-low-power wireless sensor firmware using BLE GATT profiles, Thread/Zigbee mesh, LoRaWAN sub-GHz links, and TLS MQTT.",
      concepts: [
        "Bluetooth Low Energy (BLE 5.x): GAP Advertising, GATT Services/Characteristics, Connection Interval vs Current Trade-offs",
        "Sub-GHz LoRaWAN Class A/B/C: Spreading Factors (SF7-SF12), Link Budget, Duty-Cycle Limits & OTAA Join Flows",
        "IEEE 802.15.4 Mesh Networking (Zigbee / Thread / Matter) vs High-Throughput Wi-Fi 6 Power Save (DTIM/TWT)",
        "Embedded MQTT over TLS 1.3 (LwIP/ESP-MQTT): Keepalive, QoS 0/1/2, Exponential Backoff & Offline Ring-Buffer Spooling"
      ],
      weeks: [
        "Design a custom BLE GATT Health/Sensor Service with Notify characteristics",
        "Compute LoRaWAN battery life across SF7 vs SF12 airtime profiles",
        "Compare Zigbee/Thread mesh routing topologies and border routers",
        "Build resilient Wi-Fi + MQTT telemetry with disconnect buffering in NVS flash"
      ],
      lab: "Architect a multi-radio telemetry node switching from BLE provisioning to Wi-Fi/MQTT with non-volatile circular queue buffering during 60-second outages.",
      quiz: {
        prompt: "In LoRaWAN, increasing the Spreading Factor from SF7 to SF12 achieves what trade-off?",
        options: [
          "Longer communication range and sensitivity at the cost of much lower bit rate and higher airtime energy",
          "100 Mbps video streaming speed",
          "Zero packet transmission time",
          "Direct compatibility with standard Wi-Fi routers"
        ],
        answer: 0,
        explanation: "Higher spreading factors give stronger processing gain and longer range (~10+ km) while quadratically increasing airtime and battery draw."
      },
      sources: [
        { label: "Espressif ESP-IDF Wi-Fi & BLE Docs", url: "https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-reference/network/index.html" },
        { label: "Semtech LoRaWAN Developer Portal", url: "https://lora-developers.semtech.com/" },
        { label: "Bluetooth SIG GATT Specifications", url: "https://www.bluetooth.com/specifications/specs/" },
        { label: "BLE GATT & LoRaWAN Firmware Guides", url: "https://www.youtube.com/results?search_query=BLE+GATT+LoRaWAN+ESP32+STM32WL+firmware+tutorial" }
      ]
    },
    {
      id: 8,
      title: "Firmware Development & Optimization",
      level: "Advanced",
      icon: "fa-gauge-high",
      topicsLine: "Bootloaders, Firmware Updates, Power Optimization, Memory Optimization",
      summary: "Engineer custom flash bootloaders, squeeze years out of coin-cell batteries via deep sleep profiling, and trim Flash/SRAM footprints.",
      concepts: [
        "Custom UART/CAN/USB Bootloaders: Flash Sector Erase/Write Mechanics, SCB->VTOR Vector Relocation & Jump-to-App Trampolines",
        "Power Profiling & Optimization: Run vs Stop2 vs Standby Leakage, Tickless Idle FreeRTOS, Peripheral Clock Gating & PPK2 Measurements",
        "Memory Footprint Optimization: .map File Symbol Auditing, -Os/-flto LTO Flags, Struct Member Reordering & Const Lookup Tables",
        "CPU & Cycle Optimization: Fixed-Point Q15/Q31 Math vs Soft-Float, DMA Offloading & Branch Prediction Hints"
      ],
      weeks: [
        "Write a dual-slot bootloader relocating SCB->VTOR before jumping to Application Flash",
        "Analyze a GCC linker .map file to shrink SRAM and Flash usage by 30%+",
        "Implement FreeRTOS Tickless Idle dropping average sleep current under 15 uA",
        "Benchmark fixed-point Q15 FIR filtering vs float32 on non-FPU cores"
      ],
      lab: "Audit an ELF binary using arm-none-eabi-nm / .map scripts, eliminate unnecessary padding bytes in C structs, and write a SCB->VTOR bootloader jump routine.",
      quiz: {
        prompt: "What must firmware update immediately before jumping from a custom bootloader at 0x08000000 to an application at 0x08010000 on ARM Cortex-M?",
        options: [
          "Disable interrupts, set MSP to app's initial stack pointer, and set SCB->VTOR = 0x08010000",
          "Erase Flash sector 0 first",
          "Recompile the kernel on-chip",
          "Increase UART baud rate to 10 Mbps"
        ],
        answer: 0,
        explanation: "Relocating SCB->VTOR ensures interrupts dispatch to the application's ISR vector table rather than stale bootloader vectors."
      },
      sources: [
        { label: "Interrupt by Memfault: Cortex-M Bootloaders", url: "https://interrupt.memfault.com/blog/how-to-write-a-bootloader-from-scratch" },
        { label: "ST STM32 Ultra-Low-Power Modes AN", url: "https://www.st.com/en/microcontrollers-microprocessors/stm32l4-series.html" },
        { label: "GCC Optimization & LTO Options", url: "https://gcc.gnu.org/onlinedocs/gcc/Optimize-Options.html" },
        { label: "Embedded Low Power & Bootloader Guides", url: "https://www.youtube.com/results?search_query=STM32+custom+bootloader+VTOR+low+power+optimization" }
      ]
    },
    {
      id: 9,
      title: "Industrial Embedded & Automation",
      level: "Advanced",
      icon: "fa-industry",
      topicsLine: "PLC, SCADA Basics, Industrial Communication, Modbus",
      summary: "Bridge shop-floor automation using ruggedized RS-485 Modbus RTU/TCP, isolated 4-20 mA loops, PLC scan cycles, and SCADA historians.",
      concepts: [
        "PLC Architecture & IEC 61131-3 Execution: Deterministic Input Scan -> Ladder/ST Logic -> Output Update & Watchdogs",
        "Industrial Fieldbuses: Isolated RS-485 Half-Duplex Timing, Modbus RTU CRC-16, Modbus TCP Registers (Coils, Holding Registers)",
        "4-20 mA Analog Current Loops & 24V Digital Inputs: Galvanic Isolation, Optocouplers, TVS Surge & Open-Loop Fault Detection",
        "SCADA Supervisory Telemetry: Alarm Escalation, OPC UA Data Modeling & Edge Gateway Buffering"
      ],
      weeks: [
        "Write an industrial Modbus RTU CRC-16 generator and Function Code 0x03 parser in C",
        "Design a 24V isolated digital input and 4-20 mA ADC front-end with wire-break detection (<3.5 mA)",
        "Simulate deterministic PLC scan timing with safety interlock state machines",
        "Expose holding registers cleanly from an MCU RS-485 node to a SCADA dashboard"
      ],
      lab: "Implement a compliant Modbus RTU Slave state machine in Embedded C supporting Function Codes 0x01 (Read Coils), 0x03 (Read Holding Registers), and 0x06 (Write Single Register) with CRC-16 validation.",
      quiz: {
        prompt: "Why do industrial process transmitters prefer 4-20 mA current loops over 0-5 V voltage signals across long factory cables?",
        options: [
          "Current stays immune to cable resistance drops and the 4 mA live-zero lets you immediately detect a broken wire (0 mA)",
          "4-20 mA cables don't need copper",
          "It runs at 2.4 GHz radio frequency",
          "Current signals never require an ADC sense resistor"
        ],
        answer: 0,
        explanation: "A current loop suffers zero IR voltage attenuation over hundreds of meters, while <3.5 mA cleanly flags open-circuit faults."
      },
      sources: [
        { label: "Modbus Organization Protocol Specs", url: "https://modbus.org/specs.php" },
        { label: "OPC Foundation OPC UA Overview", url: "https://opcfoundation.org/about/opc-technologies/opc-ua/" },
        { label: "TI 4-20mA Current Loop Design Guide", url: "https://www.ti.com/lit/ug/tidu434/tidu434.pdf" },
        { label: "PLC SCADA & Modbus RTU Embedded", url: "https://www.youtube.com/results?search_query=Modbus+RTU+RS485+STM32+PLC+SCADA+4-20mA" }
      ]
    },
    {
      id: 10,
      title: "Product Development & Prototyping",
      level: "Intermediate",
      icon: "fa-rocket",
      topicsLine: "Hardware Integration, Prototype Testing, Validation, Documentation",
      summary: "Take embedded hardware from EVT/DVT prototypes through thermal/EMI validation, compliance pre-testing, manufacturing jigs, and release docs.",
      concepts: [
        "Hardware Bring-Up Checklists: Power-Rail Short Checks, Current-Limited Bench Supply, SWD Flash Verify & Thermal Camera Scans",
        "EVT -> DVT -> PVT Engineering Lifecycle: Design Verification Plans (DVP&R), Burn-In Stress & Brownout Recovery Matrix",
        "Manufacturing & Bed-of-Nails Test Fixtures: Pogo-Pin Flashing, Automated Serial Provisioning & Functional Pass/Fail Logs",
        "Engineering Documentation Standards: Versioned Schematics, Errata Logs, Firmware Release Notes & Hardware User Manuals"
      ],
      weeks: [
        "Execute a structured first-power-on board bring-up checklist before flashing",
        "Write an automated Python + PySerial manufacturing test fixture verifying board health",
        "Design brownout, ESD, and sensor-disconnect DVT validation matrices",
        "Publish a complete portfolio package (KiCad Gerbers + BOM + Firmware CI + Readme)"
      ],
      lab: "Create a complete DVT Validation Test Matrix and automated Python PySerial hardware-bringup verifier script checking firmware version, ADC rail bounds, and EEPROM ID.",
      quiz: {
        prompt: "What is the very first test to perform on a newly assembled PCB prototype BEFORE applying full operating current?",
        options: [
          "Check rail-to-ground continuity/resistance with a multimeter and bring up power through a current-limited bench supply",
          "Immediately connect a 12V car battery without fuses",
          "Disable all watchdog timers and overclock the PLL",
          "Skip schematic review and flash production OTA keys"
        ],
        answer: 0,
        explanation: "Pre-power continuity checks plus current-limiting protect expensive silicon and copper traces from assembly solder bridges."
      },
      sources: [
        { label: "Memfault Hardware Bring-Up Guide", url: "https://interrupt.memfault.com/blog/hardware-bringup" },
        { label: "FCC / CE Embedded Pre-Compliance Basics", url: "https://www.ti.com/lit/an/slyt458/slyt458.pdf" },
        { label: "Semantic Versioning & Changelog Specs", url: "https://semver.org/" },
        { label: "Hardware Bring-Up & Prototyping Guides", url: "https://www.youtube.com/results?search_query=PCB+prototype+bring+up+EVT+DVT+embedded+product+development" }
      ]
    }
  ],

  projects3rd: [
    {
      id: "emb3-p1",
      level: "Intermediate",
      title: "STM32 FreeRTOS Multi-Sensor DMA Telemetry Logger",
      summary: "Architect a 3-task FreeRTOS node sampling 4 analog channels via DMA into SD/Flash FATFS with watchdog recovery and UART CLI diagnostics.",
      stack: ["STM32F4", "FreeRTOS", "DMA + ADC", "UART CLI"],
      steps: [
        "Configure TIM2 1 kHz trigger -> ADC1 DMA circular ping-pong buffer.",
        "Create SensorTask (High), ProcessingTask (Medium), and StorageTask (Low) passing structs via xQueueSend.",
        "Add priority-inheritance mutex around SPI Flash / SD card transactions and hardware IWDG watchdog."
      ],
      repoUrl: "https://github.com/STMicroelectronics/STM32CubeF4",
      docUrl: "https://www.freertos.org/Documentation/01-FreeRTOS-quick-start/01-Beginners-guide/00-Overview"
    },
    {
      id: "emb3-p2",
      level: "Intermediate",
      title: "CAN 2.0B Multi-Node Vehicle Telemetry Monitor",
      summary: "Connect two microcontroller nodes via CAN transceivers (TJA1050/SN65HVD230) with hardware acceptance filters and real-time error counting.",
      stack: ["CAN 2.0B", "C11", "Acceptance Filters", "USB CDC"],
      steps: [
        "Wire 120-Ohm terminated twisted pair between two CAN nodes at 500 kbps.",
        "Implement Frame ID 0x101 (RPM/Temp) & ID 0x201 (Fault Alerts) with hardware mask filtering.",
        "Stream decoded CAN frames cleanly to a PC terminal over USB Virtual COM."
      ],
      repoUrl: "https://github.com/linux-can/can-utils",
      docUrl: "https://www.kernel.org/doc/html/latest/networking/can.html"
    },
    {
      id: "emb3-p3",
      level: "Intermediate",
      title: "KiCad 4-Layer STM32 Sensor Breakout & Buck Power PCB",
      summary: "Design a production-ready PCB featuring a 5V->3.3V buck converter, USB-C ESD protection, SWD tag header, and I2C/SPI sensor bus.",
      stack: ["KiCad 8", "4-Layer PCB", "Buck Converter", "Gerber DRC"],
      steps: [
        "Build hierarchical KiCad schematic with 100 nF decoupling caps near every VDD pin.",
        "Route 90-Ohm differential USB D+/D- lines over an unbroken solid Layer-2 ground plane.",
        "Verify zero ERC/DRC violations and export Fabrication Gerbers, Drill files, and Pick-and-Place BOM."
      ],
      repoUrl: "https://gitlab.com/kicad/libraries",
      docUrl: "https://docs.kicad.org/"
    },
    {
      id: "emb3-p4",
      level: "Advanced",
      title: "Raspberry Pi Linux Character Device Driver & Telemetry Daemon",
      summary: "Write an out-of-tree Linux Kernel Module (.ko) exposing a custom /dev character driver paired with a systemd-managed C logging daemon.",
      stack: ["Embedded Linux", "LKM (.ko)", "Device Tree", "systemd"],
      steps: [
        "Cross-compile a Linux character device driver implementing file_operations read/write/ioctl.",
        "Validate safe user-kernel transfers with copy_to_user() / copy_from_user() and dmesg checks.",
        "Bundle a systemd service unit with automatic restart watchdogs."
      ],
      repoUrl: "https://github.com/raspberrypi/linux",
      docUrl: "https://www.kernel.org/doc/html/latest/driver-api/index.html"
    },
    {
      id: "emb3-p5",
      level: "Intermediate",
      title: "SPI DMA Digital Pocket Oscilloscope (6-Axis + TFT UI)",
      summary: "Sample fast analog signals at >200 kSPS via DMA and render real-time triggered waveforms on a 60 FPS SPI TFT screen.",
      stack: ["SPI DMA", "SAR ADC", "Trigger FSM", "Embedded C++"],
      steps: [
        "Configure double-buffered ADC DMA + rising-edge software trigger detection.",
        "Accelerate ST7789 TFT display updates using non-blocking SPI DMA frame bursts.",
        "Measure frequency, Vpp, and duty cycle cleanly on-screen."
      ],
      repoUrl: "https://github.com/Bodmer/TFT_eSPI",
      docUrl: "https://www.st.com/en/microcontrollers-microprocessors/stm32f4-series.html"
    },
    {
      id: "emb3-p6",
      level: "Intermediate",
      title: "Unity + CMock Automated Embedded Firmware Test Suite",
      summary: "Build a host-runnable C driver repository proving zero-hardware regression testing with mocked HAL registers and GitHub Actions CI.",
      stack: ["Unity TDD", "CMock", "GCC Host CI", "Ring Buffer"],
      steps: [
        "Decouple UART/I2C peripheral HAL behind pure C header interfaces.",
        "Write 25+ boundary unit tests (wraparound, NULL pointers, CRC errors) with Unity & CMock.",
        "Configure GitHub Actions workflow compiling with -Wall -Werror -fsanitize=address."
      ],
      repoUrl: "https://github.com/ThrowTheSwitch/Unity",
      docUrl: "https://www.throwtheswitch.org/unity"
    }
  ],

  projects4th: [
    {
      id: "emb4-p1",
      level: "Industry Capstone",
      title: "AUTOSAR-Style Automotive CAN-FD Powertrain ECU & UDS Stack",
      summary: "Full-stack automotive ECU software implementing layered MCAL/RTE separation, 64-byte CAN-FD frames, and ISO-14229 UDS diagnostic routines.",
      stack: ["CAN FD", "UDS ISO-14229", "AUTOSAR RTE", "SocketCAN"],
      steps: [
        "Partition Application SWCs cleanly from MCAL CAN-FD/Timer hardware drivers.",
        "Implement UDS Services 0x10 (Session), 0x22 (ReadDID), 0x27 (Security Seed-Key) & DTC storage.",
        "Simulate HIL fault injection and verify ASIL watchdog fail-safe recovery."
      ],
      repoUrl: "https://github.com/linux-can/can-utils",
      docUrl: "https://www.autosar.org/standards/classic-platform"
    },
    {
      id: "emb4-p2",
      level: "Industry Capstone",
      title: "TinyML Predictive Vibration Anomaly Detector on Cortex-M4",
      summary: "Deploy an Int8-quantized TensorFlow Lite Micro autoencoder + CMSIS-NN pipeline inspecting industrial bearing vibration under 20 KB SRAM.",
      stack: ["TinyML / TFLM", "CMSIS-NN", "Int8 Quantization", "STM32F4"],
      steps: [
        "Collect 1.6 kHz 3-axis accelerometer FFT features across healthy vs faulty motor states.",
        "Quantize model to Int8 and compile inside fixed 16 KB static tensor_arena.",
        "Benchmark inference latency (<12 ms) via DWT cycle counter and emit BLE/MQTT anomaly flags."
      ],
      repoUrl: "https://github.com/tensorflow/tflite-micro",
      docUrl: "https://www.tensorflow.org/lite/microcontrollers"
    },
    {
      id: "emb4-p3",
      level: "Industry Capstone",
      title: "Dual-Bank Cryptographic Secure Bootloader & Signed OTA Engine",
      summary: "Production A/B Flash Bootloader verifying ECDSA P-256 signatures, SHA-256 hashes, anti-rollback OTP counters, and watchdog fallback.",
      stack: ["MCUboot", "ECDSA P-256", "SCB->VTOR", "Dual-Bank OTA"],
      steps: [
        "Configure Flash memory map: Bootloader (32KB), Slot A (Primary), Slot B (Staging), Scratch.",
        "Sign firmware binaries with SHA-256 + ECDSA and enforce monotonic version anti-rollback.",
        "Test power-loss mid-update and confirm automatic safe rollback to healthy Slot A."
      ],
      repoUrl: "https://github.com/mcu-tools/mcuboot",
      docUrl: "https://docs.mcuboot.com/"
    },
    {
      id: "emb4-p4",
      level: "Industry Capstone",
      title: "Custom Yocto Linux Edge Gateway BSP + Device Tree Driver",
      summary: "Build a read-only production Embedded Linux image (<45 MB) via Yocto Poky with custom meta-layer, signed fitImage, and IIO sensor driver.",
      stack: ["Yocto Poky", "BitBake", "Device Tree", "ARM64"],
      steps: [
        "Create meta-edgegateway layer with custom machine.conf and stripped kernel defconfig.",
        "Add Device Tree Overlay binding SPI ADC & hardware watchdog timer.",
        "Integrate RAUC / SWUpdate atomic rootfs A/B OTA upgrade partitions."
      ],
      repoUrl: "https://github.com/yoctoproject/poky",
      docUrl: "https://docs.yoctoproject.org/"
    },
    {
      id: "emb4-p5",
      level: "Industry Capstone",
      title: "FPGA Verilog Synthesizable Protocol Analyzer & AXI-Stream Core",
      summary: "High-speed RTL logic analyzer & UART/SPI/I2C protocol decoder written in Verilog with Gray-code CDC async FIFO and GTKWave verification.",
      stack: ["Verilog HDL", "Verilator", "CDC FIFO", "FPGA BRAM"],
      steps: [
        "Design parameterized Dual-Clock Asynchronous FIFO using Gray-code read/write pointers.",
        "Implement edge-triggered UART/SPI capture engine storing trigger windows into FPGA BRAM.",
        "Write automated Verilator C++ testbenches checking zero CDC timing violations."
      ],
      repoUrl: "https://github.com/verilator/verilator",
      docUrl: "https://verilator.org/guide/latest/"
    },
    {
      id: "emb4-p6",
      level: "Industry Capstone",
      title: "Solar-Powered LoRaWAN AES-GCM Industrial Field Sensor (5-Yr Battery)",
      summary: "Ultra-low-power tickless-idle node drawing <4 uA in sleep, encrypting telemetry with AES-128-GCM and transmitting over LoRaWAN.",
      stack: ["LoRaWAN", "AES-GCM", "Tickless Idle", "Low-Power"],
      steps: [
        "Gate unused peripheral clocks and MOSFET-switch external sensor rails cleanly.",
        "Optimize FreeRTOS Tickless Idle sleep/wake cycle timing.",
        "Compute exact mAh battery budget validating multi-year field operation."
      ],
      repoUrl: "https://github.com/Lora-net/LoRaMac-node",
      docUrl: "https://lora-developers.semtech.com/"
    },
    {
      id: "emb4-p7",
      level: "Industry Capstone",
      title: "Industrial RS-485 Modbus RTU -> OPC UA PLC Gateway",
      summary: "Galvanically isolated industrial bridge polling legacy Modbus RTU slaves over RS-485 and exposing structured telemetry over LwIP / OPC UA.",
      stack: ["Modbus RTU", "RS-485 CRC16", "4-20 mA", "LwIP"],
      steps: [
        "Implement deterministic 3.5-char inter-frame Modbus RTU slave/master state machine.",
        "Read 4-20 mA sensor ADC channels with open-circuit (<3.5 mA) alarm detection.",
        "Publish ring-buffered registers via Ethernet/Wi-Fi with SCADA watchdog recovery."
      ],
      repoUrl: "https://github.com/stephane/libmodbus",
      docUrl: "https://modbus.org/specs.php"
    },
    {
      id: "emb4-p8",
      level: "Industry Capstone",
      title: "Field-Oriented Control (FOC) Brushless Motor Firmware",
      summary: "Closed-loop Clarke/Park transform SVPWM motor controller on Cortex-M4 FPU running 20 kHz current-loop PID.",
      stack: ["FOC / SVPWM", "Cortex-M4 FPU", "Timer PWM", "PID"],
      steps: [
        "Synchronize 3-phase complementary dead-time PWM center-aligned ADC shunt sampling.",
        "Execute fixed/float Clarke + Park transforms + PI Id/Iq current loops inside 50 us ISR.",
        "Validate smooth zero-speed torque holding and over-current hardware break safety."
      ],
      repoUrl: "https://github.com/simplefoc/Arduino-FOC",
      docUrl: "https://developer.arm.com/Processors/Cortex-M4"
    },
    {
      id: "emb4-p9",
      level: "Industry Capstone",
      title: "ARM TrustZone-M Segregated Crypto & BLE Provisioning Product",
      summary: "Hardware-enforced Secure/Non-Secure firmware isolation where BLE application stacks cannot read private TLS/OTA keys.",
      stack: ["TrustZone-M", "TF-M", "BLE GATT", "Crypto Keys"],
      steps: [
        "Partition Flash & SRAM via SAU/IDAU boundaries separating crypto PSA storage.",
        "Expose Non-Secure Callable (NSC) veneer APIs for signing telemetry payloads.",
        "Verify MemFault/SecFault triggers immediately upon unauthorized Non-Secure key read."
      ],
      repoUrl: "https://github.com/TrustedFirmware-M/trusted-firmware-m",
      docUrl: "https://tf-m-user-guide.trustedfirmware.org/"
    },
    {
      id: "emb4-p10",
      level: "Industry Capstone",
      title: "Automated Hardware-in-the-Loop (HIL) Manufacturing Jig & CI",
      summary: "End-to-end automated EVT/PVT board tester using PySerial, SWD OpenOCD auto-flashing, ADC self-test, and HTML pass/fail signoff.",
      stack: ["OpenOCD", "PySerial HIL", "Unity CI", "EVT/PVT"],
      steps: [
        "Auto-flash golden DUT + test-fixture firmware via OpenOCD SWD CLI.",
        "Verify GPIO loopback, I2C WHO_AM_I, 3.3V/5V rail tolerances, and current draw.",
        "Generate traceable JSON/HTML manufacturing QC pass certificates per serial UID."
      ],
      repoUrl: "https://github.com/openocd-org/openocd",
      docUrl: "https://interrupt.memfault.com/blog/hardware-bringup"
    }
  ],

  internships3rd: [
    { id: "ei3-1", company: "STMicroelectronics", role: "Embedded Systems Intern (STM32)", track: "MCU & Firmware", focus: "Bare-metal C drivers, FreeRTOS demos, and STM32Cube HAL validation.", tags: ["STM32", "ARM Cortex-M", "C"], applyUrl: "https://www.st.com/content/st_com/en/about/careers/students.html" },
    { id: "ei3-2", company: "Texas Instruments", role: "Embedded Applications Intern", track: "Analog + MCU", focus: "MSP430 / C2000 firmware, SAR ADC characterization, and sensor EVM boards.", tags: ["Embedded C", "ADC/PWM", "SPI/I2C"], applyUrl: "https://careers.ti.com/students-and-graduates/" },
    { id: "ei3-3", company: "Bosch Global Software", role: "Automotive Firmware Trainee", track: "Automotive", focus: "CAN/LIN driver testing, Embedded C unit testing, and ECU validation.", tags: ["CAN", "Embedded C", "UDS"], applyUrl: "https://www.bosch.in/careers/students-and-graduates/" },
    { id: "ei3-4", company: "NXP Semiconductors", role: "Firmware & Silicon Validation Intern", track: "Semiconductor", focus: "ARM Cortex-M7 bring-up, logic analyzer protocol checks, and BSP QA.", tags: ["Cortex-M", "SWD/JTAG", "KiCad"], applyUrl: "https://www.nxp.com/company/about-nxp/careers/university-recruiting:UNIVERSITY" },
    { id: "ei3-5", company: "Qualcomm India", role: "Embedded Linux / Modem Intern", track: "Embedded OS", focus: "Linux kernel drivers, RTOS debugging, and C++ diagnostics on SoC boards.", tags: ["Embedded Linux", "C/C++", "GDB"], applyUrl: "https://www.qualcomm.com/company/careers/students" },
    { id: "ei3-6", company: "Microchip Technology", role: "Applications Firmware Intern", track: "MCU Firmware", focus: "BLE/LoRa microcontroller reference apps and hardware bring-up guides.", tags: ["Embedded C", "BLE", "UART/SPI"], applyUrl: "https://www.microchip.com/en-us/about/careers/students" }
  ],

  internships4th: [
    { id: "ei4-1", company: "Qualcomm", role: "Embedded Software Engineer Intern / FTE", track: "SoC & BSP", focus: "ARMv8 kernel drivers, bootloader bring-up, memory optimization & QNX/Linux.", tags: ["Linux Kernel", "ARM", "C/C++"], applyUrl: "https://www.qualcomm.com/company/careers/students" },
    { id: "ei4-2", company: "Bosch Global Software", role: "AUTOSAR / EV ECU Developer (PPO)", track: "Automotive EV", focus: "CAN-FD, BMS firmware, AUTOSAR Classic RTE & ISO-26262 safety testing.", tags: ["AUTOSAR", "CAN-FD", "BMS"], applyUrl: "https://www.bosch.in/careers/" },
    { id: "ei4-3", company: "Texas Instruments", role: "Embedded Processor Systems Engineer", track: "DSP / Real-Time", focus: "Sitara AM6x Linux + C2000 real-time motor control firmware.", tags: ["Real-Time C", "Yocto", "FOC"], applyUrl: "https://careers.ti.com/" },
    { id: "ei4-4", company: "ARM", role: "Firmware & Architecture Graduate Intern", track: "CPU / TrustZone", focus: "Trusted Firmware-M, CMSIS-NN TinyML kernels & Cortex-M toolchain.", tags: ["TrustZone-M", "CMSIS-NN", "Boot"], applyUrl: "https://careers.arm.com/early-careers" },
    { id: "ei4-5", company: "NXP Semiconductors", role: "Automotive Edge / TinyML Intern", track: "Edge AI / ECU", focus: "S32K3 automotive MCUs, eIQ TinyML deployment & secure boot verification.", tags: ["TinyML", "Secure Boot", "CAN"], applyUrl: "https://www.nxp.com/company/about-nxp/careers" },
    { id: "ei4-6", company: "Continental Automotive", role: "Embedded ADAS Firmware Engineer", track: "ADAS / Safety", focus: "Sensor fusion ECU firmware, Ethernet DoIP, and HIL validation rigs.", tags: ["Automotive", "C++", "Ethernet"], applyUrl: "https://www.continental.com/en/career/" },
    { id: "ei4-7", company: "KPIT Technologies", role: "EV Battery & Embedded C Engineer", track: "Mobility EV", focus: "AUTOSAR classic modules, UDS bootloader, and CAN FD HIL automation.", tags: ["EV", "UDS", "Bootloader"], applyUrl: "https://www.kpit.com/careers/" },
    { id: "ei4-8", company: "Tata Elxsi", role: "Embedded Linux & Connected Car Intern", track: "SDV & Linux", focus: "Yocto custom BSPs, GStreamer/IVI middleware & Telematics gateway.", tags: ["Yocto", "Linux Driver", "OTA"], applyUrl: "https://www.tataelxsi.com/careers" }
  ],

  referrals4th: [
    { id: "er-1", company: "Qualcomm", tier: "Semiconductor Giant", role: "Engineer - Embedded & Kernel", stack: ["Embedded C", "Linux Drivers", "ARM SoC"], tip: "Master pointer arithmetic, volatile/ISR races, cache coherency & OS locking.", portalUrl: "https://careers.qualcomm.com/" },
    { id: "er-2", company: "Texas Instruments", tier: "Semiconductor Giant", role: "Embedded Systems / Applications", stack: ["MSP/C2000", "SAR ADC", "Bare-Metal C"], tip: "Prepare resistor/RC timing math, bitwise register manipulation & SPI/I2C timing.", portalUrl: "https://careers.ti.com/" },
    { id: "er-3", company: "Bosch Global Software", tier: "Automotive Tier-1", role: "Automotive Firmware Engineer", stack: ["AUTOSAR", "CAN-FD", "MISRA-C"], tip: "Know CAN arbitration, UDS services (0x10/0x22/0x27) & FreeRTOS priority inversion.", portalUrl: "https://www.bosch.in/careers/" },
    { id: "er-4", company: "NXP Semiconductors", tier: "Semiconductor Giant", role: "Firmware & Silicon Validation", stack: ["S32K", "TrustZone", "Yocto"], tip: "Highlight linker scripts, SCB->VTOR bootloaders & hardware-in-the-loop bring-up.", portalUrl: "https://www.nxp.com/company/about-nxp/careers" },
    { id: "er-5", company: "STMicroelectronics", tier: "Semiconductor Giant", role: "Embedded MCU / MEMS Engineer", stack: ["STM32", "DMA", "TinyML"], tip: "Be ready to explain ADC+DMA circular ping-pong buffers & low-power Stop2 sleep.", portalUrl: "https://jobs.st.com/" },
    { id: "er-6", company: "ARM", tier: "Core IP Leader", role: "Graduate Firmware Engineer", stack: ["Cortex-M/A", "TF-M", "Assembly"], tip: "Understand Thumb-2 exception stack frame, MSP vs PSP, MPU & TrustZone SAU.", portalUrl: "https://careers.arm.com/" },
    { id: "er-7", company: "Continental", tier: "Automotive Tier-1", role: "ADAS / Powertrain ECU Developer", stack: ["C++17", "ISO 26262", "CAN/ETH"], tip: "Discuss static memory pools, zero-malloc guidelines & unit testing with Unity/CMock.", portalUrl: "https://www.continental.com/en/career/" },
    { id: "er-8", company: "KPIT Technologies", tier: "EV / Mobility R&D", role: "Software Engineer - Embedded EV", stack: ["AUTOSAR", "BMS", "Modbus/CAN"], tip: "Showcase an end-to-end BMS/CAN/Bootloader project with DVT validation logs.", portalUrl: "https://www.kpit.com/careers/" },
    { id: "er-9", company: "Tata Elxsi", tier: "Engineering R&D", role: "Embedded Linux / Yocto Engineer", stack: ["Yocto", "Device Tree", "Buildroot"], tip: "Explain kernel probe lifecycle, .bbappend recipes & copy_to_user safety.", portalUrl: "https://www.tataelxsi.com/careers" },
    { id: "er-10", company: "Harman International", tier: "Connected Automotive", role: "Embedded Audio / Cockpit Eng", stack: ["QNX / Linux", "I2S DMA", "OTA"], tip: "Walk through secure signed A/B OTA rollback and ring-buffered DMA audio.", portalUrl: "https://jobs.harman.com/" }
  ]
};
