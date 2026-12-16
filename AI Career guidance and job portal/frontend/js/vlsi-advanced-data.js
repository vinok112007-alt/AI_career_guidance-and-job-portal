/**
 * ============================================================================
 * VLSI & CHIP DESIGN — 3RD & 4TH YEAR ADVANCED CURRICULUM, PRACTICE MATRIX,
 * PROJECTS, INTERNSHIPS, COMPANY REFERRALS & VERIFIED RESOURCES
 * ============================================================================
 */
window.VLSI_ADV_DATA = {
  modules3rd: [
    {
      id: "vlsi3-dsd",
      number: "01",
      title: "Advanced Digital System Design",
      level: "Intermediate",
      duration: "3 Weeks · RTL Arch",
      topicsLine: "Advanced Combinational Logic, Sequential Optimization, Pipeline Architecture, FSM Optimization, Arithmetic (ALU/Adder/Multiplier), Low Power",
      subtitle: "Pipelining · Carry-Lookahead/Booth Arithmetic · FSM Minimization · Clock Gating",
      heroDescription: "Engineer high-frequency synchronous hardware: carry-lookahead adders, pipelined Booth multipliers, Mealy/Moore state minimization, glitch-free logic, and RTL clock-gating power reduction.",
      concepts: [
        "Advanced Combinational & Arithmetic Circuits: Carry-Lookahead Adders (CLA), Carry-Save Adders, Wallace-Tree & Radix-4 Booth Multipliers, Priority Arbiters",
        "Sequential Circuit Optimization & Pipelining: Retiming registers across long combinational stages to boost Fmax while keeping throughput 1 op/cycle",
        "FSM Design Optimization: Binary vs One-Hot encoding (FPGA LUTs vs ASIC FFs), Implication Table state reduction & safe default recovery states",
        "Low-Power Digital Design: Integrated Clock Gating (ICG), operand isolation, glitch suppression & dynamic P = alpha * C * V^2 * f budgeting"
      ],
      labBrief: "Design a 3-stage pipelined 8-bit MAC (Multiply-Accumulate) datapath comparing area vs Fmax gain against single-cycle non-pipelined combinational execution.",
      quiz: {
        prompt: "Which FSM state encoding style typically yields fastest critical-path decode speed on LUT-rich FPGAs by avoiding multi-bit comparator trees?",
        options: ["One-Hot Encoding", "Binary Minimal Encoding", "Gray Code only", "Random Parity Encoding"],
        answer: 0,
        explanation: "One-Hot assigns 1 flip-flop per state so next-state logic checks a single state bit, cutting combinational fan-in depth."
      },
      sources: [
        { label: "ChipVerify Digital & Verilog Fundamentals", url: "https://www.chipverify.com/verilog/verilog-tutorial" },
        { label: "HDLBits Digital Logic & FSM Labs", url: "https://hdlbits.01xz.net/" },
        { label: "NPTEL Digital IC Design Lectures", url: "https://archive.nptel.ac.in/" },
        { label: "Pipelined ALU & Booth Multiplier Guides", url: "https://www.youtube.com/results?search_query=VLSI+pipelining+Booth+multiplier+FSM+optimization+low+power" }
      ]
    },
    {
      id: "vlsi3-verilog",
      number: "02",
      title: "Advanced Verilog HDL",
      level: "Intermediate",
      duration: "3 Weeks · IEEE 1364",
      topicsLine: "Verilog Coding Standards, Behavioral/Structural Modeling, RTL Design, Parameterized Modules, FIFO & Memory Design, Synthesizable vs Non-Synthesizable",
      subtitle: "Synthesizable RTL · Parameterized Generate Blocks · Synchronous FIFOs · RAM/ROM",
      heroDescription: "Write clean, lint-free, ASIC/FPGA-synthesizable Verilog RTL using parameterized `generate` blocks, synchronous dual-port memories, circular FIFOs, and strict blocking/non-blocking discipline.",
      concepts: [
        "Coding Standards & Synthesizable Discipline: Always use non-blocking (<=) in `always @(posedge clk)` and blocking (=) in `always @(*)`; never infer accidental latches",
        "Behavioral vs Structural Hierarchy: Modular datapath-controller splitting with clean `localparam`, `#(parameter WIDTH=8)`, and `genvar` generate loops",
        "FIFO & Memory Design: Synchronous Circular FIFO (`full`/`empty` pointer wrap bit), inferred Dual-Port Block RAM templates & initialized ROM LUTs",
        "Synthesizable vs Non-Synthesizable Constructs: `#10` delays, `initial` testbench blocks, `===` case-equality, `fork/join` and `while` loops for testbench only"
      ],
      labBrief: "Implement a parameterized Synchronous FIFO (`WIDTH=16, DEPTH=8`) with exact full/empty wrap-bit logic and self-checking burst wraparound testbench.",
      quiz: {
        prompt: "What hardware hazard happens when a combinational `always @(*)` block omits a `default:` branch in a `case` statement?",
        options: ["Synthesis tools infer an unwanted level-sensitive Latch holding the previous value", "Clock frequency doubles cleanly", "FFs convert into Block RAM", "Simulator forces X-propagation exit"],
        answer: 0,
        explanation: "Every variable assigned in combinational blocks must receive a defined value along every execution path to prevent unintended latches."
      },
      sources: [
        { label: "ChipVerify Advanced Verilog Tutorial", url: "https://www.chipverify.com/verilog/verilog-tutorial" },
        { label: "ASICWorld Verilog Reference", url: "https://www.asic-world.com/verilog/veritut.html" },
        { label: "Sunburst Design: Nonblocking vs Blocking", url: "http://www.sunburst-design.com/papers/CummingsSNUG2000SJ_NBA.pdf" },
        { label: "Parameterized Verilog FIFO Tutorials", url: "https://www.youtube.com/results?search_query=Verilog+synchronous+FIFO+parameterized+RTL+synthesizable" }
      ]
    },
    {
      id: "vlsi3-sv",
      number: "03",
      title: "SystemVerilog Programming",
      level: "Intermediate",
      duration: "3 Weeks · IEEE 1800",
      topicsLine: "SystemVerilog Fundamentals, Data Types & Arrays, Interfaces & Packages, Tasks & Functions, OOP Basics, SystemVerilog Assertions (SVA)",
      subtitle: "logic / always_ff / enum · Interfaces & Modports · Classes · Concurrent SVA",
      heroDescription: "Upgrade from Verilog-2001 to SystemVerilog RTL and HVL: explicit `always_ff`/`always_comb`, packed structs, queues/associative arrays, modular `interface/modport`, OOP packets, and SVA assertions.",
      concepts: [
        "RTL Enhancements & Types: 4-state `logic`, 2-state `bit/int`, `enum` FSMs, `typedef struct packed`, Dynamic Arrays, Queues (`[$]`) & Associative Arrays",
        "Interfaces & Packages: Bundling valid/ready bus wires with `modport` direction contracts and shared `package` types across RTL and TB",
        "Tasks, Functions & OOP Verification Basics: Automatic lifetimes, `ref` arguments, Transaction Classes, constructors & inheritance",
        "SystemVerilog Assertions (SVA): Immediate checks vs Concurrent `property` implications (`|->` same cycle, `|=>` next cycle, `$rose`, `$past`)"
      ],
      labBrief: "Refactor a multi-wire APB/Valid-Ready interface into a SystemVerilog `interface` with `modport dut` / `modport tb` plus a concurrent SVA checking handshake stability.",
      quiz: {
        prompt: "In SystemVerilog SVA, what is the key timing difference between overlapping (`|->`) and non-overlapping (`|=>`) implication?",
        options: ["`|->` evaluates the consequent starting in the SAME clock cycle; `|=>` starts on the NEXT clock cycle", "`|=>` ignores clocks completely", "`|->` only runs in Python", "Both require negative clock edges"],
        answer: 0,
        explanation: "Non-overlapping `a |=> b` is shorthand for `a |-> ##1 b`."
      },
      sources: [
        { label: "ChipVerify SystemVerilog Tutorials", url: "https://www.chipverify.com/systemverilog/systemverilog-tutorial" },
        { label: "EDA Playground Live SV Simulator", url: "https://www.edaplayground.com/" },
        { label: "Verification Guide: SVA Assertions", url: "https://verificationguide.com/systemverilog/systemverilog-assertions/" },
        { label: "SystemVerilog OOP & SVA Course", url: "https://www.youtube.com/results?search_query=SystemVerilog+data+types+interfaces+OOP+assertions+tutorial" }
      ]
    },
    {
      id: "vlsi3-verif",
      number: "04",
      title: "Functional Verification",
      level: "Intermediate",
      duration: "3 Weeks · Coverage & TB",
      topicsLine: "Verification Methodology, Testbench Development, Directed & Random Testing, Functional Coverage, Code Coverage, Assertion-Based Verification, Waveform Debugging",
      subtitle: "Layered Testbenches · Constrained Random · Functional & Code Coverage · Debugging",
      heroDescription: "Verify silicon bug-free before tapeout using layered Stimulus/Driver/Monitor/Scoreboard testbenches, constrained-random testing, code vs functional coverage closure, and VCD waveform debugging.",
      concepts: [
        "Layered Testbench Architecture: Generator -> Driver -> DUT Interface -> Monitor -> Golden Reference Scoreboard",
        "Directed vs Constrained Random Testing: Catching corner-case FIFO boundary and protocol backpressure bugs humans miss manually",
        "Coverage Metrics: Code Coverage (Line, Branch, Toggle, FSM) vs Functional Coverage (`covergroup`, `coverpoint`, `cross`)",
        "Assertion-Based Verification & Waveform Debug: Pinpointing off-by-one cycles, X-propagation & reset race failures in GTKWave / Verdi"
      ],
      labBrief: "Build a self-checking layered SystemVerilog testbench for a Synchronous FIFO tracking `covergroup` bins across empty, mid-fill, full, and simultaneous R/W cross cases.",
      quiz: {
        prompt: "If a DUT achieves 100% Line & Toggle Code Coverage yet misses checking what happens when FIFO Read and Write occur simultaneously while Full, which metric exposes the gap?",
        options: ["Functional Coverage (cross coverpoints in a `covergroup`)", "Gate-count report", "DRC LVS check", "Netlist area optimization"],
        answer: 0,
        explanation: "Code coverage tracks which lines executed, not whether all spec-required feature combinations (`cross` bins) were tested."
      },
      sources: [
        { label: "ChipVerify Functional Verification", url: "https://www.chipverify.com/verification/verification-tutorial" },
        { label: "Verification Academy Learning Paths", url: "https://verificationacademy.com/" },
        { label: "GTKWave Open-Source Waveform Viewer", url: "https://gtkwave.sourceforge.net/" },
        { label: "Functional Coverage & Scoreboard Lab", url: "https://www.youtube.com/results?search_query=functional+verification+testbench+coverage+scoreboard+SystemVerilog" }
      ]
    },
    {
      id: "vlsi3-sta",
      number: "05",
      title: "Static Timing Analysis (STA)",
      level: "Advanced",
      duration: "3 Weeks · Timing Closure",
      topicsLine: "Setup & Hold Analysis, Clock Skew & Latency, Timing Constraints (SDC), Critical Path Analysis, Timing Reports, Timing Closure Basics",
      subtitle: "Setup/Hold Equations · Clock Skew & Uncertainty · SDC Constraints · OpenSTA Reports",
      heroDescription: "Guarantee every flip-flop captures data deterministically across PVT corners by mastering Setup/Hold equations, useful clock skew, SDC constraint authoring, critical path breakdown, and timing reports.",
      concepts: [
        "Setup & Hold Equations: Setup (`Tclk + Tskew >= Tcq + Tcomb + Tsetup`) vs Hold (`Tcq + Tcomb >= Thold + Tskew`) — notice Hold is frequency independent!",
        "Clock Path Mechanics: Source Latency, Network Latency, Clock Skew (`Tcap - Tlaunch`), Jitter & On-Chip Variation (OCV) Uncertainty",
        "Synopsys Design Constraints (SDC): `create_clock`, `create_generated_clock`, `set_input_delay`, `set_output_delay`, `set_false_path`, `set_multicycle_path`",
        "Reading Timing Reports: Launch Flop -> Combinational Cloud -> Capture Flop -> Required Time vs Arrival Time -> Slack (WNS & TNS)"
      ],
      labBrief: "Write a complete `.sdc` file for a 200 MHz synchronous UART+FIFO block including generated divided clocks and false-path async reset constraints, and evaluate OpenSTA slack.",
      quiz: {
        prompt: "Which timing violation CANNOT be fixed simply by lowering the system clock frequency (increasing T_clk)?",
        options: ["Hold Violation (same-edge check independent of T_clk)", "Setup Violation", "Dynamic Power density", "Flash read cycle"],
        answer: 0,
        explanation: "Hold checks compare data arrival against the SAME launching/capturing clock edge, making them independent of clock period."
      },
      sources: [
        { label: "OpenSTA Open-Source Timing Docs", url: "https://github.com/The-OpenROAD-Project/OpenSTA" },
        { label: "ChipVerify Static Timing Analysis", url: "https://www.chipverify.com/sta/static-timing-analysis" },
        { label: "ASICWorld Timing & SDC Guide", url: "https://www.asic-world.com/digital/timing.html" },
        { label: "STA Setup Hold & SDC Constraints", url: "https://www.youtube.com/results?search_query=VLSI+static+timing+analysis+setup+hold+clock+skew+SDC" }
      ]
    },
    {
      id: "vlsi3-synth",
      number: "06",
      title: "Logic Synthesis and Optimization",
      level: "Intermediate",
      duration: "2 Weeks · RTL to Gates",
      topicsLine: "RTL to Gate Conversion, Logic Synthesis Fundamentals, Technology Mapping, Area Optimization, Power Optimization, Gate-Level Netlist Analysis",
      subtitle: "Yosys / Design Compiler · Liberty .lib Mapping · PPA Trade-Offs · Gate Netlist",
      heroDescription: "Transform abstract behavioral Verilog into optimized standard-cell gate-level netlists mapped to `.lib` Liberty timing libraries while balancing Power, Performance, and Area (PPA).",
      concepts: [
        "Synthesis Pipeline: Elaboration -> Generic GTECH Boolean Optimization -> Target Technology Library (`.lib`) Cell Mapping",
        "Liberty Standard Cell Files (`.lib`): Timing arcs, input pin capacitance, output transition slew & NLDM lookup tables",
        "PPA Optimization Controls: Resource sharing, sub-expression elimination, buffer insertion, multi-Vt (`LVT`/`SVT`/`HVT`) cell swaps & clock gating",
        "Post-Synthesis Checks: Equivalent checking (RTL vs Netlist LEC), unmapped cells, latch warnings & pre-layout fanout estimation"
      ],
      labBrief: "Synthesize a 32-bit Pipelined ALU through Yosys (`read_verilog; synth; abc; stat`) targeting Sky130 standard cells and inspect gate count and critical-path depth.",
      quiz: {
        prompt: "Why do synthesis tools swap non-critical paths to High-Vt (`HVT`) standard cells during optimization?",
        options: ["HVT transistors drastically reduce static leakage power at the cost of slower switching delay", "HVT doubles maximum clock speed", "HVT replaces SRAM memory", "HVT removes all DRC rules"],
        answer: 0,
        explanation: "Higher threshold voltage exponentially drops subthreshold leakage current on paths with positive timing slack."
      },
      sources: [
        { label: "Yosys Open Synthesis Suite Docs", url: "https://yosyshq.readthedocs.io/" },
        { label: "SkyWater Sky130 PDK Documentation", url: "https://skywater-pdk.readthedocs.io/" },
        { label: "ChipVerify ASIC Synthesis Flow", url: "https://www.chipverify.com/asic/asic-design-flow" },
        { label: "Logic Synthesis & Liberty File Tutorials", url: "https://www.youtube.com/results?search_query=VLSI+logic+synthesis+Yosys+Liberty+PPA+optimization" }
      ]
    },
    {
      id: "vlsi3-pd",
      number: "07",
      title: "Physical Design Fundamentals",
      level: "Advanced",
      duration: "3 Weeks · Netlist to GDSII",
      topicsLine: "Floorplanning, Power Planning, Placement, Clock Tree Synthesis (CTS), Routing, Design Rule Checks (DRC), Layout Versus Schematic (LVS)",
      subtitle: "PnR Flow · Floorplan & PDN · Global/Detail Placement · H-Tree CTS · DRC/LVS",
      heroDescription: "Execute the RTL-to-GDSII physical implementation flow: floorplan aspect ratios & macro halos, VDD/VSS power rings, timing-driven cell placement, low-skew CTS, detailed routing, and DRC/LVS clean signoff.",
      concepts: [
        "Floorplanning & Power Planning: Die/Core area sizing, I/O pin placement, SRAM macro blockages/halos, VDD/VSS power rings & vertical M4/M5 power straps",
        "Placement Stage: Global coarse placement -> Legalization into standard cell rows -> HFNS buffering & setup pre-CTS optimization",
        "Clock Tree Synthesis (CTS): Building balanced H-tree/clock-mesh buffers minimizing global skew, latency, and post-CTS hold violations",
        "Routing & Physical Verification: Global -> Track Assignment -> Detailed Routing (metal tracks/vias) -> Magic/Calibre DRC (spacing/width) & Netgen LVS (layout == schematic)"
      ],
      labBrief: "Run an OpenLane RTL-to-GDSII flow on a small ALU/UART module targeting Sky130nm and inspect floorplan density, CTS clock skew, and zero DRC/LVS reports.",
      quiz: {
        prompt: "What does LVS (Layout Versus Schematic) verify before sending a chip layout GDSII to a foundry?",
        options: ["Electrical connectivity & device parameters extracted from physical GDSII polygons match the synthesized gate-level netlist 100%", "Setup timing at 125C corner", "RISC-V instruction accuracy", "UVM code coverage percentage"],
        answer: 0,
        explanation: "LVS catches wiring opens, unintended shorts, and swapped device connections between layout geometry and schematic netlist."
      },
      sources: [
        { label: "OpenLane Open-Source RTL-to-GDSII", url: "https://openlane.readthedocs.io/" },
        { label: "OpenROAD Physical Design Engine", url: "https://openroad.readthedocs.io/" },
        { label: "ChipVerify Physical Design Guide", url: "https://www.chipverify.com/physical-design/physical-design-flow" },
        { label: "VLSI Physical Design PnR CTS DRC LVS", url: "https://www.youtube.com/results?search_query=VLSI+physical+design+floorplan+placement+CTS+routing+DRC+LVS" }
      ]
    },
    {
      id: "vlsi3-eda",
      number: "08",
      title: "VLSI EDA Tools",
      level: "Intermediate",
      duration: "2 Weeks · Industry Tooling",
      topicsLine: "Linux for VLSI Engineers, Cadence Tools, Synopsys Tools, Open-Source EDA Tools, Simulation & Waveform Analysis, Git Version Control",
      subtitle: "Linux Shell / TCL Scripting · Cadence/Synopsys Flows · Icarus/Verilator/OpenLane · Git",
      heroDescription: "Work comfortably inside production UNIX/Linux EDA compute farms using TCL scripting, Makefile/Git workflows, Icarus Verilog/Verilator/GTKWave open tools, and commercial Cadence/Synopsys flows.",
      concepts: [
        "Linux & Scripting for VLSI: Bash, `grep/awk/sed` timing report parsing, TCL tool automation loops (`foreach_in_collection`), SSH/LSF batch job submission",
        "Commercial EDA Tool Ecosystems: Cadence (`Xcelium`, `Genus`, `Innovus`, `Tempus`, `Virtuoso`) vs Synopsys (`VCS`, `Design Compiler`, `ICC2`, `PrimeTime`)",
        "Open-Source Silicon Stack: Icarus Verilog (`iverilog`), Verilator C++ cycle-accurate sims, GTKWave `.vcd`/`.fst`, Yosys, OpenSTA & OpenLane",
        "Git & Regression Discipline: Branching clean RTL releases, ignoring multi-GB `.vcd`/`simv` build artifacts via `.gitignore` & automated regression scripts"
      ],
      labBrief: "Write a Bash/TCL script automating `iverilog` + `vvp` regression across 3 RTL modules, parsing PASS/FAIL log markers and launching GTKWave only on failure.",
      quiz: {
        prompt: "Which scripting language serves as the universal command backbone across Cadence Genus/Innovus, Synopsys Design Compiler/PrimeTime, and Vivado?",
        options: ["Tcl (Tool Command Language)", "HTML5", "SQL", "PHP"],
        answer: 0,
        explanation: "Every major commercial and open-source ASIC/FPGA EDA console runs embedded Tcl interpreters for constraints, hooks, and report parsing."
      },
      sources: [
        { label: "Verilator Fast Open Simulator Docs", url: "https://verilator.org/guide/latest/" },
        { label: "TCL Tutorial for EDA Engineers", url: "https://www.tcl-lang.org/man/tcl8.6/tutorial/tcltutorial.html" },
        { label: "Pro Git Version Control Book", url: "https://git-scm.com/book/en/v2" },
        { label: "Linux, Cadence, Synopsys & OpenLane Tools", url: "https://www.youtube.com/results?search_query=Linux+Tcl+Cadence+Synopsys+OpenLane+VLSI+EDA+tools" }
      ]
    }
  ],

  modules4th: [
    {
      id: "vlsi4-rtl",
      number: "01",
      title: "Advanced RTL Architecture",
      level: "Advanced",
      duration: "3 Weeks · Microarch",
      topicsLine: "Advanced RTL Microarchitecture, Pipelined Processor Design, RISC-V Architecture, Cache & Memory Controller Design, High-Speed Interfaces, Low Power RTL, RTL Optimization",
      subtitle: "5-Stage RISC-V RV32I · Forwarding & Hazards · Cache Controller · AXI4 / High-Speed Links",
      heroDescription: "Architect real processor & SoC RTL: 5-stage pipelined RISC-V RV32I cores with forwarding and stall hazard units, set-associative caches, AXI4/DDR memory controllers, and UPF low-power RTL.",
      concepts: [
        "Pipelined RISC-V Microarchitecture (IF -> ID -> EX -> MEM -> WB): Data hazard forwarding (EX-EX / MEM-EX), load-use 1-cycle interlock & branch flush prediction",
        "Cache & Memory Controllers: Direct-mapped vs 2-way Set-Associative Cache FSM (`IDLE->COMPARE->WRITEBACK->ALLOCATE`), AXI4 read/write burst channels",
        "High-Speed Digital Interfaces: AMBA AXI4 / APB protocol separation, SerDes elastic FIFOs & pipelined valid-ready skid buffers closing high Fmax",
        "Low-Power RTL & Coding Optimization: Clock gating enable conditions, multi-power-domain isolation (UPF/CPF concepts), memory banking & pipeline balancing"
      ],
      labBrief: "Design and verify the 5-stage RISC-V Forwarding Unit & Load-Use Hazard Stall Detector handling RAW register hazards without corrupting `x0`.",
      quiz: {
        prompt: "In a 5-stage pipelined RISC-V processor, why MUST forwarding muxes explicitly ignore dependencies targeting destination register `x0`?",
        options: ["Register x0 is hardwired to constant 0 in RISC-V; forwarding a non-zero ALU result destined for x0 would corrupt following instructions", "x0 stores the PC counter", "x0 only handles interrupts", "x0 is reserved for floating point only"],
        answer: 0,
        explanation: "Always check `(rd != 5'd0)` inside EX/MEM forwarding logic so writes targeting `x0` never forward non-zero data."
      },
      sources: [
        { label: "RISC-V Official ISA Specifications", url: "https://riscv.org/technical/specifications/" },
        { label: "ARM AMBA AXI4 Protocol Specs", url: "https://developer.arm.com/documentation/ihi0022/latest/" },
        { label: "ZipCPU Pipelining & AXI Articles", url: "https://zipcpu.com/" },
        { label: "RISC-V Pipelined Microarchitecture Talks", url: "https://www.youtube.com/results?search_query=RISC-V+5-stage+pipeline+hazard+forwarding+AXI4+cache+controller" }
      ]
    },
    {
      id: "vlsi4-uvm",
      number: "02",
      title: "Advanced SystemVerilog and UVM",
      level: "Advanced",
      duration: "4 Weeks · Industry UVM",
      topicsLine: "Advanced SystemVerilog, UVM Architecture, UVM Testbench Development, UVM Components & Phases, Sequences & Sequencers, Drivers & Monitors, Scoreboards, Functional Coverage Closure",
      subtitle: "UVM Factory · Phased Lifecycle · Sequences/Sequencers · TLM Scoreboards · Coverage",
      heroDescription: "Master Universal Verification Methodology (UVM 1.2 / IEEE 1800.2): factory overrides, `build/connect/run` phases, sequence-driver handshakes, passive monitors, TLM FIFOs, and scoreboards.",
      concepts: [
        "UVM Architecture & Factory Pattern: `uvm_object` vs `uvm_component`, `uvm_config_db`, factory type overrides (`set_type_override`) & phasing (`build_phase` top-down -> `run_phase` parallel)",
        "Sequence -> Sequencer -> Driver Loop: Generating constrained-random `uvm_sequence_item` traffic, `seq_item_port.get_next_item()` & virtual sequences across agents",
        "Monitors, TLM Analysis Ports & Scoreboards: Non-intrusive protocol sampling broadcasting transactions via `uvm_analysis_port` into golden reference checking scoreboards",
        "Functional Coverage Closure: Cross-coverage bins inside `uvm_subscriber` collectors driving regression seed closure cleanly to 100%"
      ],
      labBrief: "Architect a reusable UVM Agent (`sequencer + driver + monitor`) paired with a `uvm_scoreboard` subscriber verifying burst AXI/FIFO transactions via EDA Playground.",
      quiz: {
        prompt: "Which UVM phase executes bottom-up after all child components have been instantiated, wiring TLM ports between monitors, drivers, and scoreboards?",
        options: ["connect_phase", "build_phase", "final_phase", "reset_phase"],
        answer: 0,
        explanation: "`build_phase` runs top-down to construct the hierarchy, then `connect_phase` runs bottom-up to connect TLM ports cleanly."
      },
      sources: [
        { label: "ChipVerify UVM Complete Tutorial", url: "https://www.chipverify.com/uvm/uvm-tutorial" },
        { label: "Verification Guide UVM Step-by-Step", url: "https://verificationguide.com/uvm/uvm-tutorial/" },
        { label: "Accellera UVM Class Reference", url: "https://www.accellera.org/downloads/standards/uvm" },
        { label: "SystemVerilog UVM Testbench Course", url: "https://www.youtube.com/results?search_query=SystemVerilog+UVM+architecture+driver+monitor+scoreboard+sequences" }
      ]
    },
    {
      id: "vlsi4-verif",
      number: "03",
      title: "Advanced Design Verification",
      level: "Advanced",
      duration: "3 Weeks · CDV & Protocols",
      topicsLine: "Constrained Random Verification, Assertion-Based Verification, Functional Coverage Analysis, Coverage-Driven Verification, Regression Testing, Protocol Verification, Verification Planning",
      subtitle: "Coverage-Driven Verification · SVA Protocol Checkers · Verification Plans · Regressions",
      heroDescription: "Lead chip verification cycles using formal Verification Plans (vPlans), Coverage-Driven Verification (CDV), multi-seed compute-farm regressions, SVA protocol checkers, and root-cause debug.",
      concepts: [
        "Verification Planning (vPlan): Mapping every architectural spec feature to concrete directed tests, randomized constraints, assertions & coverpoints",
        "Constrained Random & Coverage-Driven Closure (CDV): Weighted `dist` distributions, solve-before constraints, and coverage hole feedback loops",
        "Protocol & Assertion Verification: AXI4/SPI/I2C handshake protocol compliance SVA checkers catching illegal X-state transitions immediately",
        "Nightly Regressions & Triage: Running hundreds of randomized seeds (`+ntb_random_seed`), signature deduplication & root-causing rare corner-case fails"
      ],
      labBrief: "Write an SVA Protocol Checker Suite asserting zero valid drop before ready (`valid && !ready |=> valid && $stable(data)`) plus constrained-random backpressure stresses.",
      quiz: {
        prompt: "In SystemVerilog constrained-random verification, why do engineers use the `solve ... before ...` constraint keyword?",
        options: ["To steer probability distribution so mode/enable flags choose uniform values before sizing dependent payload fields", "To force Verilog synthesis into 1 cycle", "To disable assertions during reset", "To sort array elements"],
        answer: 0,
        explanation: "`solve mode before len;` stops huge payload value spaces from starving rare `mode` enum branches uniformly."
      },
      sources: [
        { label: "ChipVerify Coverage & Constraints", url: "https://www.chipverify.com/systemverilog/systemverilog-constraints" },
        { label: "Verification Academy Coverage-Driven", url: "https://verificationacademy.com/courses" },
        { label: "SymbiYosys Open Formal Verification", url: "https://symbiyosys.readthedocs.io/" },
        { label: "Coverage-Driven Verification & Regressions", url: "https://www.youtube.com/results?search_query=coverage+driven+verification+constrained+random+UVM+regression" }
      ]
    },
    {
      id: "vlsi4-sta",
      number: "04",
      title: "Advanced Static Timing and Signoff",
      level: "Advanced",
      duration: "3 Weeks · Signoff STA",
      topicsLine: "Multi-Corner Multi-Mode (MCMM), Setup/Hold Optimization, Clock Domain Crossing (CDC), Signal Integrity, Crosstalk Analysis, Timing Closure, Signoff STA",
      subtitle: "MCMM Corners · AOCV/POCV · CDC Verification · Crosstalk Delta Delay · ECO Closure",
      heroDescription: "Close timing for silicon tapeout across Multi-Corner Multi-Mode (SS/FF, -40C/125C, Functional/Scan), eliminate Clock Domain Crossing metastability, analyze crosstalk noise, and patch ECOs.",
      concepts: [
        "Multi-Corner Multi-Mode (MCMM): Worst-case slow corner (`SS, low-V, 125C`) dominates Setup; fastest fast corner (`FF, high-V, -40C`) dominates Hold across Functional/Test modes",
        "Advanced On-Chip Variation (AOCV / POCV) & CPPR: Removing artificial pessimism on shared common clock launch/capture trees cleanly",
        "Clock Domain Crossing (CDC) Signoff: 2-FF single-bit synchronizers, Gray-coded Async FIFOs, MCP handshakes & SpyGlass/VC-Spyglass structural CDC checks",
        "Signal Integrity & Crosstalk + Timing ECOs: Capacitive coupling delta-delay slowdown/speedup glitches, shielded clock routing & post-route VT/buffer ECO closure"
      ],
      labBrief: "Analyze an MCMM setup/hold report identifying Common Path Pessimism Removal (CPPR), CDC hazard crossings, and target ECO fixes for WNS/TNS = 0.",
      quiz: {
        prompt: "Which PVT (Process-Voltage-Temperature) corner is typically worst-case critical for Setup Time checks in modern CMOS FinFET nodes?",
        options: ["Slow Process (SS), Minimum Voltage, High/Inverted Temperature corner", "Fast Process (FF), Highest Voltage, Cold corner", "Nominal TT corner only", "Unpowered standby mode"],
        answer: 0,
        explanation: "Slow transistors at low supply voltage yield maximum gate propagation delays, leaving minimum time before the capture clock edge."
      },
      sources: [
        { label: "ChipVerify CDC & Metastability Guide", url: "https://www.chipverify.com/verilog/clock-domain-crossing" },
        { label: "OpenSTA Timing Analysis Manual", url: "https://github.com/The-OpenROAD-Project/OpenSTA" },
        { label: "ZipCPU: Crossing Clock Domains Safely", url: "https://zipcpu.com/blog/2017/10/20/cdc.html" },
        { label: "MCMM Signoff STA, CDC & Crosstalk", url: "https://www.youtube.com/results?search_query=VLSI+MCMM+STA+signoff+CDC+crosstalk+ECO+timing+closure" }
      ]
    },
    {
      id: "vlsi4-pd",
      number: "05",
      title: "Advanced Physical Design",
      level: "Advanced",
      duration: "3 Weeks · Signoff PnR",
      topicsLine: "Floorplan Optimization, Power Distribution Network (PDN), Placement Optimization, CTS, Routing Optimization, Congestion Analysis, IR Drop & EM, Physical Verification",
      subtitle: "PDN Mesh · Useful Skew CTS · Congestion Detours · Static/Dynamic IR Drop & EM",
      heroDescription: "Master advanced ASIC backend signoff: multi-power PDN design, useful-skew CTS, congestion relief via cell padding/halos, antenna effect fixes, IR-drop voltage sag, and Electromigration limits.",
      concepts: [
        "Floorplan & PDN Optimization: Macro channel clearances, power switches/rings, coarse-pitch top metal straps cutting sheet resistance IR drop",
        "Placement & Routing Congestion Analysis: Resolving GR-map horizontal/vertical pin-density overflows via partial placement blockages & cell bloat padding",
        "Advanced CTS & Clock Mesh: Zero-skew vs useful-skew stealing timing from slack-rich paths, NDR (Double-Width Double-Spacing) shielded clock routes",
        "Power Integrity & Signoff Verification: Static/Dynamic IR Drop, Electromigration (EM high-current metal width widens), Metal Fill & Calibre Antenna/DRC/LVS clean"
      ],
      labBrief: "Diagnose a congested floorplan map with IR-drop hotspot and antenna diode violations, applying channel widening, cell padding, and layer promotion fixes.",
      quiz: {
        prompt: "What happens if long upper-metal wires accumulate plasma charge during fabrication without protective tie-down diodes connected to a transistor gate?",
        options: ["Antenna Effect breaks down fragile gate oxide (fixed cleanly via metal jumper hopping or Antenna Diodes)", "Clock frequency rises 5x", "Power supply voltage doubles", "Verilog syntax errors occur"],
        answer: 0,
        explanation: "Breaking long lower metal strips up to a higher metal layer right near the gate prevents dangerous plasma charge accumulation on the polysilicon gate."
      },
      sources: [
        { label: "OpenROAD Flow & PDN Docs", url: "https://openroad.readthedocs.io/" },
        { label: "ChipVerify Physical Design Deep Dive", url: "https://www.chipverify.com/physical-design/physical-design-flow" },
        { label: "VLSI Physical Design IR Drop & EM", url: "https://www.youtube.com/results?search_query=VLSI+physical+design+IR+drop+electromigration+congestion+antenna" }
      ]
    },
    {
      id: "vlsi4-dft",
      number: "06",
      title: "Design for Testability (DFT)",
      level: "Advanced",
      duration: "3 Weeks · Scan & ATPG",
      topicsLine: "DFT Fundamentals, Scan Chain Architecture, Scan Insertion, ATPG, Fault Models, Built-In Self-Test (BIST), Test Coverage Analysis",
      subtitle: "Mux-D Scan Flip-Flops · Stuck-At & Transition Faults · ATPG Compression · MBIST / JTAG",
      heroDescription: "Make billion-transistor SoCs testable on automated ATE silicon testers cleanly via scan-chain insertion, EDT compression, stuck-at/at-speed ATPG fault models, Memory BIST, and JTAG boundary scan.",
      concepts: [
        "DFT Fundamentals & Observability/Controllability: Converting sequential FFs into Mux-D Scan Flip-Flops (`SI`, `SE`) stitched into shiftable chains",
        "Fault Models: Stuck-At-0 / Stuck-At-1 (DC manufacturing shorts/opens) vs At-Speed Transition Delay Faults (`Launch-on-Shift` / `Launch-on-Capture` timing defects)",
        "ATPG & Test Compression: D-Algorithm/PODEM pattern generation, DFT DRC (`clock/reset` controllability rules) & on-chip Decompressor/MISR Compactor reducing tester pins/time 20x",
        "BIST & Boundary Scan: MBIST (March-C algorithm checking dense SRAM arrays at-speed), LBIST & IEEE 1149.1 JTAG TAP Controller"
      ],
      labBrief: "Convert an 8-bit counter RTL into Mux-D scan-testable chains and trace a March-C MBIST pass/fail sequence detecting stuck-at and coupling SRAM faults.",
      quiz: {
        prompt: "Why do modern chips supplement Stuck-At fault ATPG patterns with Transition Delay Fault (TDF) ATPG tests?",
        options: ["Stuck-At checks only slow static logic; TDF uses two fast functional clock pulses to catch real speed/resistive via defects", "Transition tests skip scan chains", "Stuck-At tests erase Flash", "TDF checks analog USB cables only"],
        answer: 0,
        explanation: "At-speed launch/capture clocks expose resistive defects that meet static DC logic yet fail full target GHz operation."
      },
      sources: [
        { label: "VLSI DFT Scan & ATPG Tutorials", url: "https://www.youtube.com/results?search_query=VLSI+DFT+scan+chain+ATPG+fault+models+MBIST+JTAG" },
        { label: "IEEE 1149.1 JTAG Overview", url: "https://en.wikipedia.org/wiki/JTAG" },
        { label: "ChipVerify ASIC Design & Test Flow", url: "https://www.chipverify.com/asic/asic-design-flow" }
      ]
    },
    {
      id: "vlsi4-semi",
      number: "07",
      title: "Advanced Semiconductor and Chip Design",
      level: "Advanced",
      duration: "2 Weeks · FinFET & Memory",
      topicsLine: "Advanced CMOS Technology, FinFET Fundamentals, Semiconductor Fabrication, Memory Design Basics, Analog & Mixed Signal Fundamentals, ASIC Flow, FPGA Prototyping",
      subtitle: "FinFET 3D Gates · CMOS Process Steps · 6T SRAM Arrays · Mixed-Signal & FPGA Prototyping",
      heroDescription: "Connect RTL abstraction back to deep submicron physics: planar CMOS short-channel limits, 3D FinFET/GAA nanosheet electrostatics, 6T SRAM cell stability, mixed-signal PLL/ADC blocks, and FPGA SoC prototyping.",
      concepts: [
        "Advanced CMOS & FinFET / GAA Physics: Velocity saturation, DIBL short-channel leakage, quantized Fin width (`W = 2*Hfin + Tfin`) & Gate-All-Around nanosheets",
        "Semiconductor Fabrication Pipeline: Wafer oxidation -> EUV Photolithography -> Ion Implantation -> STI Isolation -> Damascene Copper Dual-Metallization",
        "Memory Design Basics: 6T SRAM cell read/write stability ratios (SNM), Sense Amplifiers, Wordline decoders & ROM/eFlash macros",
        "Mixed-Signal & Prototyping: Bandgap Voltage References, Phase-Locked Loops (PLL clock synthesis), ASIC vs FPGA emulation mapping"
      ],
      labBrief: "Compare planar MOSFET vs FinFET drive scaling and analyze a 6T SRAM butterfly Read Static Noise Margin (SNM) vs Write-ability sizing trade-off.",
      quiz: {
        prompt: "In a standard 6T SRAM cell, why are Pull-Down NMOS access transistors sized stronger than Pass-Gate transistors (`Cell Ratio CR > 1`)?",
        options: ["To prevent the stored '0' node from rising past the inverter trip point and flipping state during a Read operation", "To double wafer thickness", "To convert SRAM into Flash ROM", "To disable bitline precharging"],
        answer: 0,
        explanation: "Proper cell sizing (`CR = Wpd/Wpg > ~1.2-1.5`) guarantees non-destructive SRAM reads."
      },
      sources: [
        { label: "SkyWater Sky130 Process & Devices", url: "https://skywater-pdk.readthedocs.io/" },
        { label: "Berkeley FinFET & BSIM Device Modeling", url: "https://bsim.berkeley.edu/models/bsimcmg/" },
        { label: "CMOS, FinFET, SRAM & Fab Lectures", url: "https://www.youtube.com/results?search_query=FinFET+GAA+CMOS+fabrication+6T+SRAM+VLSI+lectures" }
      ]
    },
    {
      id: "vlsi4-signoff",
      number: "08",
      title: "Industry Project and Signoff",
      level: "Advanced",
      duration: "4 Weeks · RTL-to-GDSII",
      topicsLine: "Complete RTL-to-GDSII Flow, Design Specification, RTL Implementation, Functional Verification, Logic Synthesis, Physical Design, Timing Signoff, Final Design Review",
      subtitle: "Architecture Spec -> RTL -> UVM/Formal -> Synthesis -> OpenLane PnR -> Signoff Tapeout",
      heroDescription: "Execute an authentic end-to-end ASIC Tapeout Capstone from Microarchitecture Spec, linted RTL, and 100%-coverage UVM verification through synthesis, PnR, MCMM timing closure, and GDSII tapeout checklist.",
      concepts: [
        "Spec & Microarchitecture Review: Defining latency, clock/reset domains, register memory map (CSR), and verification testplan upfront",
        "RTL + Verification Signoff Gate: Zero SpyGlass/Verilator lint warnings, 100% assertion/functional coverage & zero CDC violations before freeze",
        "Synthesis + Physical Implementation: Yosys/Genus gate synthesis -> OpenLane/Innovus floorplan -> PDN -> CTS -> detailed route -> spare-cell ECO headroom",
        "Tapeout GDSII Signoff Checklist: Formality LEC equivalent pass, OpenSTA/PrimeTime WNS/TNS = 0 across MCMM corners, DRC = 0, LVS = Clean, Antenna = 0"
      ],
      labBrief: "Execute an OpenLane complete RTL-to-GDSII run on a RISC-V peripheral/UART SoC block, compiling a complete Tapeout Signoff Report (Area, Fmax, Power, DRC, LVS).",
      quiz: {
        prompt: "What does Formal Equivalence Checking (LEC / Formality) verify between RTL and final Post-Route Netlist before GDSII tapeout?",
        options: ["Boolean mathematical equivalence across every register cone even after synthesis restructuring, clock gating, scan insertion, and ECO buffers", "Silicon wafer dopant density", "UVM random seed performance", "Git commit author spelling"],
        answer: 0,
        explanation: "Formal LEC proves mathematically that netlist optimizations never altered intended Boolean RTL functionality."
      },
      sources: [
        { label: "Efabless TinyTapeout / OpenLane Flow", url: "https://tinytapeout.com/" },
        { label: "OpenLane Complete RTL-to-GDSII Docs", url: "https://openlane.readthedocs.io/" },
        { label: "ASIC Tapeout Signoff Checklists", url: "https://www.youtube.com/results?search_query=RTL+to+GDSII+OpenLane+ASIC+tapeout+signoff+checklist" }
      ]
    }
  ],

  practiceMatrix: [
    ["RTL Coding", "Basic – Advanced (Adders, Mux, ALU, FIFO, UART/SPI)", "Advanced (Pipelined RISC-V, AXI4, Caches, Arbiters)"],
    ["Verilog", "Coding Challenges (Synthesizable RTL, Parameters)", "Complex RTL Design & Multi-Module SoC Architecture"],
    ["SystemVerilog", "Fundamentals (logic, Interfaces, OOP, SVA)", "Advanced SV + Full UVM Architecture"],
    ["Verification", "Testbench Basics, Directed & Random Coverage", "Constrained Random, Coverage Closure & UVM Scoreboards"],
    ["Digital Logic", "Combinational, K-Map, Flip-Flops & FSM Reduction", "High-Speed Arithmetic & Microarchitecture Design"],
    ["Timing Analysis", "Setup / Hold Time, Clock Skew & SDC Basics", "MCMM Signoff STA, CDC Verification & Crosstalk"],
    ["Physical Design", "Floorplan, Power Grid, Placement, CTS, DRC/LVS", "Complete RTL-to-GDSII Flow, IR Drop, EM & ECO Closure"],
    ["DFT", "DFT Introduction & Observability Basics", "Scan Insertion, Stuck-At / At-Speed ATPG & MBIST"],
    ["Projects", "Intermediate RTL & PnR Mini Projects", "Industry-Level Tapeout / RISC-V / UVM Capstones"],
    ["Interview", "Technical Electronics, Verilog & STA Basics", "Tier-1 Semiconductor Company-Level Mock Rounds"]
  ],

  projects3rd: [
    { id: "v3-p1", level: "Intermediate", title: "Parameterized Synchronous FIFO with Self-Checking SV Testbench", summary: "Synthesizable circular FIFO in Verilog/SV paired with layered Generator, Monitor, Scoreboard & full/empty simultaneous cross-coverage.", stack: ["Verilog / SV", "Covergroups", "SVA", "GTKWave"], repoUrl: "https://github.com/YosysHQ/yosys", docUrl: "https://www.chipverify.com/systemverilog/systemverilog-tutorial" },
    { id: "v3-p2", level: "Intermediate", title: "UART 8N1 TX/RX Controller with Oversampled Rx & Parity Check", summary: "16x baud-oversampled UART receiver and parameterized transmitter verified with random frame stress tests and VCD timing waveforms.", stack: ["Verilog RTL", "Baud Gen", "FSM", "Testbench"], repoUrl: "https://github.com/alexforencich/verilog-uart", docUrl: "https://hdlbits.01xz.net/" },
    { id: "v3-p3", level: "Intermediate", title: "SPI Mode 0-3 Master Controller with Configurable CPOL/CPHA", summary: "Synthesizable SPI bus master supporting variable clock dividers and back-to-back burst transfers with waveform verification.", stack: ["SPI RTL", "CPOL/CPHA", "Verification", "FPGA"], repoUrl: "https://github.com/nandland/spi-master", docUrl: "https://www.chipverify.com/verilog/verilog-tutorial" },
    { id: "v3-p4", level: "Intermediate", title: "4-Stage Pipelined 16-Bit MAC & ALU with Clock Gating", summary: "Arithmetic unit comparing single-cycle Fmax vs pipelined Radix-4 Booth MAC + OpenSTA timing constraint analysis.", stack: ["Pipelining", "Booth MAC", "OpenSTA", "SDC"], repoUrl: "https://github.com/The-OpenROAD-Project/OpenSTA", docUrl: "https://www.chipverify.com/sta/static-timing-analysis" },
    { id: "v3-p5", level: "Advanced", title: "OpenLane Sky130 RTL-to-GDSII Flow on Traffic/Elevator Controller", summary: "Take an FSM RTL design cleanly through Yosys synthesis, floorplan, CTS, routing, Magic DRC & Netgen LVS signoff.", stack: ["OpenLane", "Sky130", "CTS / PnR", "DRC / LVS"], repoUrl: "https://github.com/The-OpenROAD-Project/OpenLane", docUrl: "https://openlane.readthedocs.io/" },
    { id: "v3-p6", level: "Intermediate", title: "Tcl-Automated Multi-Seed Verilog Regression & Coverage Runner", summary: "Linux Bash + Tcl regression pipeline compiling RTL blocks with Icarus/Verilator and logging timing/pass-fail reports.", stack: ["Linux / Tcl", "Icarus", "Verilator", "Git CI"], repoUrl: "https://github.com/verilator/verilator", docUrl: "https://verilator.org/guide/latest/" }
  ],

  projects4th: [
    { id: "v4-p1", level: "Industry Capstone", title: "5-Stage Pipelined RISC-V RV32I Core + Hazard/Forwarding Unit", summary: "Synthesizable RV32I core featuring EX/MEM forwarding, load-use stall logic, branch flush, executed against RISC-V instruction tests & GDSII flow.", stack: ["RISC-V RV32I", "Pipeline RTL", "Hazards", "Verilator"], repoUrl: "https://github.com/YosysHQ/picorv32", docUrl: "https://riscv.org/technical/specifications/" },
    { id: "v4-p2", level: "Industry Capstone", title: "Complete SystemVerilog UVM Verification Environment for AXI4-Lite Slave", summary: "Full UVM testbench featuring Factory overrides, Sequence/Sequencer, Driver, Passive Monitor, TLM Scoreboard & 100% functional coverage closure.", stack: ["UVM 1.2", "AXI4-Lite", "Scoreboard", "Coverage"], repoUrl: "https://github.com/mbits-mirafra/axi4_avip", docUrl: "https://www.chipverify.com/uvm/uvm-tutorial" },
    { id: "v4-p3", level: "Industry Capstone", title: "Asynchronous Gray-Code Dual-Clock FIFO + CDC Signoff & SVA Suite", summary: "Parameterized cross-clock FIFO using 2-FF Gray pointer synchronizers proven free of CDC metastability and validated with concurrent SVA assertions.", stack: ["CDC Async FIFO", "Gray Code", "SVA", "Formal"], repoUrl: "https://github.com/ZipCPU/wbuart32", docUrl: "https://zipcpu.com/blog/2017/10/20/cdc.html" },
    { id: "v4-p4", level: "Industry Capstone", title: "2-Way Set-Associative Cache Controller with AMBA AXI4 Burst Refill", summary: "Cache FSM (`IDLE->LOOKUP->WRITEBACK->ALLOCATE`) implementing LRU eviction and burst cache-line refills on AXI4.", stack: ["Cache Arch", "AXI4 Burst", "SRAM Tag", "Verification"], repoUrl: "https://github.com/pulp-platform/axi", docUrl: "https://developer.arm.com/documentation/ihi0022/latest/" },
    { id: "v4-p5", level: "Industry Capstone", title: "Multi-Corner Multi-Mode (MCMM) OpenSTA Timing Closure & ECO Flow", summary: "Author SS/FF/TT MCMM constraints, compute CPPR, fix post-CTS setup & hold violations cleanly via buffer/VT ECO Tcl scripts.", stack: ["MCMM STA", "OpenSTA", "SDC", "Timing ECO"], repoUrl: "https://github.com/The-OpenROAD-Project/OpenSTA", docUrl: "https://github.com/The-OpenROAD-Project/OpenSTA" },
    { id: "v4-p6", level: "Industry Capstone", title: "Sky130 Complete SoC RTL-to-GDSII Tapeout (OpenLane + TinyTapeout)", summary: "Full chip integration from spec & synthesis to PDN straps, CTS skew balancing, congestion relief, Antenna diodes & clean DRC/LVS GDSII.", stack: ["OpenLane", "TinyTapeout", "Sky130 PDK", "GDSII Signoff"], repoUrl: "https://github.com/TinyTapeout/tt-support-tools", docUrl: "https://tinytapeout.com/" },
    { id: "v4-p7", level: "Industry Capstone", title: "DFT Mux-D Scan Chain Insertion + March-C Memory BIST Controller", summary: "Insert scan-testable Mux-D chains cleanly, run stuck-at pattern fault simulation & build a March-C MBIST engine for SRAM macros.", stack: ["DFT Scan", "ATPG", "March-C MBIST", "JTAG"], repoUrl: "https://github.com/open-source-fpga", docUrl: "https://www.chipverify.com/asic/asic-design-flow" },
    { id: "v4-p8", level: "Industry Capstone", title: "Constrained-Random & Formal Bug-Hunting Verification for SPI/I2C IP", summary: "Verification Plan (vPlan) executing multi-seed random regressions + SymbiYosys formal equivalence/property proofs uncovering corner bugs.", stack: ["Formal SVA", "CDV", "SymbiYosys", "vPlan"], repoUrl: "https://github.com/YosysHQ/sby", docUrl: "https://symbiyosys.readthedocs.io/" },
    { id: "v4-p9", level: "Industry Capstone", title: "FinFET / CMOS 6T SRAM Cell & Sense-Amp Characterization Benchmark", summary: "Model 6T SRAM Read SNM & Write-margin sizing ratios alongside planar vs FinFET DIBL/leakage scaling comparisons.", stack: ["6T SRAM", "FinFET Physics", "SNM", "NGSpice"], repoUrl: "https://github.com/google/skywater-pdk", docUrl: "https://skywater-pdk.readthedocs.io/" },
    { id: "v4-p10", level: "Industry Capstone", title: "Round-Robin + Weighted AXI Bus Arbiter with UVM Protocol Monitor", summary: "Zero-starvation multi-master bus arbiter verified under heavy random backpressure with strict SVA arbitration invariants.", stack: ["RTL Arbiter", "UVM Monitor", "SVA", "SystemVerilog"], repoUrl: "https://github.com/alexforencich/verilog-axis", docUrl: "https://verificationguide.com/uvm/uvm-tutorial/" }
  ],

  internships3rd: [
    { id: "vi3-1", company: "Intel India", role: "Hardware / RTL Design Intern", track: "RTL & Microarch", focus: "Verilog/SystemVerilog IP design, lint/CDC checks & RTL simulation debugging.", tags: ["Verilog", "SystemVerilog", "Linux"], applyUrl: "https://jobs.intel.com/en/students" },
    { id: "vi3-2", company: "Qualcomm", role: "ASIC Verification / STA Intern", track: "Verification / STA", focus: "SV testbenches, waveform triage & setup/hold STA timing scripts.", tags: ["SystemVerilog", "STA / SDC", "Tcl"], applyUrl: "https://www.qualcomm.com/company/careers/students" },
    { id: "vi3-3", company: "Texas Instruments", role: "Digital Design / Analog Validation Intern", track: "SoC / Mixed-Signal", focus: "Digital RTL blocks, synthesis PPA trade-offs & silicon lab testing.", tags: ["RTL", "Synthesis", "CMOS"], applyUrl: "https://careers.ti.com/students-and-graduates/" },
    { id: "vi3-4", company: "Synopsys", role: "EDA Applications & Verification Intern", track: "EDA & Tools", focus: "VCS/Design Compiler/PrimeTime flows, Tcl automation & UVM demos.", tags: ["Tcl", "EDA Flows", "STA"], applyUrl: "https://www.synopsys.com/company/synopsys-careers/university-programs.html" },
    { id: "vi3-5", company: "Cadence Design Systems", role: "Physical Design / EDA Intern", track: "PnR & EDA", focus: "Genus/Innovus scripting, floorplanning checks, CTS & DRC/LVS verification.", tags: ["Physical Design", "Innovus", "Python/Tcl"], applyUrl: "https://www.cadence.com/en_US/home/company/careers/students-and-graduates.html" },
    { id: "vi3-6", company: "AMD", role: "Silicon Verification Engineering Intern", track: "SoC Verification", focus: "Functional coverage debugging, SVA assertions & regression triage.", tags: ["Functional Verif", "SVA", "GTKWave"], applyUrl: "https://careers.amd.com/careers-home/jobs?categories=University%20%26%20Recent%20Graduates" }
  ],

  internships4th: [
    { id: "vi4-1", company: "NVIDIA", role: "ASIC Design / Verification Engineer", track: "GPU / SoC", focus: "High-speed RTL pipelines, UVM verification, formal checks & coverage closure.", tags: ["UVM", "RISC-V / AXI", "STA"], applyUrl: "https://www.nvidia.com/en-us/about-nvidia/careers/university-recruiting/" },
    { id: "vi4-2", company: "AMD", role: "Silicon Design / DFT / PD Engineer", track: "CPU / Datacenter", focus: "MCMM STA signoff, physical design PnR closure & ATPG scan DFT.", tags: ["MCMM STA", "PnR", "DFT Scan"], applyUrl: "https://careers.amd.com/" },
    { id: "vi4-3", company: "Qualcomm", role: "SoC RTL / Physical Design / STA Eng", track: "Mobile Silicon", focus: "Low-power FinFET RTL, CDC verification, CTS & Innovus timing closure.", tags: ["CDC", "Low Power RTL", "Signoff STA"], applyUrl: "https://careers.qualcomm.com/" },
    { id: "vi4-4", company: "Intel", role: "Graduate SoC RTL / Pre-Si Verification Eng", track: "Foundry / CPU", focus: "UVM scoreboards, formal verification, power domains & synthesis flows.", tags: ["SystemVerilog", "UVM", "RTL"], applyUrl: "https://jobs.intel.com/" },
    { id: "vi4-5", company: "Texas Instruments", role: "Digital Design / PD / DFT Engineer", track: "Embedded Silicon", focus: "MCU/DSP RTL, DFT scan compression, MBIST & timing ECO closure.", tags: ["RTL", "DFT", "STA"], applyUrl: "https://careers.ti.com/" },
    { id: "vi4-6", company: "Broadcom", role: "Physical Design / ASIC Networking Eng", track: "High-Speed SerDes", focus: "Congestion optimization, PDN IR drop, crosstalk STA & GDSII signoff.", tags: ["PnR", "IR Drop", "Signoff"], applyUrl: "https://www.broadcom.com/company/careers" },
    { id: "vi4-7", company: "Synopsys", role: "R&D / Verification / Implementation AE", track: "Tier-1 EDA", focus: "PrimeTime MCMM signoff, VC Formal CDC & Fusion Compiler flows.", tags: ["PrimeTime", "UVM", "Tcl"], applyUrl: "https://www.synopsys.com/company/synopsys-careers.html" },
    { id: "vi4-8", company: "ARM", role: "CPU Verification / Implementation Eng", track: "Core Architecture", focus: "ARMv9 pipeline hazards, UVM sequences, cache coherence & synthesis PPA.", tags: ["Microarch", "UVM", "AMBA AXI"], applyUrl: "https://careers.arm.com/" }
  ],

  referrals4th: [
    { id: "vr-1", company: "NVIDIA", tier: "AI Silicon Leader", role: "ASIC Design & Verification Eng", stack: ["Verilog/SV", "UVM", "STA / CDC"], tip: "Master FIFO depth math, async CDC Gray FIFOs, UVM phases & FSM coding traps.", portalUrl: "https://www.nvidia.com/en-us/about-nvidia/careers/" },
    { id: "vr-2", company: "AMD", tier: "CPU / GPU Giant", role: "Silicon Design / PD / DFT Eng", stack: ["RISC-V/Pipeline", "MCMM STA", "Scan ATPG"], tip: "Be crisp on setup/hold equations with skew/uncertainty, pipelining & DFT fault coverage.", portalUrl: "https://careers.amd.com/" },
    { id: "vr-3", company: "Qualcomm", tier: "Mobile SoC Leader", role: "Engineer - ASIC RTL / PD / STA", stack: ["Low-Power RTL", "CDC", "Innovus/PT"], tip: "Expect deep whiteboard rounds on Setup/Hold fixes, clock gating, mux-based gates & SV constraints.", portalUrl: "https://careers.qualcomm.com/" },
    { id: "vr-4", company: "Intel", tier: "Compute & Foundry", role: "Pre-Si Verification / RTL Design", stack: ["SystemVerilog", "UVM", "Assertions"], tip: "Explain `|->` vs `|=>`, scoreboards, coverage closure & pipelined hazard forwarding cleanly.", portalUrl: "https://jobs.intel.com/" },
    { id: "vr-5", company: "Texas Instruments", tier: "Mixed-Signal & MCU", role: "Digital Design / DFT Engineer", stack: ["CMOS/FinFET", "Digital Logic", "DFT"], tip: "Know CMOS delay/power (`CV^2f`), Schmitt/glitch-free clock muxes & K-Map minimization.", portalUrl: "https://careers.ti.com/" },
    { id: "vr-6", company: "Broadcom", tier: "Networking Silicon", role: "Physical Design / ASIC Backend", stack: ["PnR / CTS", "IR Drop", "DRC/LVS"], tip: "Walk through floorplan macro halos, CTS skew targets, congestion relief & antenna fixes.", portalUrl: "https://www.broadcom.com/company/careers" },
    { id: "vr-7", company: "Synopsys", tier: "EDA & IP Giant", role: "VLSI AE / Verification R&D", stack: ["Design Compiler", "PrimeTime", "Tcl"], tip: "Highlight SDC timing constraints, CPPR, synthesis Liberty `.lib` tables & Tcl automation.", portalUrl: "https://www.synopsys.com/company/synopsys-careers.html" },
    { id: "vr-8", company: "Cadence", tier: "EDA & Silicon Systems", role: "Implementation / Verification Eng", stack: ["Genus/Innovus", "Xcelium", "UVM"], tip: "Discuss RTL-to-GDSII OpenLane/Innovus metrics, DRC/LVS debug & UVM factory patterns.", portalUrl: "https://www.cadence.com/en_US/home/company/careers" },
    { id: "vr-9", company: "ARM", tier: "Processor IP Core", role: "Graduate CPU / Formal Engineer", stack: ["RISC-V / ARM", "Cache/AXI4", "SVA"], tip: "Demonstrate AMBA AXI4 handshake invariants, cache writeback FSMs & formal equivalence.", portalUrl: "https://careers.arm.com/" },
    { id: "vr-10", company: "MediaTek", tier: "SoC & Wireless Silicon", role: "DV / Physical Design Engineer", stack: ["UVM", "Low-Power PD", "Signoff STA"], tip: "Focus on frequency-divider RTL, UPF isolation concepts & hold-fix ECO trade-offs.", portalUrl: "https://careers.mediatek.com/" }
  ]
};
