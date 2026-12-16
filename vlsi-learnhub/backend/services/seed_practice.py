"""
13 Verilog HDL Coding Practice Problems with real self-checking testbenches
covering every core RTL topic required for Second-Year VLSI learners.
"""

CODING_PROBLEMS_DATA = [
    {
        "slug": "basic-verilog-wire-driver",
        "title": "Basic Verilog: Conditional LED & Bus Inverter",
        "topic": "Basic Verilog Programs",
        "difficulty": "Easy",
        "description": (
            "Write a Verilog module `led_driver` with two 4-bit inputs `sw_a` and `sw_b`, "
            "a 1-bit control signal `invert`, and a 4-bit output `led`. When `invert` is 0, "
            "`led` equals `sw_a & sw_b`. When `invert` is 1, `led` equals the bitwise inverse `~(sw_a & sw_b)`."
        ),
        "module_signature": "module led_driver(input [3:0] sw_a, input [3:0] sw_b, input invert, output [3:0] led);",
        "sample_input": "sw_a = 4'b1100, sw_b = 4'b1010, invert = 1'b1",
        "expected_output": "led = 4'b0111",
        "starter_code": """module led_driver(
    input  [3:0] sw_a,
    input  [3:0] sw_b,
    input        invert,
    output [3:0] led
);
    // Write continuous assignment here

endmodule
""",
        "testbench_code": """`timescale 1ns/1ps
module tb;
    reg [3:0] sw_a, sw_b;
    reg invert;
    wire [3:0] led;
    led_driver dut(.sw_a(sw_a), .sw_b(sw_b), .invert(invert), .led(led));
    initial begin
        sw_a = 4'b1100; sw_b = 4'b1010; invert = 0; #5;
        if (led !== 4'b1000) begin $display("FAIL case1 got %b", led); $finish; end
        invert = 1; #5;
        if (led !== 4'b0111) begin $display("FAIL case2 got %b", led); $finish; end
        sw_a = 4'b1111; sw_b = 4'b0101; invert = 0; #5;
        if (led !== 4'b0101) begin $display("FAIL case3 got %b", led); $finish; end
        $display("ALL_TESTS_PASSED");
        $finish;
    end
endmodule
""",
        "hints": ["Use continuous assign with the ternary conditional operator `invert ? ... : ...`."],
        "test_cases": [
            {"input": "sw_a=1100, sw_b=1010, invert=0", "expected": "led=1000"},
            {"input": "sw_a=1100, sw_b=1010, invert=1", "expected": "led=0111"},
            {"input": "sw_a=1111, sw_b=0101, invert=0", "expected": "led=0101"},
        ],
    },
    {
        "slug": "logic-gates-unit",
        "title": "Universal & Arithmetic Logic Gates Array",
        "topic": "Logic Gates",
        "difficulty": "Easy",
        "description": (
            "Implement module `logic_gates` taking 1-bit inputs `a` and `b` and computing five outputs: "
            "`y_and` (a & b), `y_or` (a | b), `y_xor` (a ^ b), `y_nand` (~(a & b)), and `y_xnor` (~(a ^ b))."
        ),
        "module_signature": "module logic_gates(input a, input b, output y_and, output y_or, output y_xor, output y_nand, output y_xnor);",
        "sample_input": "a = 1, b = 0",
        "expected_output": "y_and=0, y_or=1, y_xor=1, y_nand=1, y_xnor=0",
        "starter_code": """module logic_gates(
    input  a,
    input  b,
    output y_and,
    output y_or,
    output y_xor,
    output y_nand,
    output y_xnor
);
    // Assign all 5 gate outputs

endmodule
""",
        "testbench_code": """`timescale 1ns/1ps
module tb;
    reg a, b;
    wire y_and, y_or, y_xor, y_nand, y_xnor;
    integer i;
    logic_gates dut(.a(a), .b(b), .y_and(y_and), .y_or(y_or), .y_xor(y_xor), .y_nand(y_nand), .y_xnor(y_xnor));
    initial begin
        for (i = 0; i < 4; i = i + 1) begin
            {a, b} = i[1:0]; #5;
            if (y_and !== (a & b) || y_or !== (a | b) || y_xor !== (a ^ b) ||
                y_nand !== ~(a & b) || y_xnor !== ~(a ^ b)) begin
                $display("FAIL at a=%b b=%b", a, b); $finish;
            end
        end
        $display("ALL_TESTS_PASSED");
        $finish;
    end
endmodule
""",
        "hints": ["Bitwise NAND in Verilog is `~(a & b)` and XNOR is `~(a ^ b)` or `(a ~^ b)`."],
        "test_cases": [
            {"input": "a=0, b=0", "expected": "and=0, or=0, xor=0, nand=1, xnor=1"},
            {"input": "a=1, b=0", "expected": "and=0, or=1, xor=1, nand=1, xnor=0"},
            {"input": "a=1, b=1", "expected": "and=1, or=1, xor=0, nand=0, xnor=1"},
        ],
    },
    {
        "slug": "half-adder-rtl",
        "title": "1-Bit Half Adder",
        "topic": "Half Adder",
        "difficulty": "Easy",
        "description": "Design a 1-bit Half Adder computing `sum = a ^ b` and carry-out `cout = a & b`.",
        "module_signature": "module half_adder(input a, input b, output sum, output cout);",
        "sample_input": "a = 1, b = 1",
        "expected_output": "sum = 0, cout = 1",
        "starter_code": """module half_adder(
    input  a,
    input  b,
    output sum,
    output cout
);
    // Compute sum and carry-out

endmodule
""",
        "testbench_code": """`timescale 1ns/1ps
module tb;
    reg a, b; wire sum, cout; integer i;
    half_adder dut(.a(a), .b(b), .sum(sum), .cout(cout));
    initial begin
        for (i = 0; i < 4; i = i + 1) begin
            {a, b} = i[1:0]; #5;
            if ({cout, sum} !== (a + b)) begin
                $display("FAIL a=%b b=%b -> {cout,sum}=%b", a, b, {cout, sum}); $finish;
            end
        end
        $display("ALL_TESTS_PASSED");
        $finish;
    end
endmodule
""",
        "hints": ["Remember: `{cout, sum} = a + b;` or explicit `sum = a ^ b; cout = a & b;`."],
        "test_cases": [
            {"input": "a=0, b=1", "expected": "sum=1, cout=0"},
            {"input": "a=1, b=1", "expected": "sum=0, cout=1"},
        ],
    },
    {
        "slug": "full-adder-rtl",
        "title": "1-Bit Full Adder with Carry-In",
        "topic": "Full Adder",
        "difficulty": "Easy",
        "description": "Design a 1-bit Full Adder taking `a`, `b`, and `cin`, producing `sum` and `cout` across all 8 input combinations.",
        "module_signature": "module full_adder(input a, input b, input cin, output sum, output cout);",
        "sample_input": "a = 1, b = 1, cin = 1",
        "expected_output": "sum = 1, cout = 1",
        "starter_code": """module full_adder(
    input  a,
    input  b,
    input  cin,
    output sum,
    output cout
);
    // Implement Full Adder Boolean equations

endmodule
""",
        "testbench_code": """`timescale 1ns/1ps
module tb;
    reg a, b, cin; wire sum, cout; integer i;
    full_adder dut(.a(a), .b(b), .cin(cin), .sum(sum), .cout(cout));
    initial begin
        for (i = 0; i < 8; i = i + 1) begin
            {a, b, cin} = i[2:0]; #5;
            if ({cout, sum} !== (a + b + cin)) begin
                $display("FAIL a=%b b=%b cin=%b", a, b, cin); $finish;
            end
        end
        $display("ALL_TESTS_PASSED");
        $finish;
    end
endmodule
""",
        "hints": ["`sum = a ^ b ^ cin;` and `cout = (a & b) | (cin & (a ^ b));`."],
        "test_cases": [
            {"input": "a=1, b=0, cin=1", "expected": "sum=0, cout=1"},
            {"input": "a=1, b=1, cin=1", "expected": "sum=1, cout=1"},
        ],
    },
    {
        "slug": "mux-4to1-rtl",
        "title": "4-to-1 Data Multiplexer",
        "topic": "Multiplexer",
        "difficulty": "Easy",
        "description": "Design a 4-to-1 multiplexer choosing `d[sel]` onto 1-bit output `y`, where `d` is `input [3:0]` and `sel` is `input [1:0]`.",
        "module_signature": "module mux4to1(input [3:0] d, input [1:0] sel, output reg y);",
        "sample_input": "d = 4'b1010, sel = 2'b11",
        "expected_output": "y = 1",
        "starter_code": """module mux4to1(
    input  [3:0] d,
    input  [1:0] sel,
    output reg   y
);
    // Use always @(*) with case statement

endmodule
""",
        "testbench_code": """`timescale 1ns/1ps
module tb;
    reg [3:0] d; reg [1:0] sel; wire y; integer s;
    mux4to1 dut(.d(d), .sel(sel), .y(y));
    initial begin
        d = 4'b1010;
        for (s = 0; s < 4; s = s + 1) begin
            sel = s[1:0]; #5;
            if (y !== d[sel]) begin $display("FAIL sel=%b got=%b exp=%b", sel, y, d[sel]); $finish; end
        end
        d = 4'b0110;
        for (s = 0; s < 4; s = s + 1) begin
            sel = s[1:0]; #5;
            if (y !== d[sel]) begin $display("FAIL sel=%b", sel); $finish; end
        end
        $display("ALL_TESTS_PASSED");
        $finish;
    end
endmodule
""",
        "hints": ["Map `2'b00 -> d[0]`, `2'b01 -> d[1]`, `2'b10 -> d[2]`, `2'b11 -> d[3]`."],
        "test_cases": [
            {"input": "d=4'b1010, sel=2'b01", "expected": "y=1"},
            {"input": "d=4'b1010, sel=2'b10", "expected": "y=0"},
        ],
    },
    {
        "slug": "demux-1to4-rtl",
        "title": "1-to-4 Demultiplexer with Enable",
        "topic": "Demultiplexer",
        "difficulty": "Medium",
        "description": "Route 1-bit input `din` onto `y[sel]` when `en == 1`, while keeping all other bits of `y[3:0]` equal to 0. When `en == 0`, output `4'b0000`.",
        "module_signature": "module demux1to4(input din, input [1:0] sel, input en, output reg [3:0] y);",
        "sample_input": "din = 1, sel = 2'b10, en = 1",
        "expected_output": "y = 4'b0100",
        "starter_code": """module demux1to4(
    input            din,
    input      [1:0] sel,
    input            en,
    output reg [3:0] y
);
    // Avoid latches by initializing y = 4'b0000

endmodule
""",
        "testbench_code": """`timescale 1ns/1ps
module tb;
    reg din, en; reg [1:0] sel; wire [3:0] y;
    demux1to4 dut(.din(din), .sel(sel), .en(en), .y(y));
    initial begin
        en = 0; din = 1; sel = 2'b10; #5;
        if (y !== 4'b0000) begin $display("FAIL disable"); $finish; end
        en = 1; din = 1; sel = 2'b00; #5;
        if (y !== 4'b0001) begin $display("FAIL sel=00"); $finish; end
        sel = 2'b10; #5;
        if (y !== 4'b0100) begin $display("FAIL sel=10"); $finish; end
        din = 0; sel = 2'b11; #5;
        if (y !== 4'b0000) begin $display("FAIL din=0"); $finish; end
        $display("ALL_TESTS_PASSED");
        $finish;
    end
endmodule
""",
        "hints": ["Start `always @(*)` with `y = 4'b0000;` then `if (en) y[sel] = din;`."],
        "test_cases": [
            {"input": "din=1, sel=2'b10, en=1", "expected": "y=4'b0100"},
            {"input": "din=1, sel=2'b10, en=0", "expected": "y=4'b0000"},
        ],
    },
    {
        "slug": "priority-encoder-4to2",
        "title": "4-to-2 Priority Encoder",
        "topic": "Encoder",
        "difficulty": "Medium",
        "description": "Design a 4-to-2 Priority Encoder where `in[3]` has the highest priority and `in[0]` has lowest priority. Assert `valid = 1` when any input bit is 1, else `valid = 0` and `code = 2'b00`.",
        "module_signature": "module priority_encoder_4to2(input [3:0] in, output reg [1:0] code, output reg valid);",
        "sample_input": "in = 4'b0111",
        "expected_output": "code = 2'b10, valid = 1",
        "starter_code": """module priority_encoder_4to2(
    input      [3:0] in,
    output reg [1:0] code,
    output reg       valid
);
    // Implement MSB-first priority encoding

endmodule
""",
        "testbench_code": """`timescale 1ns/1ps
module tb;
    reg [3:0] in; wire [1:0] code; wire valid;
    priority_encoder_4to2 dut(.in(in), .code(code), .valid(valid));
    initial begin
        in = 4'b0000; #5; if (valid !== 0 || code !== 2'b00) begin $display("FAIL zero"); $finish; end
        in = 4'b0001; #5; if (valid !== 1 || code !== 2'b00) begin $display("FAIL bit0"); $finish; end
        in = 4'b0011; #5; if (valid !== 1 || code !== 2'b01) begin $display("FAIL bit1"); $finish; end
        in = 4'b0110; #5; if (valid !== 1 || code !== 2'b10) begin $display("FAIL bit2"); $finish; end
        in = 4'b1011; #5; if (valid !== 1 || code !== 2'b11) begin $display("FAIL bit3"); $finish; end
        $display("ALL_TESTS_PASSED");
        $finish;
    end
endmodule
""",
        "hints": ["Check `if (in[3])` first, then `else if (in[2])`, down to `in[0]`, and `else` for valid=0."],
        "test_cases": [
            {"input": "in=4'b0000", "expected": "code=00, valid=0"},
            {"input": "in=4'b1011", "expected": "code=11, valid=1"},
        ],
    },
    {
        "slug": "decoder-3to8-rtl",
        "title": "3-to-8 Binary Decoder with Enable",
        "topic": "Decoder",
        "difficulty": "Easy",
        "description": "Implement a 3-to-8 decoder setting output bit `y[in] = 1` when `en = 1`, and `8'b0` when `en = 0`.",
        "module_signature": "module decoder3to8(input [2:0] in, input en, output reg [7:0] y);",
        "sample_input": "in = 3'd5, en = 1",
        "expected_output": "y = 8'b0010_0000",
        "starter_code": """module decoder3to8(
    input      [2:0] in,
    input            en,
    output reg [7:0] y
);
    // Decode 3-bit address to one-hot 8-bit line

endmodule
""",
        "testbench_code": """`timescale 1ns/1ps
module tb;
    reg [2:0] in; reg en; wire [7:0] y; integer k;
    decoder3to8 dut(.in(in), .en(en), .y(y));
    initial begin
        en = 0; in = 3'd4; #5; if (y !== 8'b0) begin $display("FAIL en=0"); $finish; end
        en = 1;
        for (k = 0; k < 8; k = k + 1) begin
            in = k[2:0]; #5;
            if (y !== (8'b1 << k)) begin $display("FAIL k=%0d y=%b", k, y); $finish; end
        end
        $display("ALL_TESTS_PASSED");
        $finish;
    end
endmodule
""",
        "hints": ["`if (!en) y = 8'b0; else y = (8'b1 << in);`"],
        "test_cases": [
            {"input": "in=3'd5, en=1", "expected": "y=8'b00100000"},
            {"input": "in=3'd5, en=0", "expected": "y=8'b00000000"},
        ],
    },
    {
        "slug": "dff-async-reset",
        "title": "Positive-Edge D Flip-Flop with Async Active-Low Reset",
        "topic": "Flip-Flops",
        "difficulty": "Medium",
        "description": "Build a positive-edge triggered D flip-flop with asynchronous active-low reset (`rst_n`) and synchronous enable (`en`).",
        "module_signature": "module dff_async_rst(input clk, input rst_n, input en, input d, output reg q);",
        "sample_input": "rst_n = 0 -> 1, en = 1, d = 1 at posedge clk",
        "expected_output": "q = 0 on reset, then q = 1 on posedge clk",
        "starter_code": """module dff_async_rst(
    input      clk,
    input      rst_n,
    input      en,
    input      d,
    output reg q
);
    // Use non-blocking <= inside always @(posedge clk or negedge rst_n)

endmodule
""",
        "testbench_code": """`timescale 1ns/1ps
module tb;
    reg clk=0, rst_n=0, en=0, d=1; wire q;
    always #5 clk = ~clk;
    dff_async_rst dut(.clk(clk), .rst_n(rst_n), .en(en), .d(d), .q(q));
    initial begin
        #2; if (q !== 1'b0) begin $display("FAIL async rst"); $finish; end
        @(negedge clk); rst_n = 1; en = 0; d = 1;
        @(posedge clk); #1; if (q !== 1'b0) begin $display("FAIL hold when en=0"); $finish; end
        @(negedge clk); en = 1; d = 1;
        @(posedge clk); #1; if (q !== 1'b1) begin $display("FAIL capture d=1"); $finish; end
        #2; rst_n = 0; #1; if (q !== 1'b0) begin $display("FAIL immediate rst_n"); $finish; end
        $display("ALL_TESTS_PASSED");
        $finish;
    end
endmodule
""",
        "hints": ["Sensitivity list: `always @(posedge clk or negedge rst_n)` and check `if (!rst_n) q <= 1'b0; else if (en) q <= d;`."],
        "test_cases": [
            {"input": "rst_n=0", "expected": "q=0 immediately"},
            {"input": "rst_n=1, en=1, d=1, posedge clk", "expected": "q=1"},
        ],
    },
    {
        "slug": "counter-4bit-updown",
        "title": "4-Bit Synchronous Up/Down Counter",
        "topic": "Counters",
        "difficulty": "Medium",
        "description": "Design a 4-bit synchronous counter with synchronous reset (`rst`), enable (`en`), and direction control (`up_down`: 1 counts up, 0 counts down).",
        "module_signature": "module up_down_counter(input clk, input rst, input en, input up_down, output reg [3:0] count);",
        "sample_input": "rst=1 -> count=0, then en=1, up_down=1 for 3 clocks",
        "expected_output": "count = 4'd3",
        "starter_code": """module up_down_counter(
    input            clk,
    input            rst,
    input            en,
    input            up_down,
    output reg [3:0] count
);
    // Synchronous reset + up/down counting

endmodule
""",
        "testbench_code": """`timescale 1ns/1ps
module tb;
    reg clk=0, rst=1, en=0, up_down=1; wire [3:0] count;
    always #5 clk = ~clk;
    up_down_counter dut(.clk(clk), .rst(rst), .en(en), .up_down(up_down), .count(count));
    initial begin
        @(posedge clk); #1; if (count !== 4'd0) begin $display("FAIL rst"); $finish; end
        rst = 0; en = 1; up_down = 1;
        repeat(3) @(posedge clk);
        #1; if (count !== 4'd3) begin $display("FAIL up count=%d", count); $finish; end
        up_down = 0;
        @(posedge clk); #1; if (count !== 4'd2) begin $display("FAIL down count=%d", count); $finish; end
        $display("ALL_TESTS_PASSED");
        $finish;
    end
endmodule
""",
        "hints": ["Inside `always @(posedge clk)`, prioritize `if (rst) count <= 4'd0; else if (en) ...`."],
        "test_cases": [
            {"input": "rst=1", "expected": "count=0"},
            {"input": "3 cycles up_down=1", "expected": "count=3"},
        ],
    },
    {
        "slug": "shift-register-4bit",
        "title": "4-Bit Loadable Serial/Parallel Shift Register",
        "topic": "Shift Registers",
        "difficulty": "Medium",
        "description": "Build a 4-bit shift register: synchronous reset `rst`, parallel `load` (`q <= p_in`), else when `shift_en` is high shift left inserting `serial_in` at `q[0]` (`q <= {q[2:0], serial_in}`).",
        "module_signature": "module shift_reg_4bit(input clk, input rst, input load, input shift_en, input serial_in, input [3:0] p_in, output reg [3:0] q);",
        "sample_input": "load p_in=4'b1010 -> shift serial_in=1",
        "expected_output": "q = 4'b0101",
        "starter_code": """module shift_reg_4bit(
    input            clk,
    input            rst,
    input            load,
    input            shift_en,
    input            serial_in,
    input      [3:0] p_in,
    output reg [3:0] q
);
    // Parallel load has priority over shift_en

endmodule
""",
        "testbench_code": """`timescale 1ns/1ps
module tb;
    reg clk=0, rst=1, load=0, shift_en=0, serial_in=0;
    reg [3:0] p_in=4'b1010; wire [3:0] q;
    always #5 clk = ~clk;
    shift_reg_4bit dut(.clk(clk), .rst(rst), .load(load), .shift_en(shift_en), .serial_in(serial_in), .p_in(p_in), .q(q));
    initial begin
        @(posedge clk); #1; if (q !== 4'b0000) begin $display("FAIL rst"); $finish; end
        rst = 0; load = 1; @(posedge clk); #1;
        if (q !== 4'b1010) begin $display("FAIL load"); $finish; end
        load = 0; shift_en = 1; serial_in = 1; @(posedge clk); #1;
        if (q !== 4'b0101) begin $display("FAIL shift got=%b", q); $finish; end
        $display("ALL_TESTS_PASSED");
        $finish;
    end
endmodule
""",
        "hints": ["Concatenation makes shifting effortless: `q <= {q[2:0], serial_in};`."],
        "test_cases": [
            {"input": "load=1, p_in=1010", "expected": "q=1010"},
            {"input": "shift_en=1, serial_in=1", "expected": "q=0101"},
        ],
    },
    {
        "slug": "fsm-seq-detector-101",
        "title": "Overlapping 101 Moore Sequence Detector FSM",
        "topic": "FSM",
        "difficulty": "Hard",
        "description": "Design a synchronous Moore FSM detecting overlapping bit pattern `1-0-1` on serial input `din`. Assert `detected = 1` in the `S_101` state; reset synchronously to `IDLE` on `rst = 1`.",
        "module_signature": "module seq_det_101(input clk, input rst, input din, output detected);",
        "sample_input": "din stream: 1, 0, 1, 0, 1",
        "expected_output": "detected pulses after 3rd and 5th clocks",
        "starter_code": """module seq_det_101(
    input  clk,
    input  rst,
    input  din,
    output detected
);
    // Define 4 Moore states: IDLE, S1, S10, S101

endmodule
""",
        "testbench_code": """`timescale 1ns/1ps
module tb;
    reg clk=0, rst=1, din=0; wire detected;
    always #5 clk = ~clk;
    seq_det_101 dut(.clk(clk), .rst(rst), .din(din), .detected(detected));
    initial begin
        @(posedge clk); #1; rst = 0;
        din = 1; @(posedge clk); #1; if (detected !== 0) begin $display("FAIL s1"); $finish; end
        din = 0; @(posedge clk); #1; if (detected !== 0) begin $display("FAIL s10"); $finish; end
        din = 1; @(posedge clk); #1; if (detected !== 1) begin $display("FAIL first 101"); $finish; end
        din = 0; @(posedge clk); #1; if (detected !== 0) begin $display("FAIL overlap s10"); $finish; end
        din = 1; @(posedge clk); #1; if (detected !== 1) begin $display("FAIL overlap 101"); $finish; end
        $display("ALL_TESTS_PASSED");
        $finish;
    end
endmodule
""",
        "hints": ["Notice overlap: from `S_101`, if `din==0`, next state goes directly to `S_10`; if `din==1`, goes to `S_1`."],
        "test_cases": [
            {"input": "din: 1->0->1", "expected": "detected=1"},
            {"input": "overlap din: 0->1", "expected": "detected=1"},
        ],
    },
    {
        "slug": "alu-4bit-rtl",
        "title": "4-Bit Arithmetic Logic Unit (ALU)",
        "topic": "ALU Design",
        "difficulty": "Hard",
        "description": (
            "Design a combinational 4-bit ALU supporting 4 opcodes on `op[1:0]`: "
            "`2'b00`: `A + B`, `2'b01`: `A - B`, `2'b10`: `A & B`, `2'b11`: `A | B`. "
            "Output 4-bit `result` and `zero = (result == 4'b0000)`."
        ),
        "module_signature": "module alu_4bit(input [3:0] a, input [3:0] b, input [1:0] op, output reg [3:0] result, output zero);",
        "sample_input": "a = 4'd7, b = 4'd7, op = 2'b01",
        "expected_output": "result = 4'd0, zero = 1",
        "starter_code": """module alu_4bit(
    input      [3:0] a,
    input      [3:0] b,
    input      [1:0] op,
    output reg [3:0] result,
    output           zero
);
    // Combinational case on op, plus continuous assign for zero

endmodule
""",
        "testbench_code": """`timescale 1ns/1ps
module tb;
    reg [3:0] a, b; reg [1:0] op; wire [3:0] result; wire zero;
    alu_4bit dut(.a(a), .b(b), .op(op), .result(result), .zero(zero));
    initial begin
        a = 4'd6; b = 4'd3; op = 2'b00; #5; if (result !== 4'd9 || zero !== 0) begin $display("FAIL add"); $finish; end
        a = 4'd7; b = 4'd7; op = 2'b01; #5; if (result !== 4'd0 || zero !== 1) begin $display("FAIL sub zero"); $finish; end
        a = 4'b1100; b = 4'b1010; op = 2'b10; #5; if (result !== 4'b1000) begin $display("FAIL and"); $finish; end
        op = 2'b11; #5; if (result !== 4'b1110) begin $display("FAIL or"); $finish; end
        $display("ALL_TESTS_PASSED");
        $finish;
    end
endmodule
""",
        "hints": ["Drive `assign zero = (result == 4'd0);` continuously outside the `always @(*)` block."],
        "test_cases": [
            {"input": "a=6, b=3, op=00 (ADD)", "expected": "result=9, zero=0"},
            {"input": "a=7, b=7, op=01 (SUB)", "expected": "result=0, zero=1"},
        ],
    },
]

