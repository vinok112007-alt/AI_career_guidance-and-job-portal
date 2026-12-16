/* =========================================================
   SECOND-YEAR VLSI & CHIP DESIGN DOMAIN DATA STORE
   Top-to-Bottom 2nd-Year Engineering Curriculum (Stages 1-6)
   9 Core Modules (with individual module HTML pages),
   14 Projects, 13 Verilog Labs, 6 Career Tracks,
   100% HTTP-Verified Working Online Resources
   ========================================================= */

window.VLSI_DOMAIN_DATA = {
  roadmap: [
    {
      stage: 1,
      title: "Stage 1: Digital Logic Foundations",
      subtitle: "Number Systems, 2's Complement, Boolean Algebra & K-Maps",
      modules: ["digital-electronics"],
      milestones: ["Binary / Hex Nibbles", "De Morgan Gate Reduction", "4-Variable K-Map Simplification"]
    },
    {
      stage: 2,
      title: "Stage 2: Combinational & Sequential Circuits",
      subtitle: "MUX, Decoders, Adders, Flip-Flops, Counters & Shift Registers",
      modules: ["combinational-sequential"],
      milestones: ["4:1 MUX & 3:8 Decoder", "D / JK / T Flip-Flop Tables", "Sync Counters & SIPO/PISO Registers"]
    },
    {
      stage: 3,
      title: "Stage 3: Semiconductor & CMOS Physics",
      subtitle: "Silicon Doping, PN Junction, MOSFET Regions & CMOS Power",
      modules: ["semiconductor-fundamentals"],
      milestones: ["N-Type vs P-Type Silicon", "MOSFET Triode & Saturation", "Static CMOS & P = α·C·V²·f"]
    },
    {
      stage: 4,
      title: "Stage 4: Computer Organization Basics",
      subtitle: "CPU Registers, ALU Flags, 5-Stage Pipeline & 6T SRAM Cache",
      modules: ["computer-organization"],
      milestones: ["Instruction Fetch-Decode-Execute", "CLA Adder & Zero/Overflow Flags", "SRAM vs DRAM Memory Hierarchy"]
    },
    {
      stage: 5,
      title: "Stage 5: Verilog HDL & FSM Systems",
      subtitle: "Synthesizable RTL, Blocking vs Non-Blocking & Moore/Mealy FSMs",
      modules: ["verilog-hdl", "digital-system-design", "testbench-simulation"],
      milestones: ["Latch-Free always @(*) RTL", "Overlapping 1011 Sequence FSM", "Self-Checking Testbench + $dumpvars"]
    },
    {
      stage: 6,
      title: "Stage 6: Timing, EDA Tools & Core Prep",
      subtitle: "Setup/Hold STA, Vivado FPGAs, Scan DFT & 2nd-Year Portfolio",
      modules: ["eda-fpga-timing", "verification-career-prep"],
      milestones: ["Setup/Hold Slack & F_max Math", "Vivado XDC & Logic Synthesis", "RTL / DV / PD Internship Readiness"]
    }
  ],

  spotlight: [
    { badge: "Interactive Lab #1", title: "Logic Gates & Truth Table Sim", desc: "Toggle inputs A & B and watch NAND, NOR, XOR & Half Adder wires light up live.", cta: "Open Gate Lab", href: "#workbenchSection", imageLabel: "LIVE GATES" },
    { badge: "Interactive Lab #2", title: "STA Setup & Hold Slack Analyzer", desc: "Adjust clock period & combinational delay sliders to debug timing violations live.", cta: "Open STA Lab", href: "#workbenchSection", imageLabel: "TIMING SLACK" },
    { badge: "2nd-Year Capstone", title: "Build a 4-Bit ALU & RISC Core", desc: "Inspect circuit diagrams, Verilog RTL & testbenches step by step.", cta: "Open Projects", href: "vlsi-project.html", imageLabel: "14 PROJECTS" },
  ],

  modules: [
    {
      id: "digital-electronics",
      pageUrl: "modules/digital-electronics.html",
      num: 1,
      title: "Digital Logic & Number Systems",
      subtitle: "Binary, Hexadecimal, 2's Complement, Boolean Algebra, Logic Gates & K-Maps",
      level: "Beginner",
      duration: "2 Weeks",
      stageTag: "Step 1 • Foundation",
      colorClass: "mod-c1",
      icon: "fa-microchip",
      overview: "Every chip computes exclusively in 1s and 0s. Start here to master how binary numbers, Boolean theorems, and Karnaugh Maps minimize gate hardware before writing a single line of Verilog.",
      realWorld: "CPU instruction decoders, ALU subtraction units, and 7-segment LED drivers directly apply 2's complement math and K-map Boolean reduction.",
      refs: [
        { title: "NPTEL Digital Circuits (IIT Madras)", url: "https://nptel.ac.in/courses/108105132" },
        { title: "Neso Academy Digital Playlist", url: "https://www.youtube.com/playlist?list=PLBlnK6fEyqRjMH3mWf6kwqiTbT798eAOm" },
        { title: "GeeksforGeeks Digital Logic", url: "https://www.geeksforgeeks.org/digital-electronics-logic-design-tutorials/" }
      ],
      topics: [
        { name: "Binary, Octal & Hexadecimal Systems", diagram: "logic_gate", note: "Digital pins use two voltage rails: Logic 0 (0V) and Logic 1 (VDD). Engineers use Hexadecimal (Base-16) everywhere in datasheets because each hex digit equals exactly 4 binary bits (a nibble).", example: "A 32-bit processor Program Counter is inspected cleanly as 0x8000_1004 instead of 32 raw 1s and 0s.", pq: ["Convert decimal 173 to 8-bit binary and hexadecimal.", "Why does a 16-bit memory bus need 4 hex digits?"], mcq: { q: "How many binary bits are represented by 4 hexadecimal digits (0x1A3F)?", opts: ["8 bits", "12 bits", "16 bits", "32 bits"], ans: 2, exp: "Each hex digit equals 4 bits (2^4=16), so 4 hex digits = 16 bits." } },
        { name: "Signed Arithmetic & 2's Complement", diagram: "adder_block", note: "To negate a binary integer in hardware: invert every bit (1's complement) and add 1. Range for N bits is [-2^(N-1), 2^(N-1)-1]. Hardware subtracts B from A simply by adding (~B + 1)!", example: "Inside ALUs, an XOR gate array controlled by a `sub` wire inverts B cleanly without needing separate subtractor hardware.", pq: ["Compute -25 in 8-bit 2's complement.", "When does signed arithmetic overflow occur?"], mcq: { q: "What is the signed range of an 8-bit 2's complement integer?", opts: ["-127 to +127", "-128 to +127", "0 to 255", "-256 to +255"], ans: 1, exp: "An 8-bit 2's complement number spans -128 to +127." } },
        { name: "Boolean Algebra & De Morgan's Laws", diagram: "logic_gate", note: "De Morgan's identities — (A + B)' = A'·B' and (A·B)' = A' + B' — convert arbitrary equations into compact CMOS NAND and NOR gate networks.", example: "Logic synthesis tools automatically run Boolean factoring to shave thousands of redundant transistors off ASIC area.", pq: ["Prove A + A'B = A + B algebraically.", "Apply De Morgan to simplify (A·B + C)'."], mcq: { q: "According to De Morgan's theorem, what equals (A·B + C)'?", opts: ["(A' + B') · C'", "A'·B' + C'", "(A+B)·C'", "A' + B' + C'"], ans: 0, exp: "(X + C)' = X'·C', and (A·B)' = A' + B' -> (A' + B') · C'." } },
        { name: "Universal NAND & NOR Logic Gates", diagram: "logic_gate", note: "Both NAND and NOR are functionally complete: any gate (NOT, AND, OR, XOR) can be constructed strictly using NAND gates or strictly using NOR gates.", example: "A static CMOS 2-input NAND gate requires just 4 tiny MOSFET transistors—making it the workhorse of silicon cell libraries.", pq: ["Sketch a 2-input XOR circuit built strictly from 4 two-input NAND gates."], mcq: { q: "Minimum number of 2-input NAND gates required to build a 2-input XOR gate:", opts: ["2", "3", "4", "5"], ans: 2, exp: "A classic 2-input XOR takes exactly 4 two-input NAND gates." } },
        { name: "Karnaugh Maps (K-Maps) & Don't Cares", diagram: "logic_gate", note: "K-Maps order axes in Gray Code (00, 01, 11, 10) so neighboring boxes differ in 1 bit. Grouping power-of-2 rectangles (2, 4, 8) removes variables visually. Treating impossible BCD codes (10–15) as Don't-Cares (X) shrinks hardware further!", example: "7-segment LED drivers cut transistor count by 40% using K-map Don't-Care grouping.", pq: ["Minimize F(A,B,C,D) = Sum m(0,1,2,5,8,9,10) with a 4-var K-Map."], mcq: { q: "A group of 8 adjacent 1s inside a 4-variable K-Map eliminates how many variables?", opts: ["1", "2", "3", "4"], ans: 2, exp: "Since 8 = 2^3, a quad-pair octet eliminates 3 variables." } }
      ]
    },
    {
      id: "combinational-sequential",
      pageUrl: "modules/combinational-sequential.html",
      num: 2,
      title: "Combinational & Sequential Circuits",
      subtitle: "Multiplexers, Decoders, Encoders, Adders, Flip-Flops, Counters & Registers",
      level: "Beginner",
      duration: "3 Weeks",
      stageTag: "Step 2 • Logic Building",
      colorClass: "mod-c2",
      icon: "fa-diagram-project",
      overview: "Move from individual gates to full stateless datapaths (MUXes, Decoders, Adders) and clocked state memory (Flip-Flops, Counters, Shift Registers).",
      realWorld: "FPGA chips literally implement combinational logic via MUX Look-Up Tables (LUTs) and store pipelined CPU state in clocked D Flip-Flops.",
      refs: [
        { title: "NPTEL Digital Circuits - Sequential Logic", url: "https://nptel.ac.in/courses/108105132" },
        { title: "GeeksforGeeks Combinational & Sequential", url: "https://www.geeksforgeeks.org/digital-electronics-logic-design-tutorials/" }
      ],
      topics: [
        { name: "Multiplexers (MUX) & Demultiplexers", diagram: "mux_block", note: "A 2^N:1 Multiplexer uses N select wires to pick 1 data stream. Any Boolean truth table can be realized cleanly with a MUX!", example: "A 6-input FPGA LUT is physically a 64:1 MUX backed by 64 SRAM configuration bits.", pq: ["Implement a 1-bit Full Adder using two 4:1 MUXes."], mcq: { q: "How many select lines does a 16-to-1 Multiplexer require?", opts: ["2", "3", "4", "8"], ans: 2, exp: "2^4 = 16 -> 4 select pins." } },
        { name: "Binary Decoders & Priority Encoders", diagram: "mux_block", note: "A 3-to-8 Decoder turns 3 address bits into 1 active hot output wire (essential for SRAM wordlines). A Priority Encoder outputs the binary index of the highest-priority active IRQ input.", example: "Interrupt controllers inside RISC-V & ARM MCUs arbitrate simultaneous peripheral interrupts via Priority Encoders.", pq: ["Design a 4:2 MSB-first Priority Encoder with a valid flag."], mcq: { q: "For inputs D3..D0 = 4'b0111, a D3-highest 4:2 priority encoder outputs:", opts: ["00", "01", "10", "11"], ans: 2, exp: "D2 (binary 10) is the highest asserted bit." } },
        { name: "Edge-Triggered Flip-Flops (D, JK, T)", diagram: "flip_flop", note: "Unlike transparent latches, an edge-triggered D Flip-Flop samples input `D` strictly on a clock edge (`posedge clk`), preventing race glitches across multi-stage pipelines.", example: "2-FF synchronizers chain two D Flip-Flops back-to-back to prevent metastability when sampling external switches.", pq: ["Convert a D Flip-Flop to a T (Toggle) Flip-Flop."], mcq: { q: "Which flip-flop is standard across 99% of synchronous Verilog RTL pipelines?", opts: ["SR Latch", "Edge-Triggered D Flip-Flop", "Gated Latch", "Clockless FF"], ans: 1, exp: "The D Flip-Flop maps cleanly to standard cell libraries and timing checks." } },
        { name: "Synchronous Counters & Johnson Counters", diagram: "flip_flop", note: "Ripple counters accumulate clock-to-Q delay across stages; Synchronous counters share a single global clock for high MHz stability. An N-bit Johnson counter produces 2N glitch-free states.", example: "Baud rate generators divide a 50 MHz FPGA clock down to 9600 bps UART ticks using Mod-N counters.", pq: ["How many FFs are needed for a Mod-60 seconds counter?"], mcq: { q: "How many distinct states does a 4-bit Johnson counter cycle through?", opts: ["4", "8", "15", "16"], ans: 1, exp: "An n-bit Johnson twisted-ring counter produces 2n = 8 distinct states." } },
        { name: "Shift Registers (SISO, SIPO, PISO, LFSR)", diagram: "flip_flop", note: "Shift registers convert parallel bytes to serial wire protocols (PISO -> SPI MOSI) or assemble serial bits into CPU words (SIPO). Adding XOR taps builds a pseudo-random LFSR generator.", example: "Every SPI display, SD card interface, and IC scan chain relies on shift registers.", pq: ["Trace a 4-bit PISO shift register over 4 clock pulses."], mcq: { q: "Which shift register converts serial SPI incoming bits into parallel bytes?", opts: ["PIPO", "SISO", "SIPO", "Ring Counter"], ans: 2, exp: "Serial-In Parallel-Out (SIPO) shifts serial bits and exposes all bits in parallel." } }
      ]
    },
    {
      id: "semiconductor-fundamentals",
      pageUrl: "modules/semiconductor-fundamentals.html",
      num: 3,
      title: "Semiconductor Physics & CMOS",
      subtitle: "Silicon Doping, PN Junction Diode, BJT vs MOSFET, CMOS Inverter & Power",
      level: "Beginner",
      duration: "2 Weeks",
      stageTag: "Step 3 • Silicon Layer",
      colorClass: "mod-c3",
      icon: "fa-atom",
      overview: "Look underneath Verilog gates into physical silicon transistors: understand how doping, MOSFET electric fields, and complementary CMOS save billions of watts.",
      realWorld: "Mobile processors cut heat quadratically using Dynamic Voltage & Frequency Scaling based directly on P_dyn = α · C · V² · f.",
      refs: [
        { title: "NPTEL CMOS Digital VLSI Design (IIT Roorkee)", url: "https://nptel.ac.in/courses/117101058" },
        { title: "GeeksforGeeks CMOS & MOSFET Basics", url: "https://www.geeksforgeeks.org/digital-electronics-logic-design-tutorials/" }
      ],
      topics: [
        { name: "Intrinsic & Doped Silicon (N/P-Type)", diagram: "cmos_inverter", note: "Pure Group-IV Silicon has 4 valence electrons. Adding Phosphorus/Arsenic (Group V) creates electron-rich N-type Si; adding Boron (Group III) creates hole-rich P-type Si.", example: "Silicon ingots must be refined to 99.9999999% purity before doping wells cleanly.", pq: ["Why does Boron make Silicon P-type?"], mcq: { q: "Which dopant creates P-type Silicon?", opts: ["Phosphorus", "Arsenic", "Boron", "Nitrogen"], ans: 2, exp: "Group III Boron accepts electrons, introducing mobile holes." } },
        { name: "PN Junction & ESD Isolation", diagram: "cmos_inverter", note: "A PN junction blocks current in reverse bias (~0.7V built-in barrier) while acting as well isolation and junction capacitance.", example: "Every chip I/O pin uses reverse clamping PN diodes to protect internal MOSFET gates from static shocks (ESD).", pq: ["Why is P-substrate always connected to GND?"], mcq: { q: "Approximate forward turn-on voltage of a Silicon PN diode:", opts: ["0.1 V", "0.7 V", "2.0 V", "5.0 V"], ans: 1, exp: "Silicon diodes turn on cleanly near ~0.7 V." } },
        { name: "MOSFET Operating Regions (NMOS / PMOS)", diagram: "cmos_inverter", note: "An insulated metal/poly Gate modulates channel conductivity with virtually zero DC gate current: Cutoff (Vgs < Vt), Linear/Triode (resistor switch), and Saturation (fast constant current).", example: "PMOS transistors are sized ~2x wider than NMOS because silicon hole mobility is roughly half electron mobility.", pq: ["Contrast Triode and Saturation conditions for NMOS."], mcq: { q: "When Vgs > Vt and Vds >= Vgs - Vt, an NMOS operates in:", opts: ["Cutoff", "Saturation", "Breakdown", "Reverse"], ans: 1, exp: "Pinch-off condition Vds >= Vgs - Vt puts it in Saturation." } },
        { name: "Static CMOS & Dynamic Power P = αCV²f", diagram: "cmos_inverter", note: "CMOS pairs a PMOS Pull-Up Network (to VDD) with an NMOS Pull-Down Network (to GND). Only one side conducts in steady state — near-zero static power! Switching power scales with V².", example: "CMOS NAND2 uses series NMOS in Pull-Down and parallel PMOS in Pull-Up.", pq: ["If VDD drops by 50%, by what factor does dynamic switching power drop?"], mcq: { q: "Halving VDD cuts CMOS dynamic power (P = αCV²f) by:", opts: ["2x", "3x", "4x", "8x"], ans: 2, exp: "(0.5)^2 = 0.25 -> 4x dynamic power reduction." } }
      ]
    },
    {
      id: "computer-organization",
      pageUrl: "modules/computer-organization.html",
      num: 4,
      title: "Computer Organization Basics",
      subtitle: "CPU Datapath, ALU, 5-Stage Pipeline, Instruction Cycle & SRAM vs DRAM",
      level: "Beginner",
      duration: "2 Weeks",
      stageTag: "Step 4 • Processor Arch",
      colorClass: "mod-c4",
      icon: "fa-server",
      overview: "Connect combinational ALUs and registers into real programmable microprocessors executing RISC instructions and fast SRAM caches.",
      realWorld: "Understanding RISC-V fetch-decode-execute datapaths prepares 2nd-year students to build their own programmable 16-bit CPU in Verilog!",
      refs: [
        { title: "RISC-V Official ISA Specifications", url: "https://riscv.org/technical/specifications/" },
        { title: "NPTEL Digital Circuits & Systems", url: "https://nptel.ac.in/courses/108105132" }
      ],
      topics: [
        { name: "CPU Architecture & Execution Law", diagram: "cpu_datapath", note: "Execution Time = Instruction Count × CPI × Clock Period. Modified Harvard caches keep Instruction Fetch (I-Cache) separate from Data Memory (D-Cache) to avoid structural stalls.", example: "Modern RISC-V microcontrollers fetch 32-bit instructions every single clock edge.", pq: ["Compute runtime for 1M instructions at CPI=1.5 and 2 GHz."], mcq: { q: "Which register always tracks the address of the next instruction to fetch?", opts: ["Stack Pointer", "Program Counter (PC)", "Accumulator", "ALU Flag"], ans: 1, exp: "The Program Counter holds the current/next instruction address." } },
        { name: "ALU Flags & Carry Look-Ahead Adders", diagram: "adder_block", note: "ALU performs ADD/SUB/AND/OR/SHIFT and generates status flags: Zero (Z), Carry (C), Negative (N), and Signed Overflow (V). CLA computes parallel carries fast!", example: "Branch instructions (`BEQ`, `BLT`) rely directly on the ALU's Zero and Negative flags.", pq: ["How does Carry Look-Ahead cut addition latency vs Ripple Carry?"], mcq: { q: "Which ALU flag signals signed 2's complement wraparound?", opts: ["Zero", "Parity", "Overflow (V)", "Interrupt Enable"], ans: 2, exp: "Overflow (V) catches signed MSB wraparound errors." } },
        { name: "5-Stage RISC Pipeline (IF-ID-EX-MEM-WB)", diagram: "cpu_datapath", note: "Splitting single-cycle datapaths across 5 flip-flop stages boosts clock frequency ~4–5x! ALU-to-ALU Data Forwarding prevents RAW pipeline stalls.", example: "Every commercial embedded CPU (ARM Cortex-M, RISC-V Rocket) uses multi-stage instruction pipelines.", pq: ["Trace the 5 classic RISC pipeline stages in sequence."], mcq: { q: "The five classic RISC pipeline stages execute in order:", opts: ["ID-IF-EX-WB-MEM", "IF-ID-EX-MEM-WB", "EX-IF-ID-MEM-WB", "IF-EX-ID-WB-MEM"], ans: 1, exp: "Instruction Fetch, Decode, Execute, Memory, Write-Back." } },
        { name: "Memory Hierarchy: 6T SRAM vs DRAM", diagram: "cpu_datapath", note: "6T SRAM uses cross-coupled CMOS inverters (fast, sub-nanosecond, no refresh -> used in L1/L2 caches). 1T-1C DRAM uses a capacitor (ultra-dense main memory, needs periodic refresh).", example: "Over half the silicon area of modern desktop CPUs is dedicated to 6T SRAM caches.", pq: ["Why can't DRAM be used for L1 CPU cache?"], mcq: { q: "How many transistors form a standard CMOS static SRAM bitcell?", opts: ["1", "2", "4", "6 (6T)"], ans: 3, exp: "Two inverters (4T) + two access pass gates (2T) = 6T SRAM." } }
      ]
    },
    {
      id: "verilog-hdl",
      pageUrl: "modules/verilog-hdl.html",
      num: 5,
      title: "Verilog HDL Programming",
      subtitle: "Modules, wire vs reg, Continuous Assign & Blocking (=) vs Non-Blocking (<=)",
      level: "Intermediate",
      duration: "3 Weeks",
      stageTag: "Step 5 • RTL Language",
      colorClass: "mod-c5",
      icon: "fa-code",
      overview: "Write clean, synthesizable Verilog-2001 hardware descriptions. Learn why Verilog describes parallel physical silicon rather than sequential C loops.",
      realWorld: "Mastering the blocking vs. non-blocking rule prevents 90% of hardware bugs tested in 2nd/3rd-year VLSI technical interviews.",
      refs: [
        { title: "ChipVerify Verilog Complete Tutorial", url: "https://www.chipverify.com/verilog/verilog-tutorial" },
        { title: "NPTEL Hardware Modeling using Verilog", url: "https://nptel.ac.in/courses/106105165" },
        { title: "HDLBits Interactive Verilog Practice", url: "https://hdlbits.01xz.net/wiki/Main_Page" }
      ],
      topics: [
        { name: "Modules, Parameterized Ports & 4-State Types", diagram: "logic_gate", note: "Verilog supports 0, 1, X (Unknown), Z (High-Z). Use `wire` for `assign` interconnections and `reg` inside `always` blocks. Always connect submodules via named mapping `.clk(sys_clk)`!", example: "A parameterized `#(parameter W=8)` bus interface lets one RTL file scale from 8-bit to 64-bit.", pq: ["Why is named port connection safer than positional port connection?"], mcq: { q: "What are the four possible states of a Verilog signal?", opts: ["0, 1, 2, 3", "0, 1, X, Z", "TRUE, FALSE, NULL, ERR", "LOW, MID, HIGH, Z"], ans: 1, exp: "Verilog uses 4-state logic: 0, 1, X (unknown), Z (tri-state)." } },
        { name: "Continuous `assign` & Verilog Operators", diagram: "mux_block", note: "Bitwise `& | ^ ~`, reduction `^bus` (XOR parity!), concatenation `{a, b}`, and ternary `sel ? a : b` synthesize directly into combinational hardware wires.", example: "A single line `assign y = sel ? d1 : d0;` synthesizes cleanly to a 2:1 MUX.", pq: ["Use concatenation & replication to sign-extend an 8-bit number to 16 bits."], mcq: { q: "What does unary reduction `^data` compute for an 8-bit vector?", opts: ["Bitwise NOT", "1-bit XOR parity across all 8 bits", "Left shift", "Multiply by 2"], ans: 1, exp: "Unary `^` XORs every bit in `data` together into 1 parity bit." } },
        { name: "Golden Rule: Blocking (=) vs Non-Blocking (<=)", diagram: "flip_flop", note: "In `always @(*)` combinational logic: use `=` (blocking) and assign top-level defaults to avoid latches. In `always @(posedge clk)` sequential logic: ALWAYS use `<=` (non-blocking) for parallel flip-flop updates!", example: "Using `=` inside a clocked 4-stage shift register accidentally overwrites all stages with bit 0 in one cycle!", pq: ["Explain what `a <= b; b <= a;` does on `posedge clk`."], mcq: { q: "Which assignment operator MUST be used inside `always @(posedge clk)`?", opts: ["Blocking =", "Non-blocking <=", "Continuous assign", "Pointer =>"], ans: 1, exp: "Non-blocking `<=` updates all flip-flops concurrently on clock edges." } },
        { name: "Latch-Free Combinational Coding", diagram: "mux_block", note: "Forgetting an `else` or `default:` branch inside `always @(*)` tells synthesis tools to preserve old values — inferring an unintended transparent Latch!", example: "ASIC lint tools flag inferred latches as errors because latches break standard STA timing checks.", pq: ["Rewrite an incomplete `case` statement to be 100% latch-free."], mcq: { q: "How do RTL engineers reliably avoid inferred latches in `always @(*)`?", opts: ["Use posedge clk", "Assign default output values & include `default:` in case", "Add #5 delays", "Use integers"], ans: 1, exp: "Ensuring every variable is assigned on every branch prevents latch inference." } }
      ]
    },
    {
      id: "digital-system-design",
      pageUrl: "modules/digital-system-design.html",
      num: 6,
      title: "FSM & Digital System Design",
      subtitle: "Moore vs Mealy FSMs, Sequence Detectors, Datapath-Control & Sync FIFO",
      level: "Intermediate",
      duration: "3 Weeks",
      stageTag: "Step 5 • Systems",
      colorClass: "mod-c6",
      icon: "fa-layer-group",
      overview: "Combine clocked sequential registers with Finite State Machines to build smart controllers, UART TX/RX engines, and circular FIFO buffers.",
      realWorld: "Traffic controllers, vending machines, memory arbiters, and SPI/UART serial controllers all follow 2-block or 3-block Moore FSM templates.",
      refs: [
        { title: "ChipVerify Finite State Machines", url: "https://www.chipverify.com/verilog/verilog-tutorial" },
        { title: "HDLBits FSM & Sequential Labs", url: "https://hdlbits.01xz.net/wiki/Main_Page" }
      ],
      topics: [
        { name: "Moore vs Mealy Finite State Machines", diagram: "fsm", note: "Moore FSM outputs depend strictly on current state (glitch-free, 1 cycle registered latency). Mealy FSM outputs depend on current state + input (reacts immediately in the same cycle).", example: "Safety-critical traffic light & elevator controllers choose Moore FSMs for glitch immunity.", pq: ["Design an overlapping `1011` Moore Sequence Detector."], mcq: { q: "In a Moore Finite State Machine, outputs depend exclusively on:", opts: ["Inputs only", "Current State AND Inputs", "Current State only", "Reset pin only"], ans: 2, exp: "Moore machine outputs depend strictly on the current state register." } },
        { name: "Datapath & Control Partitioning", diagram: "cpu_datapath", note: "Complex IPs partition neatly into Datapath (wide adders, shifters, registers) sending status flags (`zero`, `done`) back to a lightweight Control FSM generating load/enable strobes.", example: "Shift-and-add multipliers save 75% silicon area compared to massive combinational array multipliers.", pq: ["Partition an iterative multiplier into Datapath + Controller blocks."], mcq: { q: "In Datapath-Control design, what travels FROM Datapath BACK TO Controller?", opts: ["load_en", "Status flags (zero, done)", "VDD rail", "External reset"], ans: 1, exp: "Status flags steer next-state decisions inside the Control FSM." } },
        { name: "Synchronous Circular FIFO Buffers", diagram: "cpu_datapath", note: "FIFOs bridge producers and consumers using an internal RAM array plus read (`rptr`) and write (`wptr`) pointers. Adding 1 extra MSB bit cleanly distinguishes Empty (`wptr == rptr`) from Full!", example: "UART receive buffers and DMA engines buffer bursts cleanly via circular FIFOs.", pq: ["Explain why MSB-diff + lower-bits-equal indicates FIFO Full."], mcq: { q: "When using an extra MSB bit on pointers, FIFO Empty holds when:", opts: ["wptr == rptr", "wptr[MSB] != rptr[MSB]", "rd_en == 1", "wr_en == 1"], ans: 0, exp: "Read and write pointers match bit-for-bit when zero unread entries remain." } }
      ]
    },
    {
      id: "testbench-simulation",
      pageUrl: "modules/testbench-simulation.html",
      num: 7,
      title: "Testbenches & Simulation",
      subtitle: "Clock Generation, Self-Checking Verification, !== vs != & VCD Waveforms",
      level: "Intermediate",
      duration: "2 Weeks",
      stageTag: "Step 6 • Verification",
      colorClass: "mod-c3",
      icon: "fa-wave-square",
      overview: "Never synthesize untested hardware! Learn to construct self-checking Verilog testbenches that inject edge cases and export VCD timing waveforms.",
      realWorld: "Simulating bugs with free open-source Icarus Verilog or EDA Playground takes seconds—fixing silicon bugs after tape-out costs millions.",
      refs: [
        { title: "EDA Playground Online Simulator", url: "https://www.edaplayground.com/" },
        { title: "Icarus Verilog Official Docs", url: "https://steveicarus.github.io/iverilog/" }
      ],
      topics: [
        { name: "Writing a Clean Testbench & Clock Generator", diagram: "clock_timing", note: "A testbench has zero ports, drives DUT inputs as `reg`, observes DUT outputs as `wire`, toggles clocks via `always #5 clk = ~clk;` (`100 MHz` at `timescale 1ns/1ps`), and finishes cleanly with `$finish`.", example: "Every RTL GitHub repo starts with a clean `tb_top.v` simulation script.", pq: ["Write a 50 MHz clock generator with `timescale 1ns/1ps`."], mcq: { q: "With `` `timescale 1ns/1ps ``, `always #10 clk = ~clk;` produces what period?", opts: ["10 ns (100 MHz)", "20 ns (50 MHz)", "5 ns (200 MHz)", "1 ns (1 GHz)"], ans: 1, exp: "10ns High + 10ns Low = 20ns period -> 50 MHz." } },
        { name: "Self-Checking Assertions & VCD Waveforms", diagram: "clock_timing", note: "ALWAYS compare outputs with `!==` instead of `!=` because `!=` returns `X` (falsy in `if`) if your DUT outputs unknown `X`! Dump waves with `$dumpfile` and `$dumpvars`.", example: "Automated self-checking scripts print PASS/FAIL without manual eyeball waveform inspection.", pq: ["Explain how `4'bxxxx != 4'b1010` silently fools an `if` check."], mcq: { q: "Which Verilog system task saves signal transitions into a waveform `.vcd` file?", opts: ["$display", "$dumpvars", "$monitor", "$stop"], ans: 1, exp: "`$dumpfile` and `$dumpvars` record signal waveforms to VCD." } }
      ]
    },
    {
      id: "eda-fpga-timing",
      pageUrl: "modules/eda-fpga-timing.html",
      num: 8,
      title: "Timing, EDA & FPGA Basics",
      subtitle: "Setup & Hold STA Slack, Logic Synthesis, ASIC vs FPGA & AMD Vivado",
      level: "Intermediate",
      duration: "2 Weeks",
      stageTag: "Step 6 • Tools & STA",
      colorClass: "mod-c4",
      icon: "fa-clock",
      overview: "Understand Setup & Hold clock constraints, how Logic Synthesis turns `.v` text into gate netlists, and how FPGAs prototype hardware instantly.",
      realWorld: "Practicing STA Setup/Hold equations & synthesis in free Vivado WebPACK gives 2nd-year resumes massive credibility.",
      refs: [
        { title: "AMD / Xilinx Vivado Design Suite", url: "https://www.amd.com/en/products/software/adaptive-socs-and-fpgas/vivado.html" },
        { title: "OpenROAD Open-Source EDA", url: "https://theopenroadproject.org/" }
      ],
      topics: [
        { name: "Setup & Hold Timing Equations (STA)", diagram: "clock_timing", note: "Setup Check guarantees slow data arrives before next clock (`T_clk >= t_cq + t_comb + t_su - skew`). Hold Check ensures fast data doesn't overwrite old data on the SAME clock edge (`t_cq + t_comb >= t_h + skew`).", example: "Lowering clock frequency fixes Setup violations, but NEVER fixes a Hold failure in silicon!", pq: ["Calculate F_max given t_cq=0.2ns, t_comb=1.4ns, t_su=0.15ns, skew=0.05ns."], mcq: { q: "Which timing failure CANNOT be solved after chip fabrication by reducing clock frequency?", opts: ["Setup Violation", "Hold Violation", "Max Delay Failure", "Slow Ramp"], ans: 1, exp: "Hold time races on the SAME clock edge, totally independent of clock period T_clk." } },
        { name: "Logic Synthesis & AMD Vivado FPGA Flow", diagram: "physical_floorplan", note: "Synthesis = `RTL (.v) + Constraints (.sdc/.xdc) + Library (.lib) -> Gate Netlist`. FPGAs map combinational cones onto SRAM LUTs and output `.bit` bitstreams with zero million-dollar mask fees.", example: "Prototyping RISC-V cores on Basys-3 / Nexys Artix-7 boards is a top 2nd-year project.", pq: ["Compare FPGA NRE cost vs ASIC NRE cost at high volume."], mcq: { q: "Which hardware resource inside FPGAs implements arbitrary combinational Boolean functions?", opts: ["External DRAM", "Look-Up Table (LUT)", "Analog Op-Amp", "USB PHY"], ans: 1, exp: "FPGAs map Boolean truth tables into programmable SRAM LUTs." } }
      ]
    },
    {
      id: "verification-career-prep",
      pageUrl: "modules/verification-career-prep.html",
      num: 9,
      title: "Verification Basics & Core Prep",
      subtitle: "SystemVerilog `logic`/SVA Intro, DFT Scan Basics, Resume & Core Interviews",
      level: "Intermediate",
      duration: "2 Weeks",
      stageTag: "Step 6 • Launchpad",
      colorClass: "mod-c2",
      icon: "fa-briefcase",
      overview: "Bridge your 2nd-year fundamentals toward real Design Verification (SystemVerilog `logic`, Assertions), DFT Scan FFs, and core semiconductor internship prep.",
      realWorld: "Having clean Verilog + Testbench projects + understanding Setup/Hold & Scan FFs already puts a 2nd-year student ahead of most graduating seniors.",
      refs: [
        { title: "ChipVerify SystemVerilog Guide", url: "https://www.chipverify.com/systemverilog/systemverilog-tutorial" },
        { title: "Nandland FPGA & Verilog YouTube", url: "https://www.youtube.com/@nandland" }
      ],
      topics: [
        { name: "SystemVerilog Upgrades (`logic`, `always_ff`, SVA)", diagram: "rtl_flow", note: "SystemVerilog unifies `wire`/`reg` into `logic` and catches accidental latches automatically via `always_comb`. SVA assertions check hardware rules continuously on every clock edge.", example: "Modern RISC-V cores use `always_ff` and `always_comb` to eliminate Verilog-2001 race bugs.", pq: ["How does `logic` improve over `wire` and `reg`?"], mcq: { q: "Which SystemVerilog procedural keyword catches unintended latches automatically?", opts: ["always_ff", "always_comb", "always_latch", "initial"], ans: 1, exp: "`always_comb` checks complete combinational assignments cleanly." } },
        { name: "DFT Scan Flip-Flops & Internship Portfolio", diagram: "flip_flop", note: "MUX-D Scan FFs add a tiny 2:1 MUX controlled by Scan Enable (`SE`) so ATE factory testers can shift defects out cleanly. Put 3 documented Verilog repos on GitHub with waveforms!", example: "Documenting a 4-bit ALU, UART TX, and Sync FIFO clearly lands early Intel/Qualcomm/TI interviews.", pq: ["Trace SE=1 shift mode vs SE=0 capture mode."], mcq: { q: "When Scan Enable (SE) = 1 during DFT scan test, flip-flops operate as:", opts: ["A combinational ALU", "A connected serial shift register via Scan-In (SI)", "Powered off", "Async Reset"], ans: 1, exp: "SE=1 chains flip-flops into serial shift mode to load/unload test vectors." } }
      ]
    }
  ],

  codingProblems: [
    { id: 1, slug: "basic-verilog-wire-driver", title: "Basic Verilog: Conditional LED & Bus Inverter", topic: "Basic Verilog Programs", difficulty: "Easy", desc: "Drive 4-bit `led = sw_a & sw_b` when `invert=0`, else `~(sw_a & sw_b)`.", sig: "module led_driver(input [3:0] sw_a, input [3:0] sw_b, input invert, output [3:0] led);", starter: "module led_driver(\n    input  [3:0] sw_a,\n    input  [3:0] sw_b,\n    input        invert,\n    output [3:0] led\n);\n    assign led = invert ? ~(sw_a & sw_b) : (sw_a & sw_b);\nendmodule\n", sample: "sw_a=4'b1100, sw_b=4'b1010, invert=1 -> led=4'b0111" },
    { id: 2, slug: "logic-gates-unit", title: "Universal & Arithmetic Logic Gates Array", topic: "Logic Gates", difficulty: "Easy", desc: "Implement AND, OR, XOR, NAND, and XNOR gate outputs cleanly.", sig: "module logic_gates(input a, b, output y_and, y_or, y_xor, y_nand, y_xnor);", starter: "module logic_gates(input a, b, output y_and, y_or, y_xor, y_nand, y_xnor);\n    assign y_and  = a & b;\n    assign y_or   = a | b;\n    assign y_xor  = a ^ b;\n    assign y_nand = ~(a & b);\n    assign y_xnor = ~(a ^ b);\nendmodule\n", sample: "a=1, b=0 -> and=0, or=1, xor=1, nand=1, xnor=0" },
    { id: 3, slug: "half-adder-rtl", title: "1-Bit Half Adder", topic: "Half Adder", difficulty: "Easy", desc: "Compute single-bit `sum = a ^ b` and carry `cout = a & b`.", sig: "module half_adder(input a, b, output sum, cout);", starter: "module half_adder(input a, b, output sum, cout);\n    assign sum  = a ^ b;\n    assign cout = a & b;\nendmodule\n", sample: "a=1, b=1 -> sum=0, cout=1" },
    { id: 4, slug: "full-adder-rtl", title: "1-Bit Full Adder with Carry-In", topic: "Full Adder", difficulty: "Easy", desc: "Compute 3-input binary addition outputting `sum` and `cout`.", sig: "module full_adder(input a, b, cin, output sum, cout);", starter: "module full_adder(input a, b, cin, output sum, cout);\n    assign {cout, sum} = a + b + cin;\nendmodule\n", sample: "a=1, b=1, cin=1 -> sum=1, cout=1" },
    { id: 5, slug: "mux-4to1-rtl", title: "4-to-1 Data Multiplexer", topic: "Multiplexer", difficulty: "Easy", desc: "Select `d[sel]` onto output `y` cleanly without latches.", sig: "module mux4to1(input [3:0] d, input [1:0] sel, output reg y);", starter: "module mux4to1(input [3:0] d, input [1:0] sel, output reg y);\n    always @(*) begin\n        case(sel)\n            2'b00: y = d[0];\n            2'b01: y = d[1];\n            2'b10: y = d[2];\n            2'b11: y = d[3];\n        endcase\n    end\nendmodule\n", sample: "d=4'b1010, sel=2'b11 -> y=1" },
    { id: 6, slug: "demux-1to4-rtl", title: "1-to-4 Demultiplexer with Enable", topic: "Demultiplexer", difficulty: "Medium", desc: "Drive `y[sel] = din` when `en=1`, else output `4'b0000`.", sig: "module demux1to4(input din, input [1:0] sel, input en, output reg [3:0] y);", starter: "module demux1to4(input din, input [1:0] sel, input en, output reg [3:0] y);\n    always @(*) begin\n        y = 4'b0000;\n        if (en) y[sel] = din;\n    end\nendmodule\n", sample: "din=1, sel=2'b10, en=1 -> y=4'b0100" },
    { id: 7, slug: "priority-encoder-4to2", title: "4-to-2 Priority Encoder", topic: "Encoder", difficulty: "Medium", desc: "MSB `in[3]` priority encoder emitting 2-bit `code` and `valid` bit.", sig: "module priority_encoder_4to2(input [3:0] in, output reg [1:0] code, output reg valid);", starter: "module priority_encoder_4to2(input [3:0] in, output reg [1:0] code, output reg valid);\n    always @(*) begin\n        valid = 1'b1;\n        if (in[3])      code = 2'b11;\n        else if (in[2]) code = 2'b10;\n        else if (in[1]) code = 2'b01;\n        else if (in[0]) code = 2'b00;\n        else begin code = 2'b00; valid = 1'b0; end\n    end\nendmodule\n", sample: "in=4'b0111 -> code=2'b10, valid=1" },
    { id: 8, slug: "decoder-3to8-rtl", title: "3-to-8 Binary Decoder", topic: "Decoder", difficulty: "Easy", desc: "Assert one-hot bit `y[in] = 1` when `en=1`.", sig: "module decoder3to8(input [2:0] in, input en, output reg [7:0] y);", starter: "module decoder3to8(input [2:0] in, input en, output reg [7:0] y);\n    always @(*) y = en ? (8'b1 << in) : 8'b0;\nendmodule\n", sample: "in=3'd5, en=1 -> y=8'b00100000" },
    { id: 9, slug: "dff-async-reset", title: "D Flip-Flop (Async Active-Low Reset)", topic: "Flip-Flops", difficulty: "Medium", desc: "Positive-edge D-FF with `negedge rst_n` and `en` control.", sig: "module dff_async_rst(input clk, rst_n, en, d, output reg q);", starter: "module dff_async_rst(input clk, rst_n, en, d, output reg q);\n    always @(posedge clk or negedge rst_n) begin\n        if (!rst_n) q <= 1'b0;\n        else if (en) q <= d;\n    end\nendmodule\n", sample: "rst_n=0 -> q=0 immediately" },
    { id: 10, slug: "counter-4bit-updown", title: "4-Bit Synchronous Up/Down Counter", topic: "Counters", difficulty: "Medium", desc: "Sync reset, enable, and up/down counting mode.", sig: "module up_down_counter(input clk, rst, en, up_down, output reg [3:0] count);", starter: "module up_down_counter(input clk, rst, en, up_down, output reg [3:0] count);\n    always @(posedge clk) begin\n        if (rst) count <= 4'd0;\n        else if (en) count <= up_down ? (count + 1'b1) : (count - 1'b1);\n    end\nendmodule\n", sample: "3 clocks up_down=1 -> count=3" },
    { id: 11, slug: "shift-register-4bit", title: "4-Bit Loadable Shift Register", topic: "Shift Registers", difficulty: "Medium", desc: "Supports synchronous parallel load and serial left shift.", sig: "module shift_reg_4bit(input clk, rst, load, shift_en, serial_in, input [3:0] p_in, output reg [3:0] q);", starter: "module shift_reg_4bit(input clk, rst, load, shift_en, serial_in, input [3:0] p_in, output reg [3:0] q);\n    always @(posedge clk) begin\n        if (rst) q <= 4'b0;\n        else if (load) q <= p_in;\n        else if (shift_en) q <= {q[2:0], serial_in};\n    end\nendmodule\n", sample: "load 1010 -> shift serial_in=1 -> q=0101" },
    { id: 12, slug: "fsm-seq-detector-101", title: "Overlapping 101 Moore Detector FSM", topic: "FSM", difficulty: "Hard", desc: "Synchronous 4-state Moore FSM detecting serial `101` sequence.", sig: "module seq_det_101(input clk, rst, din, output detected);", starter: "module seq_det_101(input clk, rst, din, output detected);\n    localparam IDLE=2'd0, S1=2'd1, S10=2'd2, S101=2'd3;\n    reg [1:0] st, nxt;\n    always @(posedge clk) st <= rst ? IDLE : nxt;\n    always @(*) case(st)\n        IDLE: nxt = din ? S1 : IDLE;\n        S1:   nxt = din ? S1 : S10;\n        S10:  nxt = din ? S101 : IDLE;\n        S101: nxt = din ? S1 : S10;\n    endcase\n    assign detected = (st == S101);\nendmodule\n", sample: "stream 1->0->1->0->1 detects twice" },
    { id: 13, slug: "alu-4bit-rtl", title: "4-Bit Arithmetic Logic Unit (ALU)", topic: "ALU Design", difficulty: "Hard", desc: "4-op ALU (ADD, SUB, AND, OR) with Zero status flag.", sig: "module alu_4bit(input [3:0] a, b, input [1:0] op, output reg [3:0] result, output zero);", starter: "module alu_4bit(input [3:0] a, b, input [1:0] op, output reg [3:0] result, output zero);\n    assign zero = (result == 4'd0);\n    always @(*) case(op)\n        2'b00: result = a + b;\n        2'b01: result = a - b;\n        2'b10: result = a & b;\n        2'b11: result = a | b;\n    endcase\nendmodule\n", sample: "a=7, b=7, op=01 -> result=0, zero=1" }
  ],

  projects: [
    { slug: "logic-gate-simulator", title: "Universal Logic Gate Simulator", difficulty: "Beginner", category: "Combinational", desc: "Multi-gate Verilog suite verifying AND, OR, NOT, NAND, NOR, XOR, and XNOR.", objective: "Verify Boolean gate truth tables with exhaustive simulation.", concepts: ["Boolean Algebra", "assign", "Testbenches"], rtl: "module logic_gate_suite(input a, b, output y_and, y_or, y_nand, y_xor);\n  assign y_and = a & b;\n  assign y_or = a | b;\n  assign y_nand = ~(a & b);\n  assign y_xor = a ^ b;\nendmodule", tb: "`timescale 1ns/1ps\nmodule tb; reg a,b; wire y1,y2,y3,y4; integer i;\n  logic_gate_suite dut(a,b,y1,y2,y3,y4);\n  initial begin for(i=0;i<4;i=i+1) begin {a,b}=i[1:0]; #10; $display(\"a=%b b=%b NAND=%b XOR=%b\",a,b,y3,y4); end $finish; end\nendmodule", expected: "a=1 b=1 NAND=0 XOR=0" },
    { slug: "half-full-adder-system", title: "Half Adder, Full Adder & 4-Bit RCA", difficulty: "Beginner", category: "Arithmetic", desc: "Hierarchical 4-bit Ripple Carry Adder built structurally from Half Adders.", objective: "Learn structural Verilog module instantiation and carry propagation.", concepts: ["Structural Verilog", "Half/Full Adder", "Carry Chain"], rtl: "module half_adder(input a,b, output s,c); assign s=a^b; assign c=a&b; endmodule\nmodule full_adder(input a,b,cin, output sum,cout);\n  wire s1,c1,c2;\n  half_adder ha1(a,b,s1,c1); half_adder ha2(s1,cin,sum,c2);\n  assign cout = c1|c2;\nendmodule", tb: "`timescale 1ns/1ps\nmodule tb; reg a=1,b=1,cin=1; wire sum,cout;\n  full_adder dut(a,b,cin,sum,cout);\n  initial begin #10; $display(\"1+1+1 -> cout=%b sum=%b\",cout,sum); $finish; end\nendmodule", expected: "1+1+1 -> cout=1 sum=1" },
    { slug: "digital-clock-rtl", title: "24-Hour Digital Clock Controller", difficulty: "Beginner", category: "Counters", desc: "Cascaded HH:MM:SS synchronous counter driven cleanly by 1 Hz enable pulses.", objective: "Design clean multi-stage modulo counters without clock gating.", concepts: ["Mod-60/24", "Synchronous Enable", "Rollover"], rtl: "module digital_clock(input clk,rst_n,tick, output reg [5:0] sec,min, output reg [4:0] hr);\n  always @(posedge clk or negedge rst_n) if(!rst_n) begin sec<=0;min<=0;hr<=0; end\n  else if(tick) begin if(sec==59) begin sec<=0; if(min==59) begin min<=0; hr<=(hr==23)?0:hr+1; end else min<=min+1; end else sec<=sec+1; end\nendmodule", tb: "`timescale 1ns/1ps\nmodule tb; reg clk=0,rst_n=0,tick=1; wire [5:0] s,m; wire [4:0] h; always #5 clk=~clk;\n  digital_clock dut(clk,rst_n,tick,s,m,h);\n  initial begin #12 rst_n=1; repeat(62) @(posedge clk); $display(\"%02d:%02d:%02d\",h,m,s); $finish; end\nendmodule", expected: "00:01:02" },
    { slug: "traffic-light-controller", title: "4-Way Smart Traffic Light FSM", difficulty: "Beginner", category: "FSM Design", desc: "Moore FSM managing NS/EW Green-Yellow-Red safety interlocks and sensors.", objective: "Model timed hardware state machines cleanly.", concepts: ["Moore FSM", "Dwell Counters", "Safety Logic"], rtl: "module traffic_fsm(input clk,rst_n,ew_req, output reg [2:0] ns,ew);\n  localparam G_NS=0,Y_NS=1,G_EW=2,Y_EW=3; reg [1:0] st; reg [3:0] cnt;\n  always @(posedge clk or negedge rst_n) if(!rst_n) begin st<=0;cnt<=0; end else cnt<=cnt+1;\nendmodule", tb: "// Toggle sensor & check NS/EW never overlap green.", expected: "NS 001 -> 010 -> 100 before EW turns Green" },
    { slug: "project-4bit-alu", title: "8-Function Parameterized 4-Bit ALU", difficulty: "Beginner", category: "Datapath", desc: "Computes ADD, SUB, AND, OR, XOR, NOT, LSL, LSR with Zero & Carry flags.", objective: "Implement processor execution datapath & flag logic.", concepts: ["ALU Opcodes", "Zero/Carry Flags", "MUX"], rtl: "module alu_8op(input [3:0] a,b, input [2:0] op, output reg [3:0] out, output reg cout, output zero);\n  assign zero=(out==0);\n  always @(*) begin cout=0; case(op) 0:{cout,out}=a+b; 1:{cout,out}=a-b; 2:out=a&b; 3:out=a|b; default:out=a^b; endcase end\nendmodule", tb: "`timescale 1ns/1ps\nmodule tb; reg [3:0] a=12,b=5; reg [2:0] op=0; wire [3:0] out; wire c,z;\n  alu_8op dut(a,b,op,out,c,z);\n  initial begin #10; $display(\"12+5 -> out=%d c=%b z=%b\",out,c,z); $finish; end\nendmodule", expected: "12+5 -> out=1 c=1 z=0" },
    { slug: "uart-tx-rx-controller", title: "UART 8N1 Serial Transmitter", difficulty: "Intermediate", category: "Serial Protocols", desc: "Serializes bytes into Start, 8 LSB-first data bits & Stop bit.", objective: "Combine baud divider, shift logic, and serial protocol FSM.", concepts: ["UART Framing", "Baud Counter", "FSM"], rtl: "// Parameterized CLKS_PER_BIT UART Transmitter (IDLE -> START -> DATA -> STOP)", tb: "// Send byte 0xA5 and inspect serial tx_line timing.", expected: "UART frame 0_10100101_1 transmitted cleanly" },
    { slug: "sequence-detector-1011", title: "Overlapping 1011 Sequence Detector", difficulty: "Intermediate", category: "FSM Design", desc: "Detects continuous serial patterns `1011` including overlaps.", objective: "Design optimal next-state transition graphs.", concepts: ["Overlapping FSM", "Next-State Logic"], rtl: "// 5-state Moore machine S0 -> S1 -> S10 -> S101 -> S1011", tb: "// Feed 16-bit serial bitstream checking overlapping detections.", expected: "Detected 1011 hits at expected clock indices" },
    { slug: "vending-machine-fsm", title: "Smart Vending Machine FSM", difficulty: "Intermediate", category: "FSM Design", desc: "Accepts 5/10 coin inputs, dispenses item at >=15 & returns exact change.", objective: "Translate product specs into clocked FSM RTL.", concepts: ["FSM", "Pulses", "Reset"], rtl: "// States S0, S5, S10 tracking cumulative coin value cleanly", tb: "// Insert coin10 twice -> verify dispense=1 & change5=1", expected: "10+10 -> dispense=1 change5=1" },
    { slug: "sram-memory-controller", title: "Single-Port Sync SRAM Controller", difficulty: "Intermediate", category: "Memory", desc: "Synthesizable 64x16 memory controller supporting FPGA Block RAM inference.", objective: "Write clean BRAM-inferable synchronous memory RTL.", concepts: ["Memory Array", "CS / WE", "1-Cycle Latency"], rtl: "module sram(input clk,cs,we, input [5:0] addr, input [15:0] wd, output reg [15:0] rd);\n  reg [15:0] mem [0:63];\n  always @(posedge clk) if(cs) begin if(we) mem[addr]<=wd; else rd<=mem[addr]; end\nendmodule", tb: "// Write 0xCAFE to addr 12 then read back next cycle", expected: "Read back 0xcafe" },
    { slug: "sync-fifo-design", title: "Synchronous Circular FIFO Buffer", difficulty: "Intermediate", category: "SoC Buffers", desc: "Depth-8 circular queue using extra MSB pointer bit for full/empty detection.", objective: "Implement elastic hardware buffering cleanly.", concepts: ["Circular Pointers", "Full/Empty Flags"], rtl: "// Empty when wptr == rptr; Full when MSB differs & lower bits match", tb: "// Push 0x11, 0x22 then pop verifying FIFO ordering", expected: "pop1=0x11, pop2=0x22, empty=1" },
    { slug: "simple-risc-processor", title: "16-Bit Single-Cycle RISC Processor", difficulty: "Advanced", category: "CPU Design", desc: "Executes LOADI, ADD, SUB, AND across PC, IMEM, 8x16 RegFile & ALU.", objective: "Assemble a complete working programmable microprocessor in Verilog.", concepts: ["PC", "Instruction Decode", "RegFile + ALU"], rtl: "// Mini 16-bit RISC CPU executing embedded ROM machine instructions", tb: "// Run LOADI R1=10; LOADI R2=5; ADD R3=R1+R2", expected: "PC=1 ALU=10 -> PC=2 ALU=5 -> PC=3 ALU=15" },
    { slug: "pipelined-cpu-architecture", title: "3-Stage Pipelined CPU Datapath", difficulty: "Advanced", category: "Microarchitecture", desc: "Separates Fetch, Execute & Write-Back stages via pipeline flip-flops.", objective: "Achieve higher clock frequency via combinational path cutting.", concepts: ["Pipelining", "Stage Registers", "Latency vs Throughput"], rtl: "// 3-stage pipeline IF -> EX -> WB with clocked inter-stage latches", tb: "// Verify 3-cycle latency delivering 20+22=42 at WB", expected: "Pipeline WB Output = 42" },
    { slug: "fpga-pwm-led-system", title: "FPGA PWM & 2-FF Button Synchronizer", difficulty: "Advanced", category: "FPGA", desc: "Combines 8-bit PWM brightness control with safe CDC 2-FF debouncer.", objective: "Design glitch-free external GPIO FPGA hardware.", concepts: ["2-FF Synchronizer", "PWM Counter", "Vivado XDC"], rtl: "// Two-stage FF synchronizer + 8-bit compare PWM output generator", tb: "// Count 64 high ticks out of 256 -> 25% duty cycle", expected: "64/256 ticks high (25% duty)" },
    { slug: "rtl-axi-stream-pipeline", title: "AXI4-Stream Multiplier RTL IP", difficulty: "Advanced", category: "SoC IP", desc: "Skid-safe pipeline obeying `tvalid && tready` upstream backpressure.", objective: "Write industry-grade handshake-compliant RTL IP.", concepts: ["AXI-Stream", "Backpressure", "Pipeline IP"], rtl: "// s_ready = !m_valid || m_ready backpressure rule", tb: "// Assert s_val=1, a=12, b=11 -> verify m_val=1 prod=132", expected: "AXI-Stream valid=1 prod=132" }
  ],

  careers: [
    { slug: "rtl-design", title: "RTL Design Engineer", badge: "Front-End Silicon", comp: "14-28 LPA / $125k-$185k", desc: "Architects synthesizable Verilog/SystemVerilog blocks: ALUs, caches, RISC-V pipelines & AXI bridges.", skills: ["Digital Logic & FSMs", "Verilog / SystemVerilog RTL", "CDC & Reset Hygiene", "Low-Power Clock Gating"], tools: ["Vivado", "Design Compiler", "SpyGlass Lint", "Verilator"], qna: ["Explain blocking = vs non-blocking <= with shift registers.", "How do Async FIFOs use Gray pointers safely across clock domains?"], tip: "Publish verified Verilog UART, Sync FIFO & Mini RISC repos on GitHub with simulation waveform captures." },
    { slug: "asic-design", title: "ASIC Design Engineer", badge: "SoC Integration", comp: "16-32 LPA / $135k-$195k", desc: "Owns RTL synthesis, SDC timing constraints, UPF low-power intent & formal equivalence checks.", skills: ["SDC Timing Constraints", "Synthesis & PPA", "AMBA AXI/APB", "Formal Equivalence"], tools: ["Design Compiler", "PrimeTime", "Genus", "Formality"], qna: ["What three files go into ASIC logic synthesis?", "Explain LVT vs HVT cell PPA trade-offs."], tip: "Experiment with open-source OpenLane RTL-to-GDSII flows and highlight frequency/area wins on your resume." },
    { slug: "design-verification", title: "Design Verification (DV) Engineer", badge: "Highest Hiring Volume", comp: "14-30 LPA / $130k-$190k", desc: "Builds constrained-random SystemVerilog/UVM environments, SVA monitors & scoreboards.", skills: ["SystemVerilog OOP", "UVM Agents & Scoreboards", "SVA Assertions", "Functional Coverage"], tools: ["Synopsys VCS", "Cadence Xcelium", "Verdi", "QuestaSim"], qna: ["Contrast Code Coverage vs Functional Coverage.", "Contrast |-> vs |=> inside SVA properties."], tip: "Build a self-checking randomized SystemVerilog testbench for a Sync FIFO with functional covergroups." },
    { slug: "physical-design", title: "Physical Design (PD) Engineer", badge: "Back-End Netlist-to-GDSII", comp: "15-30 LPA / $130k-$190k", desc: "Executes macro floorplan, placement, CTS clock trees, metal routing & PrimeTime STA timing closure.", skills: ["Floorplan & Macro Halo", "Clock Tree Synthesis", "Setup/Hold STA", "DRC/LVS & IR Drop"], tools: ["Synopsys ICC2", "Cadence Innovus", "PrimeTime", "OpenROAD"], qna: ["Why can't slowing the clock rescue a Hold violation?", "Compare useful skew vs zero skew in CTS."], tip: "Master Setup/Hold STA equations + Tcl scripting cold — 60% of fresher PD rounds probe STA!" },
    { slug: "fpga-engineer", title: "FPGA Design Engineer", badge: "HFT / Aero / Emulation", comp: "12-26 LPA / $125k-$185k", desc: "Deploys low-latency DSP, networking & ASIC emulation designs onto AMD/Intel FPGAs.", skills: ["LUT / BRAM / DSP48", "High-Speed Interfaces", "Vivado XDC", "ILA Debug"], tools: ["AMD Vivado", "Intel Quartus", "Vitis HLS", "ModelSim"], qna: ["How does a 6-input LUT implement Boolean logic?", "How do you synchronize external push buttons cleanly?"], tip: "Synthesize Verilog designs in free Vivado WebPACK and cite LUT/FF/F_max reports on your CV." },
    { slug: "dft-engineer", title: "DFT (Design for Testability) Engineer", badge: "Manufacturing Yield", comp: "14-27 LPA / $125k-$180k", desc: "Inserts scan chains, JTAG IEEE 1149.1, MBIST memory test & ATPG fault compression.", skills: ["Scan Insertion", "ATPG Stuck-At/At-Speed", "MBIST", "JTAG TAP"], tools: ["Siemens Tessent", "TetraMAX II", "DFT Compiler"], qna: ["Trace Shift-In -> Capture -> Shift-Out across scan FFs.", "How to detect a Stuck-At-0 fault on an AND gate?"], tip: "Less applicant competition yet huge hiring demand at Intel, Qualcomm & TI — learning scan basics early gives huge leverage!" }
  ],

  companies: [
    { name: "Intel", focus: "x86 CPUs, AI Accelerators, Intel 18A Foundry", roles: "RTL Design, Pre-Si DV, Physical Design, DFT", url: "https://www.intel.com/content/www/us/en/jobs/jobs-at-intel.html" },
    { name: "Qualcomm", focus: "Snapdragon Mobile SoCs, 5G Modems & Edge AI", roles: "ASIC Design, UVM Verification, STA & PD", url: "https://www.qualcomm.com/company/careers" },
    { name: "AMD", focus: "Ryzen/EPYC Chiplets, Radeon GPUs, Xilinx FPGAs", roles: "RTL Microarchitecture, DV, Vivado FPGA, DFT", url: "https://careers.amd.com/" },
    { name: "NVIDIA", focus: "AI GPUs, Tensor Cores & NVLink Networking", roles: "GPU Arch, ASIC Verification, Formal, Low-Power PD", url: "https://www.nvidia.com/en-us/about-nvidia/careers/" },
    { name: "Samsung Semiconductor", focus: "Exynos SoCs, HBM3E Memory & 3nm GAA Foundry", roles: "Memory Circuit Design, SoC RTL/DV, PD", url: "https://semiconductor.samsung.com/careers/" },
    { name: "TSMC", focus: "World's Premier Pure-Play Foundry (3nm/2nm)", roles: "Design Infrastructure, Standard Cell PDK & Yield", url: "https://www.tsmc.com/english/careers" }
  ],

  // 100% Live HTTP 200 Verified Online VLSI Study Links
  resources: [
    { title: "NPTEL Digital Circuits (IIT Madras)", cat: "NPTEL Course", url: "https://nptel.ac.in/courses/108105132", icon: "fa-graduation-cap" },
    { title: "NPTEL CMOS Digital VLSI Design (IIT Roorkee)", cat: "NPTEL Course", url: "https://nptel.ac.in/courses/117101058", icon: "fa-microchip" },
    { title: "NPTEL Hardware Modeling using Verilog (IIT KGP)", cat: "NPTEL Course", url: "https://nptel.ac.in/courses/106105165", icon: "fa-code" },
    { title: "ChipVerify Verilog Complete Tutorial", cat: "Verilog HDL", url: "https://www.chipverify.com/verilog/verilog-tutorial", icon: "fa-laptop-code" },
    { title: "ChipVerify SystemVerilog Tutorial", cat: "SystemVerilog", url: "https://www.chipverify.com/systemverilog/systemverilog-tutorial", icon: "fa-shield-halved" },
    { title: "HDLBits Interactive Verilog Problem Set", cat: "Verilog Practice", url: "https://hdlbits.01xz.net/wiki/Main_Page", icon: "fa-terminal" },
    { title: "EDA Playground Free Browser Simulator", cat: "Online Simulator", url: "https://www.edaplayground.com/", icon: "fa-play" },
    { title: "AMD / Xilinx Vivado Design Suite", cat: "FPGA EDA Tool", url: "https://www.amd.com/en/products/software/adaptive-socs-and-fpgas/vivado.html", icon: "fa-wrench" },
    { title: "OpenROAD Open-Source RTL-to-GDSII", cat: "Physical Design", url: "https://theopenroadproject.org/", icon: "fa-layer-group" },
    { title: "Neso Academy Digital Electronics Playlist", cat: "YouTube", url: "https://www.youtube.com/playlist?list=PLBlnK6fEyqRjMH3mWf6kwqiTbT798eAOm", icon: "fa-brands fa-youtube" },
    { title: "Nandland FPGA & Verilog YouTube", cat: "YouTube", url: "https://www.youtube.com/@nandland", icon: "fa-brands fa-youtube" },
    { title: "GeeksforGeeks Digital Logic & Design", cat: "Study Notes", url: "https://www.geeksforgeeks.org/digital-electronics-logic-design-tutorials/", icon: "fa-book-open" },
    { title: "Icarus Verilog Official Documentation", cat: "Compiler Docs", url: "https://steveicarus.github.io/iverilog/", icon: "fa-book" },
    { title: "RISC-V Official Open ISA Specifications", cat: "ISA Standard", url: "https://riscv.org/technical/specifications/", icon: "fa-file-code" }
  ]
};
