(function () {
  window.DOMAIN_12W_MOCK_BANKS = window.DOMAIN_12W_MOCK_BANKS || {};
  const q = (id, qText, opts, ans, exp) => ({ id, q: qText, opts, ans, exp });

  window.DOMAIN_12W_MOCK_BANKS["embedded"] = {
    domainKey: "embedded",
    domainTitle: "Embedded Systems",
    weeks: [
      {
        week: 1,
        title: "Embedded C & Bitwise Programming",
        concepts: "Volatile, Bitwise Ops, Pointers, Struct Packing, Memory Qualifiers",
        durationMinutes: 20,
        questions: [
          q(100101, "Why must a memory-mapped hardware status register pointer be declared `volatile` in Embedded C?", [
            "It prevents the compiler from caching reads in CPU registers when hardware modifies the address asynchronously",
            "It places the register inside SRAM instead of Flash memory",
            "It enables automatic atomic hardware locking on multi-core MCUs",
            "It forces zero-wait-state execution from the instruction cache"
          ], 0, "`volatile` instructs the compiler to re-read/write the address every time instead of optimizing away loops or reusing stale values."),
          q(100102, "Which bitwise idiom cleanly sets bit `n` in register `REG` without disturbing other bits?", [
            "`REG |= (1U << n);`",
            "`REG &= (1U << n);`",
            "`REG ^= ~(1U << n);`",
            "`REG = (1U << n);`"
          ], 0, "Bitwise OR with `(1U << n)` sets bit `n` to 1 while leaving all other 31 bits untouched."),
          q(100103, "How do you safely clear bit `n` of a 32-bit unsigned peripheral control register `CTRL`?", [
            "`CTRL &= ~(1U << n);`",
            "`CTRL |= ~(1U << n);`",
            "`CTRL ^= (1U << n);`",
            "`CTRL >>= n;`"
          ], 0, "Invert the shifted mask with `~` and AND it so bit `n` becomes 0 while all other bits preserve their state."),
          q(100104, "Why is `1U << 31` strongly preferred over `1 << 31` in C on a 32-bit MCU?", [
            "Shifting a signed `1` into the sign bit causes undefined behavior in C",
            "Unsigned literals execute twice as fast in Thumb-2 pipelines",
            "`1 << 31` always evaluates to zero on ARM Cortex-M",
            "Signed shifts cannot be assigned to `uint32_t` registers"
          ], 0, "Left-shifting a signed integer into or past the sign bit is undefined behavior under ISO C standards; unsigned `1U` avoids it."),
          q(100105, "When can a variable be declared BOTH `const` and `volatile` in Embedded C?", [
            "A read-only hardware input register such as a Timer Counter or ADC data register",
            "A compile-time constant lookup table stored in internal Flash",
            "A heap-allocated buffer shared between two FreeRTOS threads",
            "A recursive function argument stored on the Main Stack"
          ], 0, "`const` forbids firmware writes, while `volatile` forbids compiler caching because silicon updates the register independently."),
          q(100106, "What risk arises when applying `__attribute__((packed))` to a struct used inside unaligned DMA transfers?", [
            "Strict-alignment cores (e.g., Cortex-M0) can trigger a HardFault on multi-byte unaligned loads",
            "The struct size automatically rounds up to a 64-byte cache line",
            "The linker refuses to place packed structs in `.bss`",
            "All integer members become big-endian automatically"
          ], 0, "Packing removes padding bytes, forcing misaligned member offsets that fault on CPUs without unaligned access support."),
          q(100107, "What does `(x & (x - 1U)) == 0U` check for a non-zero unsigned integer `x`?", [
            "Whether `x` is an exact power of two (such as buffer ring size 64 or 256)",
            "Whether `x` is an even parity byte",
            "Whether `x` overflows a 16-bit timer counter",
            "Whether `x` lies inside aligned SRAM"
          ], 0, "Subtracting 1 flips the lowest set bit and trailing zeros; if no higher set bits exist, the AND yields zero."),
          q(100108, "Why do safety-critical coding standards like MISRA-C discourage `malloc()` after initialization?", [
            "Dynamic allocation risks heap fragmentation and nondeterministic failure during continuous uptime",
            "`malloc()` is unsupported by C compilers targeting ARMv7-M",
            "Heap pointers cannot pass through `uint32_t` DMA registers",
            "Static global arrays bypass CPU cache coherence automatically"
          ], 0, "Deterministic static or pool allocation guarantees predictable RAM budgets across years of unattended operation."),
          q(100109, "What does `static` mean when applied to a global helper variable inside `uart_driver.c`?", [
            "Internal linkage: restricts symbol visibility to `uart_driver.c` while preserving lifetime",
            "Places the variable in read-only `.rodata` Flash memory",
            "Makes the variable thread-safe across ISRs without critical sections",
            "Resets the variable back to zero on every function call"
          ], 0, "File-scope `static` encapsulates driver state inside the translation unit, preventing symbol collisions at link time."),
          q(100110, "What is the purpose of `<stdint.h>` types such as `uint16_t` and `int32_t` in portable firmware?", [
            "Guarantee exact bit width across 8-bit, 16-bit, and 32-bit architectures",
            "Disable integer overflow exceptions on RISC-V cores",
            "Store floating-point mantissas in fixed-point format",
            "Force big-endian byte ordering across UART frames"
          ], 0, "`int` and `long` widths vary across targets, whereas fixed-width types match hardware register layouts precisely."),
          q(100111, "How does a Read-Modify-Write sequence `PORTA |= (1U << 3)` fail if shared between main code and an ISR?", [
            "An ISR firing between the load and store of `PORTA` has its changes overwritten by main code",
            "OR operations clear neighboring hardware latch bits automatically",
            "Cortex-M refuses bitwise instructions on `PORT` addresses",
            "The instruction pipeline flushes SRAM wait states"
          ], 0, "Non-atomic RMW sequences require disabling interrupts or using atomic hardware Set/Reset registers like `BSRR`."),
          q(100112, "What does the C expression `((volatile uint32_t *)0x40020014U)` achieve?", [
            "Casts a fixed physical peripheral register address into a dereferenceable volatile 32-bit word pointer",
            "Reserves 4 KB of heap space at boot time",
            "Redirects the Vector Table Offset Register to SRAM",
            "Converts a Flash pointer into a DMA scatter-gather descriptor"
          ], 0, "Memory-mapped I/O uses fixed silicon addresses cast to volatile typed pointers for direct hardware access."),
          q(100113, "Why is floating-point math generally avoided inside high-frequency motor control ISRs on a Cortex-M0?", [
            "Software-emulated floating point adds hundreds of clock cycles due to the lack of an FPU",
            "IEEE-754 floats consume twice the stack alignment on Cortex-M",
            "Floating-point constants corrupt `.data` Flash checksums",
            "ISRs cannot return `void` when floating-point units are active"
          ], 0, "Fixed-point Q-format arithmetic runs in single-cycle integer instructions on cores lacking hardware FPU."),
          q(100114, "Which bitwise operation efficiently computes `n % 64` for an unsigned ring buffer write index?", [
            "`n & 63U`",
            "`n | 63U`",
            "`n ^ 64U`",
            "`n >> 6`"
          ], 0, "When capacity is a power of two (`64 = 2^6`), masking with `capacity - 1` avoids slow hardware/software division."),
          q(100115, "What distinguishes an Inline Function (`static inline`) from a `#define` macro in Embedded C?", [
            "Inline functions enforce strict type checking and evaluate arguments exactly once",
            "Macros consume Flash program memory whereas inline functions use zero bytes",
            "Inline functions only run inside supervisor privilege mode",
            "`#define` macros obey lexical scope inside C blocks"
          ], 0, "Function-like macros perform textual substitution and double-evaluate expressions with side effects like `i++`."),
          q(100116, "How does endianness affect multi-byte telemetry payloads received over Ethernet or CAN?", [
            "Network/bus byte order (often Big-Endian) must be converted to Little-Endian ARM host order before arithmetic",
            "Little-Endian CPUs invert individual bit significance inside a single byte",
            "SPI clock polarity flips automatically on Big-Endian MCUs",
            "CRC-32 polynomials only work on Little-Endian architectures"
          ], 0, "Byte order reverses multi-byte integer representation; network-to-host byte swaps (`ntohl` / `__REV`) prevent garbage values."),
          q(100117, "What bug happens when storing bitfields in a C `struct` directly over a hardware register layout?", [
            "Bitfield ordering (LSB vs MSB first) and padding are implementation-defined across compilers",
            "Compilers force every bitfield member into double precision",
            "Bitfields cannot cross 8-byte boundaries in C99",
            "Bitfields automatically execute atomic bit-banding instructions"
          ], 0, "Explicit masks and shifts are portable and immune to compiler bitfield packing quirks."),
          q(100118, "What does `restrict` promise the C compiler for two pointer parameters `src` and `dst`?", [
            "The pointed-to memory regions do not alias/overlap during the lifetime of the pointer",
            "Both pointers reside inside tightly coupled instruction RAM",
            "The pointers become immutable after function entry",
            "The pointers bypass MPU write protection checks"
          ], 0, "`restrict` enables aggressive load/store reordering and vectorization because `src` and `dst` never alias."),
          q(100119, "Why should `sizeof(array) / sizeof(array[0])` NOT be applied to an array passed as a function parameter?", [
            "Inside the function, the array decays into a pointer whose `sizeof` is pointer width (4 or 8 bytes)",
            "`sizeof` returns runtime heap size only in debug builds",
            "Division inside `sizeof` causes compile errors in GCC",
            "Const arrays return zero length when passed to static functions"
          ], 0, "C passes arrays by pointer decay; array element counts must always be passed alongside the pointer."),
          q(100120, "How do you invert/toggle bit 5 in register `GPIOB_ODR` using a single bitwise statement?", [
            "`GPIOB_ODR ^= (1U << 5);`",
            "`GPIOB_ODR &= (1U << 5);`",
            "`GPIOB_ODR |= (1U << 5);`",
            "`GPIOB_ODR = ~(1U << 5);`"
          ], 0, "Bitwise XOR with 1 toggles the target bit (`0->1` and `1->0`) while preserving all other bits (`x ^ 0 = x`).")
        ]
      },
      {
        week: 2,
        title: "MCU Architecture, Registers & Memory Map",
        concepts: "ARM Cortex-M, Harvard vs Von Neumann, Flash/SRAM/Peripherals, Startup & Stack",
        durationMinutes: 20,
        questions: [
          q(100201, "What are the very first two 32-bit words the ARM Cortex-M CPU fetches from the Vector Table at reset?", [
            "Initial Main Stack Pointer (`MSP`) at offset `0x00` and Reset Handler address at offset `0x04`",
            "System Clock Multiplier and PLL Lock Flag",
            "Zero-initialized `.bss` length and `.data` CRC checksum",
            "SysTick reload value and SVC priority byte"
          ], 0, "Hardware loads SP from `0x00000000` (or `VTOR`) and jumps to the Reset Handler address stored at `0x00000004`."),
          q(100202, "Before `main()` runs in bare-metal startup assembly/C, what two memory initialization tasks happen?", [
            "Copying `.data` initial values from Flash to SRAM and zero-filling `.bss` in SRAM",
            "Erasing external EEPROM and calibrating the internal RC oscillator",
            "Allocating FreeRTOS heap blocks and mounting LittleFS",
            "Loading ELF debug symbols into Instruction Cache"
          ], 0, "Initialized globals live in Flash LMA and must be copied to RAM VMA (`.data`), while uninitialized globals (`.bss`) must be zeroed."),
          q(100203, "Why do ARM Cortex-M processors use a modified Harvard architecture?", [
            "Separate instruction (I-Code) and data (D-Code/System) buses allow simultaneous instruction fetch and data access",
            "They execute x86 and RISC-V machine opcodes concurrently",
            "They lack stack registers and use shadow banks only",
            "Program Flash shares the exact same physical pins as USB packets"
          ], 0, "Separate buses prevent structural stalls between fetching opcodes from Flash and reading/writing SRAM or peripherals."),
          q(100204, "What role does the `VTOR` (Vector Table Offset Register) play in Dual-Bank Bootloader architectures?", [
            "Relocates the active interrupt vector table from the bootloader base address to the application image address",
            "Measures flash wear-leveling erase cycles",
            "Controls DMA burst size for SPI flash reads",
            "Sets brown-out reset voltage threshold"
          ], 0, "Before jumping to the main firmware slot, the bootloader updates `SCB->VTOR` so interrupts vector to the app's ISR table."),
          q(100205, "On a Cortex-M processor, why does the stack usually grow downward toward lower SRAM addresses?", [
            "Full-descending stack convention (`PUSH` decrements `SP`, `POP` increments `SP`) separates stack growth from upward heap growth",
            "Flash memory resides above 4 GB in Cortex-M address space",
            "Little-Endian cores cannot decrement positive heap pointers",
            "SysTick interrupts invert SRAM addressing dynamically"
          ], 0, "Stack starts near top of SRAM growing downward while heap/static data sit near base, maximizing shared free space."),
          q(100206, "What is stored inside the `.rodata` ELF section of an embedded firmware image?", [
            "Immutable `const` arrays, lookup tables, and string literals stored in Flash memory",
            "Dynamically resized C++ vectors",
            "ISR stack frames pushed during exceptions",
            "Memory-mapped GPIO peripheral registers"
          ], 0, "Read-only data lives in non-volatile Flash rather than consuming scarce SRAM."),
          q(100207, "What happens if your firmware's call depth and local arrays overflow the downward-growing stack into `.bss`/`.data`?", [
            "Silent memory corruption of global variables and eventual HardFault or corrupted return addresses",
            "The linker automatically spills stack frames into internal Flash",
            "Hardware resets `CLOCK` divider to half speed",
            "`.bss` variables expand upward without collision"
          ], 0, "Without an MPU guard region or inverted stack placement at bottom of RAM, stack overflow silently clobbers globals."),
          q(100208, "How does Cortex-M distinguish between `MSP` (Main Stack Pointer) and `PSP` (Process Stack Pointer)?", [
            "`MSP` is used by Reset/ISRs (Handler Mode), while an RTOS typically assigns `PSP` to user Threads",
            "`MSP` stores integers and `PSP` stores FPU floats",
            "`MSP` resides in Flash and `PSP` resides in CCM RAM",
            "`PSP` is only active during JTAG halt states"
          ], 0, "Dual stack pointers isolate OS kernel/ISR stack space from individual application thread stacks."),
          q(100209, "What is **Flash Wait States** when cranking an MCU core clock from 16 MHz up to 168 MHz?", [
            "Dummy CPU clock cycles inserted per Flash read because Flash array access is slower than core logic",
            "Time spent waiting for UART TX shift register completion",
            "Delays inserted before Brown-Out Detector triggers reset",
            "Standby cycles needed before ADC reference stabilizes"
          ], 0, "FLASH memory typically tops out around 24–30 MHz per read, requiring wait states + ART prefetch accelerators at high MHz."),
          q(100210, "What differentiates **TCM (Tightly Coupled Memory)** from general AXI/AHB SRAM in high-end MCUs?", [
            "Single-cycle deterministic deterministic access bypassing cache misses for time-critical ISRs and stacks",
            "TCM retains memory contents when `VDD` is completely removed",
            "TCM is writable only over external QSPI pins",
            "TCM automatically shares bus bandwidth with USB and Ethernet DMA"
          ], 0, "DTCM/ITCM connect directly to the core for zero-jitter deterministic latency without cache eviction unpredictability."),
          q(100211, "In ARM Cortex-M exception entry, what does **Hardware Context Stacking** save automatically before entering the ISR?", [
            "`R0–R3`, `R12`, `LR`, `PC`, and `xPSR` (caller-saved registers)",
            "Every peripheral register across GPIO, SPI, and UART",
            "Only `R0` and `R15` (PC)",
            "All `.bss` variables in SRAM"
          ], 0, "Because hardware stacks ABI caller-saved registers automatically, standard C functions can act directly as ISRs on Cortex-M."),
          q(100212, "What special value does `LR` hold inside an ARM Cortex-M Exception Handler (`EXC_RETURN`)?", [
            "Magic bitmask (e.g., `0xFFFFFFFD`) encoding return state (Handler vs Thread mode and MSP vs PSP) rather than a literal return address",
            "Base address of the external crystal oscillator calibration table",
            "Checksum of the last executed Flash page",
            "DMA channel completion count"
          ], 0, "Returning to `EXC_RETURN` triggers hardware exception unstacking back to the interrupted context."),
          q(100213, "Why should `D-Cache` (Data Cache) maintenance (`SCB_CleanInvalidateDCache`) be performed around DMA transfers on Cortex-M7?", [
            "DMA engines access physical SRAM directly, bypassing CPU D-Cache—causing stale reads or lost writes if uncleaned/uninvalidated",
            "D-Cache disables GPIO clocks during DMA bursts",
            "Without cleaning, Flash memory loses write endurance",
            "DMA controllers only read 8-bit registers from Instruction Cache"
          ], 0, "Cache coherence isn't hardware-snooped on M7: clean cache before TX DMA so RAM has latest bytes, invalidate before reading RX DMA buffers."),
          q(100214, "What does enabling the **MPU (Memory Protection Unit)** catch immediately on a bare-metal or RTOS target?", [
            "Null pointer dereferences, stack overflows into guard regions, or unprivileged writes to code/Flash regions via MemManage Fault",
            "Clock crystal frequency drift beyond 50 ppm",
            "UART baud-rate framing parity errors",
            "Switch bounce durations longer than 10 ms"
          ], 0, "MPU region attributes (X-never, Read-Only, Guard No-Access) catch software memory violations deterministically in hardware."),
          q(100215, "Which register on Cortex-M holds the currently executing instruction address?", [
            "`PC` (`R15`)",
            "`LR` (`R14`)",
            "`SP` (`R13`)",
            "`CONTROL`"
          ], 0, "`R15` is the Program Counter (`PC`), tracking instruction fetch execution."),
          q(100216, "Why are `clock gating` bits (`RCC->AHB1ENR` / `APB1ENR`) disabled by default at reset for peripherals?", [
            "Keeping unused silicon clocks off minimizes static and dynamic power dissipation",
            "Peripheral registers only accept configuration writes while clocked at 0 Hz",
            "Enabling all clocks overflows the vector table",
            "Analog comparators interfere with digital SRAM lines otherwise"
          ], 0, "If firmware forgets to enable a peripheral's clock gate first, register reads return 0 or cause BusFaults."),
          q(100217, "What happens if your ISR writes data into a **Flash** sector from code running inside the same **Single-Bank Flash** without running from RAM?", [
            "CPU instruction fetch stalls or faults until the Flash program/erase state machine finishes",
            "Flash writes complete inside 1 CPU clock cycle transparently",
            "SRAM contents mirror into EEPROM automatically",
            "Watchdog timer pauses automatically during Flash erase"
          ], 0, "Single-bank Flash cannot execute instructions while erasing/programming; flash routines must execute from SRAM."),
          q(100218, "What is **Bit-Banding** in ARM Cortex-M3/M4 architectures?", [
            "Mapping every individual bit of a bit-band region to a full 32-bit alias word so bit writes/clears happen atomically in one instruction",
            "Compressing firmware binaries by 50% using Huffman coding",
            "Connecting multiple JTAG adapters in a daisy chain",
            "Merging SPI MISO and MOSI onto a single bidirectional wire"
          ], 0, "Writing `1` or `0` to the alias address updates a single bit atomically without Read-Modify-Write race conditions."),
          q(100219, "How does placing a **Stack Canary / Fill Pattern** (`0xA5A5A5A5`) help during firmware qualification?", [
            "Inspecting untouched pattern bytes reveals exact high-water stack usage to catch near-overflow margins early",
            "It encrypts stack return addresses against buffer exploits",
            "It doubles Flash read throughput via dual-bank interleaving",
            "It calibrates internal PLL jitter automatically"
          ], 0, "Checking how much of the `0xA5` watermark remains intact quantifies worst-case runtime stack depth."),
          q(100220, "What does `WFI` (Wait For Interrupt) instruction do when executed inside an embedded idle loop?", [
            "Suspends core clock execution in low-power sleep until an enabled interrupt or debug event arrives",
            "Forces a software chip reset immediately",
            "Flushes all pending DMA transactions to UART",
            "Clears all NVIC pending status bits globally"
          ], 0, "`WFI` cuts CPU dynamic current dramatically during idle waiting while preserving instant ISR wakeup.")
        ]
      },
      {
        week: 3,
        title: "GPIO, Interrupts, NVIC & DMA",
        concepts: "Push-Pull vs Open-Drain, Debouncing, NVIC Preemption/Subpriority, Tail-Chaining, DMA Circular",
        durationMinutes: 20,
        questions: [
          q(100301, "Why do I2C buses require GPIO pins configured as **Open-Drain** with pull-up resistors rather than Push-Pull?", [
            "Open-drain drivers only pull lines LOW and float HIGH, preventing destructive bus contention when multiple devices drive SDA/SCL",
            "Push-pull outputs cannot exceed 10 kHz switching frequency",
            "Open-drain outputs generate differential signaling inherently",
            "Push-pull stages lack ESD protection diodes"
          ], 0, "If one chip drove HIGH while another drove LOW in Push-Pull mode, a short circuit (`VDD` to `GND`) would occur."),
          q(100302, "Why should a GPIO connected to an external mechanical pushbutton NOT trigger raw un-debounced interrupts per bounce edge?", [
            "Contact chatter creates dozens of rapid edges over 5–20 ms, flooding the CPU with spurious ISR bursts",
            "Mechanical switches generate negative RF voltages above 50 V",
            "Interrupt edges permanently latch NVIC priority registers",
            "Pull-down resistors drain batteries at 1 A during button press"
          ], 0, "Timer-based periodic sampling (e.g., every 10 ms) or disabling edge EXTI momentarily inside ISR eliminates chatter cleanly."),
          q(100303, "In an NVIC-managed system, how do **Preemption Priority** and **Subpriority** differ?", [
            "Lower preemption priority allows an ISR to interrupt an already-running ISR; subpriority only breaks ties when two interrupts become pending simultaneously",
            "Subpriority pre-empts preemption priority in Handler mode",
            "Preemption priority controls DMA speed while subpriority sets clock tree PLL",
            "Higher numeric priority number always pre-empts lower numeric value on Cortex-M"
          ], 0, "On ARM Cortex-M, priority 0 is the highest urgency; only lower preemption priority can nest inside an active ISR."),
          q(100304, "What is **Interrupt Latency** and how does **Tail-Chaining** on Cortex-M reduce it?", [
            "Tail-chaining jumps directly from a finishing ISR into a pending ISR in ~6 cycles instead of unstacking and immediately re-stacking registers",
            "Tail-chaining runs two C ISRs concurrently on one core",
            "Latency drops by disabling SRAM ECC permanently",
            "Tail-chaining skips clearing the interrupt pending bit automatically"
          ], 0, "Avoiding redundant POP + PUSH cycles between back-to-back interrupts slashes ISR switching overhead."),
          q(100305, "Why can forgetting to clear a peripheral's Interrupt Pending Flag inside the ISR freeze the main loop?", [
            "As soon as the ISR returns, the active pending flag forces the CPU right back into the exact same ISR forever",
            "Pending flags permanently lock Flash write protection",
            "The watchdog timer disables CPU clocks automatically",
            "DMA descriptors switch to polling mode"
          ], 0, "Sticky peripheral flags keep IRQ lines asserted unless explicitly cleared in the status register."),
          q(100306, "Why should `printf()` or blocking `HAL_Delay()` NEVER be placed inside an Interrupt Service Routine?", [
            "They take milliseconds or depend on lower-priority SysTick interrupts, causing missed real-time events or deadlocks",
            "Cortex-M forbids ASCII characters inside Flash handlers",
            "`printf()` clears the `VTOR` register automatically",
            "`HAL_Delay()` runs only inside `PSP` thread mode"
          ], 0, "Keep ISRs short (`set flag / push to ring buffer / notify task`) and defer heavy I/O work to main loop or task context."),
          q(100307, "What happens if an MCU receives high-frequency UART bytes with **Circular DMA + Idle-Line Interrupt** instead of byte-by-byte RXNE ISRs?", [
            "DMA stores incoming bytes straight into SRAM with zero CPU cycles per byte, waking the CPU only once when a full frame/idle pause completes",
            "Circular DMA drops every second byte to preserve baud tolerance",
            "Idle-Line interrupts disable UART parity checks",
            "CPU executes faster because DMA runs the UART shift register directly at CPU clock"
          ], 0, "DMA + IDLE detection handles variable-length packets (Modbus, NMEA, AT commands) with near-zero ISR overhead."),
          q(100308, "How do DMA **Half-Transfer (`HT`)** and **Transfer-Complete (`TC`)** interrupts enable continuous zero-gap audio or ADC streaming?", [
            "Firmware processes the first half of the double-buffer on `HT` while DMA fills the second half, then processes the second half on `TC`",
            "They pause ADC sampling for 5 ms between every conversion",
            "They compress 16-bit samples into 4-bit ADPCM automatically",
            "They copy SRAM buffers into external SD cards without SPI"
          ], 0, "Ping-pong / circular half-buffer processing prevents buffer overwrites while maintaining continuous sampling."),
          q(100309, "What happens if you leave an unused CMOS input pin floating (neither pulled up, pulled down, nor set Analog)?", [
            "Floating voltage near `VDD/2` causes both P-MOS and N-MOS input transistors to conduct shoot-through current and trigger false noise interrupts",
            "Floating pins default automatically to high-drive Push-Pull LOW",
            "Analog pins require 100 mA pull-ups to avoid latching",
            "Floating pins corrupt internal Flash checksums on power-off"
          ], 0, "Always configure unused GPIOs as Analog input or pulled/driven output to prevent wasted microamps and EMI sensitivity."),
          q(100310, "In an MCU with `BASEPRI` support (Cortex-M3/M4/M7), why does an RTOS prefer `BASEPRI` over `PRIMASK` for critical sections?", [
            "`BASEPRI` masks only interrupts at/below a configurable threshold, allowing ultra-critical bare-metal ISRs (e.g., motor fault) to still run uninterrupted",
            "`PRIMASK` disables only SysTick while keeping EXTI active",
            "`BASEPRI` lowers MCU core voltage dynamically",
            "`PRIMASK` cannot be modified from Thumb-2 code"
          ], 0, "`PRIMASK` masks everything except NMI/HardFault, whereas `BASEPRI` isolates RTOS kernel interrupts from zero-latency hardware ISRs."),
          q(100311, "When driving a heavy resistive/inductive relay coil directly from an MCU GPIO pin, what problem occurs?", [
            "GPIO sink/source limits (typically 8–20 mA) and inductive flyback spikes will damage or reset the MCU",
            "GPIO pins output AC voltage when configured in Push-Pull mode",
            "Relays increase SPI clock jitter proportionally",
            "Internal pull-ups force relay coils continuously ON"
          ], 0, "Always buffer heavy loads through a transistor/MOSFET driver stage paired with a flyback diode across the coil."),
          q(100312, "What is **Atomic Pin Toggle / Write** via a GPIO Bit Set/Reset Register (`BSRR`)?", [
            "Writing `1` to the lower 16 bits sets pins and upper 16 bits resets pins in a single uninterruptible bus write—zero RMW hazard",
            "It toggles every pin on Port A simultaneously every clock",
            "It enables automatic open-drain pull-ups per port",
            "It routes PWM signals directly from SysTick"
          ], 0, "Using `BSRR` eliminates Read-Modify-Write bugs when ISRs and threads toggle different pins on the same GPIO port."),
          q(100313, "What does a **DMA Bus Arbitration Matrix** resolve when CPU and DMA target the exact same SRAM bank simultaneously?", [
            "Round-robin or configurable priority bus matrix arbitrates alternate clock cycles so neither starves completely",
            "CPU immediately triggers a HardFault exception",
            "DMA overwrites CPU registers without arbitration",
            "Both stall permanently requiring Watchdog reset"
          ], 0, "Multi-layer AHB bus matrices resolve contention cycle-by-cycle while allowing parallel access across distinct SRAM banks."),
          q(100314, "Why must a global ring buffer's `head` and `tail` indices (written by ISR / read by main loop) be `volatile`?", [
            "So the main loop polling `(head != tail)` actually observes updates written inside the ISR",
            "So the compiler places the ring buffer inside Flash memory",
            "So DMA automatically increments `head` without software",
            "So indices wrap automatically without modulo"
          ], 0, "Without `volatile`, the compiler optimizes `while (head == tail)` into an infinite register loop."),
          q(100315, "If an external interrupt (`EXTI`) pin triggers on **Rising AND Falling** edges, what must firmware handle carefully for short pulses?", [
            "Reading the GPIO pin level inside the ISR may see the opposite level if pulse width is shorter than ISR entry latency",
            "Dual-edge mode halves GPIO slew rate automatically",
            "Pull-down resistors disconnect during falling edges",
            "Dual-edge EXTI lines require 5 V logic tolerances"
          ], 0, "On sub-microsecond pulses, reading the live pin inside the ISR is unreliable; hardware Input Capture timer timestamps solve this."),
          q(100316, "Why is **GPIO Slew Rate (Output Speed)** kept as low as timing permits on PCB designs?", [
            "Excessively fast sharp edges radiate high-frequency EMI, ringing, and ground bounce on long PCB traces",
            "Lower slew rate increases core MHz frequency",
            "High slew rate reduces maximum ADC sample resolution",
            "Slow slew rate converts push-pull into open-drain automatically"
          ], 0, "Fast `dv/dt` edges contain high-harmonic energy; matching drive speed to signal bandwidth keeps EMI clean."),
          q(100317, "What does **Schmitt Trigger Hysteresis** on MCU digital input pins prevent?", [
            "Rapid false toggling when slow-rising analog/RC signals pass near the logic switching threshold",
            "Voltage drops across external crystal load capacitors",
            "Brown-out resets during motor startup surges",
            "DMA overrun interrupts on SPI slave chips"
          ], 0, "Separate `V_IH` and `V_IL` thresholds add noise immunity against jittery edges."),
          q(100318, "In a Multi-Channel ADC scan with DMA, why must the destination SRAM array be aligned and sized accurately?", [
            "Misaligned half-word/word DMA destinations or undersized arrays cause DMA Transfer Errors (`TEIF`) or silent neighboring variable overwrites",
            "DMA automatically resizes C arrays dynamically at runtime",
            "SRAM alignment disables analog sampling clocks",
            "Undersized DMA counts trigger automatic USB enumeration"
          ], 0, "DMA simply writes raw bus transactions up to `NDTR` count—it performs zero C bounds checking."),
          q(100319, "What happens during **Late-Arriving Interrupt** handling on Cortex-M?", [
            "If a higher-priority IRQ arrives during stacking for a lower-priority IRQ, hardware switches smoothly to fetch the higher-priority vector without restarting stacking",
            "The CPU resets `SP` back to `0x00000000`",
            "Both ISRs execute inside the same stack frame simultaneously",
            "The late interrupt is permanently discarded by NVIC"
          ], 0, "Late arrival improves worst-case response for high-urgency ISRs during context-stacking windows."),
          q(100320, "When interfacing a 5 V logic sensor output directly to a non-5V-tolerant 3.3 V MCU GPIO, what protects the silicon?", [
            "A resistor voltage divider, MOSFET bidirectional level shifter, or dedicated buffer IC rated for 5 V inputs",
            "Configuring the pin as internal Pull-Down only",
            "Increasing MCU core clock above 100 MHz",
            "Enabling internal Open-Drain mode while driving LOW"
          ], 0, "Driving 5 V into standard 3.3 V ESD clamp diodes forward-biases `VDD` rails and risks permanent pin/chip damage.")
        ]
      },
      {
        week: 4,
        title: "Timers, PWM, Watchdogs & ADC/DAC",
        concepts: "Prescaler/ARR, Input Capture, Complementary Dead-Time PWM, IWDG vs WWDG, SAR ADC Sampling",
        durationMinutes: 20,
        questions: [
          q(100401, "Given a 72 MHz Timer clock (`TIM_CLK`), Prescaler `PSC = 71`, and Auto-Reload `ARR = 999`, what is the overflow update frequency?", [
            "1 kHz (`72,000,000 / ((71 + 1) * (999 + 1)) = 1,000 Hz`)",
            "10 kHz",
            "720 Hz",
            "100 Hz"
          ], 0, "Both `PSC` and `ARR` count from 0, so effective division is `(PSC + 1) × (ARR + 1)`."),
          q(100402, "Why does updating a PWM **Compare (`CCR`)** or **Auto-Reload (`ARR`)** register normally use **Preload / Shadow Registers**?", [
            "To latch new duty-cycle values synchronously at the next timer Update Event (`UEV`), preventing mid-cycle glitches or missed matches",
            "To double Timer bit resolution from 16-bit to 32-bit",
            "To store PWM configurations in non-volatile Flash",
            "To divide motor switching current in half"
          ], 0, "Changing `CCR` immediately mid-period can emit erratic 0% or 100% single-cycle pulses on power stages."),
          q(100403, "What is **Dead-Time Insertion** in Complementary H-Bridge / 3-Phase Inverter PWM generation?", [
            "A brief off-time guard window where BOTH high-side and low-side switches stay OFF during transitions, preventing shoot-through short circuits",
            "Zero-frequency standby pause inserted every 1 second",
            "Delay before the Watchdog resets the MCU",
            "Idle gaps placed between UART start and stop bits"
          ], 0, "Power MOSFETs turn off slower than they turn on; dead time guarantees `VDD` never shorts directly to `GND` across a half-bridge leg."),
          q(100404, "How does a Hardware **Input Capture** channel measure ultrasonic pulse width much more accurately than polling GPIO?", [
            "The hardware counter latches `TIM->CNT` into `CCR` inside 1 timer tick at the exact external edge, immune to software/ISR latency",
            "It increases CPU clock frequency dynamically during pulse arrival",
            "It averages 64 pulses in SRAM before generating interrupts",
            "It outputs analog DC voltage proportional to frequency"
          ], 0, "Hardware edge capture eliminates software interrupt jitter completely."),
          q(100405, "How does a **Window Watchdog (`WWDG`)** detect failure better than an **Independent Watchdog (`IWDG`)**?", [
            "`WWDG` triggers a reset if kicked TOO EARLY OR TOO LATE, catching runaway fast loops as well as frozen stalls",
            "`WWDG` runs solely on an external GPS satellite pulse",
            "`IWDG` triggers interrupts only while `WWDG` can never reset the chip",
            "`WWDG` ignores clock tree freezes completely"
          ], 0, "Tight refresh windows prove software executes at the intended cadence—not locked in an infinite kick loop."),
          q(100406, "Why should the Watchdog NEVER be blindly kicked inside a standalone high-priority timer ISR?", [
            "If the main application tasks hang/deadlock while the timer ISR stays alive, the watchdog never catches the system lockup",
            "Watchdog registers cannot be written from Handler mode",
            "Timer ISRs run off the independent LSI clock automatically",
            "Kicking inside ISR clears Flash option bytes"
          ], 0, "Production firmware collects health heartbeats from ALL critical tasks/threads before one supervisor task feeds the hardware watchdog."),
          q(100407, "On a **SAR ADC**, why does driving a high-impedance sensor divider (`> 100 kΩ`) directly into the ADC pin cause inaccurate readings?", [
            "The internal sample-and-hold capacitor doesn't charge fully within the brief sampling window (`SAMP_TIME`), pulling readings toward prior channel voltages",
            "High source impedance saturates Flash read wait states",
            "ADC reference voltage drops proportionally to CPU MHz",
            "SAR comparators oscillate into digital PWM pulses"
          ], 0, "Increasing ADC sample time cycles, adding a small buffer capacitor, or adding an op-amp voltage follower lets `C_hold` settle completely."),
          q(100408, "How does **Nyquist Sampling Theorem** govern ADC sample frequency for sensing a 2 kHz vibration waveform?", [
            "Sample strictly above `4 kHz` (often `10×` = 20 kHz in practice) preceded by an analog anti-aliasing low-pass filter to prevent high-frequency folding",
            "Sample exactly at 1 kHz using DMA half-transfer only",
            "Reduce ADC bit resolution from 12-bit to 6-bit",
            "Enable open-drain mode on analog input pins"
          ], 0, "Frequencies above `f_s / 2` alias downward into false low-frequency components if not attenuated before sampling."),
          q(100409, "What is **Hardware Quadrature Encoder Mode** on MCU general-purpose timers?", [
            "Decodes dual 90°-phase signals (`A` & `B`) purely in hardware to increment/decrement position counters automatically without software ISRs per tick",
            "Modulates two UART channels over one twisted pair",
            "Generates 4-phase stepper waveforms using SPI",
            "Encrypts timer values using AES-128"
          ], 0, "Even at 100,000+ edges/sec on fast motors, hardware timers track exact position and direction with zero CPU interrupts."),
          q(100410, "How can **Oversampling + Decimation** improve a 12-bit MCU ADC to an effective 14-bit resolution?", [
            "Summing `4^N = 16` samples (with small white/dither noise) and right-shifting by `N = 2` boosts SNR and extracts 2 extra bits of precision",
            "Clocking the ADC at 4× overclock speed without calibration",
            "Disabling the internal voltage reference `VREFINT`",
            "Reading the same `ADC->DR` register 16 times without triggering conversion"
          ], 0, "Each quadrupling (`4^N`) of independent noisy samples buys 1 effective resolution bit (+6 dB SNR) at the cost of bandwidth."),
          q(100411, "Why does internal MCU `VDDA` filtering (ferrite bead + decoupling caps) matter for clean ADC measurements?", [
            "High-speed switching noise on digital `VDD` couples directly into `VREF+` and analog comparators if `VDDA` isn't isolated",
            "`VDDA` supplies flash charge pumps only",
            "Without a ferrite bead, UART baud rates drift 10%",
            "`VDDA` drives SPI SCK push-pull drivers"
          ], 0, "Clean `VREF`/`VDDA` rails directly preserve LSB accuracy because every SAR bit compares against `VREF`."),
          q(100412, "What is **One-Pulse Mode** on a hardware timer useful for?", [
            "Triggering an exact microsecond delay followed by a single deterministic pulse on an external event (e.g., TRIAC phase-angle firing) with zero ISR jitter",
            "Running RTOS ticks every 10 seconds",
            "Generating continuous square waves indefinitely",
            "Resetting SRAM on brown-out"
          ], 0, "One-pulse outputs one timed pulse per trigger edge and automatically stops until re-armed."),
          q(100413, "What does a **Break Input (`BKIN`)** pin provide in Advanced Motor Control Timers?", [
            "Hardwired sub-microsecond fault shutdown forcing PWM outputs to safe idle states immediately upon overcurrent without waiting for CPU firmware",
            "Detects UART serial break conditions for LIN bus frames",
            "Pauses SysTick during JTAG single-stepping",
            "Lowers power supply rail during sleep modes"
          ], 0, "Hardware safety fault shutdown ensures short-circuit currents clear before MOSFETs detonate."),
          q(100414, "When comparing an **External Crystal (`HSE`)** vs internal **RC Oscillator (`HSI`)** for USB/CAN or precision timers, why choose `HSE`?", [
            "Quartz crystals achieve ±10–50 ppm accuracy vs ~1–2% temperature drift on internal RC oscillators, essential for USB/CAN timing tolerances",
            "Crystals consume 10× less startup time at boot",
            "Internal RC oscillators cannot feed PLL multipliers",
            "External crystals eliminate PCB ground planes"
          ], 0, "CAN and Full-Speed USB mandate tight clock precision that drifting RC clocks violate across industrial temperatures."),
          q(100415, "If a **12-bit ADC** uses `VREF = 3.30 V`, roughly what input voltage change equals 1 LSB (`~3.3 / 4096`)?", [
            "`~0.806 mV`",
            "`~3.3 mV`",
            "`~12.9 mV`",
            "`~0.08 mV`"
          ], 0, "`3.30 V / 4096 ≈ 0.8056 mV` per ADC count."),
          q(100416, "Why should `SysTick` normally carry a LOW NVIC priority (numerically high, e.g., 15) when using time-critical peripheral ISRs?", [
            "So millisecond OS ticks never pre-empt or delay microsecond motor-control, encoder, or SPI DMA interrupts",
            "SysTick throws a HardFault if given priority 0",
            "Lower priority doubles SysTick clock accuracy",
            "HAL libraries disable SysTick completely unless priority is 15"
          ], 0, "Keeping `SysTick` low priority ensures hard real-time peripheral ISRs experience minimal jitter."),
          q(100417, "What happens on a **DAC (Digital-to-Analog Converter)** output if updated sporadically inside a jittery loop rather than triggered by a hardware Timer?", [
            "Uneven sample intervals introduce harmonic distortion and staircase noise in reconstructed waveforms",
            "DAC reference voltage drops by half every sample",
            "Timers cannot trigger DMA transfers to DACs",
            "DAC switches automatically into digital PWM mode"
          ], 0, "Hardware timer + DMA paced updates guarantee uniform sampling intervals for clean analog synthesis."),
          q(100418, "How can you diagnose whether a field reset was caused by Watchdog timeout, Brown-Out (`BOR`), or Power-On (`POR`)?", [
            "Read and clear the MCU Reset Status / Control Flag Register (`RCC->CSR`) immediately during boot initialization",
            "Measure GPIO pin leakage current",
            "Inspect Flash program counter at `0x08000000`",
            "Check SysTick `CALIB` value"
          ], 0, "Latched silicon reset flags tell telemetry/black-box logs *why* the board rebooted."),
          q(100419, "What role does a **Watchdog Clock Source (`LSI` vs `HSE`)** play in system safety?", [
            "Running `IWDG` from its own independent low-speed oscillator (`LSI`) guarantees reset recovery even if the main external crystal fails",
            "Connecting `IWDG` to the CPU PLL doubles reset speed when crystal stops",
            "`LSI` provides 1 ppm atomic clock precision",
            "Running off `LSI` disables all GPIO wakeups"
          ], 0, "Clock independence prevents a single dead external crystal from neutralizing safety watchdogs."),
          q(100420, "Why do **Center-Aligned PWM** waveforms reduce audible acoustic motor whine and current ripple vs Edge-Aligned PWM?", [
            "Symmetric carrier pulses push dominant switching harmonics cleanly to double frequency with centered phase current sampling",
            "Center-aligned PWM cuts effective timer resolution to 4 bits",
            "Edge-aligned PWM cannot output 50% duty cycle",
            "Center-aligned mode requires only one comparator wire"
          ], 0, "Zero-vector symmetry makes center-aligned PWM standard across Field-Oriented Control (FOC) drives.")
        ]
      },
      {
        week: 5,
        title: "UART, SPI, I2C & CAN Protocols",
        concepts: "Clock Stretching, Arbitration, CPOL/CPHA, Baud Drift, Differential CAN & Termination",
        durationMinutes: 20,
        questions: [
          q(100501, "Why can **SPI** achieve far higher speeds (20–80 MHz) than **I2C** (100 kHz – 3.4 MHz)?", [
            "SPI uses active Push-Pull outputs and dedicated unidirectional `MOSI`/`MISO` wires, avoiding slow passive RC pull-up rise times",
            "SPI encrypts frames into single bits",
            "I2C transmits voltage levels up to 24 V",
            "SPI skips ground reference connections completely"
          ], 0, "Open-drain passive pull-ups limit how fast `SCL`/`SDA` capacitance charges high, bounding I2C speeds."),
          q(100502, "In I2C communication, what is **Clock Stretching** and why do some master implementations trip over it?", [
            "A slower slave holds `SCL` LOW after an edge to pause the master until ready; simple bit-banged or strict-timeout masters fail if they don't monitor `SCL` rising",
            "The master doubles `SCL` frequency mid-byte dynamically",
            "Two masters transmit the same address on `SDA` intentionally",
            "A slave pulls `SDA` above `5 V` to signal ACK"
          ], 0, "Clock stretching leverages wired-AND behavior on `SCL` for per-byte flow control."),
          q(100503, "How do you recover a **Locked-Up I2C Bus** when a slave resets mid-transaction holding `SDA` permanently LOW?", [
            "Reconfigure `SCL` temporarily as GPIO output and clock up to 9 pulses until the slave releases `SDA`, then issue a `STOP` condition",
            "Swap `SDA` and `SCL` pins via alternate-function multiplexer",
            "Short `VDD` directly to `GND` via `BSRR`",
            "Switch baud rate to 9600 bps"
          ], 0, "Clocking 9 pulses flushes the slave's stuck internal shift counter so it releases `SDA` and detects STOP."),
          q(100504, "What do SPI **`CPOL`** and **`CPHA`** control?", [
            "Clock idle polarity (`0` = idle LOW, `1` = idle HIGH) and which edge (`1st` vs `2nd`) samples data",
            "Chip select active polarity and pull-up resistor value",
            "DMA burst count and CRC polynomial width",
            "Voltage domain (`1.8 V` vs `3.3 V`) and LSB-first ordering"
          ], 0, "Master and Slave must match Mode 0..3 (`CPOL`/`CPHA`) or bits shift by half a clock causing corrupted bytes."),
          q(100505, "What maximum total clock frequency mismatch (%) can asynchronous **UART** (`8N1`) tolerate across 10 bit times?", [
            "Roughly `~2–4%` total cumulative error (~1–2% per node) before stop-bit sampling drifts across frame boundaries",
            "`±25%` per side",
            "`±15%` due to continuous clock wire sync",
            "`0.001%` requiring atomic rubidium clocks"
          ], 0, "Without a shared clock line, drift accumulates over 10 bits (`start + 8 data + stop`); staying well inside ±2% keeps framing intact."),
          q(100506, "Why are **RS-485** and **CAN** immune to long-cable industrial motor noise compared to standard TTL UART?", [
            "Differential twisted-pair signaling cancels common-mode EMI induced equally on both wires at the receiver",
            "They run purely over optical fiber inside copper sheaths",
            "They operate strictly below 100 bps",
            "They lack any ground voltage reference anywhere"
          ], 0, "Subtracting `V+ - V-` rejects common-mode noise spikes picked up uniformly along twisted pairs."),
          q(100507, "What is the role of the **120 Ω Termination Resistors** placed strictly at BOTH physical ends of a high-speed CAN bus?", [
            "Match characteristic cable impedance to absorb signal reflections and provide crisp recessive discharge",
            "Supply 5 V DC power to connected ECUs",
            "Set node arbitration priorities statically",
            "Isolate short-circuited ground loops"
          ], 0, "Un-terminated or improperly terminated stubs reflect edges back down the line, corrupting bit timing at 500 kbps–1 Mbps."),
          q(100508, "During **CAN Bus Non-Destructive Bitwise Arbitration**, what happens when two ECUs start transmitting simultaneously?", [
            "Both monitor the bus bit-by-bit; the node sending a recessive `1` while seeing dominant `0` cleanly backs off without corrupting the winner's frame",
            "Both abort with random exponential backoff like Ethernet CSMA/CD",
            "Hardware locks both transmitters for 1 second",
            "The higher numerical CAN ID always wins arbitration"
          ], 0, "Lower numeric CAN arbitration IDs send more dominant (`0`) leading bits and win bus access deterministically with zero lost airtime."),
          q(100509, "Why must a microcontroller never transmit raw TTL `0–3.3 V` TX/RX directly onto a **CAN bus** without an external transceiver?", [
            "MCU CAN peripherals emit single-ended digital logic (`CAN_TX`/`CAN_RX`), not differential `CANH`/`CANL` compliant with dominant/recessive levels and fault protection",
            "MCU pins cannot run below 1 MHz",
            "Transceivers calculate the CRC-15 checksum instead of the MCU",
            "MCUs lack hardware ID acceptance filters"
          ], 0, "Transceivers (like TJA1050/SN65HVD230) convert logic TX/RX to differential bus signaling with ±24–40 V fault survival."),
          q(100510, "In **I2C 7-bit addressing**, why does a datasheet address like `0x68` appear as `0xD0` / `0xD1` on a logic analyzer?", [
            "Wire transmission shifts the 7-bit address left by 1 bit (`0x68 << 1 = 0xD0`) and appends the `R/W` direction bit in LSB",
            "I2C switches automatically to 10-bit mode",
            "Logic analyzers convert hex into BCD format",
            "Pull-up resistors invert bit 7"
          ], 0, "Mixing up 7-bit vs 8-bit shifted format is one of the top I2C bring-up bugs causing persistent NACKs."),
          q(100511, "When multiple slaves share an SPI bus, what happens if one non-selected slave leaks current or holds `MISO` driven instead of tri-stating?", [
            "Bus contention prevents the active slave from returning valid data on `MISO`",
            "Only `MOSI` slows down by 50%",
            "`SCK` frequency automatically halves",
            "Hardware converts SPI into half-duplex UART"
          ], 0, "Deselected SPI slaves must float (`Hi-Z`) `MISO` via `CS` high; faulty chips require external tri-state buffers."),
          q(100512, "What does a **Hardware CRC** peripheral / SPI CRC unit provide for high-speed SD card or RF transceiver links?", [
            "Zero-CPU verification of payload integrity over noisy PCB/cable traces at full DMA line rate",
            "Automatic forward error correction of up to 8 bits",
            "AES encryption of SPI `CS` chip-select lines",
            "Automatic baud rate detection"
          ], 0, "Detects flipped bits immediately before corrupted sensor calibration or config packets take effect."),
          q(100513, "Why use **COBS (Consistent Overhead Byte Stuffing)** or length-prefixed framing with CRC over raw binary UART streams?", [
            "Raw binary payloads can naturally contain delimiter bytes like `0x0A` or `0x00`, breaking naïve newline parsers",
            "COBS compresses UART payloads by 75%",
            "It eliminates start and stop bits on copper wires",
            "It doubles maximum RS-232 cable voltage"
          ], 0, "COBS eliminates `0x00` inside packet bodies cleanly so `0x00` serves as an unambiguous frame boundary."),
          q(100514, "If a CAN node accumulates too many transmit errors (`TEC > 255`), what state does the CAN controller enter automatically?", [
            "**Bus-Off** state, electrically isolating the faulty node from transmitting so it cannot jam the entire network",
            "Silent loopback diagnostics mode permanently",
            "Watchdog force-reset mode",
            "10 kbps emergency broadcast mode"
          ], 0, "Fault confinement prevents one damaged transceiver or crystal failure from crippling critical vehicle/factory buses."),
          q(100515, "What distinguishes **SPI Quad/Octal QSPI** when interfacing external NOR Flash for Execute-In-Place (`XIP`)?", [
            "Transfers 4 or 8 bits per clock edge across parallel IO lines alongside memory-mapped XIP reads",
            "Uses differential pairs with 120 Ω terminators",
            "Eliminates the need for Flash erase commands",
            "Operates strictly asynchronously without `SCK`"
          ], 0, "Quad/Octal SPI delivers 4×–8× throughput, letting MCUs boot UI assets or code directly from cheap external Flash."),
          q(100516, "Why are **Hardware Flow Control (`RTS`/`CTS`)** lines critical on high-baud cellular/Wi-Fi UART modems?", [
            "Modem bursts can overrun MCU UART FIFOs while CPU sleeps or writes Flash; `CTS`/`RTS` pause transmission losslessly",
            "`RTS` carries the 3.3 V power rail to the modem",
            "They invert data parity automatically",
            "They raise baud rate from 115200 to 10 Mbps"
          ], 0, "Software buffers overflow silently without `RTS`/`CTS` when downstream peripherals pause for internal flash/RF work."),
          q(100517, "In **I2C Pull-Up Resistor sizing**, what trade-off occurs between using `1 kΩ` vs `10 kΩ` pull-ups?", [
            "`1 kΩ` sharpens rising edges for 400 kHz+ against high bus capacitance, whereas `10 kΩ` saves current on low-speed/battery links",
            "`10 kΩ` increases rise speed while burning higher current",
            "`1 kΩ` switches I2C into SPI mode",
            "`10 kΩ` doubles slave address capacity"
          ], 0, "Stiff pull-ups (`1–2.2 kΩ`) charge capacitance faster (`RC`) while weaker pull-ups (`4.7–10 kΩ`) cut LOW-state leakage current."),
          q(100518, "What causes a **UART Overrun Error (`ORE`)** flag?", [
            "A new incoming byte finished shifting into the UART receiver before firmware/DMA read the previous byte from `RDR`",
            "Transmit shift register ran out of parity bits",
            "TX pin shorted directly to `VDD`",
            "External pull-up exceeded 100 kΩ"
          ], 0, "If `ORE` isn't cleared/handled properly on some MCUs, future RX interrupts stall completely until `ORE` reset."),
          q(100519, "How does **LIN Bus** complement CAN in modern automotive body electronics?", [
            "Single-wire 12 V sub-bus (up to ~20 kbps) drastically lowers wiring cost for non-critical doors/mirrors/seats via a Master-Slave schedule",
            "LIN runs at 10 Mbps for autonomous camera video",
            "LIN replaces 400 V traction inverter buses",
            "LIN operates exclusively over Bluetooth LE"
          ], 0, "Low-cost single-wire LIN avoids expensive differential transceivers where millisecond latency suffices."),
          q(100520, "When measuring **CAN Bus Utilization**, why do automotive standards normally cap steady-state bus load around `40–60%`?", [
            "Excessive load degrades response latency for lower-priority alarm frames during burst arbitration spikes",
            "CAN transceivers overheat above 60% duty cycle",
            "CAN CRC polynomials only work under 50% load",
            "Bus voltage drops below 2 V above 60% load"
          ], 0, "Keeping headroom ensures deterministic bounds on worst-case queuing delay for periodic & event frames.")
        ]
      },
      {
        week: 6,
        title: "RTOS Internals, Tasks & Scheduling",
        concepts: "Preemptive Priority Scheduling, Time Slicing, TCB, Idle Task, Tickless Idle, Determinism",
        durationMinutes: 20,
        questions: [
          q(100601, "In **Fixed-Priority Preemptive RTOS Scheduling**, what happens when a blocked high-priority task becomes Ready?", [
            "The kernel immediately preempts the lower-priority running task via `PendSV` and dispatches the high-priority task",
            "It waits until the lower-priority task finishes its entire `while(1)` loop",
            "It runs only at the next 1-second boundary",
            "Both tasks share CPU registers concurrently on a single core"
          ], 0, "Strict preemptive priority ensures urgent sensor/control deadlines aren't delayed by low-priority background work."),
          q(100602, "Why does FreeRTOS trigger context switches inside **`PendSV`** (lowest priority) rather than directly inside `SysTick` or a peripheral ISR?", [
            "Deferring context switch to `PendSV` guarantees higher-priority hardware interrupts finish first before modifying task stack frames",
            "`SysTick` cannot read `PSP` registers on ARM",
            "`PendSV` executes inside Flash wait-state bypass mode",
            "`PendSV` doubles RAM capacity transparently"
          ], 0, "`PendSV` tail-chains neatly after all active ISRs conclude so hardware IRQ latency stays untouched."),
          q(100603, "What information must a **Task Control Block (TCB)** store for each RTOS task?", [
            "Top-of-stack pointer (`PSP`), base priority, task state (Ready/Blocked/Suspended), event list links, and stack watermark bounds",
            "Full C source code comments",
            "Hardware JTAG serial number",
            "DMA scatter-gather peripheral firmware"
          ], 0, "During context switches, core registers (`R4–R11`) push onto the task's own stack while the TCB remembers where `SP` paused."),
          q(100604, "Why MUST an RTOS task contain a blocking call (`vTaskDelay`, `xQueueReceive` with wait) rather than spinning inside an empty `for` loop?", [
            "A busy-waiting high-priority task never yields to the scheduler, completely starving every lower-priority task",
            "Busy-wait loops overflow SRAM stack automatically",
            "FreeRTOS crashes immediately if tasks lack `vTaskDelay` calls at compile time",
            "Timers freeze permanently during `while(1)` loops"
          ], 0, "Blocking puts the task into Suspended/Blocked state so the scheduler runs lower-priority tasks or the Idle task for power savings."),
          q(100605, "What is the key behavioral difference between `vTaskDelay(100)` and `vTaskDelayUntil(&lastWake, 100)`?", [
            "`vTaskDelay` delays *relative* to when called (accumulating drift), while `vTaskDelayUntil` maintains *exact absolute periodic frequency*",
            "`vTaskDelayUntil` disables all hardware interrupts for 100 ticks",
            "`vTaskDelay` wakes tasks inside ISR mode directly",
            "`vTaskDelayUntil` only works in cooperative scheduling"
          ], 0, "Closed-loop PID control tasks use `vTaskDelayUntil` to maintain constant sampling periods regardless of execution variance."),
          q(100606, "Why should FreeRTOS `FromISR` APIs (`xQueueSendFromISR`) ALWAYS be used inside Interrupt Handlers instead of standard APIs?", [
            "Standard APIs may attempt to block, fail assertions, or touch non-ISR-safe critical sections rather than setting `pxHigherPriorityTaskWoken`",
            "`FromISR` APIs allocate new dynamic stacks inside Flash",
            "Standard APIs execute 10× faster inside Handler mode",
            "`FromISR` APIs bypass memory barriers completely"
          ], 0, "ISRs cannot block/wait for a queue slot; `FromISR` APIs never block and use `portYIELD_FROM_ISR` cleanly."),
          q(100607, "What happens if `configMAX_SYSCALL_INTERRUPT_PRIORITY` is misconfigured on Cortex-M and an ISR at priority `0` calls `xQueueSendFromISR`?", [
            "Critical sections via `BASEPRI` fail to mask priority `0`, causing silent RTOS list corruption or `configASSERT` traps",
            "Priority `0` pauses automatically until Idle runs",
            "FreeRTOS upgrades priority `0` to supervisor task",
            "The ISR simply sleeps for 1 ms automatically"
          ], 0, "ISRs calling FreeRTOS APIs must sit numerically equal or lower urgency (`>= configMAX_SYSCALL_INTERRUPT_PRIORITY`)."),
          q(100608, "How does **Tickless Idle Mode** reduce battery drain in RTOS-based wearables/sensors?", [
            "Instead of waking the CPU every 1 ms with `SysTick`, it programs a low-power timer for the next upcoming task deadline and enters Deep Sleep",
            "It halts all RTOS timers permanently once booted",
            "It lowers UART baud rate to 10 bps",
            "It converts `PendSV` into an analog comparator"
          ], 0, "Suppressing unnecessary periodic `1 kHz` wakeups lets ultra-low-power nodes stay in microamp Stop/Sleep modes for seconds."),
          q(100609, "What defines **Round-Robin Time Slicing** in an RTOS?", [
            "Tasks sharing the exact same Ready priority take alternating single-tick turns rather than one monopolizing CPU forever",
            "Lower-priority tasks preempt higher-priority tasks every 10 ms",
            "Interrupt priorities rotate every SysTick edge",
            "DMA channels swap buffer pointers every clock"
          ], 0, "Equal-priority cooperative/sliced sharing ensures fair progress among sibling worker tasks."),
          q(100610, "Where do deleted RTOS tasks usually get their dynamically allocated TCB and stack memory freed in FreeRTOS?", [
            "Inside the **Idle Task** (`vApplicationIdleHook` loop); if the Idle task is completely starved, deleted task memory leaks",
            "Inside `SysTick` immediately upon deletion",
            "Inside the HardFault vector",
            "Inside the Reset Handler upon wake"
          ], 0, "Never starve the Idle task if dynamically creating and deleting worker tasks."),
          q(100611, "How does **Rate Monotonic Analysis (RMA)** help assign static task priorities cleanly?", [
            "Assign highest priority to tasks with the shortest periodic deadline (`Period`); CPU utilization below `~69.3%` guarantees all deadlines across `N` independent tasks",
            "Assign highest priority to tasks consuming the most SRAM",
            "Give UART printing highest priority over motor PID loops",
            "Set every task priority identical for maximum determinism"
          ], 0, "Liu & Layland's theorem makes RMA a foundational fixed-priority scheduling proof."),
          q(100612, "What does `uxTaskGetStackHighWaterMark()` tell an embedded developer during testing?", [
            "Minimum remaining unused stack words ever observed for that task—detecting dangerously thin stack margins before overflow strikes",
            "Maximum heap allocated via `pvPortMalloc()`",
            "Total flash wear cycles left on internal pages",
            "Peak CPU temperature during stress loops"
          ], 0, "Seeing a high-water mark of only 4 words warns you an extra interrupt or call depth will crash the task."),
          q(100613, "When is a **Superloop + State Machine** preferred over an RTOS?", [
            "On ultra-small 8-bit/Cortex-M0 MCUs (`<= 4–8 KB RAM`) with simple deterministic timing where per-task stack overhead hurts",
            "Whenever running a full TCP/IP TLS stack, BLE host, and GUI concurrently",
            "Whenever strict multi-threading isolation is legally required",
            "On quad-core 64-bit Linux SoCs"
          ], 0, "Every RTOS task requires its own dedicated call stack (`512B–4KB`); superloops shine when RAM is ultra-tight."),
          q(100614, "Why should **Software Timers (Timer Daemon Task)** in FreeRTOS execute callbacks swiftly without blocking calls?", [
            "All software timer callbacks share a single Timer Service Task; blocking inside one callback delays every other software timer",
            "Timer callbacks execute directly inside Reset Handler mode",
            "Blocking inside a timer callback overwrites Flash vector tables",
            "FreeRTOS compiles timer callbacks into FPGA bitstreams"
          ], 0, "Never call `vTaskDelay` or blocking queue waits inside a shared Timer Service callback."),
          q(100615, "What triggers a **FreeRTOS Stack Overflow Hook (`vApplicationStackOverflowHook`)**?", [
            "Method 1 checks `PSP` out of bounds at context switch; Method 2 additionally checks whether the last 16 bytes of task stack watermark (`0xA5`) were overwritten",
            "Attempting to allocate negative heap size",
            "Executing `WFI` inside the Idle task",
            "Setting timer frequency above 1 MHz"
          ], 0, "Method 2 catches transient deep spikes even if the stack pointer returned safely before the context switch."),
          q(100616, "Why does **FreeRTOS `heap_4.c`** suit embedded systems better than `heap_1.c` or basic `malloc` when tasks/buffers are freed?", [
            "`heap_4` coalesces adjacent freed blocks back into larger contiguous chunks, preventing gradual heap fragmentation",
            "`heap_1` supports `free()` seamlessly while `heap_4` does not",
            "`heap_4` stores dynamic arrays inside NOR Flash",
            "`heap_4` locks interrupts globally for 10 ms per allocation"
          ], 0, "`heap_4` merges adjacent free memory blocks via first-fit allocation; `heap_1` only allocates once without ever freeing."),
          q(100617, "What happens if an RTOS `Task Notification` (`xTaskNotifyGive`) replaces a Binary Semaphore for signaling a task from an ISR?", [
            "It cuts RAM overhead to zero (embedded in the TCB) and executes ~45% faster than a standalone semaphore object",
            "Task notifications can hold 1 KB variable payloads",
            "Multiple tasks can simultaneously wait on one single notification value",
            "Task notifications bypass `BASEPRI` checks completely"
          ], 0, "Direct-to-task notifications are lightweight 1-to-1 wakeup mechanisms built directly into each TCB."),
          q(100618, "What is **Context Switch Overhead** primarily composed of?", [
            "Saving/restoring CPU & FPU registers (`R4–R11`, `S16–S31`), updating current TCB pointer, and selecting the highest Ready priority bitmask",
            "Re-compiling C files at runtime",
            "Erasing an entire SRAM block on every tick",
            "Re-initializing peripheral PLL multipliers"
          ], 0, "Enabling **Lazy FPU Stacking** on Cortex-M4F/M7 skips saving `S0–S31` for integer-only tasks, shrinking context switch time."),
          q(100619, "Why must **Deferred Interrupt Processing** pass data from fast ISR to a high-priority Handler Task via Queue/StreamBuffer?", [
            "So heavy protocol parsing, flash logging, or networking runs preemptably in Task context without delaying unrelated hardware interrupts",
            "ISRs cannot access global SRAM arrays in ARMv7-M",
            "StreamBuffers automatically run CRC32 hardware parity",
            "Queues persist contents across power brownouts"
          ], 0, "Splits hard-real-time hardware capture (<5 µs ISR) from heavy protocol work (ms task) cleanly."),
          q(100620, "How does a **Static RTOS Allocation (`xTaskCreateStatic`)** benefit safety-certified avionics/medical firmware?", [
            "Every byte of stack and TCB memory is reserved deterministically at compile/link time, eliminating dynamic allocation failure modes entirely",
            "Tasks resize their stacks automatically using EEPROM",
            "Static tasks ignore Watchdog deadlines safely",
            "Compile-time linking removes the need for `VTOR`"
          ], 0, "`xTaskCreateStatic` makes RAM exhaustion show up cleanly as a linker error rather than a runtime `NULL` crash.")
        ]
      },
      {
        week: 7,
        title: "Synchronization & Priority Inversion",
        concepts: "Mutex vs Binary Semaphore, Priority Inheritance, Deadlock, Queue Sizing, Lock-Free Ring Buffers",
        durationMinutes: 20,
        questions: [
          q(100701, "What catastrophic failure happened on the Mars Pathfinder spacecraft and how does **Priority Inheritance** solve it?", [
            "**Unbounded Priority Inversion**: a medium-priority task repeatedly preempted a low-priority task holding a mutex needed by a high-priority task; inheritance temporarily boosts the holder's priority",
            "Floating-point division by zero inside the bootloader",
            "UART DMA overwriting the main Reset Vector",
            "Solar brownout erasing EEPROM calibration"
          ], 0, "Priority Inheritance prevents medium-priority tasks from starving the critical high-priority waiter indirectly."),
          q(100702, "Why must a **Mutex** (with ownership/inheritance) NEVER be used inside an Interrupt Service Routine (`ISR`)?", [
            "Mutexes belong to an owning *task* (`TCB`) for priority inheritance and must only be unlocked by the same locking task; ISRs aren't tasks and cannot block",
            "Mutexes reside strictly in non-volatile Flash",
            "ISRs cannot trigger `PendSV` events",
            "Mutexes support only 8-bit data counters"
          ], 0, "Use Binary Semaphores or Task Notifications for ISR-to-Task signaling; use Mutexes strictly for Task-to-Task resource protection."),
          q(100703, "Compare a **Mutex** vs a **Binary Semaphore**: what uniquely belongs to a Mutex?", [
            "Ownership semantics (who locks must unlock) and built-in Priority Inheritance against inversion",
            "Ability to count up to 65,535 waiting events",
            "Ability to be signaled safely from hardware ISRs",
            "Transferring 64-byte DMA payloads directly"
          ], 0, "Binary semaphores act as pure signaling flags; Mutexes enforce mutual exclusion with ownership."),
          q(100704, "How does **Deadlock** occur when Task A locks SPI then I2C, while Task B locks I2C then SPI?", [
            "Circular Wait: each holds one resource and blocks indefinitely waiting for the other's locked resource",
            "Priority Inheritance reverses both priorities permanently",
            "FreeRTOS automatically swaps tasks onto separate cores",
            "SPI clock frequency drops to zero"
          ], 0, "Enforcing strict **Lock Ordering Hierarchy** (always lock SPI before I2C) or try-lock timeouts eliminates circular deadlocks cleanly."),
          q(100705, "When can a **Single-Producer Single-Consumer (SPSC) Ring Buffer** operate Lock-Free without disabling interrupts?", [
            "Only Producer updates `writeIdx` and only Consumer updates `readIdx` using atomic aligned word loads/stores with proper compiler/CPU memory barriers",
            "Whenever two producers push bytes concurrently onto the same array",
            "Whenever buffer size is prime (e.g., 17 bytes)",
            "Only if interrupts run inside `SysTick` exclusively"
          ], 0, "Separation of index ownership + memory ordering guarantees safe concurrent lock-free streaming between one ISR and one task."),
          q(100706, "Why does passing a large `2 KB` struct by **Pointer** through an RTOS Queue outperform passing by **Value**?", [
            "Queue copy-by-value `memcpy`s 2 KB inside a critical section, spiking IRQ jitter; passing a pointer to a pre-allocated memory pool copies only 4 bytes",
            "RTOS queues fail to compile with structs over 16 bytes",
            "Pointers automatically persist across SRAM brownouts",
            "Copying structs converts integers into big-endian"
          ], 0, "Combine fixed-size memory pool slabs with pointer queues for zero-copy high-throughput telemetry pipelines."),
          q(100707, "If an RTOS **Message Queue** wraps a shared memory pool pointer, who is responsible for freeing/returning the block back to the pool?", [
            "Strictly the **Consumer Task** after finishing processing—preventing use-after-free or leaks",
            "The ISR immediately right after `xQueueSendFromISR`",
            "The Idle task blindly every 100 ms",
            "The Watchdog timer"
          ], 0, "Clear single-owner handoff discipline prevents double-frees and dangling pointer races."),
          q(100708, "What is an **Event Group (`EventBits`)** used for instead of chaining multiple Binary Semaphores?", [
            "Atomically waiting for ANY (`OR`) or ALL (`AND`) of multiple system readiness flags (e.g., `WIFI_UP & MQTT_READY & NTP_SYNCED`) in one wait call",
            "Storing floating-point matrix weights",
            "Configuring GPIO alternate-function pins",
            "Allocating stack memory dynamically"
          ], 0, "Event groups solve multi-condition synchronization bugs cleanly without race-prone nested semaphore waits."),
          q(100709, "What happens if Task A forgets to release a Mutex on an early error `return` path inside a SPI Flash driver?", [
            "Every other task requesting that SPI bus hangs forever (Mutex starvation/leakage)",
            "FreeRTOS garbage-collects unreleased mutexes after 1 second",
            "SPI pins float into low-power open-drain automatically",
            "Hardware resets `VTOR` automatically"
          ], 0, "Single exit cleanup (`goto cleanup` in C or RAII lock guards in C++) ensures mutexes are always released on error paths."),
          q(100710, "What does **Gatekeeper Task Pattern** solve when multiple tasks want to print debug logs over one shared UART?", [
            "Only ONE dedicated Gatekeeper task owns/writes the UART hardware directly while all other tasks simply push log strings into its Queue—eliminating mutex contention",
            "It routes UART bytes to JTAG SWO automatically",
            "It doubles UART baud rate dynamically per task",
            "It eliminates the need for ring buffers completely"
          ], 0, "Gatekeeper serialization isolates slow I/O peripherals cleanly from time-critical tasks."),
          q(100711, "Why do **Counting Semaphores** excel at resource-pool tracking compared to Binary Semaphores?", [
            "A counting semaphore increments up to `N` (e.g., 4 available DMA channels or queued ISR events) without coalescing burst occurrences into 1",
            "Counting semaphores automatically invert priority levels",
            "Binary semaphores cannot be used inside `vTaskDelay`",
            "Counting semaphores encrypt integer payloads"
          ], 0, "If an ISR fires 3 times before the consumer wakes, a Binary Semaphore loses 2 events while a Counting Semaphore tracks all 3."),
          q(100712, "What is **Priority Ceiling Protocol** compared to basic Priority Inheritance?", [
            "Raises a locking task immediately to the highest priority of *any* potential future waiter as soon as it acquires the mutex, preventing chained blocking and deadlocks",
            "Drops task priority to `Idle` while holding locks",
            "Allows ISRs to block on mutexes safely",
            "Runs every task round-robin at equal priority"
          ], 0, "Used heavily in safety-critical OSEK/AUTOSAR automotive OS kernels."),
          q(100713, "On multi-core MCUs (e.g., ESP32 dual-core or Cortex-M33 SMP), why does merely disabling interrupts (`__disable_irq()`) fail to protect shared state?", [
            "Disabling IRQs on Core 0 does NOT halt Core 1 from concurrently modifying the same SRAM location—hardware Spinlocks/Atomics are required",
            "Dual-core MCUs disable all NVIC registers automatically",
            "SRAM automatically becomes read-only across cores",
            "Interrupt disabling forces Core 1 into Deep Sleep"
          ], 0, "SMP systems require hardware atomic CAS/LDREX-STREX instructions or spinlocks alongside IRQ masking."),
          q(100714, "How do ARM **`LDREX` / `STREX`** instructions implement lock-free atomic updates?", [
            "`LDREX` tags the address in an exclusive monitor; `STREX` succeeds only if no ISR or core wrote that address in between, otherwise firmware retries",
            "They copy SRAM into Flash atomically",
            "They disable SysTick clocks permanently",
            "They run floating-point square roots in 1 cycle"
          ], 0, "Exclusive load/store loops enable lock-free counters, atomic reference counts, and spinlocks without global IRQ disable."),
          q(100715, "Why should a **Critical Section** inside C firmware stay strictly limited to a few nanoseconds/microseconds?", [
            "Long critical sections inflate interrupt latency for unrelated high-speed real-time peripherals across the entire MCU",
            "Critical sections drain Flash endurance cells",
            "Timers double their clock rate inside critical sections",
            "DMA channels stop counting bytes globally"
          ], 0, "Copy the shared data snapshot under critical section, release immediately, and process outside."),
          q(100716, "What does a **Recursive Mutex** allow that a normal Mutex forbids?", [
            "The *same owning task* can lock the mutex `K` times inside nested helper calls without self-deadlocking, provided it unlocks `K` times",
            "Two unrelated tasks sharing the lock concurrently",
            "Automatic unlocking from an external ISR",
            "Locking Flash sectors against power drops"
          ], 0, "Useful when modular driver functions call one another while safely guarding the same bus handle."),
          q(100717, "What happens when `xQueueSend` blocks with `portMAX_DELAY` while all consumers have crashed?", [
            "The producer task stalls permanently unless guarded by bounded wait timeouts and error recovery/watchdog supervision",
            "FreeRTOS overwrites oldest entries silently automatically",
            "Watchdog clears the queue automatically",
            "Priority drops to Idle instantly"
          ], 0, "Bounded wait timeouts paired with health monitoring prevent silent permanent task stalls."),
          q(100718, "In FreeRTOS, why are **Stream Buffers** faster than byte-by-byte Queues for UART/USB CDC streams?", [
            "They transfer contiguous byte slices via circular `memcpy` with single-sender/single-reader locking and configurable trigger levels",
            "Stream buffers run directly inside hardware UART silicon",
            "Queues drop every even byte on ARM Cortex-M",
            "Stream buffers require dynamic malloc per byte"
          ], 0, "Trigger levels avoid waking a parser task on every individual byte arrival."),
          q(100719, "What does a **Data Memory Barrier (`__DMB()`)** guarantee in concurrent driver code?", [
            "All explicit memory accesses before `__DMB()` become globally visible before any memory accesses after `__DMB()` execute—essential before kicking DMA",
            "Zeros out the entire SRAM heap safely",
            "Flushes UART hardware FIFOs automatically",
            "Disables speculative Flash prefetching permanently"
          ], 0, "Prevents CPU/compiler reordering a DMA buffer write *after* the DMA enable register write."),
          q(100720, "What bug happens when two tasks modify separate bits of the same global `flags` integer without protection?", [
            "Lost Update Race Condition: context switch between Read and Write overwrites one task's flag change",
            "Automatic conversion to `volatile` by the linker",
            "BusFault triggered by NVIC",
            "Timer prescaler division corruption"
          ], 0, "Even a simple `flags |= BIT_X;` compiles to Load–Modify–Store and isn't atomic across preemptions.")
        ]
      },
      {
        week: 8,
        title: "Bootloaders, OTA & Linker Scripts",
        concepts: "Linker Memory Sections, Dual-Bank A/B Swap, Rollback Safety, Signature Verification, IAP",
        durationMinutes: 20,
        questions: [
          q(100801, "In a GCC `.ld` **Linker Script**, what is the difference between `LMA` (Load Memory Address) and `VMA` (Virtual/Runtime Address) for `.data`?", [
            "`LMA` is in Flash (where initial values live across power-off) and `VMA` is in SRAM (where code modifies globals at runtime)",
            "`LMA` applies only to Linux kernel spaces",
            "`VMA` points inside JTAG programmer memory",
            "Both point to identical Flash sectors for `.data`"
          ], 0, "`> RAM AT > FLASH` in the linker script tells startup code where to copy `.data` from (`LMA`) to (`VMA`)."),
          q(100802, "Before jumping from a Custom **Bootloader** to the main Application firmware, what critical cleanup steps must execute?", [
            "Disable global/peripheral interrupts, reset/de-init used clocks & DMA, update `SCB->VTOR` to the App vector table, set `MSP` from App offset `0x00`, and branch to App Reset Handler",
            "Leave all bootloader SysTick/UART interrupts running so App skips init",
            "Erase the first 4 bytes of App Flash to verify parity",
            "Switch MCU into 8-bit compatibility mode"
          ], 0, "Leftover active DMA/SysTick interrupts from the bootloader would fire into unprepared App handlers and crash immediately."),
          q(100803, "Why do production IoT/EV devices prefer an **A/B Dual-Slot OTA Architecture** over single-slot in-place overwrite?", [
            "If power fails or an update is corrupted mid-flash, the intact fallback slot still boots cleanly—preventing bricked field hardware",
            "Dual-slot eliminates the need for Flash sectors",
            "Single-slot OTA cannot update `const` strings",
            "A/B slots run two applications simultaneously on one core"
          ], 0, "Atomic swap/rollback guarantees zero bricking under sudden battery disconnects."),
          q(100804, "How does **Cryptographic Secure Boot / Signed OTA Verification (ECDSA / Ed25519 + SHA-256)** differ from a plain **CRC-32** check?", [
            "CRC-32 only detects accidental bit corruption, whereas asymmetric signatures prove authenticity and prevent malicious firmware tampering",
            "CRC-32 encrypts the entire binary confidentially",
            "ECDSA runs faster than hardware CRC-32 with 1 instruction",
            "CRC-32 prevents bootloader rollback automatically"
          ], 0, "An attacker modifying binary code could easily recompute a valid CRC-32, but cannot forge an ECDSA signature without the private key."),
          q(100805, "What is an **Anti-Rollback Counter** in secure bootloader design?", [
            "Monotonic fuse/OTP counter ensuring attackers cannot downgrade a patched device back onto an older signed firmware containing known exploits",
            "Counter measuring UART packet retries",
            "Timer counting watchdogs per power cycle",
            "FreeRTOS tick increment counter"
          ], 0, "Hardware OTP/eFuses prevent permanently downgrading security patches."),
          q(100806, "When downloading a new image in an **MCUboot** style A/B updater, what happens if the new firmware fails its self-test or crashes before calling **`confirm_image()`**?", [
            "Watchdog resets the unit and the bootloader automatically rolls back to the previously confirmed healthy firmware slot",
            "Bootloader formats external SD card permanently",
            "Bootloader enters infinite JTAG wait loop",
            "Hardware locks SWD debug pins permanently"
          ], 0, "Tentative Trial Boot + Watchdog + Explicit Confirm protects against subtle logic regressions that still pass checksums."),
          q(100807, "Why must NOR Flash memory be **Erased** (typically `1`s in large 4 KB–128 KB pages) before programming new `0` bits?", [
            "Flash memory cells can only cleanly transition bits from `1` -> `0` during writes; restoring `0` -> `1` requires high-voltage page/sector erasure",
            "Programming writes only ASCII strings",
            "Erasing clears CPU general-purpose registers `R0–R12`",
            "Flash sectors auto-erase before every single 32-bit word store"
          ], 0, "Understanding page geometry prevents accidentally wiping bootloader/config settings sitting inside a shared large sector."),
          q(100808, "How do you preserve calibration settings in Flash safely across power losses during writes (**Power-Fail Safe Storage**)?", [
            "Use dual ping-pong sectors with sequence numbers + CRC: write new state completely to the inactive page before invalidating the old one",
            "Erase and rewrite the exact single sector blindly every second",
            "Store calibration inside `.bss` SRAM",
            "Disable Brown-Out Detector forever"
          ], 0, "If power dies mid-erase or mid-write, the previous valid record remains untouched with a valid CRC."),
          q(100809, "Why does **Wear Leveling** matter when logging sensor history continuously to embedded NOR Flash or eMMC?", [
            "Each Flash block survives limited erase cycles (e.g., 10k–100k); rotating writes across blocks prevents one hot address from wearing out prematurely",
            "Wear leveling boosts Flash clock speed to 500 MHz",
            "It eliminates the need for CRC verification",
            "It reduces SRAM `.data` copy time"
          ], 0, "Filesystems like **LittleFS** provide built-in dynamic wear leveling and power-loss resilience tailored for MCUs."),
          q(100810, "In a GCC `.map` file, what can an embedded engineer inspect immediately when Flash/RAM overflows?", [
            "Exact per-object-file and per-symbol `.text`, `.rodata`, `.data`, and `.bss` sizes to spot bloated libraries (`printf_float`, big tables)",
            "Runtime CPU stack peak during ISRs",
            "Live I2C logic traces",
            "Hardware crystal oscillation ppm drift"
          ], 0, "Map files reveal hidden memory hogs like full `newlib` stdio formatting pulling in 30 KB of unexpected code."),
          q(100811, "What does `KEEP(*(.isr_vector))` do inside an embedded linker script?", [
            "Prevents `--gc-sections` linker garbage collection from stripping the vector table even though C functions never directly call `g_pfnVectors`",
            "Locks SRAM against DMA clears",
            "Compresses the vector table by 50%",
            "Enables automatic JTAG encryption"
          ], 0, "Without `KEEP()`, dead-code elimination sees unreferenced vector arrays and deletes your Reset/ISR table!"),
          q(100812, "What is **Shared Boot-App RAM (`__attribute__((section(\".noinit\")))`)** used for?", [
            "Preserving crash backtraces, reset reasons, or DFU-enter magic tokens in SRAM across a warm software reset (`NVIC_SystemReset()`) without startup `.bss` zeroing",
            "Storing bootloader AES private keys plaintext across factory shipping",
            "Mirroring Flash sector checksums into GPIO",
            "Bypassing MPU execution checks"
          ], 0, "Startup scripts skip zeroing `.noinit`, enabling bootloader triggers and black-box post-mortem dumps."),
          q(100813, "How does **Position-Independent Code (PIC / `-fPIC`)** compare to fixed-address compilation for Dual-Bank OTA slots?", [
            "Fixed compilation offsets Slot A (`0x08008000`) vs Slot B (`0x08048000`) differently unless Slot A is always the Execution Slot (swap-on-boot) or PIC/offset patching is used",
            "PIC disables interrupt vectors globally",
            "Fixed addresses run 10× slower than PIC",
            "PIC compiles directly into analog voltages"
          ], 0, "Most MCUboot swaps physically move Slot B into Slot A or compile bank-mirrored images so absolute branch targets match."),
          q(100814, "Why enable **RDP (Readout Protection) / JTAG Lock** before shipping commercial hardware?", [
            "Stops competitors or attackers from dumping proprietary Flash firmware or embedded secrets over exposed SWD/JTAG debug headers",
            "Boosts MCU clock stability by 50%",
            "Prevents RAM overflow faults",
            "Lowers power consumption by 90%"
          ], 0, "RDP Level 1/2 locks external debugger Flash reads cleanly while leaving OTA bootloader updates functional."),
          q(100815, "What risk arises from calling **newlib `nano.specs` `printf` / `snprintf`** carelessly if heap/syscalls `_sbrk` aren't implemented properly?", [
            "Some stdio paths invoke `malloc()` silently—risking unexpected heap failure or collisions with the stack",
            "`nano.specs` prints floating point automatically in 1 cycle",
            "`_sbrk` disables SysTick globally",
            "UART DMA drops every newline character"
          ], 0, "Lightweight stack-only formatters (like `mpaland/printf`) eliminate hidden `malloc` dependencies inside firmware."),
          q(100816, "During **OTA Chunk Verification over BLE/Cellular**, why resume downloads using byte offsets rather than restarting from 0 KB?", [
            "Conserves battery life, cellular bandwidth, and Flash erase endurance across spotty RF dropouts",
            "Flash chips cannot overwrite byte 0 more than once",
            "BLE MTU automatically caps images at 20 bytes",
            "Bootloaders execute half-downloaded apps"
          ], 0, "Checkpointed chunk resumption saves massive airtime and prevents stalled updates on flaky field links."),
          q(100817, "What happens if an MCU loses power midway through erasing a Bootloader sector (`0x08000000`)?", [
            "The device cannot execute Reset Vector recovery on next boot and becomes permanently bricked without external JTAG/ROM recovery",
            "SRAM runs the app indefinitely without Flash",
            "CPU auto-rebuilds the bootloader from ROM",
            "Watchdog clears the corrupted bytes cleanly"
          ], 0, "Never update the immutable primary bootloader in the field unless hardware supports ROM fail-safe fallback."),
          q(100818, "What does `ARM-NONE-EABI-SIZE firmware.elf` report cleanly after each build?", [
            "`text` (Flash code + const), `data` (Flash + RAM initialized globals), and `bss` (RAM uninitialized globals)",
            "Actual runtime stack high-water mark",
            "Exact PCB trace impedance",
            "DMA channel bus utilization"
          ], 0, "Remember `Flash = text + data`, while `RAM = data + bss` (+ heap + stack)!"),
          q(100819, "Why can **XIP (Execute-In-Place)** from external QSPI Flash sometimes cause unpredictable audio/motor jitter?", [
            "I-Cache misses over slow serial QSPI fetches stall CPU instruction pipelines for dozens of cycles—critical ISRs should sit in internal Flash or ITCM RAM",
            "QSPI Flash runs only inside `MSP` mode",
            "XIP turns off hardware watchdogs automatically",
            "QSPI forces Little-Endian conversion on every byte"
          ], 0, "Tag real-time ISRs with RAM-section attributes (`__attribute__((section(\".ramfunc\")))`) when running heavy code from external QSPI."),
          q(100820, "How does a **Factory Golden Recovery Image** work alongside OTA?", [
            "A read-only verified factory fallback image remains intact in protected Flash so holding a recovery button or failing repeated updates restores baseline connectivity",
            "It disables all security keys forever",
            "It stores user passwords inside SRAM",
            "It flashes an empty vector table on boot"
          ], 0, "Golden recovery guarantees customers can always recover and re-download fresh updates even after broken field updates.")
        ]
      },
      {
        week: 9,
        title: "Low-Power Firmware & Power Profiling",
        concepts: "Sleep/Stop/Standby Modes, Leakage Currents, Clock Gating, Wakeup Sources, Battery Life",
        durationMinutes: 20,
        questions: [
          q(100901, "In ultra-low-power sensor nodes running years on a coin cell (`CR2032`, ~220 mAh), what dominates battery life calculations?", [
            "**Average Current**: `I_avg = (I_active * t_active + I_sleep * t_sleep) / T_period`; deep-sleep microamps dominate when active duty cycle is `< 0.1%`",
            "Peak GPIO toggle current during boot millisecond",
            "Flash memory binary file size in kilobytes",
            "Maximum clock frequency of internal SRAM"
          ], 0, "Cutting sleep draw from `50 µA` down to `2 µA` matters far more than shaving 1 mA off a 5 ms wake burst once per minute."),
          q(100902, "Compare Cortex-M **Sleep**, **Stop**, and **Standby** low-power modes:", [
            "Sleep halts only CPU (`~mA`); Stop gates PLL/main clocks keeping SRAM/registers (`~µA`); Standby powers down SRAM core retaining only Backup/RTC (`~hundreds of nA`), waking via Reset",
            "Standby preserves full RTOS task stacks without waking via Reset",
            "Sleep consumes less power than Standby",
            "Stop wipes internal Flash memory completely"
          ], 0, "Choosing Stop vs Standby trades off ultra-low `nA` sleep vs instant RAM retention resume latency."),
          q(100903, "After adding low-power Stop mode, your board still draws `850 µA` instead of `3 µA`. What is the TOP suspect?", [
            "External pull-up/pull-down resistors fighting driven GPIO pin levels, floating inputs, or un-gated external sensors/regulators staying powered",
            "`.rodata` strings leaking electrons inside Flash",
            "C compiler `-O2` optimization level",
            "Big-Endian integer representation"
          ], 0, "A single `10 kΩ` pull-up attached to a pin driven LOW bleeds `330 µA` continuously (`3.3V / 10k`)—dwarfs MCU sleep current!"),
          q(100904, "Why does **Race-to-Sleep** sometimes beat running the CPU permanently at a super-slow `1 MHz` clock?", [
            "Static leakage power of staying awake longer can outweigh high-MHz active current when completing math/ADC work 50× faster and snapping straight back to deep Stop",
            "Running at `1 MHz` damages Quartz crystals",
            "Flash wait states vanish at `1 MHz` only",
            "ADC conversion noise increases 100× at `48 MHz`"
          ], 0, "Energy = Power × Time (`Joules`); finishing work rapidly in high-efficiency active mode and sleeping longer often minimizes total Coulombs."),
          q(100905, "What happens to system clocks immediately upon waking from **Stop Mode** on many ARM MCUs (e.g., STM32)?", [
            "The high-speed PLL and external crystal (`HSE`) remain OFF; MCU wakes on internal RC (`HSI/MSI`) and firmware must re-lock PLL if full speed is needed",
            "PLL auto-locks inside 1 nanosecond cleanly",
            "Watchdog clears all SRAM pages automatically",
            "SysTick ticks backwards for 10 ms"
          ], 0, "Forgetting to reconfigure clocks after Stop leaves UART/SPI running at the wrong baud rate!"),
          q(100906, "Why are **Coin-Cell (`CR2032`)** nodes vulnerable to brownout resets during sudden 20–50 mA BLE/LoRa TX bursts?", [
            "`CR2032` cells exhibit high internal resistance (`10–40 Ω` rising when cold/aged), causing voltage sag under sharp current spikes unless buffered by bulk capacitance",
            "Coin cells output AC voltage above 10 kHz",
            "BLE packets consume zero battery energy",
            "External capacitors invert polarity automatically"
          ], 0, "Adequate low-leakage bulk capacitors supply transient TX current pulses so cell terminal voltage doesn't dip below BOR."),
          q(100907, "Why should **Switching Buck Regulators (DC-DC)** replace **Linear LDOs** when stepping `12 V` or `4.2 V` down to `1.8 V` under moderate loads?", [
            "LDOs dissipate `(V_in - V_out) * I_load` purely as heat (`15%–40%` efficiency), whereas synchronous Bucks achieve `85–95%` power conversion efficiency",
            "LDOs cannot filter high-frequency noise",
            "Switching Bucks eliminate all external capacitors and inductors",
            "LDOs require firmware I2C configuration at boot"
          ], 0, "Note: at ultra-low `µA` sleep currents, quiescent current (`I_q`) matters—ultra-low-`I_q` LDOs or burst-mode bucks shine there."),
          q(100908, "How does **Load-Switching External Peripherals (SD Cards, GPS, Gas Sensors)** with a high-side P-MOSFET cut standby drain?", [
            "Completely disconnects `VCC` from power-hungry external modules between measurements (`0 µA` sleep), re-initializing them only when needed",
            "Forces sensors into Open-Drain UART TX mode",
            "Reduces MCU Flash size dynamically",
            "Converts I2C pull-ups into inductors"
          ], 0, "Note: Also set MCU communication pins driving powered-off sensors LOW/Hi-Z so they don't phantom-power the sensor via ESD clamp diodes!"),
          q(100909, "What is **Phantom Powering** via GPIO pins during partial power-down designs?", [
            "Driving a GPIO HIGH (`3.3 V`) into an unpowered external IC forward-biases its input ESD protection diode, leaking current onto its dead `VCC` rail",
            "Wireless inductive harvesting from PCB traces",
            "Watchdog timers running without `VDD`",
            "Reverse-biasing Zener reference diodes intentionally"
          ], 0, "Before cutting power to an external IC, drive all connected MCU I/Os LOW or tri-state Hi-Z cleanly."),
          q(100910, "How do you accurately measure dynamic current transitioning cleanly across **5 decades** (`1 µA` sleep to `100 mA` TX spike)?", [
            "Use a wide-dynamic-range Current Profiler / Power Analyzer (`PPK2`, `Otii`, `Joulescope`), because fixed-range ammeters either saturate spikes or drop too much burden voltage",
            "Place a `100 Ω` shunt resistor permanently in series and read with a basic handheld multimeter",
            "Measure only battery open-circuit voltage every 10 seconds",
            "Divide Flash consumption by SysTick frequency"
          ], 0, "Standard handheld multimeters average out millisecond TX bursts and suffer severe burden voltage drops across ranges."),
          q(100911, "How does **Debug Probe (SWD/JTAG) Attachment** skew low-power measurements on bench prototypes?", [
            "Active debug interfaces (`DBGMCU` sleep-debug bits) keep internal clocks/buses alive in Stop mode, inflating sleep draw from `2 µA` to `~2 mA`",
            "SWD reduces sleep current artificially below zero",
            "JTAG shorts `VDDA` directly to Flash",
            "Debug probes disable external crystal load caps"
          ], 0, "Always physically disconnect SWD cables and power-cycle when verifying true final `µA` sleep budgets."),
          q(100912, "What benefit does **Dynamic Voltage and Frequency Scaling (`DVFS`)** offer modern MCUs (`Range 1` vs `Range 2`)?", [
            "Dropping core voltage `V_core` (since dynamic power scales with `C × V² × f`) yields quadratic energy savings when peak MHz isn't required",
            "DVFS doubles external crystal frequency automatically",
            "Lowering `V_core` increases Flash programming speed",
            "DVFS bypasses brown-out reset detectors safely"
          ], 0, "Scaling `V_core` down alongside frequency cuts active power dramatically due to the `V²` term."),
          q(100913, "Why do **Low-Power UART (`LPUART`) / Low-Power Timers (`LPTIM`)** keep operating inside Stop Mode on modern MCUs?", [
            "Clocked from `32.768 kHz` `LSE` while main APB buses/PLLs stay completely powered off, letting external wakeup frames or precise ticks wake the core",
            "They run off external solar panels directly",
            "They bypass GPIO pin multiplexers entirely",
            "They compress UART bytes into CAN frames"
          ], 0, "Keeps wake latency tiny while drawing single-digit microamps waiting for external RS-485/BLE serial data."),
          q(100914, "Why should **Floating-Point / `printf` Debug UART Logs** be compiled out via `#ifdef` in battery-operated production builds?", [
            "Active UART TX transfers keep the MCU awake for milliseconds per message—burning far more energy than the sensor read itself",
            "Logging disables hardware Watchdog automatically",
            "`printf` erases `.noinit` sections at runtime",
            "Debug logs force SPI into Open-Drain mode"
          ], 0, "Verbose logging silently burns multiples of actual application battery budgets."),
          q(100915, "When choosing between **Polling** vs **Interrupt-Driven Wakeup** for a door magnetic reed switch on a battery node, why favor Interrupt + State Change?", [
            "Polling wakes the CPU thousands of times needlessly; interrupt edge wakeup keeps the MCU dormant at `~1 µA` until the magnet actually moves",
            "Reed switches fail to conduct current under polling",
            "Interrupt edges eliminate switch pull-up resistors automatically",
            "Polling disables RTOS Task Notifications"
          ], 0, "Event-driven wakeups maximize sleep residency cleanly; just ensure pull-ups don't sit permanently shorted when the door stays closed!"),
          q(100916, "If a normally-closed reed switch holds a `10 kΩ` pull-up grounded 99% of the time, how do you stop constant `330 µA` leakage?", [
            "Use a much larger pull-up (`1 MΩ`) or briefly power the pull-up from a switched GPIO for `10 µs` during periodic low-power checks",
            "Enable High-Speed GPIO Slew Rate",
            "Add a second `1 kΩ` pull-up in parallel",
            "Swap `VDD` and `GND` on the MCU"
          ], 0, "Static `3.3V / 10kΩ = 330 µA` easily dominates an entire node's battery budget; pulsed sampling slashes it to nanoamps!"),
          q(100917, "Why enable **Internal Flash Power-Down During Sleep** on high-efficiency MCUs?", [
            "Flash memory sense amplifiers draw tens of microamps in idle unless gated off cleanly when executing from sleep/WFI",
            "It increases Flash capacity by 25%",
            "It locks JTAG permanently",
            "It doubles RTC calibration precision"
          ], 0, "Remember Flash wake-up adds a few microseconds latency upon ISR wakeup."),
          q(100918, "What role does **RTC Calibration / Drift Compensation** play in TDMA wireless mesh nodes waking synchronously every 60 seconds?", [
            "Corrects `32.768 kHz` tuning-fork crystal temperature drift so nodes avoid widening costly RX guard listening windows",
            "Calibrates SAR ADC linearity automatically",
            "Accelerates SPI flash clock speeds",
            "Converts internal RC into PLL output"
          ], 0, "Tighter wakeup sync shrinks idle radio RX listening time—one of the biggest power consumers in wireless nodes."),
          q(100919, "What happens if your **Brown-Out Reset (`BOR`)** level is set TOO LOW (e.g., `1.7 V`) for a sensor whose minimum spec is `2.4 V`?", [
            "The MCU continues running while the sensor outputs garbage or corrupts I2C/SPI states instead of halting cleanly in reset",
            "Battery lasts twice as long accurately",
            "Watchdog clears I2C bus locks automatically",
            "LDO efficiency rises above 100%"
          ], 0, "Align BOR thresholds slightly above the critical minimum operating rail of Flash and vital sensors."),
          q(100920, "How does **Sensor Batching / Internal Hardware FIFO** inside modern IMUs save MCU battery power?", [
            "The IMU records 50–100 accelerometer samples into its low-power internal FIFO while the main MCU stays deep asleep, waking the CPU once per batch instead of 100×/sec",
            "IMUs execute FreeRTOS inside MEMS silicon",
            "FIFOs transmit data wirelessly without an MCU",
            "Hardware FIFOs boost I2C pull-up voltage automatically"
          ], 0, "Minimizing host processor wakeup frequency saves dramatic energy in motion/wearable devices.")
        ]
      },
      {
        week: 10,
        title: "Debugging, HardFaults & Quality",
        concepts: "HardFault Registers (CFSR/HFSR), SWD/JTAG/SWO, Logic Analyzer, MISRA-C, Static Analysis",
        durationMinutes: 20,
        questions: [
          q(101001, "When an ARM Cortex-M MCU hits a **HardFault** in the field or lab, which stacked register points directly to the offending instruction?", [
            "The **`PC` (`R15`)** popped from the active exception stack frame (`MSP` or `PSP`, chosen via bit 2 of `EXC_RETURN`), alongside **`LR`** (caller) and **`SCB->CFSR`**",
            "Only `TIM1->CNT`",
            "`GPIOA->IDR` register",
            "`SysTick->VAL` register"
          ], 0, "Inspecting `CFSR` (`UsageFault`, `BusFault`, `MemManage`) + stacked `PC`/`LR` pinpoints exact crash lines within seconds."),
          q(101002, "Why does an **Imprecise BusFault (`IMPRECISERR`)** report a `PC` several instructions *past* the actual buggy pointer write?", [
            "Write buffers allow the CPU to advance past a store instruction before the slow peripheral/AXI bus error returns—setting `SCB->ACTLR |= DISDEFWBUF` turns it precise during debugging",
            "Write buffers clear `LR` before stacking",
            "`IMPRECISERR` triggers only on Flash instruction reads",
            "Instruction caches scramble `PC` bits on errors"
          ], 0, "Disabling CPU write buffering momentarily during debug makes asynchronous bus write faults pin-point exact line numbers."),
          q(101003, "How do **SWD (Serial Wire Debug)** and **JTAG** differ on modern ARM microcontrollers?", [
            "SWD achieves full run/halt/flash/watchpoint debugging over just **2 signal pins (`SWDIO` + `SWCLK`)** instead of JTAG's 4–5 pins (`TMS/TCK/TDI/TDO`)",
            "SWD cannot set hardware breakpoints",
            "JTAG runs exclusively over RS-232 DB9 connectors",
            "SWD lacks support for writing internal Flash"
          ], 0, "Saving 2–3 precious PCB GPIO pins makes 2-pin SWD (+ optional `SWO` trace pin) universal on ARM Cortex-M."),
          q(101004, "What makes **`SWO` / `ITM` / `SEGGER RTT`** vastly superior to standard `UART printf()` during real-time debugging?", [
            "ITM/RTT push trace characters via RAM ring buffers or fast debug clock pins in microseconds with zero UART baud bottleneck—preventing timing Heisenbugs",
            "RTT executes prints solely after power loss",
            "SWO doubles CPU clock rate dynamically",
            "ITM bypasses Flash memory size completely"
          ], 0, "A `9600 bps` UART `printf` takes 1 ms per character, whereas RTT pushes a 32-byte message in `< 1–2 µs`."),
          q(101005, "When bringing up a brand-new SPI peripheral that returns `0xFF` or `0x00` constantly, what instrument resolves the bug fastest?", [
            "A **Digital Logic Analyzer** (e.g., Saleae) simultaneously capturing `CS`, `SCK`, `MOSI`, and `MISO` to inspect physical CPOL/CPHA timing and slave responses",
            "A handheld digital AC/DC voltmeter",
            "Removing all decoupling capacitors",
            "Switching compiler optimization from `-Og` to `-O3`"
          ], 0, "Comparing real copper waveforms (`CS` glitch, wrong clock phase, floating `MISO`) immediately separates firmware bugs from board wiring faults."),
          q(101006, "What does a **Hardware Watchpoint (Data Breakpoint via DWT)** catch almost effortlessly?", [
            "Silently halts the CPU the instant *any* instruction/code corrupts a specific suspicious global memory address",
            "Measures PCB trace impedance automatically",
            "Logs every Flash page erase automatically",
            "Prevents DMA from accessing SRAM"
          ], 0, "Rather than guessing who corrupted `sensor_state`, set a hardware DWT write-watchpoint and let silicon trap the culprit instantly!"),
          q(101007, "Why enable **Compile Flags `-Wall -Wextra -Werror` alongside Static Analyzers (`cppcheck`, `clang-tidy`)** in Embedded CI?", [
            "Catches uninitialized reads, signed/unsigned compare bugs, dead branches, and missing volatile/return errors at build time before reaching hardware",
            "Doubles MCU SRAM automatically",
            "Replaces unit tests completely",
            "Eliminates hardware oscilloscopes during bring-up"
          ], 0, "Shifting defect discovery left into CI catches insidious C footguns long before field rollout."),
          q(101008, "How can you **Unit-Test Hardware-Dependent Embedded C Firmware** cleanly on a host Linux/Windows PC (`Unity` / `CMock` / `CppUTest`)?", [
            "Abstract hardware register touches behind a crisp **HAL / BSP Driver Interface**, letting host CI mock SPI/I2C/GPIO behavior natively",
            "Cross-compile host x86 binaries onto ARM Cortex-M silicon",
            "Hardcode physical `0x40020000` addresses directly into business logic",
            "Run JTAG probes inside GitHub Actions Linux containers"
          ], 0, "Hardware-agnostic state machines, protocol parsers, and PID math can achieve ~90%+ host test coverage rapidly without a target board."),
          q(101009, "What common C undefined-behavior bug triggers `-O2` bugs that curiously 'work' under `-O0` debug builds?", [
            "Missing `volatile` on ISR flags, uninitialized stack variables, signed integer overflow assumptions, or strict-aliasing pointer punning",
            "Using `const` arrays inside `.rodata`",
            "Calling static helper functions inside `.c` files",
            "Using fixed-width `<stdint.h>` integers"
          ], 0, "`-O2` relies ruthlessly on ISO C rules—when `-O2` breaks working `-O0` code, 99% of the time firmware relied on undefined behavior or missing `volatile`!"),
          q(101010, "Why does **Hardware-In-The-Loop (HIL)** testing belong alongside host unit tests?", [
            "Verifies real silicon timing, ISR preemption, DMA throughput, peripheral errata, and physical relay/sensor timing that host mocks cannot emulate",
            "Replaces static analysis completely",
            "Compiles firmware binaries twice as fast",
            "Eliminates PCB design reviews"
          ], 0, "Automated HIL rigs run real nightly tests on real target PCBs hooked to programmable power supplies and signal generators."),
          q(101011, "How does an **UsageFault (`DIVBYZERO` / `UNALIGNED`)** behave on Cortex-M by default if unenabled in `SCB->SHCSR`?", [
            "Configurable faults escalate straight into **HardFault** (unless explicitly enabled) and divide-by-zero silently returns `0` unless `DIV_0_TRP` is set",
            "MCU unlocks SWD readout protection automatically",
            "CPUs execute divide-by-zero cleanly as `NaN`",
            "Watchdog clears the divide register"
          ], 0, "Enabling `DIV_0_TRP`, `UNALIGN_TRP`, and separate `MemManage/Bus/UsageFault` handlers surfaces hidden bugs early during testing!"),
          q(101012, "When probing an I2C line with a **10× Oscilloscope Probe vs 1×**, why use **10×**?", [
            "`10×` cuts probe capacitive loading (~10–15 pF vs ~100 pF on 1×), preventing the probe itself from rounding fast signal edges or distorting crystal oscillators",
            "1× attenuates 3.3 V pulses below noise floors",
            "10× probes inject 12 V onto `SCL` lines",
            "1× mode lacks ground reference clips"
          ], 0, "Probing a sensitive `32 kHz` or `24 MHz` crystal with a heavy 1× probe literally halts oscillation!"),
          q(101013, "What does a **Core Dump / Black Box Recorder** store before rebooting after a field crash?", [
            "Exception registers (`PC`, `LR`, `CFSR`), active task name, recent ring-log breadcrumbs, and timestamp saved into `.noinit` RAM or reserved Flash",
            "Complete copy of GCC source code comments",
            "Entire 4 MB Flash binary",
            "Analog multimeter calibration tables"
          ], 0, "Essential for diagnosing rare once-a-week customer crashes without reproducing them on a lab desk."),
          q(101014, "Why read **Silicon Errata Sheets** carefully alongside the MCU Reference Manual?", [
            "Errata document known silicon hardware bugs (e.g., I2C lockups, DMA burst quirks, FPU flags) and mandatory firmware workarounds per chip revision",
            "Errata contain C compiler optimization tutorials",
            "Errata list PCB component vendor pricing",
            "Reference Manuals only cover external resistors"
          ], 0, "Saving days of phantom debugging starts with checking whether silicon itself has a documented erratum!"),
          q(101015, "What causes a **Heisenbug** that vanishes whenever you insert a breakpoint or `printf`?", [
            "Halting the core changes timing windows—masking race conditions, watchdog expirations, peripheral FIFO timeouts, or missing `volatile` races",
            "Breakpoints overwrite SRAM permanently",
            "Compilers strip `printf` calls silently in `-O0`",
            "Logic analyzers slow crystal oscillators down"
          ], 0, "Non-intrusive trace (ITM/SWO, GPIO scope toggle pulses, RAM ring trace) exposes timing bugs without stopping execution."),
          q(101016, "How does **Toggling a Spare Debug GPIO + Oscilloscope** measure true real-time ISR execution time and jitter?", [
            "Set pin HIGH on ISR entry and LOW on exit (`BSRR` = 1 cycle); measure pulse width (`exec time`) and persistence histogram (`max jitter`) accurately in nanoseconds",
            "Counts cycles via `printf()` before and after ISR",
            "Uses `SysTick` polling loops inside Idle task",
            "Reads Flash sector write duration"
          ], 0, "A 2-instruction `BSRR` pulse adds `< 50 ns` overhead and gives unmistakable ground-truth hardware timing."),
          q(101017, "What does **MISRA-C Rule Enforcement** primarily target in automotive/industrial firmware?", [
            "Eliminating C undefined behaviors, implicit narrowing conversions, dynamic heap use, recursion, and dangling pointers",
            "Mandating object-oriented C++ templates everywhere",
            "Replacing Makefiles with Python scripts",
            "Disabling hardware Floating Point Units globally"
          ], 0, "MISRA restricts dangerous C subsets so compiler behavior stays predictable and auditable across toolchains."),
          q(101018, "What happens when two `.c` files define non-static global variables with the exact same name `int counter;`?", [
            "GCC `-fno-common` fails cleanly with a Multiple Definition Linker Error (preventing silent unintentional shared-state aliasing)",
            "Compiler silently duplicates variables in dual Flash banks",
            "RTOS assigns one copy to each task automatically",
            "Hardware generates an UsageFault at reset"
          ], 0, "Always mark module-private globals `static` cleanly."),
          q(101019, "Why must a **Bootloader / Watchdog Self-Test** be explicitly tested via fault injection (`divide by zero`, infinite loop, corrupted OTA signature)?", [
            "Untested error/recovery handlers are almost always broken in real deployments because happy-path testing never exercises them",
            "Watchdogs auto-calibrate crystal ppm only after crash",
            "Error handlers optimize away under `-O0`",
            "Cortex-M refuses to flash unverified handlers"
          ], 0, "If you didn't break it on the bench and watch recovery succeed cleanly, you don't know if recovery works."),
          q(101020, "How does **Thread-Aware RTOS Debugging** in GDB/Ozone/IDE improve multi-task inspection?", [
            "Walks internal OS Ready/Blocked/Suspended task lists directly so you can inspect every sleeping task's individual call stack and mutex wait reason while halted",
            "Compiles all tasks into a single bare-metal loop",
            "Doubles SWD clock frequency automatically",
            "Decrypts hardware Flash protection fuses"
          ], 0, "Instead of seeing only the active thread/Idle stack, you see every blocked task's stack trace simultaneously.")
        ]
      },
      {
        week: 11,
        title: "Board Bring-Up, Sensors & Motor Drivers",
        concepts: "Power Rails Bring-Up, Crystal Tuning, H-Bridge/FOC, Sensor Filtering, Pull-Ups & ESD",
        durationMinutes: 20,
        questions: [
          q(101101, "When a freshly assembled prototype PCB arrives from fabrication, what is the FIRST safety step before plugging in USB or full battery?", [
            "Visual solder/bridge check + Multimeter continuity check (`VDD` to `GND` not shorted) + Current-limited bench power supply bring-up verifying each rail voltage",
            "Flashing the final full-speed motor control binary immediately",
            "Enabling all GPIO Push-Pull HIGH at 100%",
            "Shorting Watchdog reset pins permanently"
          ], 0, "Current-limited bench supply testing catches backward diodes/shorted BGA balls before letting magic smoke out."),
          q(101102, "Why do **Decoupling Capacitors (`100 nF` ceramic + bulk `10 µF`)** sit physically right next to every MCU `VDD`/`VSS` pin pair?", [
            "Supply high-frequency switching current spikes locally through minimal PCB trace inductance, preventing internal voltage droop & ground bounce",
            "They act as backup batteries keeping RAM alive for 10 hours",
            "They match CAN bus 120 Ω characteristic impedance",
            "They replace external crystal load capacitors"
          ], 0, "Trace inductance even over 1–2 cm kills `100 nF` decoupling effectiveness at high digital `di/dt` edges."),
          q(101103, "What fails if external crystal load capacitors (`C_L1`, `C_L2`) on the PCB don't match the crystal datasheet's `C_L` specification?", [
            "Clock frequency shifts off-spec (`ppm` error), or oscillation fails completely under cold temperature or aging",
            "UART automatically lowers baud rate cleanly",
            "ADC resolution doubles from 12 to 16 bits",
            "Internal Flash writes twice as fast"
          ], 0, "`C_L ≈ (C1 * C2)/(C1 + C2) + C_stray`; matching datasheet load capacitance ensures reliable startup across corners."),
          q(101104, "Why combine a **Low-Pass RC Filter** and **TVS / ESD Diode** on external industrial sensor/button lines entering the PCB?", [
            "TVS clamps static ESD/surge spikes safely to ground while RC slows sharp RF noise transients before hitting MCU pins",
            "TVS converts AC mains into regulated 3.3 V DC",
            "RC filters boost digital communication speed to 100 Mbps",
            "They bypass internal analog reference circuits"
          ], 0, "External harness wires act like giant antennas for ESD shocks and inductive noise."),
          q(101105, "Compare **Simple Moving Average** vs **Exponential Moving Average (`EMA`)** vs **Median Filter** for noisy sensor samples:", [
            "EMA uses just 1 saved state (`y = αx + (1-α)y`) with minimal RAM; Median excels at discarding sudden single-sample outlier spikes without smearing steps",
            "Moving average requires zero RAM regardless of window `N`",
            "Median filters double high-frequency white noise",
            "EMA requires floating-point division on every tick always"
          ], 0, "A 3- or 5-point median filter followed by fixed-point EMA cleanly eliminates both ultrasonic/ADC outlier glitches and white noise."),
          q(101106, "When reading an NTC Thermistor voltage divider via MCU ADC, why compute temperature from **Resistance Ratio** cleanly rather than assuming constant `VDD = 3.30 V`?", [
            "Driving both the divider AND `ADC VREF` from the same rail makes ADC counts strictly ratiometric—canceling regulator voltage drift completely",
            "Thermistors generate absolute constant voltage regardless of pull-up",
            "Ratio math boosts ADC resolution automatically",
            "Fixed `3.30 V` assumptions prevent Steinhart-Hart linearization"
          ], 0, "Ratiometric sensing eliminates supply-rail error completely from resistive bridge and thermistor readings."),
          q(101107, "Why does driving a **DC Brushed or BLDC Motor** produce massive ground noise if power ground and sensitive analog/MCU ground aren't partitioned cleanly?", [
            "High multi-amp PWM return currents through shared thin traces induce large `I×R` and `L×di/dt` voltage shifts across analog references",
            "Motors emit reverse digital UART bytes onto ground planes",
            "Ground planes increase crystal capacitance automatically",
            "PWM signals automatically convert DC motors into stepper coils"
          ], 0, "Separating high-current motor return paths back cleanly to a single star/bulk-cap ground keeps MCU references quiet."),
          q(101108, "In an **IMU (Accelerometer + Gyroscope) Sensor Fusion** loop on an embedded drone/rover, why use a **Complementary or Kalman Filter**?", [
            "Gyroscopes track crisp short-term rotation without vibration noise but drift slowly over time, while accelerometers provide long-term gravity reference despite vibration",
            "Accelerometers cannot measure static gravity",
            "Kalman filters run only on cloud GPUs",
            "Complementary filters disable all I2C reads"
          ], 0, "Fusing high-frequency gyro integration with low-frequency accelerometer tilt yields clean drift-free attitude estimates."),
          q(101109, "What does a **`BOOT0` / Reset Button / SWD Header** ensure on custom prototype PCBs?", [
            "Guaranteed un-brickable hardware recovery into built-in ROM bootloader or debugger even if test firmware disables SWD pins or crashes on cycle 1",
            "Increases Flash capacity from 256 KB to 1 MB",
            "Provides wireless OTA updates without radios",
            "Filters power supply noise automatically"
          ], 0, "Putting a buggy `HAL_GPIO_DeInit(SWD)` or immediate Stop-mode bug on line 1 of `main()` is painful if `BOOT0` wasn't brought out to a pad!"),
          q(101110, "How does **Stepper Motor Microstepping** improve smooth silent positioning compared to Full-Step driving?", [
            "PWM-regulated sine/cosine winding currents interpolate intermediate rotor equilibrium steps, cutting resonance and mechanical vibration drastically",
            "Microstepping doubles peak holding torque at full speed",
            "Microstepping requires 16 separate physical coils per motor",
            "Full-step drivers use purely analog AC mains"
          ], 0, "Current-regulated microstep drivers (e.g., TMC2209) turn clunky motion into whisper-quiet precision."),
          q(101111, "When integrating an **External NOR Flash or FRAM** over SPI, why choose **FRAM** for rapid high-frequency black-box crash telemetry?", [
            "FRAM writes instantaneously byte-by-byte at bus speed with `10^14` write endurance and zero slow millisecond page-erase cycles",
            "FRAM costs 10× less per gigabyte than NAND flash",
            "FRAM loses all contents if `VDD` drops for 1 second",
            "FRAM transmits automatically over Bluetooth LE"
          ], 0, "Wait-free `10^14`-cycle endurance lets firmware log every critical event instantaneously right up to power failure."),
          q(101112, "What causes a **Flyback Current Spike** when turning OFF an inductive solenoid/motor coil rapidly?", [
            "`V = L * (di/dt)`: interrupting coil current instantaneously generates huge voltage spikes that punch through switching MOSFETs unless given a freewheeling diode / active clamp",
            "Inductors drop rail voltage cleanly to 0 V without spikes",
            "Capacitors generate reverse magnetic fields spontaneously",
            "Slow GPIO slew rates create AC induction automatically"
          ], 0, "Always provide a safe circulating current path whenever switching inductive loads."),
          q(101113, "Why verify **External Peripheral Chip ID (`WHO_AM_I`)** over I2C/SPI during driver initialization?", [
            "Immediately detects loose cables, wrong I2C address straps, dry solder joints, or unpowered sensor rails cleanly before flying blind",
            "Programs firmware into the sensor permanently",
            "Automatically tunes PID control gains",
            "Eliminates the need for `ACK` bits on I2C"
          ], 0, "Fail-fast hardware self-tests save enormous confusion when troubleshooting boards."),
          q(101114, "Why place **Series Damping Resistors (`22–33 Ω`)** near source drivers on fast `SPI SCK` / `QSPI` / `RMII` traces?", [
            "Matches output driver impedance cleanly to PCB trace impedance, damping high-frequency ringing and double-clocking reflections",
            "Limits DC short-circuit battery draw to 1 µA",
            "Shifts 3.3 V logic up to 5 V levels cleanly",
            "Converts differential signals to single-ended"
          ], 0, "Ringing near clock threshold causes slave SPI chips to count phantom extra clock edges!"),
          q(101115, "When calibrating a **PID Controller** on an embedded thermal/motor loop, what problem does **Integrator Windup** cause?", [
            "When actuator output saturates at 100%, the integral accumulator keeps growing huge—causing sluggish recovery and massive overshoot later",
            "Derivative noise amplifies high-frequency sampling",
            "Proportional gain drops to zero at steady state",
            "Timer prescalers skip update events randomly"
          ], 0, "Clamp/freeze integral accumulation whenever output saturates (**Anti-Windup**) cleanly!"),
          q(101116, "Why add **Derivative-on-Measurement** (rather than Derivative-on-Error) in practical embedded PID controllers?", [
            "Sudden setpoint step changes won't trigger violent instantaneous **Derivative Kick** spikes on the actuator output",
            "It eliminates the need for proportional gain `Kp`",
            "It disables anti-windup clamping",
            "It forces integer overflow recovery"
          ], 0, "Smooths actuator response completely when setpoints jump sharply."),
          q(101117, "What happens if an MCU boots faster (`< 1 ms`) than an external sensor (`15 ms` startup time) on the same power rail?", [
            "First I2C/SPI `WHO_AM_I` probes NACK/fail unless firmware retries cleanly or delays briefly until sensor internal POR stabilizes",
            "Sensor permanently locks its I2C address to `0x00`",
            "MCU swaps `SDA` and `SCL` pins",
            "Watchdog shuts down MCU voltage rail"
          ], 0, "Respect datasheet startup delays (`t_PU`) and add bounded retry loops during board init."),
          q(101118, "Why is **Fixed-Point Scaling (`Q15` / `Q16.16`)** used in sensor fusion/DSP on Cortex-M0/M3 cores?", [
            "Delivers fractional precision using pure integer ALU shifts/multiplies in single cycles without expensive soft-float emulation overhead",
            "Doubles internal SRAM capacity",
            "Automatically guards against signed overflow exceptions",
            "Stores IEEE-754 floats inside EEPROM"
          ], 0, "Watch intermediate accumulator bit width (use `int64_t` for `Q16 × Q16`) to avoid silent overflow before shifting back!"),
          q(101119, "How do **Hardware DMA Memory-to-Peripheral + Circular Timers** offload LED matrices (`WS2812B`) cleanly?", [
            "Timer DMA generates exact sub-microsecond duty cycles smoothly without disabling interrupts or burning 100% CPU bit-banging cycles",
            "DMA switches LEDs off during sleep mode only",
            "WS2812B strips accept standard 9600 bps UART directly",
            "Timers increase LED lumen efficiency by 4×"
          ], 0, "Eliminating critical IRQ-off bit-banging keeps USB, BLE, and RTOS scheduling uninterrupted."),
          q(101120, "What should an embedded developer check FIRST when an **ADC channel reads full-scale (`4095`) or `0` regardless of sensor input**?", [
            "Verify pin multiplexer / Analog mode configuration (`GPIO_MODE_ANALOG`), `VDDA/VREF+` solder continuity, open sensor pull-up/ground path, and correct ADC channel selection",
            "Rewrite FreeRTOS scheduler priority tables",
            "Switch linker script from `.bss` to `.noinit`",
            "Replace `volatile` with `register`"
          ], 0, "Checking physical pin voltages right at the MCU pin with a multimeter rapidly splits PCB/sensor bugs from ADC peripheral setup bugs.")
        ]
      },
      {
        week: 12,
        title: "System Design, Safety & HR Scenarios",
        concepts: "Architecture Trade-Offs, Real-Time Fail-Safes, RTOS Sizing, Diagnostics, Project Defense",
        durationMinutes: 20,
        questions: [
          q(101201, "An industrial pump controller locks up once every 3 weeks at a customer factory. How do you systematically root-cause it?", [
            "Review reset reason (`RCC->CSR`), capture `.noinit` / Flash crash dumps (`PC/LR/CFSR` + task stack high-water marks), audit `heap` leaks/ISR races, and reproduce via long-duration HIL stress testing",
            "Simply halve watchdog timeout blindly without saving logs",
            "Recompile with `-O0` and ship without diagnostics",
            "Disable all peripheral interrupts globally"
          ], 0, "Engineering discipline instruments black-box crash telemetry + reset flags rather than masking bugs blindly."),
          q(101202, "You must design a battery-powered smart water meter lasting **10 years** on a single primary lithium thionyl cell. Key architectural pillars?", [
            "Ultra-low standby current (`< 2 µA`), pulse-count LP timer/interrupt wakeup, burst-mode RF (`LoRaWAN`/`NB-IoT`) with bulk supercap/HLC buffering, minimal wakeup duty cycle, and zero static resistor leaks",
            "Run Linux on a quad-core ARM Cortex-A53 with continuous 115200 UART logging",
            "Poll ADC at 10 kHz inside a non-blocking `while(1)` loop",
            "Use a linear 12V-to-3.3V LDO dropping 75% power as heat"
          ], 0, "10-year life requires obsessive nanoamp/microamp auditing across MCU, sensors, LDO/caps, and RF duty cycles."),
          q(101203, "When defending your **Final-Year Embedded Project** in an interview, how do you demonstrate true ownership beyond copying demo tutorials?", [
            "Explain *why* you selected the MCU/sensors, real PCB/protocol/timing bugs you hit and debugged on scope/logic analyzer, power/RAM numbers measured, and safety/failure handling added",
            "Recite datasheet pin counts purely from memory",
            "Claim the prototype compiled and ran flawlessly on the very first flash",
            "Show only the vendor's unmodified example `main.c`"
          ], 0, "Interviewers love hearing real trade-offs, hardware bugs caught on instruments, and quantitative constraints!"),
          q(101204, "Why implement **Watchdog + Hardware Safe-State Outputs** (e.g., external pull-downs on MOSFET gates) on medical/automotive actuators?", [
            "If the MCU hangs in reset or floats GPIOs during brownouts/crashes, passive hardware defaults force valves, heaters, or motors safely OFF",
            "External pull-downs increase MCU clock accuracy",
            "Watchdogs calibrate heater thermistors automatically",
            "Floating gates reduce switching losses"
          ], 0, "Never rely solely on software to hold dangerous actuators OFF; hardware fail-safes must force safe states even with a dead CPU."),
          q(101205, "How should firmware handle a **Faulty / Out-of-Range Sensor Reading (`-999°C` or stuck frozen sample)** inside a closed-loop heater?", [
            "Plausibility check bounds & rate-of-change; fall back to Safe Idle/Shutdown + raise fault alarm instead of blasting full 100% power blindly",
            "Divide the temperature error by zero to reset PID",
            "Average valid and invalid frames forever",
            "Disable all hardware watchdogs to ignore faults"
          ], 0, "Sanity/plausibility bounds prevent single-wire breakages from causing thermal runaway fires."),
          q(101206, "Compare choosing **Bare-Metal Superloop**, **FreeRTOS/Zephyr**, vs **Embedded Linux** for a smart camera running OpenCV/AI + motor tilt?", [
            "Embedded Linux handles camera ISP, networking, storage, and AI frameworks natively, while either a co-processor MCU or deterministic RTOS thread handles tight motor PWM/step pulses",
            "Run OpenCV natively inside an 8-bit 2 KB RAM microcontroller",
            "Run microsecond stepper timing purely inside non-RT Python scripts",
            "Replace cameras with 12C thermistors"
          ], 0, "Heterogeneous (SoC + RTOS/MCU) partitioning aligns OS capability cleanly with real-time determinism."),
          q(101207, "What distinguishes **Functional Safety Standards (ISO 26262 / IEC 61508 / IEC 62304)** in embedded engineering?", [
            "Hazard/risk analysis (`ASIL`/`SIL`), requirements traceability, defensive ECC/lockstep diagnostics, deterministic allocation, and independent verification to bound catastrophic failure risk",
            "Adding extra RGB status LEDs on the board",
            "Using only JavaScript inside automotive ECUs",
            "Shipping code without version control"
          ], 0, "Traceability, fault detection, and strict architectural redundancy turn prototypes into certifiable safety systems."),
          q(101208, "Your product needs **30% extra Flash & RAM** late in the project lifecycle after customer feature additions. Immediate clean steps?", [
            "Inspect `.map` file to strip heavy printf/unused library modules, tune `-Os` compiler flags, tighten oversized RTOS task stacks using High-Water Marks, and pack buffers/structs properly",
            "Disable stack pointers globally",
            "Store runtime variables directly in external sensors",
            "Remove all interrupt vector handlers"
          ], 0, "Quantifying symbol and stack bloat via `.map` + stack watermarks routinely reclaims huge RAM/Flash chunks cleanly."),
          q(101209, "Why introduce a **Hardware Abstraction Layer (HAL) / Board Support Package (BSP)** boundary in firmware architecture?", [
            "Isolates vendor silicon registers (`STM32/NRF/ESP32`) from core application logic—simplifying MCU migrations, unit testing, and hardware mocks",
            "Doubles interrupt entry overhead intentionally",
            "Forces all drivers to share global mutable structs",
            "Eliminates C header files completely"
          ], 0, "Clean interfaces keep business logic durable even when supply-chain shortages force swapping MCUs mid-production."),
          q(101210, "During a live coding interview, you are asked to **Reverse Bits of a `uint32_t`** without lookup tables or overflow bugs. Best mindset?", [
            "Clarify edge cases (`0`, `0xFFFFFFFF`, endianness vs bit-reverse), start cleanly with a simple 32-iteration shift loop, then discuss O(log 32) bit-swap masks if performance-critical",
            "Jump immediately into `malloc()` string conversion",
            "Assume every system runs Big-Endian 16-bit ints",
            "Ignore signed shift rules"
          ], 0, "Clear communication + bug-free bitwise fundamentals + complexity awareness wins embedded coding rounds."),
          q(101211, "How do **Manufacturing Self-Test / Production Line Jigs (ICT & Functional Test)** validate shipped embedded boards?", [
            "Automated bed-of-nails jig flashes test firmware, checks voltage rails, verifies sensor IDs (`WHO_AM_I`), exercises buttons/LEDs/RF RSSI, then flashes final signed production image + serial ID",
            "Randomly power up 1% of units for 2 seconds",
            "Ship unprogrammed blanks directly to end users",
            "Skip oscillator checks entirely"
          ], 0, "Design-for-Test (`DFT`) test pads added during schematic design catch solder defects cheaply before boxing."),
          q(101212, "What causes **Flash/EEPROM Corruption during Brownout** even when software didn't actively issue a write?", [
            "Uncontrolled low-voltage CPU execution (`PC` jumping randomly when `VDD` sags without a strict `BOR` threshold) accidentally jumps into Flash write sequences",
            "Magnetic fields from LEDs erase NOR cells instantly",
            "DMA automatically runs Flash erase during Reset",
            "Pull-up resistors drain internal Flash gates"
          ], 0, "Enabling **Hardware Brown-Out Reset (`BOR`)** clamps the CPU cleanly in Reset before `VDD` drops into erratic instruction execution!"),
          q(101213, "When asked about **CAN FD vs Classical CAN**, what two key upgrades does CAN FD bring?", [
            "Up to **64-byte payloads** (vs 8 bytes) and higher **Data-Phase Bit Rates (up to 5–8 Mbps)** after arbitration completes",
            "Eliminates twisted-pair cabling completely",
            "Removes error confinement counters",
            "Switches arbitration into Wi-Fi packets"
          ], 0, "Allows faster ECU OTA flashing and larger ADAS/BMS telemetry frames cleanly."),
          q(101214, "Why separate **Safety-Critical Control Code** from **Cloud Connectivity / TLS Stack** onto distinct partitions or TrustZone (`Secure`/`Non-Secure`)?", [
            "Limits blast radius: bugs or buffer exploits inside complex Wi-Fi/MQTT/TLS parsers cannot corrupt or disable core safety actuators",
            "TrustZone removes all memory addresses completely",
            "Cloud stacks cannot run above 1 MHz",
            "Security partitions bypass Flash checksums"
          ], 0, "Fault isolation via TrustZone / MPU / dual-MCU protects deterministic control loops from massive networking stacks."),
          q(101215, "How should an embedded team design **Graceful Watchdog / Crash Recovery** on a critical medical infusion pump vs a smart garden sprinkler?", [
            "Smart sprinkler can silently reboot cleanly; a medical pump must trap into a safe-halt alarm state halting fluid delivery cleanly rather than silently repeating unknown doses",
            "Both should infinitely reboot and resume dosing blindly",
            "Sprinklers require triple-modular lockstep redundancy while medical pumps don't",
            "Both should disable Watchdogs completely"
          ], 0, "Fail-operational vs fail-safe recovery policies depend tightly on domain hazard analysis."),
          q(101216, "If you notice **ADC sensor readings jump noticeably the instant an onboard LED or Wi-Fi radio turns ON**, what likely failed?", [
            "Ground bounce / supply sag pulling down `VDDA` / `VREF+` due to shared impedance or insufficient bulk decoupling",
            "LED light photons striking Flash ROM directly",
            "Compiler optimization `-O2` shifting integers",
            "SWD pins floating during operation"
          ], 0, "Isolate high-current ground returns, stiffen bulk capacitance, or use dedicated clean voltage reference ICs (`REF3033`)."),
          q(101217, "What makes **Zephyr RTOS** increasingly popular alongside FreeRTOS for modern multi-protocol IoT/Embedded products?", [
            "Unified **DeviceTree hardware abstraction**, `Kconfig` build modularity, integrated BLE/Thread/Networking stacks, and built-in MCUboot/PSA security tooling",
            "Zephyr runs exclusively on 8-bit 8051 chips",
            "Zephyr requires no C compiler—only raw HTML",
            "Zephyr bans static memory allocation completely"
          ], 0, "Separating board wiring (`.dts`) cleanly from driver code mirrors Linux engineering scalability onto MCUs."),
          q(101218, "In an HR/Technical scenario: *'You discover a timing bug two days before hardware tape-out/production freeze.'* What best practice shows maturity?", [
            "Quantify severity and reproducibility immediately, notify tech lead/PM transparently with impact analysis, isolate root cause cleanly rather than slapping fragile `HAL_Delay()` hacks, and verify with automated tests",
            "Hide the bug with `#pragma` and hope customers miss it",
            "Rewrite the entire HAL framework without notifying anyone",
            "Disable Watchdog resets so failures don't reboot"
          ], 0, "Honest risk communication paired with disciplined root-cause engineering defines senior readiness."),
          q(101219, "Why enforce **Code Reviews & Binary Size Tracking on Pull Requests** in firmware teams?", [
            "Catches ISR/concurrency hazards, subtle register masks, stack bloat, and unexpected Flash creep right before merge",
            "Deletes old Git commits automatically",
            "Compiles binaries directly onto customer PCBs",
            "Eliminates the need for logic analyzers"
          ], 0, "Automated PR size diff checks stop a 2-line debug addition from silently overflowing Flash budgets."),
          q(101220, "How do you summarize **End-to-End Embedded Firmware Architecture** cleanly in 30 seconds during a final round?", [
            "BSP/HAL hardware layer (DMA/ISRs/Drivers) -> RTOS/Scheduler synchronization (Queues/Events/Timers) -> Application State Machines & Control Loops -> Diagnostics, Bootloader/OTA & Watchdog Safety Supervisor",
            "Just a single `main.c` polling loop calling `delay_ms()` everywhere",
            "Only cloud API JSON wrappers",
            "Solely schematic PCB silkscreen labels"
          ], 0, "Structured layered thinking communicates crystal-clear systems mastery to embedded hiring managers.")
        ]
      }
    ]
  };
})();
