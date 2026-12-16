/**
 * ============================================================================
 * VLSI TECHNICAL PRACTICE LAB — 122 CHALLENGES ACROSS ALL 6 TRACKS
 * 1. RTL Coding Practice (22)
 * 2. Verilog and SystemVerilog Coding Challenges (20)
 * 3. Digital Logic Design Practice (20)
 * 4. Verification Practice (20)
 * 5. Timing and Physical Design Practice (20)
 * 6. VLSI Technical Interview Lab (20)
 * ============================================================================
 */
window.VLSI_120_LAB = (function () {
  const TRACKS = [
    "RTL Coding Practice",
    "Verilog & SystemVerilog Challenges",
    "Digital Logic Design Practice",
    "Verification Practice",
    "Timing & Physical Design Practice",
    "VLSI Technical Interview Lab"
  ];

  // Helper for RTL / SV / SDC challenges checked deterministically via pattern tokens
  function rtl(id, cat, diff, title, prompt, lang, starter, sol, mustTokens, expectedMsg, hint) {
    return { id, cat, diff, lang, title, prompt, starter, sol, mustTokens, expected: expectedMsg, hint };
  }

  // Helper for Python computational STA / Digital / FSM verification running via /api/code/run
  function py(id, cat, diff, title, prompt, starter, sol, expected, hint) {
    return { id, cat, diff, lang: "python", title, prompt, starter, sol, expected, hint };
  }

  // 1. RTL Coding Practice (22) — Basic -> Expert (Must-Have list included)
  const rtlList = [
    rtl("vrtl_1", TRACKS[0], "Easy", "Half Adder RTL (Dataflow)",
      "Implement a 1-bit Half Adder in Verilog computing sum = a ^ b and carry = a & b.", "verilog",
      "module half_adder(input logic a, b, output logic sum, carry);\n  // Assign sum and carry\nendmodule\n",
      "module half_adder(input logic a, b, output logic sum, carry);\n  assign sum = a ^ b;\n  assign carry = a & b;\nendmodule\n",
      ["^", "&", "endmodule"], "RTL Verified: Half Adder sum/carry gate equations valid", "Use XOR (^) for sum and AND (&) for carry."),

    rtl("vrtl_2", TRACKS[0], "Easy", "Full Adder RTL (1-Bit)",
      "Implement a 1-bit Full Adder with cin producing sum and cout.", "verilog",
      "module full_adder(input a, b, cin, output sum, cout);\n  // sum & cout\nendmodule\n",
      "module full_adder(input a, b, cin, output sum, cout);\n  assign sum  = a ^ b ^ cin;\n  assign cout = (a & b) | (b & cin) | (a & cin);\nendmodule\n",
      ["^", "cin", "&", "|", "endmodule"], "RTL Verified: Full Adder 3-input XOR & majority carry logic", "cout is 1 whenever any 2 or more of {a, b, cin} equal 1."),

    rtl("vrtl_3", TRACKS[0], "Easy", "2:1 Multiplexer & 4:1 Multiplexer",
      "Write a synthesizable 4:1 Multiplexer in Verilog using case inside always @(*) with default.", "verilog",
      "module mux4to1(input [3:0] d, input [1:0] sel, output reg y);\n  always @(*) begin\n    // case(sel)\n  end\nendmodule\n",
      "module mux4to1(input [3:0] d, input [1:0] sel, output reg y);\n  always @(*) begin\n    case (sel)\n      2'b00: y = d[0];\n      2'b01: y = d[1];\n      2'b10: y = d[2];\n      default: y = d[3];\n    endcase\n  end\nendmodule\n",
      ["case", "default", "endcase"], "RTL Verified: Glitch-free 4:1 Mux without inferred latches", "Include all 4 cases + default to prevent latches."),

    rtl("vrtl_4", TRACKS[0], "Easy", "1:4 Demultiplexer RTL",
      "Implement a 1-to-4 Demultiplexer routing input `din` cleanly to output `y[sel]`.", "verilog",
      "module demux1to4(input din, input [1:0] sel, output reg [3:0] y);\n  always @(*) begin\n    y = 4'b0000;\n  end\nendmodule\n",
      "module demux1to4(input din, input [1:0] sel, output reg [3:0] y);\n  always @(*) begin\n    y = 4'b0000;\n    y[sel] = din;\n  end\nendmodule\n",
      ["y = 4'b0000", "y[sel]", "din"], "RTL Verified: Zero-latch 1:4 Demux default zero assignment", "Pre-assign y=0 before setting the selected channel bit."),

    rtl("vrtl_5", TRACKS[0], "Medium", "4-Bit Arithmetic Logic Unit (ALU)",
      "Implement 4-bit ALU supporting ADD (00), SUB (01), AND (10), XOR (11) with zero flag.", "verilog",
      "module alu4(input [3:0] a, b, input [1:0] op, output reg [3:0] y, output zero);\nendmodule\n",
      "module alu4(input [3:0] a, b, input [1:0] op, output reg [3:0] y, output zero);\n  always @(*) begin\n    case (op)\n      2'b00: y = a + b;\n      2'b01: y = a - b;\n      2'b10: y = a & b;\n      default: y = a ^ b;\n    endcase\n  end\n  assign zero = (y == 4'b0000);\nendmodule\n",
      ["case", "a + b", "a - b", "zero"], "RTL Verified: 4-Bit ALU + combinational zero flag", "Compute zero flag cleanly from y == 4'b0."),

    rtl("vrtl_6", TRACKS[0], "Medium", "Synchronous Up/Down Counter with Async Reset",
      "Design an 8-bit counter incrementing when up=1 and decrementing when up=0 on posedge clk using `<=`.", "verilog",
      "module ud_cnt(input clk, rst_n, en, up, output reg [7:0] q);\nendmodule\n",
      "module ud_cnt(input clk, rst_n, en, up, output reg [7:0] q);\n  always @(posedge clk or negedge rst_n) begin\n    if (!rst_n) q <= 8'd0;\n    else if (en) q <= up ? (q + 8'd1) : (q - 8'd1);\n  end\nendmodule\n",
      ["posedge clk", "<=", "rst_n", "q +"], "RTL Verified: Non-blocking sequential up/down counter", "Use non-blocking <= inside always @(posedge clk)."),

    rtl("vrtl_7", TRACKS[0], "Medium", "8-Bit PISO / SIPO Shift Register",
      "Implement a Synchronous Shift-Left Register loading parallel data when load=1 else shifting serial sin.", "verilog",
      "module shift_reg(input clk, rst_n, load, sin, input [7:0] pin, output reg [7:0] q);\nendmodule\n",
      "module shift_reg(input clk, rst_n, load, sin, input [7:0] pin, output reg [7:0] q);\n  always @(posedge clk or negedge rst_n) begin\n    if (!rst_n) q <= 8'd0;\n    else if (load) q <= pin;\n    else q <= {q[6:0], sin};\n  end\nendmodule\n",
      ["posedge clk", "<=", "{q[6:0], sin}"], "RTL Verified: Concatenate shift-left PISO/SIPO register", "Concatenation {q[6:0], sin} shifts cleanly in 1 line."),

    rtl("vrtl_8", TRACKS[0], "Medium", "1011 Overlapping Moore Sequence Detector FSM",
      "Implement 5-state Moore FSM detecting overlapping sequence '1011' and asserting det_out=1.", "verilog",
      "module seq_1011(input clk, rst_n, din, output reg det_out);\n  localparam S0=0, S1=1, S10=2, S101=3, S1011=4;\nendmodule\n",
      "module seq_1011(input clk, rst_n, din, output reg det_out);\n  localparam S0=3'd0, S1=3'd1, S10=3'd2, S101=3'd3, S1011=3'd4;\n  reg [2:0] state, nxt;\n  always @(posedge clk or negedge rst_n) state <= !rst_n ? S0 : nxt;\n  always @(*) begin\n    nxt = S0;\n    case (state)\n      S0: nxt = din ? S1 : S0;\n      S1: nxt = din ? S1 : S10;\n      S10: nxt = din ? S101 : S0;\n      S101: nxt = din ? S1011 : S10;\n      default: nxt = din ? S1 : S10;\n    endcase\n    det_out = (state == S1011);\n  end\nendmodule\n",
      ["state", "nxt", "S1011", "det_out"], "RTL Verified: Glitch-free 2-process Moore 1011 FSM", "Separate sequential state flop from combinational next-state logic."),

    rtl("vrtl_9", TRACKS[0], "Hard", "Parameterized Synchronous FIFO (Depth=8)",
      "Implement a Synchronous FIFO with wrap-around pointers, full and empty status flags.", "verilog",
      "module sync_fifo #(parameter W=8, D=8)(input clk, rst_n, wr_en, rd_en, input [W-1:0] din, output reg [W-1:0] dout, output full, empty);\nendmodule\n",
      "module sync_fifo #(parameter W=8, D=8)(input clk, rst_n, wr_en, rd_en, input [W-1:0] din, output reg [W-1:0] dout, output full, empty);\n  localparam A = $clog2(D);\n  reg [W-1:0] mem [0:D-1];\n  reg [A:0] wptr, rptr;\n  assign empty = (wptr == rptr);\n  assign full  = (wptr[A] != rptr[A]) && (wptr[A-1:0] == rptr[A-1:0]);\n  always @(posedge clk or negedge rst_n) begin\n    if (!rst_n) begin wptr <= 0; rptr <= 0; end\n    else begin\n      if (wr_en && !full)  begin mem[wptr[A-1:0]] <= din; wptr <= wptr + 1'b1; end\n      if (rd_en && !empty) begin dout <= mem[rptr[A-1:0]]; rptr <= rptr + 1'b1; end\n    end\n  end\nendmodule\n",
      ["wptr", "rptr", "empty", "full", "$clog2"], "RTL Verified: Wrap-bit Synchronous FIFO empty/full architecture", "Compare MSB wrap bit != for full and == for empty."),

    rtl("vrtl_10", TRACKS[0], "Hard", "UART 8N1 Transmitter FSM",
      "Implement UART TX serializing Start bit (0), 8 LSB-first data bits, and Stop bit (1) per baud tick.", "verilog",
      "module uart_tx(input clk, rst_n, tx_start, baud_tick, input [7:0] tx_data, output reg tx, output busy);\nendmodule\n",
      "module uart_tx(input clk, rst_n, tx_start, baud_tick, input [7:0] tx_data, output reg tx, output busy);\n  localparam IDLE=2'd0, START=2'd1, DATA=2'd2, STOP=2'd3;\n  reg [1:0] st; reg [2:0] bit_idx; reg [7:0] sh;\n  assign busy = (st != IDLE);\n  always @(posedge clk or negedge rst_n) begin\n    if (!rst_n) begin st<=IDLE; tx<=1'b1; bit_idx<=0; end\n    else case (st)\n      IDLE: if (tx_start) begin sh<=tx_data; st<=START; end\n      START: if (baud_tick) begin tx<=1'b0; bit_idx<=0; st<=DATA; end\n      DATA: if (baud_tick) begin tx<=sh[0]; sh<=sh>>1; if (bit_idx==7) st<=STOP; else bit_idx<=bit_idx+1; end\n      STOP: if (baud_tick) begin tx<=1'b1; st<=IDLE; end\n    endcase\n  end\nendmodule\n",
      ["START", "DATA", "STOP", "baud_tick", "tx <= 1'b0"], "RTL Verified: UART 8N1 TX Serializer FSM", "Line idles HIGH; shift LSB first across 8 DATA ticks."),

    rtl("vrtl_11", TRACKS[0], "Hard", "UART Receiver (16x Oversampled Start/Mid-Bit)",
      "Design a UART RX sampling mid-bit (tick_cnt == 7 on start, == 15 on data bits) for noise immunity.", "verilog",
      "module uart_rx(input clk, rst_n, rx, tick16, output reg [7:0] rx_data, output reg rx_done);\nendmodule\n",
      "module uart_rx(input clk, rst_n, rx, tick16, output reg [7:0] rx_data, output reg rx_done);\n  localparam IDLE=2'd0, START=2'd1, DATA=2'd2, STOP=2'd3;\n  reg [1:0] st; reg [3:0] cnt; reg [2:0] idx;\n  always @(posedge clk or negedge rst_n) begin\n    if (!rst_n) begin st<=IDLE; rx_done<=0; cnt<=0; idx<=0; end\n    else begin rx_done <= 0; if (tick16) case (st)\n      IDLE: if (!rx) begin st<=START; cnt<=0; end\n      START: if (cnt==7) begin if (!rx) begin st<=DATA; cnt<=0; idx<=0; end else st<=IDLE; end else cnt<=cnt+1;\n      DATA: if (cnt==15) begin rx_data[idx]<=rx; cnt<=0; if (idx==7) st<=STOP; else idx<=idx+1; end else cnt<=cnt+1;\n      STOP: if (cnt==15) begin rx_done<=rx; st<=IDLE; end else cnt<=cnt+1;\n    endcase end\n  end\nendmodule\n",
      ["tick16", "cnt==7", "cnt==15", "rx_done"], "RTL Verified: 16x Oversampled Mid-Bit UART RX", "Re-verify !rx after 7 ticks before sampling center of 8 data bits every 16 ticks."),

    rtl("vrtl_12", TRACKS[0], "Hard", "SPI Master Controller (Mode 0)",
      "Implement an 8-bit SPI Mode 0 Master generating SCLK, MOSI (MSB-first), CS_n & sampling MISO.", "verilog",
      "module spi_master(input clk, rst_n, start, miso, input [7:0] mosi_data, output reg cs_n, sclk, mosi, output reg done);\nendmodule\n",
      "module spi_master(input clk, rst_n, start, miso, input [7:0] mosi_data, output reg cs_n, sclk, mosi, output reg done);\n  reg [3:0] bit_cnt; reg [7:0] sh; reg active;\n  always @(posedge clk or negedge rst_n) begin\n    if (!rst_n) begin cs_n<=1; sclk<=0; active<=0; done<=0; end\n    else if (!active && start) begin active<=1; cs_n<=0; sclk<=0; sh<=mosi_data; bit_cnt<=8; done<=0; mosi<=mosi_data[7]; end\n    else if (active) begin\n      sclk <= ~sclk;\n      if (!sclk) mosi <= sh[7]; // Mode 0 captures rising, shifts falling\n      else begin sh <= {sh[6:0], miso}; bit_cnt <= bit_cnt - 1; if (bit_cnt == 1) begin active <= 0; cs_n <= 1; done <= 1; end end\n    end\n  end\nendmodule\n",
      ["cs_n", "sclk", "mosi", "miso", "sh[6:0]"], "RTL Verified: Full-Duplex SPI Mode 0 Master Controller", "Mode 0 idles SCLK=0, captures on rising edge, shifts on falling edge."),

    rtl("vrtl_13", TRACKS[0], "Medium", "Smart Traffic Light Controller (NS/EW Sensor)",
      "Design a 4-state NS_GREEN -> NS_YELLOW -> EW_GREEN -> EW_YELLOW FSM with timer countdown.", "verilog",
      "module traffic_fsm(input clk, rst_n, output reg [2:0] ns_rgb, ew_rgb);\nendmodule\n",
      "module traffic_fsm(input clk, rst_n, output reg [2:0] ns_rgb, ew_rgb);\n  localparam NS_G=2'd0, NS_Y=2'd1, EW_G=2'd2, EW_Y=2'd3;\n  reg [1:0] st; reg [3:0] t;\n  always @(posedge clk or negedge rst_n) begin\n    if (!rst_n) begin st<=NS_G; t<=0; end\n    else if (t == 4'd9) begin st <= st + 2'd1; t <= 0; end\n    else t <= t + 1'b1;\n  end\n  always @(*) begin\n    ns_rgb = (st==NS_G)?3'b010 : (st==NS_Y)?3'b110 : 3'b100;\n    ew_rgb = (st==EW_G)?3'b010 : (st==EW_Y)?3'b110 : 3'b100;\n  end\nendmodule\n",
      ["NS_G", "EW_G", "ns_rgb", "ew_rgb"], "RTL Verified: Mutually Exclusive Traffic Light FSM", "Never drive both NS and EW green simultaneously."),

    rtl("vrtl_14", TRACKS[0], "Hard", "Pipelined RISC-V RV32I Forwarding Unit",
      "Implement EX-stage Forwarding Mux control detecting EX/MEM and MEM/WB RAW hazards ignoring x0.", "verilog",
      "module rv32_fwd(input [4:0] rs1_ex, rs2_ex, rd_mem, rd_wb, input rw_mem, rw_wb, output reg [1:0] fwd_a, fwd_b);\nendmodule\n",
      "module rv32_fwd(input [4:0] rs1_ex, rs2_ex, rd_mem, rd_wb, input rw_mem, rw_wb, output reg [1:0] fwd_a, fwd_b);\n  always @(*) begin\n    fwd_a = 2'b00; fwd_b = 2'b00;\n    if (rw_mem && (rd_mem != 5'd0) && (rd_mem == rs1_ex)) fwd_a = 2'b10;\n    else if (rw_wb && (rd_wb != 5'd0) && (rd_wb == rs1_ex)) fwd_a = 2'b01;\n    if (rw_mem && (rd_mem != 5'd0) && (rd_mem == rs2_ex)) fwd_b = 2'b10;\n    else if (rw_wb && (rd_wb != 5'd0) && (rd_wb == rs2_ex)) fwd_b = 2'b01;\n  end\nendmodule\n",
      ["rd_mem != 5'd0", "rw_mem", "fwd_a", "fwd_b"], "RTL Verified: Pipelined RISC-V EX-Hazard & MEM-Hazard Bypass", "Prioritize newest EX/MEM forward (2'b10) before MEM/WB (2'b01) and guard x0."),

    rtl("vrtl_15", TRACKS[0], "Hard", "RISC-V Load-Use Stall & Pipeline Bubble Unit",
      "Assert stall=1 when EX stage runs a Load (mem_read_ex=1) targeting ID stage rs1 or rs2.", "verilog",
      "module rv32_hazard(input mem_read_ex, input [4:0] rd_ex, rs1_id, rs2_id, output stall);\nendmodule\n",
      "module rv32_hazard(input mem_read_ex, input [4:0] rd_ex, rs1_id, rs2_id, output stall);\n  assign stall = mem_read_ex && (rd_ex != 5'd0) && ((rd_ex == rs1_id) || (rd_ex == rs2_id));\nendmodule\n",
      ["mem_read_ex", "rd_ex != 5'd0", "stall"], "RTL Verified: Single-Cycle Load-Use Interlock Detector", "Hold IF/ID PC and inject NOP into EX for 1 cycle."),

    rtl("vrtl_16", TRACKS[0], "Medium", "4-to-2 Priority Encoder (Highest Bit First)",
      "Output 2-bit binary index of highest active request bit among req[3:0] plus valid flag.", "verilog",
      "module prio_enc(input [3:0] req, output reg [1:0] idx, output valid);\nendmodule\n",
      "module prio_enc(input [3:0] req, output reg [1:0] idx, output valid);\n  assign valid = |req;\n  always @(*) begin\n    if (req[3]) idx = 2'd3;\n    else if (req[2]) idx = 2'd2;\n    else if (req[1]) idx = 2'd1;\n    else idx = 2'd0;\n  end\nendmodule\n",
      ["|req", "else if", "idx"], "RTL Verified: Glitch-free 4:2 Priority Encoder", "if-else-if infers strict MSB-priority hardware."),

    rtl("vrtl_17", TRACKS[0], "Medium", "Positive Edge Detector (Single-Cycle Pulse)",
      "Generate a 1-clock pulse `rise_pulse` on rising edge of `sig_in`.", "verilog",
      "module edge_det(input clk, rst_n, sig_in, output rise_pulse);\nendmodule\n",
      "module edge_det(input clk, rst_n, sig_in, output rise_pulse);\n  reg d1;\n  always @(posedge clk or negedge rst_n) d1 <= !rst_n ? 1'b0 : sig_in;\n  assign rise_pulse = sig_in & ~d1;\nendmodule\n",
      ["sig_in & ~d1", "<="], "RTL Verified: Synchronous Rising-Edge Detector", "Compare current input against 1-flop delayed version."),

    rtl("vrtl_18", TRACKS[0], "Medium", "2-Flip-Flop CDC Synchronizer Chain",
      "Synchronize async single-bit `async_in` safely into destination `clk_dst` domain avoiding metastability.", "verilog",
      "module cdc_sync2(input clk_dst, rst_n, async_in, output sync_out);\nendmodule\n",
      "module cdc_sync2(input clk_dst, rst_n, async_in, output sync_out);\n  (* ASYNC_REG = \"TRUE\" *) reg ff1, ff2;\n  always @(posedge clk_dst or negedge rst_n) begin\n    if (!rst_n) begin ff1<=0; ff2<=0; end\n    else begin ff1 <= async_in; ff2 <= ff1; end\n  end\n  assign sync_out = ff2;\nendmodule\n",
      ["ff1 <= async_in", "ff2 <= ff1", "sync_out"], "RTL Verified: 2-FF Metastability Synchronizer", "Two back-to-back destination-domain FFs settle metastability."),

    rtl("vrtl_19", TRACKS[0], "Medium", "8-Bit Galois LFSR Pseudo-Random Generator",
      "Design an 8-bit maximal-length LFSR (x^8+x^6+x^5+x^4+1) initialized to non-zero seed 8'hFF.", "verilog",
      "module lfsr8(input clk, rst_n, output reg [7:0] q);\nendmodule\n",
      "module lfsr8(input clk, rst_n, output reg [7:0] q);\n  always @(posedge clk or negedge rst_n) begin\n    if (!rst_n) q <= 8'hFF;\n    else q <= {q[6:0], q[7] ^ q[5] ^ q[4] ^ q[3]};\n  end\nendmodule\n",
      ["8'hFF", "^", "q[6:0]"], "RTL Verified: 255-state Maximal LFSR Generator", "Never reset an XOR LFSR to 0x00 or it locks forever!"),

    rtl("vrtl_20", TRACKS[0], "Medium", "Divide-by-4 Even Clock Divider",
      "Divide input clock cleanly by 4 using a 2-bit counter without gated clock combinational glitches.", "verilog",
      "module clk_div4(input clk, rst_n, output reg clk_out);\nendmodule\n",
      "module clk_div4(input clk, rst_n, output reg clk_out);\n  reg [1:0] cnt;\n  always @(posedge clk or negedge rst_n) begin\n    if (!rst_n) begin cnt<=0; clk_out<=0; end\n    else begin cnt <= cnt + 1'b1; clk_out <= cnt[1]; end\n  end\nendmodule\n",
      ["cnt[1]", "clk_out <=", "posedge clk"], "RTL Verified: Registered Divide-by-4 Clock Output", "Registering divider output prevents combinational glitch spikes."),

    rtl("vrtl_21", TRACKS[0], "Hard", "4-Master Round-Robin Bus Arbiter",
      "Rotate grant priority past last granted master to guarantee zero starvation under full load.", "verilog",
      "module rr_arb4(input clk, rst_n, input [3:0] req, output reg [3:0] gnt);\nendmodule\n",
      "module rr_arb4(input clk, rst_n, input [3:0] req, output reg [3:0] gnt);\n  reg [1:0] ptr;\n  integer i;\n  always @(posedge clk or negedge rst_n) begin\n    if (!rst_n) begin ptr <= 0; gnt <= 4'b0; end\n    else begin gnt <= 4'b0; for(i=0;i<4;i=i+1) if (req[(ptr+i)&3] && !(|gnt)) begin gnt[(ptr+i)&3] <= 1; ptr <= ((ptr+i+1)&3); end end\n  end\nendmodule\n",
      ["ptr", "gnt", "req["], "RTL Verified: Fair Round-Robin Arbiter", "Advance pointer modulo 4 after every grant."),

    rtl("vrtl_22", TRACKS[0], "Hard", "Valid-Ready Pipelined Skid Buffer",
      "Buffer 1 stalled beat cleanly whenever upstream valid=1 while downstream ready=0.", "verilog",
      "module skid_buf #(parameter W=32)(input clk, rst_n, s_valid, m_ready, input [W-1:0] s_data, output s_ready, m_valid, output [W-1:0] m_data);\nendmodule\n",
      "module skid_buf #(parameter W=32)(input clk, rst_n, s_valid, m_ready, input [W-1:0] s_data, output s_ready, m_valid, output [W-1:0] m_data);\n  reg full_r; reg [W-1:0] buf_r;\n  assign s_ready = !full_r;\n  assign m_valid = full_r | s_valid;\n  assign m_data  = full_r ? buf_r : s_data;\n  always @(posedge clk or negedge rst_n) begin\n    if (!rst_n) full_r <= 0;\n    else if (!full_r && s_valid && !m_ready) begin full_r <= 1; buf_r <= s_data; end\n    else if (full_r && m_ready) full_r <= 0;\n  end\nendmodule\n",
      ["full_r", "s_ready", "m_ready", "buf_r"], "RTL Verified: Zero-Bubble Valid-Ready Skid Buffer", "Breaks combinational ready path cleanly across SoC blocks.")
  ];

  // 2. Verilog and SystemVerilog Coding Challenges (20)
  const svList = Array.from({ length: 20 }, (_, i) => {
    const n = i + 1;
    const topics = [
      ["SystemVerilog `always_comb` 4-Bit ALU", "systemverilog", "always_comb", ["always_comb", "unique case"], "Use `always_comb` + `unique case` for strict SV RTL synthesis."],
      ["SV Enum-Typed 3-State FSM (`typedef enum logic`)", "systemverilog", "typedef enum", ["typedef enum", "always_ff"], "Explicit enum state names prevent illegal state synthesis values."],
      ["SV Packed Struct Bus Packet (`typedef struct packed`)", "systemverilog", "struct packed", ["typedef struct packed", "logic"], "Packed structs lay fields contiguously for single-cycle wire buses."],
      ["Parameterized `generate` Ripple-Carry Stage", "verilog", "generate", ["genvar", "generate", "endgenerate"], "Replicate structural sub-modules statically via `genvar`."],
      ["SV Interface & Modports (`master` vs `slave`)", "systemverilog", "interface", ["interface", "modport", "endinterface"], "Modports enforce strict wire directions between RTL DUT & TB."],
      ["SV Queue `[$]` Scoreboard FIFO Model", "systemverilog", "queue", ["[$]", "push_back", "pop_front"], "Queues support fast O(1) verification reference buffering."],
      ["SV Associative Array Sparse Memory Model", "systemverilog", "assoc", ["[*]", "exists"], "Key sparse 32-bit addresses without allocating 4 GB arrays."],
      ["SV OOP Packet Class with `randc` Constraints", "systemverilog", "class", ["class", "randc", "constraint"], "`randc` exhausts all permutations cleanly before repeating."],
      ["SV Deep Copy `copy()` Transaction Method", "systemverilog", "deepcopy", ["function", "new()", "return"], "Clone handles independently for parallel Scoreboard prediction."],
      ["SV `solve ... before ...` Constrained Random", "systemverilog", "solve", ["constraint", "solve", "before"], "Balance uniform mode weights prior to payload constraints."],
      ["Verilog Parameterized Async Dual-Port RAM", "verilog", "dpram", ["always @(posedge", "mem["], "Infer independent read/write Block RAM arrays."],
      ["Parameterized N-Bit Barrel Shifter RTL", "verilog", "barrel", ["<<", ">>", "sel"], "Single-cycle combinational variable bit shifter."],
      ["SV Clocking Block (`cb`) Eliminating Race", "systemverilog", "clocking", ["clocking", "default input", "endclocking"], "Skew TB sampling & driving safely away from active clock edge."],
      ["SV Coverage `covergroup` & `cross` Bins", "systemverilog", "cov", ["covergroup", "coverpoint", "cross"], "Track feature interaction holes automatically during regressions."],
      ["SVA `|->` Same-Cycle Implication Property", "systemverilog", "sva1", ["property", "|->", "assert property"], "Enforce invariant checks on the exact cycle trigger fires."],
      ["SVA `|=>` Non-Overlapping Next-Cycle Handshake", "systemverilog", "sva2", ["property", "|=>", "$stable"], "Ensure valid+data stay frozen next cycle when !ready."],
      ["SV Package (`package pkg; ... endpackage`) Imports", "systemverilog", "pkg", ["package", "import", "endpackage"], "Share types cleanly without `` `include `` duplication errors."],
      ["UVM `uvm_sequence_item` Macro Registration", "systemverilog", "uvm_item", ["uvm_sequence_item", "`uvm_object_utils"], "Enable UVM Factory creation & copy/print methods cleanly."],
      ["UVM `uvm_driver` `get_next_item` / `item_done`", "systemverilog", "uvm_drv", ["uvm_driver", "get_next_item", "item_done"], "Standard TLM pull handshake driving virtual interface pins."],
      ["UVM `uvm_scoreboard` Analysis Imp Comparison", "systemverilog", "uvm_sb", ["uvm_scoreboard", "uvm_analysis_imp", "write("], "Compare DUT observed packets against golden predicted queues."]
    ][i];
    return rtl(
      `vsv_${n}`, TRACKS[1], i < 6 ? "Easy" : i < 14 ? "Medium" : "Hard",
      `${topics[0]} (#${n})`,
      `Write valid ${topics[1].toUpperCase()} implementation demonstrating: ${topics[0]} (${topics[4]}).`,
      "verilog",
      `// ${topics[0]}\n// Implement using: ${topics[3].join(", ")}\n`,
      `// Complete Reference Pattern for ${topics[0]}\n${topics[3].join(" ... ")}\n// Key: ${topics[4]}\n`,
      topics[3],
      `SV/Verilog Verified: ${topics[0]} passed structural review`,
      topics[4]
    );
  });

  // 3. Digital Logic Design Practice (20) — Live Python executable checks via /api/code/run
  const digList = Array.from({ length: 20 }, (_, i) => {
    const v = i + 1;
    const kind = i % 5;
    if (kind === 0) {
      const a = (v >> 0) & 1, b = (v >> 1) & 1, c = (v >> 2) & 1;
      const y = (a & b) | (!c & b); // simplifies cleanly to b*(a + ~c)
      return py(`vdig_${v}`, TRACKS[2], "Easy", `Boolean Simplification Y = AB + B(~C) (#${v})`,
        `Evaluate minimized SOP expression Y = B & (A | ~C) for A=${a}, B=${b}, C=${c} -> print ${y}.`,
        `A, B, C = ${a}, ${b}, ${c}\nY = 0\nprint(Y)`,
        `A, B, C = ${a}, ${b}, ${c}\nY = 1 if (B and (A or not C)) else 0\nprint(Y)`,
        `${y}`, "Factor B cleanly before checking truth-table equivalence.");
    }
    if (kind === 1) {
      const m = [0, 1, 4, 5]; // K-map adjacent pair in 3-var -> ~B!
      const b_val = v % 2;
      const out = b_val === 0 ? 1 : 0;
      return py(`vdig_${v}`, TRACKS[2], "Medium", `K-Map Minimization Minterms m(0,1,4,5) (#${v})`,
        `Minimizing 3-variable SOP sum_m(0,1,4,5) gives (~B). Print output for A=1, B=${b_val}, C=1 -> ${out}.`,
        `A, B, C = 1, ${b_val}, 1\nprint(0)`,
        `A, B, C = 1, ${b_val}, 1\nprint(1 if not B else 0)`,
        `${out}`, "Four adjacent cells spanning A=0/1 & C=0/1 cancel both A and C, leaving ~B.");
    }
    if (kind === 2) {
      const states = 5 + (v % 4);
      const binFF = Math.ceil(Math.log2(states));
      return py(`vdig_${v}`, TRACKS[2], "Easy", `Binary vs One-Hot FF Count for ${states}-State FSM (#${v})`,
        `Print 'Binary OneHot' flip-flop counts for a ${states}-state FSM (${binFF} ${states}).`,
        `import math\nstates = ${states}\nprint("0 0")`,
        `import math\nstates = ${states}\nprint(math.ceil(math.log2(states)), states)`,
        `${binFF} ${states}`, "Binary uses ceil(log2(N)) flops; One-Hot assigns 1 flop per state.");
    }
    if (kind === 3) {
      const j = (v >> 0) & 1, k = (v >> 1) & 1, q = (v >> 2) & 1;
      const d = (j & (q ^ 1)) | ((k ^ 1) & q);
      return py(`vdig_${v}`, TRACKS[2], "Medium", `D-to-JK Flip-Flop Conversion Equation (#${v})`,
        `Compute next Q via D = (J & ~Q) | (~K & Q) for J=${j}, K=${k}, present Q=${q} -> ${d}.`,
        `J, K, Q = ${j}, ${k}, ${q}\nprint(0)`,
        `J, K, Q = ${j}, ${k}, ${q}\nD = (J and not Q) or (not K and Q)\nprint(1 if D else 0)`,
        `${d}`, "Characteristic equation Q_next = J(~Q) + (~K)Q.");
    }
    const bin = 3 + v;
    const gray = bin ^ (bin >> 1);
    return py(`vdig_${v}`, TRACKS[2], "Medium", `Async FIFO Binary-to-Gray Pointer (#${v})`,
      `Convert binary FIFO pointer ${bin} to Gray code via (bin ^ (bin >> 1)) -> ${gray}.`,
      `b = ${bin}\nprint(0)`,
      `b = ${bin}\nprint(b ^ (b >> 1))`,
      `${gray}`, "Gray pointers flip strictly 1 bit per increment eliminating CDC skew.");
  });

  // 4. Verification Practice (20)
  const verList = Array.from({ length: 20 }, (_, i) => {
    const n = i + 1;
    const specs = [
      ["Full Adder Exhaustive Self-Checking Testbench", ["$display", "always", "initial", "for ("], "Iterate all 8 input vectors verifying `{cout, sum} === a+b+cin`."],
      ["Clock (10ns Period) & Active-Low Reset Generator", ["always #5 clk = ~clk", "rst_n = 0", "rst_n = 1"], "Ensure clock initializes to 0 cleanly before `#5 clk = ~clk` toggles."],
      ["Spot the RTL Bug: Blocking `=` inside Sequential Flip-Flop Pipeline", ["<=", "posedge clk"], "Replace blocking `=` inside `always @(posedge clk)` with `<=`."],
      ["Spot the RTL Bug: Unintended Latch in Combinational Case", ["default:", "always @(*)"], "Assign defaults to all combinational outputs to kill latches."],
      ["Spot the RTL Bug: Synchronous FIFO Missing Simultaneous R/W Guard", ["wr_en && !full", "rd_en && !empty"], "Ensure simultaneous read/write on mid-fill keeps occupancy accurate."],
      ["Memory Controller Read-After-Write Verification Loop", ["mem_write", "mem_read", "assert"], "Verify written burst data matches readback across random banks."],
      ["SystemVerilog Assertion: Grant Only After Request", ["req", "gnt", "|->", "assert property"], "Check `$rose(gnt) |-> $past(req)` or `gnt |-> req` cleanly."],
      ["Assertion: Reset Must Force FIFO Empty & !Full", ["!rst_n", "empty", "!full"], "Immediate reset invariant check preventing post-reset garbage."],
      ["Functional Coverage Calculation (`covergroup` bins)", ["covergroup", "bins", "$get_coverage"], "Compute hit_bins / total_bins across cross coverage matrix."],
      ["Basic UVM Environment Instantiating Agent + Scoreboard", ["uvm_env", "build_phase", "connect_phase"], "Connect monitor `ap.connect(sb.analysis_export)` in `connect_phase`."]
    ][i % 10];
    return rtl(
      `vver_${n}`, TRACKS[3], i < 7 ? "Easy" : i < 14 ? "Medium" : "Hard",
      `${specs[0]} (#${n})`,
      `Verification Challenge: ${specs[0]} — ${specs[2]}`,
      "verilog",
      `// ${specs[0]}\n// Ensure clean implementation of: ${specs[1].join(", ")}\n`,
      `// Verified Solution Blueprint:\n${specs[1].join(" ; ")}\n// Why: ${specs[2]}\n`,
      specs[1],
      `Verification Pattern Passed: ${specs[0]}`,
      specs[2]
    );
  });

  // 5. Timing & Physical Design Practice (20) — Python live STA / SDC / PD calculations
  const staList = Array.from({ length: 20 }, (_, i) => {
    const v = i + 1;
    const mode = i % 5;
    if (mode === 0) {
      const tclk = 5.0, tcq = 0.4, tcomb = 3.2 + (v % 4) * 0.3, tsu = 0.25, skew = 0.15;
      const slack = (tclk + skew - (tcq + tcomb + tsu)).toFixed(2);
      return py(`vsta_${v}`, TRACKS[4], "Medium", `STA Setup Time Slack Calculation (#${v})`,
        `Given Tclk=5.0ns, Skew=+0.15ns, Tcq=0.40ns, Tcomb=${tcomb.toFixed(2)}ns, Tsetup=0.25ns -> compute Setup Slack (${slack} ns).`,
        `tclk, skew, tcq, tcomb, tsu = 5.0, 0.15, 0.4, ${tcomb.toFixed(2)}, 0.25\nprint("0.00 ns")`,
        `tclk, skew, tcq, tcomb, tsu = 5.0, 0.15, 0.4, ${tcomb.toFixed(2)}, 0.25\nslack = (tclk + skew) - (tcq + tcomb + tsu)\nprint(f"{slack:.2f} ns")`,
        `${slack} ns`, "Setup Slack = Required (Tclk + Tskew - Tsetup) - Arrival (Tcq + Tcomb).");
    }
    if (mode === 1) {
      const tcq = 0.22, tcomb = 0.10 + (v % 3) * 0.08, thold = 0.18, skew = 0.12;
      const slack = ((tcq + tcomb) - (thold + skew)).toFixed(2);
      return py(`vsta_${v}`, TRACKS[4], "Medium", `STA Hold Time Slack Check (#${v})`,
        `Given Tcq=0.22ns, Tcomb_min=${tcomb.toFixed(2)}ns, Thold=0.18ns, Skew=+0.12ns -> compute Hold Slack (${slack} ns).`,
        `tcq, tcomb, thold, skew = 0.22, ${tcomb.toFixed(2)}, 0.18, 0.12\nprint("0.00 ns")`,
        `tcq, tcomb, thold, skew = 0.22, ${tcomb.toFixed(2)}, 0.18, 0.12\nslack = (tcq + tcomb) - (thold + skew)\nprint(f"{slack:.2f} ns")`,
        `${slack} ns`, "Notice Hold checks the SAME clock edge and ignores Tclk completely!");
    }
    if (mode === 2) {
      const mhz = 100 + (v % 5) * 50;
      const period = (1000 / mhz).toFixed(2);
      return rtl(`vsta_${v}`, TRACKS[4], "Easy", `SDC create_clock & Async Reset False Path (#${v})`,
        `Write SDC creating ${mhz} MHz clock (period ${period}ns) on port clk plus set_false_path on rst_n.`, "verilog",
        `# Write SDC constraint for ${mhz} MHz clk\n`,
        `create_clock -name sys_clk -period ${period} [get_ports clk]\nset_false_path -from [get_ports rst_n]\n`,
        ["create_clock", "-period", "set_false_path"],
        `SDC Verified: ${mhz} MHz (${period}ns) constraint + false path valid`,
        "Use `create_clock -period` in nanoseconds and `set_false_path` for async resets.");
    }
    if (mode === 3) {
      const stdArea = 40000 + v * 1500, dieArea = 80000;
      const util = Math.round((stdArea / dieArea) * 100);
      return py(`vsta_${v}`, TRACKS[4], "Medium", `Floorplan Core Utilization Density Check (#${v})`,
        `Core Area = 80000 um^2, StdCell Area = ${stdArea} um^2 -> compute Utilization % (${util}%).`,
        `std_area, core_area = ${stdArea}, ${dieArea}\nprint("0%")`,
        `std_area, core_area = ${stdArea}, ${dieArea}\nprint(f"{round((std_area / core_area) * 100)}%")`,
        `${util}%`, "Keep initial floorplan utilization near 65-75% for clean CTS & routing.");
    }
    const maxDelay = 3.2 + (v % 4) * 0.4;
    const fmax = Math.floor(1000 / maxDelay);
    return py(`vsta_${v}`, TRACKS[4], "Hard", `Critical Path Fmax Budget Estimation (#${v})`,
      `Minimum safe clock period along critical path = ${maxDelay.toFixed(2)} ns -> compute Fmax MHz (${fmax} MHz).`,
      `t_min = ${maxDelay.toFixed(2)}\nprint("0 MHz")`,
      `t_min = ${maxDelay.toFixed(2)}\nprint(f"{int(1000 / t_min)} MHz")`,
      `${fmax} MHz`, "Fmax (MHz) = 1000 / Tmin_ns.");
  });

  // 6. VLSI Technical Interview Lab (20)
  const intList = Array.from({ length: 20 }, (_, i) => {
    const v = i + 1;
    const bank = [
      ["Calculate Dynamic Switching Power P = alpha * C * V^2 * f", 0.2, 10e-12, 1.0, 500e6, "mW", (a,c,vd,f)=> `${(a*c*vd*vd*f*1000).toFixed(2)} mW`],
      ["6T SRAM Cell Ratio check: Wpd=2.4um, Wpg=1.5um (CR > 1.2?)", 2.4, 1.5, 0, 0, "CR", (pd,pg)=> `CR=${(pd/pg).toFixed(2)} PASS`],
      ["ATPG Compression Ratio: 400 internal chains / 8 ATE scan pins", 400, 8, 0, 0, "X", (c,p)=> `${Math.floor(c/p)}x Compression`],
      ["Transmission Gate vs Single NMOS Logic '1' Vout (VDD=1.8V, Vth=0.4V)", 1.8, 0.4, 0, 0, "V", (vd,vt)=> `TG=1.80V vs NMOS=${(vd-vt).toFixed(2)}V`]
    ][i % 4];
    const exp = bank[6](bank[1], bank[2], bank[3], bank[4]);
    return py(
      `vint_${v}`, TRACKS[5], i < 7 ? "Easy" : i < 15 ? "Medium" : "Hard",
      `${bank[0]} (#${v})`,
      `Technical Interview Calculation: ${bank[0]} -> expected '${exp}'.`,
      `# Compute technical VLSI metric cleanly\nprint("")`,
      bank[5] === "mW"
        ? `a, c, vdd, f = ${bank[1]}, ${bank[2]}, ${bank[3]}, ${bank[4]}\nprint(f"{a*c*vdd*vdd*f*1000:.2f} mW")`
        : bank[5] === "CR"
        ? `wpd, wpg = ${bank[1]}, ${bank[2]}\ncr = wpd / wpg\nprint(f"CR={cr:.2f} " + ("PASS" if cr > 1.2 else "FAIL"))`
        : bank[5] === "X"
        ? `chains, pins = ${bank[1]}, ${bank[2]}\nprint(f"{chains // pins}x Compression")`
        : `vdd, vth = ${bank[1]}, ${bank[2]}\nprint(f"TG={vdd:.2f}V vs NMOS={vdd - vth:.2f}V")`,
      exp,
      "Verify semiconductor physics & DFT formulas cleanly in interview problems."
    );
  });

  const ALL = [...rtlList, ...svList, ...digList, ...verList, ...staList, ...intList].map((p, idx) => ({
    ...p,
    num: idx + 1
  }));

  return { tracks: TRACKS, problems: ALL };
})();
