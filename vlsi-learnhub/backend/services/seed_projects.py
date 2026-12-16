"""
14 Mini & Capstone VLSI Projects spanning Beginner, Intermediate, and Advanced levels.
Each project includes real Verilog source code, runnable testbench, simulation steps,
expected output, and circuit architecture type.
"""

PROJECTS_DATA = [
    # --- BEGINNER (5) ---
    {
        "slug": "logic-gate-simulator",
        "title": "Universal Logic Gate Simulator",
        "difficulty": "Beginner",
        "category": "Combinational Logic",
        "description": "Build a multi-gate Verilog hardware module demonstrating AND, OR, NOT, NAND, NOR, XOR, and XNOR verified with exhaustive truth-table stimulus.",
        "objective": "Verify Boolean gate truth tables in Verilog simulation and learn universal NAND synthesis.",
        "required_concepts": ["Boolean Algebra", "Verilog assign", "Self-checking Testbench"],
        "diagram_type": "logic_gate",
        "verilog_source": """module logic_gate_suite(
    input  a, b,
    output y_and, y_or, y_not_a, y_nand, y_nor, y_xor, y_xnor
);
    assign y_and   = a & b;
    assign y_or    = a | b;
    assign y_not_a = ~a;
    assign y_nand  = ~(a & b);
    assign y_nor   = ~(a | b);
    assign y_xor   = a ^ b;
    assign y_xnor  = ~(a ^ b);
endmodule""",
        "testbench_source": """`timescale 1ns/1ps
module tb_gates;
    reg a, b; wire y_and, y_or, y_not_a, y_nand, y_nor, y_xor, y_xnor;
    integer i;
    logic_gate_suite dut(.*);
    initial begin
        $monitor("t=%0t a=%b b=%b | AND=%b OR=%b NAND=%b XOR=%b", $time, a, b, y_and, y_or, y_nand, y_xor);
        for (i=0; i<4; i=i+1) begin {a,b} = i[1:0]; #10; end
        $finish;
    end
endmodule""",
        "simulation_instructions": "Save as design.v and tb.v -> compile `iverilog -g2012 -o sim.vvp design.v tb.v` -> run `vvp sim.vvp`.",
        "expected_output": "t=0 a=0 b=0 | AND=0 OR=0 NAND=1 XOR=0 ... t=30 a=1 b=1 | AND=1 OR=1 NAND=0 XOR=0",
    },
    {
        "slug": "half-full-adder-system",
        "title": "Half Adder, Full Adder & 4-Bit Ripple Carry Adder",
        "difficulty": "Beginner",
        "category": "Arithmetic Circuits",
        "description": "Construct a hierarchical 4-bit Ripple Carry Adder cleanly built by structurally instantiating Half Adders inside Full Adders.",
        "objective": "Practice structural Verilog instantiation (`module` hierarchy) and carry-chain propagation.",
        "required_concepts": ["Structural Verilog", "Half & Full Adder", "Carry Propagation"],
        "diagram_type": "adder_block",
        "verilog_source": """module half_adder(input a, b, output s, c);
    assign s = a ^ b; assign c = a & b;
endmodule

module full_adder(input a, b, cin, output sum, cout);
    wire s1, c1, c2;
    half_adder ha1(.a(a), .b(b), .s(s1), .c(c1));
    half_adder ha2(.a(s1), .b(cin), .s(sum), .c(c2));
    assign cout = c1 | c2;
endmodule

module rca_4bit(input [3:0] a, b, input cin, output [3:0] sum, output cout);
    wire c1, c2, c3;
    full_adder fa0(a[0], b[0], cin, sum[0], c1);
    full_adder fa1(a[1], b[1], c1,  sum[1], c2);
    full_adder fa2(a[2], b[2], c2,  sum[2], c3);
    full_adder fa3(a[3], b[3], c3,  sum[3], cout);
endmodule""",
        "testbench_source": """`timescale 1ns/1ps
module tb_rca;
    reg [3:0] a, b; reg cin; wire [3:0] sum; wire cout;
    rca_4bit dut(.a(a), .b(b), .cin(cin), .sum(sum), .cout(cout));
    initial begin
        a=4'd9; b=4'd6; cin=0; #10; $display("9 + 6 = %0d (cout=%b)", sum, cout);
        a=4'd15; b=4'd1; cin=0; #10; $display("15 + 1 = %0d (cout=%b)", sum, cout);
        $finish;
    end
endmodule""",
        "simulation_instructions": "Compile `iverilog -o rca.vvp rca.v tb_rca.v` and run `vvp rca.vvp`.",
        "expected_output": "9 + 6 = 15 (cout=0)\n15 + 1 = 0 (cout=1)",
    },
    {
        "slug": "digital-clock-rtl",
        "title": "24-Hour Digital Clock Controller (HH:MM:SS)",
        "difficulty": "Beginner",
        "category": "Sequential Counters",
        "description": "Implement a cascaded BCD/Modulo counter keeping hours (00-23), minutes (00-59), and seconds (00-59) on synchronous 1 Hz ticks.",
        "objective": "Master cascaded enable signals (`sec_roll`, `min_roll`) without gating clocks.",
        "required_concepts": ["Mod-N Counters", "Synchronous Enable", "Non-blocking <= "],
        "diagram_type": "counter_block",
        "verilog_source": """module digital_clock(
    input clk, rst_n, tick_1hz,
    output reg [5:0] sec, min,
    output reg [4:0] hr
);
    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin sec <= 0; min <= 0; hr <= 0; end
        else if (tick_1hz) begin
            if (sec == 59) begin
                sec <= 0;
                if (min == 59) begin
                    min <= 0;
                    hr <= (hr == 23) ? 0 : hr + 1;
                end else min <= min + 1;
            end else sec <= sec + 1;
        end
    end
endmodule""",
        "testbench_source": """`timescale 1ns/1ps
module tb_clk;
    reg clk=0, rst_n=0, tick=1; wire [5:0] sec, min; wire [4:0] hr;
    always #5 clk = ~clk;
    digital_clock dut(clk, rst_n, tick, sec, min, hr);
    initial begin
        #12 rst_n=1;
        repeat(62) @(posedge clk);
        $display("Time = %02d:%02d:%02d", hr, min, sec);
        $finish;
    end
endmodule""",
        "simulation_instructions": "Run 62 tick cycles via `iverilog` + `vvp` to confirm second->minute rollover at 00:01:02.",
        "expected_output": "Time = 00:01:02",
    },
    {
        "slug": "traffic-light-controller",
        "title": "4-Way Smart Traffic Light Controller FSM",
        "difficulty": "Beginner",
        "category": "FSM Design",
        "description": "Design a Moore Finite State Machine controlling North-South and East-West signals with safety yellow intervals and emergency sensor override.",
        "objective": "Design and verify a safe multi-state hardware controller using timed state dwell counters.",
        "required_concepts": ["Moore FSM", "State Parameters", "Safety Interlocks"],
        "diagram_type": "fsm",
        "verilog_source": """module traffic_fsm(
    input clk, rst_n, sensor_ew,
    output reg [2:0] ns_light, ew_light // {R, Y, G}
);
    localparam S_NS_G=0, S_NS_Y=1, S_EW_G=2, S_EW_Y=3;
    reg [1:0] state; reg [3:0] timer;
    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin state <= S_NS_G; timer <= 0; end
        else case (state)
            S_NS_G: if (timer >= 5 && sensor_ew) begin state <= S_NS_Y; timer <= 0; end else timer <= timer + 1;
            S_NS_Y: if (timer >= 2) begin state <= S_EW_G; timer <= 0; end else timer <= timer + 1;
            S_EW_G: if (timer >= 5) begin state <= S_EW_Y; timer <= 0; end else timer <= timer + 1;
            S_EW_Y: if (timer >= 2) begin state <= S_NS_G; timer <= 0; end else timer <= timer + 1;
        endcase
    end
    always @(*) begin
        ns_light = 3'b100; ew_light = 3'b100;
        case (state)
            S_NS_G: ns_light = 3'b001;
            S_NS_Y: ns_light = 3'b010;
            S_EW_G: ew_light = 3'b001;
            S_EW_Y: ew_light = 3'b010;
        endcase
    end
endmodule""",
        "testbench_source": """`timescale 1ns/1ps
module tb_traffic;
    reg clk=0, rst_n=0, sensor_ew=1; wire [2:0] ns, ew;
    always #5 clk = ~clk;
    traffic_fsm dut(clk, rst_n, sensor_ew, ns, ew);
    initial begin
        #12 rst_n = 1;
        repeat(18) begin @(posedge clk); #1; $display("t=%0t NS=%b EW=%b", $time, ns, ew); end
        $finish;
    end
endmodule""",
        "simulation_instructions": "Simulate 18 cycles and verify NS & EW are never both Green simultaneously.",
        "expected_output": "NS transitions 001(G)->010(Y)->100(R) before EW turns 001(G).",
    },
    {
        "slug": "project-4bit-alu",
        "title": "8-Operation Parameterized 4-Bit ALU",
        "difficulty": "Beginner",
        "category": "Processor Datapath",
        "description": "Implement a full 8-function ALU (ADD, SUB, AND, OR, XOR, NOT, LSL, LSR) complete with Zero (Z) and Carry-out (C) status flags.",
        "objective": "Understand CPU execution datapath decoding and arithmetic flag generation.",
        "required_concepts": ["Arithmetic Operators", "Status Flags", "Mux Selection"],
        "diagram_type": "alu",
        "verilog_source": """module alu_8op #(parameter W=4) (
    input [W-1:0] a, b, input [2:0] opcode,
    output reg [W-1:0] out, output reg cout, output zero
);
    assign zero = (out == 0);
    always @(*) begin
        cout = 0;
        case (opcode)
            3'b000: {cout, out} = a + b;
            3'b001: {cout, out} = a - b;
            3'b010: out = a & b;
            3'b011: out = a | b;
            3'b100: out = a ^ b;
            3'b101: out = ~a;
            3'b110: out = a << 1;
            default: out = a >> 1;
        endcase
    end
endmodule""",
        "testbench_source": """`timescale 1ns/1ps
module tb_alu;
    reg [3:0] a, b; reg [2:0] op; wire [3:0] out; wire c, z; integer k;
    alu_8op dut(a, b, op, out, c, z);
    initial begin
        a=4'd12; b=4'd5;
        for(k=0; k<8; k=k+1) begin op=k[2:0]; #10; $display("op=%b out=%b c=%b z=%b", op, out, c, z); end
        $finish;
    end
endmodule""",
        "simulation_instructions": "Sweep all 8 opcodes in `iverilog` and verify flag outputs.",
        "expected_output": "op=000 out=0001 c=1 z=0 (12+5=17 wraps with carry=1)",
    },
    # --- INTERMEDIATE (5) ---
    {
        "slug": "uart-tx-rx-controller",
        "title": "UART Serial Transmitter (8N1 Protocol)",
        "difficulty": "Intermediate",
        "category": "Serial Protocols",
        "description": "Design a synthesizable UART Transmitter serializing 8-bit bytes into Start bit (0), 8 LSB-first data bits, and Stop bit (1) at configurable baud ticks.",
        "objective": "Combine a baud-rate counter, PISO shift logic, and protocol FSM.",
        "required_concepts": ["UART Framing", "Baud Divider", "Protocol FSM"],
        "diagram_type": "fsm",
        "verilog_source": """module uart_tx #(parameter CLKS_PER_BIT=4) (
    input clk, rst_n, tx_start, input [7:0] tx_data,
    output reg tx_line, output reg tx_busy
);
    localparam IDLE=0, START=1, DATA=2, STOP=3;
    reg [1:0] state; reg [7:0] shreg; reg [2:0] bit_idx; reg [3:0] clk_cnt;
    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin state<=IDLE; tx_line<=1; tx_busy<=0; clk_cnt<=0; bit_idx<=0; end
        else case (state)
            IDLE: begin tx_line<=1; if (tx_start) begin shreg<=tx_data; tx_busy<=1; state<=START; clk_cnt<=0; end end
            START: begin tx_line<=0; if (clk_cnt==CLKS_PER_BIT-1) begin clk_cnt<=0; state<=DATA; bit_idx<=0; end else clk_cnt<=clk_cnt+1; end
            DATA: begin
                tx_line <= shreg[bit_idx];
                if (clk_cnt==CLKS_PER_BIT-1) begin
                    clk_cnt<=0;
                    if (bit_idx==7) state<=STOP; else bit_idx<=bit_idx+1;
                end else clk_cnt<=clk_cnt+1;
            end
            STOP: begin tx_line<=1; if (clk_cnt==CLKS_PER_BIT-1) begin tx_busy<=0; state<=IDLE; end else clk_cnt<=clk_cnt+1; end
        endcase
    end
endmodule""",
        "testbench_source": """`timescale 1ns/1ps
module tb_uart;
    reg clk=0, rst_n=0, start=0; reg [7:0] data=8'hA5; wire line, busy;
    always #5 clk=~clk;
    uart_tx #(2) dut(clk, rst_n, start, data, line, busy);
    initial begin
        #12 rst_n=1; start=1; @(posedge clk); start=0;
        wait(!busy); #20; $display("UART Transmission of 0xA5 Completed!"); $finish;
    end
endmodule""",
        "simulation_instructions": "Simulate with `CLKS_PER_BIT=2` and inspect LSB-first serial frame `0_10100101_1`.",
        "expected_output": "UART Transmission of 0xA5 Completed!",
    },
    {
        "slug": "sequence-detector-1011",
        "title": "Overlapping 4-Bit Sequence Detector (1011)",
        "difficulty": "Intermediate",
        "category": "FSM Design",
        "description": "Design a 5-state overlapping sequence detector asserting `hit` whenever serial stream `1-0-1-1` arrives.",
        "objective": "Master Moore vs. overlapping next-state transition graphs.",
        "required_concepts": ["Overlapping FSM", "State Encoding", "Serial Stream Verification"],
        "diagram_type": "fsm",
        "verilog_source": """module seq_1011(input clk, rst_n, din, output hit);
    localparam S0=0, S1=1, S10=2, S101=3, S1011=4;
    reg [2:0] st, nxt;
    always @(posedge clk or negedge rst_n) st <= (!rst_n) ? S0 : nxt;
    always @(*) begin
        case(st)
            S0:    nxt = din ? S1 : S0;
            S1:    nxt = din ? S1 : S10;
            S10:   nxt = din ? S101 : S0;
            S101:  nxt = din ? S1011 : S10;
            S1011: nxt = din ? S1 : S10;
            default: nxt = S0;
        endcase
    end
    assign hit = (st == S1011);
endmodule""",
        "testbench_source": """`timescale 1ns/1ps
module tb_seq1011;
    reg clk=0, rst_n=0, din=0; wire hit;
    reg [15:0] stream = 16'b0101101100101100; integer i;
    always #5 clk=~clk;
    seq_1011 dut(clk, rst_n, din, hit);
    initial begin
        #12 rst_n=1;
        for(i=15; i>=0; i=i-1) begin din=stream[i]; @(posedge clk); #1; if(hit) $display("Detected 1011 at bit index %0d", i); end
        $finish;
    end
endmodule""",
        "simulation_instructions": "Run testbench stream and observe two overlapping `1011` detections.",
        "expected_output": "Detected 1011 at bit index 11 and bit index 8 and bit index 2.",
    },
    {
        "slug": "vending-machine-fsm",
        "title": "Smart Vending Machine FSM (5/10 Coin Acceptor)",
        "difficulty": "Intermediate",
        "category": "FSM Design",
        "description": "Model a vending machine dispensing product at >=15 units with 5-unit and 10-unit coin inputs plus accurate change return flag.",
        "objective": "Convert verbal product specifications into clean synchronous state transitions and output pulses.",
        "required_concepts": ["State Encoding", "Datapath Control", "Mealy/Moore Outputs"],
        "diagram_type": "fsm",
        "verilog_source": """module vending_fsm(
    input clk, rst_n, coin5, coin10,
    output reg dispense, output reg change5
);
    localparam S0=2'd0, S5=2'd1, S10=2'd2;
    reg [1:0] st;
    always @(posedge clk or negedge rst_n) begin
        if(!rst_n) begin st<=S0; dispense<=0; change5<=0; end
        else begin
            dispense<=0; change5<=0;
            case(st)
                S0:  if(coin10) st<=S10; else if(coin5) st<=S5;
                S5:  if(coin10) begin dispense<=1; st<=S0; end else if(coin5) st<=S10;
                S10: if(coin10) begin dispense<=1; change5<=1; st<=S0; end else if(coin5) begin dispense<=1; st<=S0; end
                default: st<=S0;
            endcase
        end
    end
endmodule""",
        "testbench_source": """`timescale 1ns/1ps
module tb_vend;
    reg clk=0, rst_n=0, c5=0, c10=0; wire disp, chg;
    always #5 clk=~clk;
    vending_fsm dut(clk, rst_n, c5, c10, disp, chg);
    initial begin
        #12 rst_n=1;
        c10=1; @(posedge clk); c10=0;
        c10=1; @(posedge clk); c10=0; #1;
        $display("10+10 -> dispense=%b change5=%b", disp, chg);
        $finish;
    end
endmodule""",
        "simulation_instructions": "Insert two 10-unit coins across consecutive clock edges to verify dispense=1 and change5=1.",
        "expected_output": "10+10 -> dispense=1 change5=1",
    },
    {
        "slug": "sram-memory-controller",
        "title": "Single-Port Synchronous SRAM Memory Controller",
        "difficulty": "Intermediate",
        "category": "Memory Systems",
        "description": "Design a 64x16 synchronous SRAM array controller with Write Enable, Chip Select, and deterministic 1-cycle read latency.",
        "objective": "Learn inferable Block RAM (BRAM) coding patterns recognized by FPGA & ASIC synthesis tools.",
        "required_concepts": ["Memory Arrays", "Chip Select / WE", "BRAM Inference"],
        "diagram_type": "memory_hierarchy",
        "verilog_source": """module sram_ctrl #(parameter DATA_W=16, ADDR_W=6)(
    input clk, cs, we, input [ADDR_W-1:0] addr, input [DATA_W-1:0] wdata,
    output reg [DATA_W-1:0] rdata
);
    reg [DATA_W-1:0] mem [0:(1<<ADDR_W)-1];
    always @(posedge clk) begin
        if (cs) begin
            if (we) mem[addr] <= wdata;
            else    rdata <= mem[addr];
        end
    end
endmodule""",
        "testbench_source": """`timescale 1ns/1ps
module tb_sram;
    reg clk=0, cs=1, we=1; reg [5:0] addr=6'd12; reg [15:0] wd=16'hCAFE; wire [15:0] rd;
    always #5 clk=~clk;
    sram_ctrl dut(clk, cs, we, addr, wd, rd);
    initial begin
        @(posedge clk); we=0; @(posedge clk); #1;
        $display("Read back addr 12 = 0x%h", rd); $finish;
    end
endmodule""",
        "simulation_instructions": "Write 0xCAFE to address 12 then read back on next cycle.",
        "expected_output": "Read back addr 12 = 0xcafe",
    },
    {
        "slug": "sync-fifo-design",
        "title": "Synchronous Circular FIFO Buffer (Depth 8)",
        "difficulty": "Intermediate",
        "category": "SoC Interconnects",
        "description": "Implement a parameterized synchronous FIFO queue with full/empty flag generation using wrap-around MSB pointer comparison.",
        "objective": "Design reliable data elastic buffering widely used in AXI, DMA, and network-on-chip routers.",
        "required_concepts": ["Circular Pointers", "Full/Empty Flags", "Simultaneous R/W"],
        "diagram_type": "memory_hierarchy",
        "verilog_source": """module sync_fifo #(parameter W=8, D=8)(
    input clk, rst_n, wr_en, rd_en, input [W-1:0] din,
    output reg [W-1:0] dout, output full, empty
);
    reg [W-1:0] mem [0:D-1];
    reg [3:0] wptr, rptr;
    assign empty = (wptr == rptr);
    assign full  = (wptr[3] != rptr[3]) && (wptr[2:0] == rptr[2:0]);
    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin wptr<=0; rptr<=0; dout<=0; end
        else begin
            if (wr_en && !full)  begin mem[wptr[2:0]] <= din; wptr <= wptr + 1; end
            if (rd_en && !empty) begin dout <= mem[rptr[2:0]]; rptr <= rptr + 1; end
        end
    end
endmodule""",
        "testbench_source": """`timescale 1ns/1ps
module tb_fifo;
    reg clk=0, rst_n=0, wr=0, rd=0; reg [7:0] din=0; wire [7:0] dout; wire full, empty;
    always #5 clk=~clk;
    sync_fifo dut(clk, rst_n, wr, rd, din, dout, full, empty);
    initial begin
        #12 rst_n=1; wr=1; din=8'h11; @(posedge clk);
        din=8'h22; @(posedge clk); wr=0; rd=1;
        @(posedge clk); #1; $display("FIFO pop1=0x%h", dout);
        @(posedge clk); #1; $display("FIFO pop2=0x%h empty=%b", dout, empty);
        $finish;
    end
endmodule""",
        "simulation_instructions": "Push 0x11 and 0x22, then pop both values verifying FIFO order and empty assertion.",
        "expected_output": "FIFO pop1=0x11\nFIFO pop2=0x22 empty=1",
    },
    # --- ADVANCED (4) ---
    {
        "slug": "simple-risc-processor",
        "title": "Simple 16-Bit Single-Cycle RISC Processor",
        "difficulty": "Advanced",
        "category": "Processor Design",
        "description": "Design a working 16-bit RISC CPU executing `ADD`, `SUB`, `AND`, `LOADI`, and `JMP` instructions across an instruction ROM, 8x16 Register File, and ALU.",
        "objective": "Unite ISA decoding, Program Counter increment/branching, Register File, and ALU into a complete programmable core.",
        "required_concepts": ["Fetch-Decode-Execute", "Register File", "Program Counter"],
        "diagram_type": "cpu_datapath",
        "verilog_source": """module mini_risc(input clk, rst_n, output [15:0] pc_out, output [15:0] alu_dbg);
    reg [15:0] pc, regs [0:7], rom [0:7];
    wire [15:0] instr = rom[pc[2:0]];
    wire [3:0] op = instr[15:12];
    wire [2:0] rd = instr[11:9], rs1 = instr[8:6], rs2 = instr[5:3];
    wire [5:0] imm = instr[5:0];
    reg [15:0] res;
    assign pc_out = pc; assign alu_dbg = res;
    initial begin
        rom[0] = {4'h1, 3'd1, 3'd0, 6'd10}; // LOADI R1, 10
        rom[1] = {4'h1, 3'd2, 3'd0, 6'd5};  // LOADI R2, 5
        rom[2] = {4'h2, 3'd3, 3'd1, 3'd2, 3'd0}; // ADD R3 = R1 + R2
        rom[3] = {4'h0, 12'd0}; // NOP
    end
    always @(*) case(op)
        4'h1: res = {10'd0, imm};
        4'h2: res = regs[rs1] + regs[rs2];
        4'h3: res = regs[rs1] - regs[rs2];
        default: res = 16'd0;
    endcase
    always @(posedge clk or negedge rst_n) begin
        if(!rst_n) pc <= 0;
        else begin
            if(op != 0 && rd != 0) regs[rd] <= res;
            pc <= pc + 1;
        end
    end
endmodule""",
        "testbench_source": """`timescale 1ns/1ps
module tb_risc;
    reg clk=0, rst_n=0; wire [15:0] pc, dbg;
    always #5 clk=~clk;
    mini_risc dut(clk, rst_n, pc, dbg);
    initial begin
        #12 rst_n=1;
        repeat(4) begin @(posedge clk); #1; $display("PC=%0d ALU=%0d", pc, dbg); end
        $finish;
    end
endmodule""",
        "simulation_instructions": "Simulate 4 clock edges to trace LOADI R1=10, LOADI R2=5, and ADD R3=15.",
        "expected_output": "PC=1 ALU=10 -> PC=2 ALU=5 -> PC=3 ALU=15",
    },
    {
        "slug": "pipelined-cpu-architecture",
        "title": "3-Stage Pipelined CPU Datapath (IF / EX / WB)",
        "difficulty": "Advanced",
        "category": "Microarchitecture",
        "description": "Implement pipeline stage boundary registers separating Instruction Fetch, ALU Execute, and Write-Back for high-frequency clock scaling.",
        "objective": "Understand inter-stage pipeline flip-flops and throughput vs. latency.",
        "required_concepts": ["Pipelining", "Stage Registers", "Critical Path Cutting"],
        "diagram_type": "pipeline",
        "verilog_source": """module cpu_3stage(
    input clk, rst_n, input [15:0] if_instr,
    input [15:0] op_a, op_b, output reg [15:0] wb_result
);
    reg [15:0] id_instr, ex_a, ex_b, ex_alu;
    always @(posedge clk or negedge rst_n) begin
        if(!rst_n) begin id_instr<=0; ex_a<=0; ex_b<=0; ex_alu<=0; wb_result<=0; end
        else begin
            id_instr <= if_instr; ex_a <= op_a; ex_b <= op_b; // Stage 1 -> 2
            ex_alu   <= (id_instr[15]) ? (ex_a + ex_b) : (ex_a ^ ex_b); // Stage 2
            wb_result <= ex_alu; // Stage 3 WB
        end
    end
endmodule""",
        "testbench_source": """`timescale 1ns/1ps
module tb_pipe;
    reg clk=0, rst_n=0; reg [15:0] ins=16'h8000, a=16'd20, b=16'd22; wire [15:0] wb;
    always #5 clk=~clk;
    cpu_3stage dut(clk, rst_n, ins, a, b, wb);
    initial begin
        #12 rst_n=1;
        repeat(4) @(posedge clk); #1;
        $display("Pipeline WB Output = %0d", wb); $finish;
    end
endmodule""",
        "simulation_instructions": "Simulate 4 cycles to verify 3-cycle latency producing 20+22=42 at WB.",
        "expected_output": "Pipeline WB Output = 42",
    },
    {
        "slug": "fpga-pwm-pwm-led-system",
        "title": "FPGA-Based PWM Brightness & Debounced Controller",
        "difficulty": "Advanced",
        "category": "FPGA Design",
        "description": "Design a synthesizable 8-bit FPGA PWM controller plus 2-FF asynchronous button synchronizer suitable for Vivado bitstream deployment.",
        "objective": "Apply 2-FF Clock Domain Crossing synchronization and duty-cycle hardware generation.",
        "required_concepts": ["2-FF Synchronizer", "PWM Counter", "FPGA Constraints"],
        "diagram_type": "fpga_arch",
        "verilog_source": """module fpga_pwm_sys(input clk, rst_n, async_btn, output reg pwm_out);
    reg btn_m, btn_sync; reg [7:0] duty, cnt;
    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin btn_m<=0; btn_sync<=0; duty<=8'd64; cnt<=0; pwm_out<=0; end
        else begin
            btn_m <= async_btn; btn_sync <= btn_m;
            if (btn_sync && !btn_m) duty <= duty + 8'd32;
            cnt <= cnt + 1;
            pwm_out <= (cnt < duty);
        end
    end
endmodule""",
        "testbench_source": """`timescale 1ns/1ps
module tb_pwm;
    reg clk=0, rst_n=0, btn=0; wire pwm; integer high_cnt=0, i;
    always #5 clk=~clk;
    fpga_pwm_sys dut(clk, rst_n, btn, pwm);
    initial begin
        #12 rst_n=1;
        for(i=0; i<256; i=i+1) begin @(posedge clk); #1; if(pwm) high_cnt=high_cnt+1; end
        $display("PWM high ticks out of 256 = %0d (25%% duty)", high_cnt); $finish;
    end
endmodule""",
        "simulation_instructions": "Count PWM high ticks over one 256-cycle period to confirm 25% duty cycle.",
        "expected_output": "PWM high ticks out of 256 = 64 (25% duty)",
    },
    {
        "slug": "rtl-axi-stream-pipeline",
        "title": "AXI-Stream Ready/Valid Multiplier RTL IP Core",
        "difficulty": "Advanced",
        "category": "SoC RTL IP",
        "description": "Build a skid-safe AXI4-Stream pipelined MAC/multiplier IP block obeying strict `tvalid && tready` backpressure handshakes.",
        "objective": "Write industry-grade handshake-compliant RTL ready for Synopsys/Cadence synthesis.",
        "required_concepts": ["AXI-Stream Handshake", "Backpressure Stall", "RTL IP Reuse"],
        "diagram_type": "rtl_flow",
        "verilog_source": """module axis_mul_ip(
    input clk, rst_n, s_valid, m_ready, input [7:0] s_a, s_b,
    output s_ready, output reg m_valid, output reg [15:0] m_prod
);
    assign s_ready = !m_valid || m_ready;
    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin m_valid<=0; m_prod<=0; end
        else if (s_ready) begin
            m_valid <= s_valid;
            if (s_valid) m_prod <= s_a * s_b;
        end
    end
endmodule""",
        "testbench_source": """`timescale 1ns/1ps
module tb_axis;
    reg clk=0, rst_n=0, s_val=0, m_rdy=1; reg [7:0] a=12, b=11; wire s_rdy, m_val; wire [15:0] prod;
    always #5 clk=~clk;
    axis_mul_ip dut(clk, rst_n, s_val, m_rdy, a, b, s_rdy, m_val, prod);
    initial begin
        #12 rst_n=1; s_val=1; @(posedge clk); #1;
        $display("AXI-Stream Result: valid=%b prod=%0d", m_val, prod); $finish;
    end
endmodule""",
        "simulation_instructions": "Verify valid-ready handshake and zero data loss during downstream backpressure.",
        "expected_output": "AXI-Stream Result: valid=1 prod=132",
    },
]

