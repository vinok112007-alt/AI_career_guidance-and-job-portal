/**
 * ============================================================================
 * EMBEDDED TECHNICAL LAB — 200 RUNNABLE EMBEDDED C, MCU, DIGITAL, DEBUG,
 * COMMUNICATION, RTOS & FIRMWARE CHALLENGES
 * ============================================================================
 */
window.EMBEDDED_200_LAB = (function () {
  const TRACKS = {
    C: "Embedded C Coding Challenges",
    MCU: "Microcontroller Programming Lab",
    DIG: "Digital Electronics Practice",
    DBG: "Hardware Debugging Lab",
    COM: "Communication Protocol Challenges",
    RTOS: "RTOS Coding Challenges",
    FW: "Firmware Development Challenges"
  };

  function cProg(body, printExpr) {
    return `#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    ${body}\n    ${printExpr}\n    return 0;\n}\n`;
  }

  // 1. Embedded C Coding Challenges (30)
  const cProblems = [
    { title: "Set Bit k in 32-bit Register", diff: "Easy", prompt: "Given reg = 0x04, set bit 5 without altering existing bits and print hex 0x24.", starter: cProg("uint32_t reg = 0x04U;", 'printf("0x%02X\\n", reg);'), sol: cProg("uint32_t reg = 0x04U;\n    reg |= (1U << 5);", 'printf("0x%02X\\n", reg);'), expected: "0x24", hint: "Use bitwise OR with unsigned shift (1U << 5)." },
    { title: "Clear Bit k Safely", diff: "Easy", prompt: "Given reg = 0xFF, clear bit 3 cleanly and print 0xF7.", starter: cProg("uint32_t reg = 0xFFU;", 'printf("0x%02X\\n", reg);'), sol: cProg("uint32_t reg = 0xFFU;\n    reg &= ~(1U << 3);", 'printf("0x%02X\\n", reg);'), expected: "0xF7", hint: "Use reg &= ~(1U << 3)." },
    { title: "Toggle Multiple GPIO Pins", diff: "Easy", prompt: "Toggle bits 1 and 4 on reg = 0x12 and print hex result (0x00).", starter: cProg("uint32_t reg = 0x12U;", 'printf("0x%02X\\n", reg);'), sol: cProg("uint32_t reg = 0x12U;\n    reg ^= ((1U << 1) | (1U << 4));", 'printf("0x%02X\\n", reg);'), expected: "0x00", hint: "XOR toggles targeted bits in a single expression." },
    { title: "Extract 4-Bit Field from Register", diff: "Easy", prompt: "Extract bits [7:4] from 0xAB as an integer and print 10.", starter: cProg("uint32_t reg = 0xABU;\n    uint32_t val = 0;", 'printf("%u\\n", val);'), sol: cProg("uint32_t reg = 0xABU;\n    uint32_t val = (reg >> 4) & 0x0FU;", 'printf("%u\\n", val);'), expected: "10", hint: "Shift right by 4 and mask with 0x0FU." },
    { title: "Write Multi-Bit Field Without Corrupting Neighbors", diff: "Medium", prompt: "Replace bits [5:2] of reg = 0xC3 with 0b1010 (0x0A) and print 0xEB.", starter: cProg("uint32_t reg = 0xC3U;", 'printf("0x%02X\\n", reg);'), sol: cProg("uint32_t reg = 0xC3U;\n    reg = (reg & ~(0x0FU << 2)) | ((0x0AU & 0x0FU) << 2);", 'printf("0x%02X\\n", reg);'), expected: "0xEB", hint: "Clear field mask first, then OR shifted value." },
    { title: "Count Set Bits (Hardware Hamming Weight)", diff: "Easy", prompt: "Count 1-bits in 0xB5 (10110101) using Kernighan's trick and print 5.", starter: cProg("uint32_t x = 0xB5U, cnt = 0;", 'printf("%u\\n", cnt);'), sol: cProg("uint32_t x = 0xB5U, cnt = 0;\n    while (x) { x &= (x - 1U); cnt++; }", 'printf("%u\\n", cnt);'), expected: "5", hint: "x &= (x - 1U) clears lowest set bit per iteration." },
    { title: "Check Power of Two Without Loops", diff: "Easy", prompt: "Verify if n=64 and n=0 are powers of 2; print '1 0'.", starter: cProg("uint32_t a = 64U, b = 0U;", 'printf("%d %d\\n", 0, 0);'), sol: cProg("uint32_t a = 64U, b = 0U;\n    int pa = (a && !(a & (a - 1U))), pb = (b && !(b & (b - 1U)));", 'printf("%d %d\\n", pa, pb);'), expected: "1 0", hint: "Remember to guard against n == 0." },
    { title: "Endianness Swap 16-bit Big-Endian Sensor Word", diff: "Easy", prompt: "Decode Big-Endian bytes {0x01, 0xF4} into decimal 500 safely.", starter: cProg("uint8_t buf[2] = {0x01, 0xF4};\n    uint16_t v = 0;", 'printf("%u\\n", v);'), sol: cProg("uint8_t buf[2] = {0x01, 0xF4};\n    uint16_t v = ((uint16_t)buf[0] << 8) | buf[1];", 'printf("%u\\n", v);'), expected: "500", hint: "Shift MSB left by 8 after casting to uint16_t." },
    { title: "32-bit Byte Swap (HTONL)", diff: "Medium", prompt: "Swap byte order of 0x12345678 and print 0x78563412.", starter: cProg("uint32_t x = 0x12345678U, y = 0;", 'printf("0x%08X\\n", y);'), sol: cProg("uint32_t x = 0x12345678U;\n    uint32_t y = ((x & 0xFFU) << 24) | ((x & 0xFF00U) << 8) | ((x >> 8) & 0xFF00U) | ((x >> 24) & 0xFFU);", 'printf("0x%08X\\n", y);'), expected: "0x78563412", hint: "Mask each byte lane cleanly and reassemble." },
    { title: "Sign-Extend 12-bit Two's Complement Sensor Sample", diff: "Medium", prompt: "Raw 12-bit ADC/Temp value 0xFF6 represents -10. Sign-extend to int16_t and print -10.", starter: cProg("uint16_t raw = 0xFF6U;\n    int16_t val = 0;", 'printf("%d\\n", val);'), sol: cProg("uint16_t raw = 0xFF6U;\n    int16_t val = (raw & 0x800U) ? (int16_t)(raw | 0xF000U) : (int16_t)raw;", 'printf("%d\\n", val);'), expected: "-10", hint: "Check bit 11 (0x800) and OR top 4 bits with 0xF000." },
    { title: "Unsigned Rollover Safe Timer Elapsed Check", diff: "Medium", prompt: "Simulate uint32_t prev=0xFFFFFFFC and now=6; print elapsed ticks (10).", starter: cProg("uint32_t prev = 0xFFFFFFFCU, now = 6U;", 'printf("%u\\n", 0U);'), sol: cProg("uint32_t prev = 0xFFFFFFFCU, now = 6U;\n    uint32_t elapsed = now - prev;", 'printf("%u\\n", elapsed);'), expected: "10", hint: "Unsigned subtraction wraps cleanly mod 2^32." },
    { title: "Circular Ring Buffer Push & Wrap", diff: "Medium", prompt: "With CAP=4, push 10,20,30,40, overwrite with 50, pop oldest -> print 20.", starter: cProg("int rb[4]={0}, head=0, tail=0, cnt=0;", 'printf("%d\\n", 0);'), sol: cProg("int rb[4]={0}, head=0, tail=0, cnt=0;\n    int vals[5]={10,20,30,40,50};\n    for(int i=0;i<5;i++){ if(cnt==4){tail=(tail+1)&3;cnt--;} rb[head]=vals[i]; head=(head+1)&3; cnt++; }\n    int out = rb[tail];", 'printf("%d\\n", out);'), expected: "20", hint: "Advance tail when overwriting a full buffer." },
    { title: "Fixed-Point Q8.8 Multiplication", diff: "Medium", prompt: "Multiply Q8.8 fixed-point 2.5 (0x0280) by 3.0 (0x0300) and print scaled int 7.", starter: cProg("int32_t a = 0x0280, b = 0x0300;", 'printf("%d\\n", 0);'), sol: cProg("int32_t a = 0x0280, b = 0x0300;\n    int32_t prod_q8 = (a * b) >> 8;\n    int res = prod_q8 >> 8;", 'printf("%d\\n", res);'), expected: "7", hint: "Product of Q8.8 x Q8.8 yields Q16.16; shift right by 8 for Q8.8." },
    { title: "Aligned Buffer Address Rounding Up", diff: "Medium", prompt: "Align address 0x20000105 up to next 16-byte DMA boundary (0x20000110).", starter: cProg("uint32_t addr = 0x20000105U;", 'printf("0x%08X\\n", addr);'), sol: cProg("uint32_t addr = 0x20000105U;\n    uint32_t aligned = (addr + 15U) & ~15U;", 'printf("0x%08X\\n", aligned);'), expected: "0x20000110", hint: "(addr + (align - 1)) & ~(align - 1)." },
    { title: "Const Volatile Read-Only Register Pointer", diff: "Easy", prompt: "Declare read-only volatile status simulation printing READY when bit0=1.", starter: cProg("uint32_t hw = 1U;\n    const volatile uint32_t *STAT = &hw;", 'printf("%s\\n", (*STAT & 1U) ? "READY" : "BUSY");'), sol: cProg("uint32_t hw = 1U;\n    const volatile uint32_t *STAT = &hw;", 'printf("%s\\n", (*STAT & 1U) ? "READY" : "BUSY");'), expected: "READY", hint: "const volatile prevents writes while forcing fresh loads." },
    { title: "Function Pointer State Machine Dispatch", diff: "Medium", prompt: "Simulate 2-state FSM (IDLE->RUN) via function pointer array printing STATE_RUN.", starter: "#include <stdio.h>\nconst char* s_idle(void){return \"STATE_IDLE\";}\nconst char* s_run(void){return \"STATE_RUN\";}\nint main(void){\n    const char* (*fsm[2])(void) = {s_idle, s_run};\n    printf(\"%s\\n\", fsm[1]());\n    return 0;\n}\n", sol: "#include <stdio.h>\nconst char* s_idle(void){return \"STATE_IDLE\";}\nconst char* s_run(void){return \"STATE_RUN\";}\nint main(void){\n    const char* (*fsm[2])(void) = {s_idle, s_run};\n    printf(\"%s\\n\", fsm[1]());\n    return 0;\n}\n", expected: "STATE_RUN", hint: "Index function pointer lookup table fsm[state]()." },
    { title: "Reverse Bits in 8-bit SPI Byte", diff: "Medium", prompt: "Flip LSB-first 0x83 (10000011) to MSB-first 0xC1 (11000001) and print 0xC1.", starter: cProg("uint8_t b = 0x83U, r = 0;", 'printf("0x%02X\\n", r);'), sol: cProg("uint8_t b = 0x83U, r = 0;\n    for(int i=0;i<8;i++){ r = (uint8_t)((r << 1) | (b & 1U)); b >>= 1; }", 'printf("0x%02X\\n", r);'), expected: "0xC1", hint: "Shift r left while shifting input bits out right." },
    { title: "Saturating uint8_t Clamped Addition", diff: "Easy", prompt: "Add 200 + 100 clamping cleanly at 255 without wrapping to 44.", starter: cProg("uint8_t a = 200U, b = 100U, res = 0;", 'printf("%u\\n", res);'), sol: cProg("uint8_t a = 200U, b = 100U;\n    uint16_t sum = (uint16_t)a + b;\n    uint8_t res = (sum > 255U) ? 255U : (uint8_t)sum;", 'printf("%u\\n", res);'), expected: "255", hint: "Widen operands before comparison to avoid wrap." },
    { title: "BCD to Binary RTC Register Decode", diff: "Easy", prompt: "Decode DS3231 RTC BCD byte 0x59 into decimal 59.", starter: cProg("uint8_t bcd = 0x59U, dec = 0;", 'printf("%u\\n", dec);'), sol: cProg("uint8_t bcd = 0x59U;\n    uint8_t dec = ((bcd >> 4) * 10U) + (bcd & 0x0FU);", 'printf("%u\\n", dec);'), expected: "59", hint: "Upper nibble * 10 + lower nibble." },
    { title: "Offsetof Simulation Without UB", diff: "Medium", prompt: "Print byte offset of field `len` in `{uint8_t id; uint32_t len;}` (expect 4).", starter: "#include <stdio.h>\n#include <stddef.h>\n#include <stdint.h>\ntypedef struct { uint8_t id; uint32_t len; } Pkt;\nint main(void){ printf(\"%zu\\n\", offsetof(Pkt, len)); return 0; }\n", sol: "#include <stdio.h>\n#include <stddef.h>\n#include <stdint.h>\ntypedef struct { uint8_t id; uint32_t len; } Pkt;\nint main(void){ printf(\"%zu\\n\", offsetof(Pkt, len)); return 0; }\n", expected: "4", hint: "Use standard <stddef.h> offsetof macro." },
    { title: "CRC-8 Checksum Polynomial 0x07", diff: "Hard", prompt: "Compute CRC-8 (poly 0x07, init 0x00) for {0xBE, 0xEF} -> print hex.", starter: cProg("uint8_t data[2]={0xBE,0xEF}, crc=0;\n    for(int i=0;i<2;i++){ crc^=data[i]; for(int b=0;b<8;b++) crc=(crc&0x80)?((crc<<1)^0x07):(crc<<1); }", 'printf("0x%02X\\n", crc);'), sol: cProg("uint8_t data[2]={0xBE,0xEF}, crc=0;\n    for(int i=0;i<2;i++){ crc^=data[i]; for(int b=0;b<8;b++) crc=(crc&0x80)?((crc<<1)^0x07):(crc<<1); }", 'printf("0x%02X\\n", crc);'), expected: "0x92", hint: "Shift MSB out and XOR generator poly 0x07 when MSB==1." },
    { title: "Swap Nibbles Inside Byte", diff: "Easy", prompt: "Swap high/low 4 bits of 0xA3 -> print 0x3A.", starter: cProg("uint8_t b = 0xA3U, s = 0;", 'printf("0x%02X\\n", s);'), sol: cProg("uint8_t b = 0xA3U;\n    uint8_t s = (uint8_t)(((b & 0x0FU) << 4) | ((b & 0xF0U) >> 4));", 'printf("0x%02X\\n", s);'), expected: "0x3A", hint: "Rotate byte by 4 bits using masks." },
    { title: "Isolated Parity Bit Check", diff: "Easy", prompt: "Compute even-parity bit (1 if odd set bits, 0 if even) of 0x2F (5 set bits -> 1).", starter: cProg("uint8_t x = 0x2FU, p = 0;", 'printf("%u\\n", p);'), sol: cProg("uint8_t x = 0x2FU, p = 0;\n    while(x){ p ^= (x & 1U); x >>= 1; }", 'printf("%u\\n", p);'), expected: "1", hint: "XOR every bit of x together." },
    { title: "Integer Linear Interpolation (LUT)", diff: "Medium", prompt: "Interpolate ADC=250 between (200->1000) and (300->2000) cleanly printing 1500.", starter: cProg("int x=250, x0=200, x1=300, y0=1000, y1=2000;\n    int y = y0 + ((x - x0) * (y1 - y0)) / (x1 - x0);", 'printf("%d\\n", y);'), sol: cProg("int x=250, x0=200, x1=300, y0=1000, y1=2000;\n    int y = y0 + ((x - x0) * (y1 - y0)) / (x1 - x0);", 'printf("%d\\n", y);'), expected: "1500", hint: "Multiply before integer division to preserve precision." },
    { title: "Detect Stack Painting High-Water Mark", diff: "Medium", prompt: "Count untouched 0xA5 slots from bottom of 8-word simulated stack {0xA5,0xA5,0xA5,99,1,2,3,4} -> print 3.", starter: cProg("uint8_t stk[8]={0xA5,0xA5,0xA5,99,1,2,3,4}; int free=0;\n    while(free<8 && stk[free]==0xA5) free++;", 'printf("%d\\n", free);'), sol: cProg("uint8_t stk[8]={0xA5,0xA5,0xA5,99,1,2,3,4}; int free=0;\n    while(free<8 && stk[free]==0xA5) free++;", 'printf("%d\\n", free);'), expected: "3", hint: "Scan from stack limit toward top until pattern breaks." },
    { title: "Safe Bounded String Copy Without strcpy", diff: "Easy", prompt: "Copy 'EMBEDDED_SYS' into 8-byte buffer ensuring null terminator -> print 'EMBEDDE'.", starter: cProg("const char *src=\"EMBEDDED_SYS\"; char dst[8];\n    int i=0; while(i<7 && src[i]){ dst[i]=src[i]; i++; } dst[i]='\\0';", 'printf("%s\\n", dst);'), sol: cProg("const char *src=\"EMBEDDED_SYS\"; char dst[8];\n    int i=0; while(i<7 && src[i]){ dst[i]=src[i]; i++; } dst[i]='\\0';", 'printf("%s\\n", dst);'), expected: "EMBEDDE", hint: "Always reserve 1 byte for trailing NUL." },
    { title: "Gray Code Encoder for Rotary Encoder", diff: "Medium", prompt: "Convert binary 5 (0101) to 3-bit Gray code (0111 = 7) using n ^ (n >> 1).", starter: cProg("uint32_t n = 5U;\n    uint32_t g = n ^ (n >> 1);", 'printf("%u\\n", g);'), sol: cProg("uint32_t n = 5U;\n    uint32_t g = n ^ (n >> 1);", 'printf("%u\\n", g);'), expected: "7", hint: "Gray code differs by 1 bit per adjacent integer step." },
    { title: "Moving Average Exponential Filter (Alpha=0.25)", diff: "Medium", prompt: "Update integer EMA y = (3*y + x)/4 across {100,100,200,200} from y=100 -> print 143.", starter: cProg("int y=100, in[4]={100,100,200,200};\n    for(int i=0;i<4;i++) y = (3*y + in[i]) >> 2;", 'printf("%d\\n", y);'), sol: cProg("int y=100, in[4]={100,100,200,200};\n    for(int i=0;i<4;i++) y = (3*y + in[i]) >> 2;", 'printf("%d\\n", y);'), expected: "143", hint: "Divide by 4 using fast shift >> 2." },
    { title: "Debounce 3-Sample Shift Register Filter", diff: "Medium", prompt: "Track 8-bit sample shift history; detect stable press when hist==0x07 (last 3==1).", starter: cProg("int samples[5]={0,1,1,1,0}, hist=0, stable=0;\n    for(int i=0;i<4;i++){ hist=((hist<<1)|samples[i])&0x07; if(hist==0x07) stable=1; }", 'printf("%d\\n", stable);'), sol: cProg("int samples[5]={0,1,1,1,0}, hist=0, stable=0;\n    for(int i=0;i<4;i++){ hist=((hist<<1)|samples[i])&0x07; if(hist==0x07) stable=1; }", 'printf("%d\\n", stable);'), expected: "1", hint: "Keep trailing N-bit window masked by 0x07." },
    { title: "Static Fixed-Block Pool Index Bitmask Allocator", diff: "Hard", prompt: "Find first free slot (bit 0) in pool_mask = 0x0B (bits 0,1,3 taken) -> allocate slot 2 (0x0F).", starter: cProg("uint8_t mask = 0x0BU; int slot = -1;\n    for(int i=0;i<8;i++){ if(!(mask & (1U<<i))){ slot=i; mask |= (1U<<i); break; } }", 'printf("%d 0x%02X\\n", slot, mask);'), sol: cProg("uint8_t mask = 0x0BU; int slot = -1;\n    for(int i=0;i<8;i++){ if(!(mask & (1U<<i))){ slot=i; mask |= (1U<<i); break; } }", 'printf("%d 0x%02X\\n", slot, mask);'), expected: "2 0x0F", hint: "Scan lowest zero bit and mark occupied." }
  ];

  function genParameterized(prefix, cat, count, templates) {
    const out = [];
    for (let i = 0; i < count; i++) {
      const tpl = templates[i % templates.length];
      const v = i + 1;
      const code = tpl.code(v, i);
      out.push({
        id: prefix + "_" + v,
        cat,
        title: tpl.title(v, i),
        diff: i % 3 === 0 ? "Easy" : (i % 3 === 1 ? "Medium" : "Hard"),
        prompt: tpl.prompt(v, i),
        starter: code.starter,
        sol: code.sol,
        expected: code.expected,
        hint: tpl.hint
      });
    }
    return out;
  }

  // 2. Microcontroller Programming Lab (30)
  const mcuProblems = genParameterized("mcu", TRACKS.MCU, 30, [
    {
      title: (v) => `STM32 GPIOA Pin ${v % 16} BSRR Atomic Set`,
      prompt: (v) => `Simulate writing GPIOA->BSRR to atomically set pin ${v % 16} high without touching other pins in ODR.`,
      code: (v) => {
        const pin = v % 16;
        const val = (1 << pin) >>> 0;
        return {
          starter: cProg(`uint32_t BSRR = (1U << ${pin});\n    uint32_t ODR = 0;\n    // Apply lower-16 set mask`, `printf("ODR=0x%04X\\n", ODR);`),
          sol: cProg(`uint32_t BSRR = (1U << ${pin});\n    uint32_t ODR = 0;\n    ODR |= (BSRR & 0xFFFFU);`, `printf("ODR=0x%04X\\n", ODR);`),
          expected: `ODR=0x${val.toString(16).toUpperCase().padStart(4, "0")}`
        };
      },
      hint: "BSRR bits [15:0] set ODR bits cleanly in 1 cycle."
    },
    {
      title: (v) => `Timer PSC/ARR Frequency Calc (#${v})`,
      prompt: (v) => {
        const clk = 84000000;
        const psc = 84;
        const arr = (v % 10 + 1) * 1000;
        const hz = Math.floor(clk / (psc * arr));
        return `With APB clock=84 MHz, PSC=${psc-1} (div ${psc}), ARR=${arr-1} (div ${arr}), print update frequency (${hz} Hz).`;
      },
      code: (v) => {
        const psc = 84;
        const arr = (v % 10 + 1) * 1000;
        const hz = Math.floor(84000000 / (psc * arr));
        return {
          starter: cProg(`uint32_t clk=84000000U, psc_reg=${psc-1}U, arr_reg=${arr-1}U;\n    uint32_t hz = 0;`, `printf("%u Hz\\n", hz);`),
          sol: cProg(`uint32_t clk=84000000U, psc_reg=${psc-1}U, arr_reg=${arr-1}U;\n    uint32_t hz = clk / ((psc_reg + 1U) * (arr_reg + 1U));`, `printf("%u Hz\\n", hz);`),
          expected: `${hz} Hz`
        };
      },
      hint: "Hardware divides by (PSC+1) * (ARR+1)."
    },
    {
      title: (v) => `12-Bit ADC to Millivolts Conversion (#${v})`,
      prompt: (v) => {
        const raw = 512 + (v * 113) % 3500;
        const mv = Math.floor((raw * 3300) / 4095);
        return `Convert 12-bit STM32 ADC sample=${raw} with VREF=3300 mV to integer millivolts (${mv} mV).`;
      },
      code: (v) => {
        const raw = 512 + (v * 113) % 3500;
        const mv = Math.floor((raw * 3300) / 4095);
        return {
          starter: cProg(`uint32_t raw=${raw}U, vref_mv=3300U;\n    uint32_t mv = 0;`, `printf("%u mV\\n", mv);`),
          sol: cProg(`uint32_t raw=${raw}U, vref_mv=3300U;\n    uint32_t mv = (raw * vref_mv) / 4095U;`, `printf("%u mV\\n", mv);`),
          expected: `${mv} mV`
        };
      },
      hint: "Multiply (raw * 3300U) before dividing by 4095U."
    },
    {
      title: (v) => `PWM Duty Cycle CCRx Calculation (#${v})`,
      prompt: (v) => {
        const arr = 999;
        const pct = 15 + ((v * 7) % 75);
        const ccr = Math.floor(((arr + 1) * pct) / 100);
        return `For TIM ARR=${arr} (period 1000 ticks) and target ${pct}% duty, compute CCRx (${ccr}).`;
      },
      code: (v) => {
        const pct = 15 + ((v * 7) % 75);
        const ccr = Math.floor((1000 * pct) / 100);
        return {
          starter: cProg(`uint32_t period=1000U, duty_pct=${pct}U;\n    uint32_t ccr = 0;`, `printf("%u\\n", ccr);`),
          sol: cProg(`uint32_t period=1000U, duty_pct=${pct}U;\n    uint32_t ccr = (period * duty_pct) / 100U;`, `printf("%u\\n", ccr);`),
          expected: `${ccr}`
        };
      },
      hint: "CCR = ((ARR + 1) * duty_pct) / 100."
    },
    {
      title: (v) => `NVIC Priority Grouping Bit Pack (#${v})`,
      prompt: (v) => {
        const pre = v % 4;
        const sub = (v + 1) % 4;
        const nvic = (pre << 2) | sub;
        return `With 4-bit NVIC priority (2 bits Preemption, 2 bits Subpriority), encode Pre=${pre}, Sub=${sub} -> ${nvic}.`;
      },
      code: (v) => {
        const pre = v % 4;
        const sub = (v + 1) % 4;
        const nvic = (pre << 2) | sub;
        return {
          starter: cProg(`uint8_t pre=${pre}U, sub=${sub}U;\n    uint8_t encoded = 0;`, `printf("%u\\n", encoded);`),
          sol: cProg(`uint8_t pre=${pre}U, sub=${sub}U;\n    uint8_t encoded = ((pre & 3U) << 2) | (sub & 3U);`, `printf("%u\\n", encoded);`),
          expected: `${nvic}`
        };
      },
      hint: "Shift 2-bit preemption into bits [3:2] and OR subpriority [1:0]."
    }
  ]);

  // 3. Digital Electronics Practice (28)
  const digProblems = genParameterized("dig", TRACKS.DIG, 28, [
    {
      title: (v) => `LED Series Current-Limiting Resistor (#${v})`,
      prompt: (v) => {
        const vf = 2000;
        const vcc = 3300 + (v % 2) * 1700;
        const ma = 10 + (v % 3) * 5;
        const ohm = Math.floor((vcc - vf) / ma);
        return `Compute R = (VCC - Vf) / I_led for VCC=${vcc}mV, Vf=2000mV, I=${ma}mA -> ${ohm} Ohm.`;
      },
      code: (v) => {
        const vcc = 3300 + (v % 2) * 1700;
        const ma = 10 + (v % 3) * 5;
        const ohm = Math.floor((vcc - 2000) / ma);
        return {
          starter: cProg(`int vcc_mv=${vcc}, vf_mv=2000, i_ma=${ma};\n    int r = 0;`, `printf("%d Ohm\\n", r);`),
          sol: cProg(`int vcc_mv=${vcc}, vf_mv=2000, i_ma=${ma};\n    int r = (vcc_mv - vf_mv) / i_ma;`, `printf("%d Ohm\\n", r);`),
          expected: `${ohm} Ohm`
        };
      },
      hint: "mV divided by mA cancels milli prefixes cleanly into Ohms."
    },
    {
      title: (v) => `Combinational Alarm Logic Gate GateCheck (#${v})`,
      prompt: (v) => {
        const a = (v >> 0) & 1, b = (v >> 1) & 1, c = (v >> 2) & 1;
        const out = (a & b) | (!c ? 1 : 0);
        return `Evaluate Y = (A AND B) OR (NOT C) for A=${a}, B=${b}, C=${c} -> print ${out}.`;
      },
      code: (v) => {
        const a = (v >> 0) & 1, b = (v >> 1) & 1, c = (v >> 2) & 1;
        const out = (a & b) | (!c ? 1 : 0);
        return {
          starter: cProg(`int A=${a}, B=${b}, C=${c};\n    int Y = 0;`, `printf("%d\\n", Y);`),
          sol: cProg(`int A=${a}, B=${b}, C=${c};\n    int Y = (A && B) || (!C);`, `printf("%d\\n", Y);`),
          expected: `${out}`
        };
      },
      hint: "Watch operator precedence between && and ||."
    },
    {
      title: (v) => `Voltage Divider Sensor Scaling (#${v})`,
      prompt: (v) => {
        const vin = 5000 + (v % 4) * 1000;
        const r1 = 10000, r2 = 10000;
        const vout = Math.floor((vin * r2) / (r1 + r2));
        return `Calculate Vout (mV) of resistive divider R1=10k, R2=10k for Vin=${vin}mV -> ${vout} mV.`;
      },
      code: (v) => {
        const vin = 5000 + (v % 4) * 1000;
        const vout = Math.floor((vin * 10000) / 20000);
        return {
          starter: cProg(`uint32_t vin=${vin}U, r1=10000U, r2=10000U;\n    uint32_t vout = 0;`, `printf("%u mV\\n", vout);`),
          sol: cProg(`uint32_t vin=${vin}U, r1=10000U, r2=10000U;\n    uint32_t vout = (vin * r2) / (r1 + r2);`, `printf("%u mV\\n", vout);`),
          expected: `${vout} mV`
        };
      },
      hint: "Vout = Vin * R2 / (R1 + R2)."
    },
    {
      title: (v) => `Setup Timing Slack Margin Verification (#${v})`,
      prompt: (v) => {
        const tclk = 10 + (v % 5) * 2;
        const tco = 2, tcomb = 5 + (v % 3), tsetup = 1;
        const slack = tclk - (tco + tcomb + tsetup);
        return `Compute Setup Slack = Tclk(${tclk}ns) - (Tco(${tco})+Tcomb(${tcomb})+Tsetup(${tsetup})) -> ${slack} ns.`;
      },
      code: (v) => {
        const tclk = 10 + (v % 5) * 2, tcomb = 5 + (v % 3);
        const slack = tclk - (2 + tcomb + 1);
        return {
          starter: cProg(`int tclk=${tclk}, tco=2, tcomb=${tcomb}, tsetup=1;\n    int slack = 0;`, `printf("%d ns\\n", slack);`),
          sol: cProg(`int tclk=${tclk}, tco=2, tcomb=${tcomb}, tsetup=1;\n    int slack = tclk - (tco + tcomb + tsetup);`, `printf("%d ns\\n", slack);`),
          expected: `${slack} ns`
        };
      },
      hint: "Positive slack means design meets setup timing."
    }
  ]);

  // 4. Hardware Debugging Lab (28)
  const dbgProblems = genParameterized("dbg", TRACKS.DBG, 28, [
    {
      title: (v) => `Decode ARM CFSR Fault Bits (#${v})`,
      prompt: (v) => {
        const cases = [
          { cfsr: "0x02000000", msg: "DIVBYZERO" },
          { cfsr: "0x01000000", msg: "UNALIGNED" },
          { cfsr: "0x00020000", msg: "INVSTATE" },
          { cfsr: "0x00008200", msg: "PRECISERR_BFARVALID" }
        ];
        const c = cases[v % 4];
        return `Given SCB->CFSR=${c.cfsr}, identify root Usage/Bus fault flag (${c.msg}).`;
      },
      code: (v) => {
        const cases = [
          { cfsr: "0x02000000U", msg: "DIVBYZERO" },
          { cfsr: "0x01000000U", msg: "UNALIGNED" },
          { cfsr: "0x00020000U", msg: "INVSTATE" },
          { cfsr: "0x00008200U", msg: "PRECISERR_BFARVALID" }
        ];
        const c = cases[v % 4];
        return {
          starter: cProg(`uint32_t cfsr = ${c.cfsr};\n    const char *f = "UNKNOWN";`, `printf("%s\\n", f);`),
          sol: cProg(`uint32_t cfsr = ${c.cfsr};\n    const char *f = (cfsr & (1U<<25)) ? "DIVBYZERO" : (cfsr & (1U<<24)) ? "UNALIGNED" : (cfsr & (1U<<17)) ? "INVSTATE" : (cfsr & 0x8200U) ? "PRECISERR_BFARVALID" : "OTHER";`, `printf("%s\\n", f);`),
          expected: c.msg
        };
      },
      hint: "Bit 25=DIVBYZERO, Bit 24=UNALIGNED, Bit 17=INVSTATE, Bit 15+9=BFARVALID+PRECISERR."
    },
    {
      title: (v) => `I2C NACK & Pull-Up Rise Time Check (#${v})`,
      prompt: (v) => {
        const rpull = 4700;
        const cbus = 50 + (v % 6) * 20; // pF
        const trise = Math.floor(0.8473 * rpull * (cbus * 1e-3)); // ns
        return `Calculate I2C RC rise time (0.8473*Rp*Cb) with Rp=4.7k, Cbus=${cbus}pF (${trise} ns; must be <300ns for 400kHz).`;
      },
      code: (v) => {
        const cbus = 50 + (v % 6) * 20;
        const trise = Math.floor(0.8473 * 4700 * (cbus * 1e-3));
        return {
          starter: cProg(`double rp=4700.0, cb_nf=${cbus}*1e-3;\n    int trise_ns = 0;`, `printf("%d ns\\n", trise_ns);`),
          sol: cProg(`double rp=4700.0, cb_nf=${cbus}*1e-3;\n    int trise_ns = (int)(0.8473 * rp * cb_nf);`, `printf("%d ns\\n", trise_ns);`),
          expected: `${trise} ns`
        };
      },
      hint: "t_r = 0.8473 * R_p * C_bus (between 30% and 70% thresholds)."
    },
    {
      title: (v) => `Watchdog Reset Cause Logger (RCC->CSR #${v})`,
      prompt: (v) => {
        const csr = (v % 2 === 0) ? "0x20000000U" : "0x08000000U";
        const exp = (v % 2 === 0) ? "IWDG_RESET" : "BOR_RESET";
        return `Inspect RCC->CSR=${csr} (bit29=IWDG, bit27=BOR) and log ${exp}.`;
      },
      code: (v) => {
        const csr = (v % 2 === 0) ? "0x20000000U" : "0x08000000U";
        const exp = (v % 2 === 0) ? "IWDG_RESET" : "BOR_RESET";
        return {
          starter: cProg(`uint32_t csr=${csr};\n    const char *why="POR";`, `printf("%s\\n", why);`),
          sol: cProg(`uint32_t csr=${csr};\n    const char *why = (csr & (1U<<29)) ? "IWDG_RESET" : (csr & (1U<<27)) ? "BOR_RESET" : "POR";`, `printf("%s\\n", why);`),
          expected: exp
        };
      },
      hint: "Check IWDGRSTF (bit 29) and BORRSTF (bit 27) before clearing RMVF."
    },
    {
      title: (v) => `SWD / Segger RTT Ring Tail Corruption Check (#${v})`,
      prompt: (v) => {
        const magic = (v % 2 === 0) ? 0xA5A5 : 0xDEAD;
        const exp = (v % 2 === 0) ? "CANARY_OK" : "STACK_OVERFLOW";
        return `Validate stack canary word=0x${magic.toString(16).toUpperCase()} expecting 0xA5A5 -> print ${exp}.`;
      },
      code: (v) => {
        const magic = (v % 2 === 0) ? "0xA5A5U" : "0xDEADU";
        const exp = (v % 2 === 0) ? "CANARY_OK" : "STACK_OVERFLOW";
        return {
          starter: cProg(`uint16_t canary=${magic};`, `printf("%s\\n", "UNKNOWN");`),
          sol: cProg(`uint16_t canary=${magic};`, `printf("%s\\n", canary == 0xA5A5U ? "CANARY_OK" : "STACK_OVERFLOW");`),
          expected: exp
        };
      },
      hint: "Compare bottom guard value against expected canary token."
    }
  ]);

  // 5. Communication Protocol Challenges (28)
  const comProblems = genParameterized("com", TRACKS.COM, 28, [
    {
      title: (v) => `7-Bit I2C Address Left-Shift Read/Write Byte (#${v})`,
      prompt: (v) => {
        const addr7 = 0x40 + (v % 16);
        const rw = v % 2;
        const byteVal = (addr7 << 1) | rw;
        return `Encode 7-bit I2C address 0x${addr7.toString(16).toUpperCase()} with R/W=${rw} into wire byte (0x${byteVal.toString(16).toUpperCase()}).`;
      },
      code: (v) => {
        const addr7 = 0x40 + (v % 16), rw = v % 2;
        const byteVal = (addr7 << 1) | rw;
        return {
          starter: cProg(`uint8_t a7=0x${addr7.toString(16).toUpperCase()}U, rw=${rw}U;\n    uint8_t wire = 0;`, `printf("0x%02X\\n", wire);`),
          sol: cProg(`uint8_t a7=0x${addr7.toString(16).toUpperCase()}U, rw=${rw}U;\n    uint8_t wire = (uint8_t)((a7 << 1) | (rw & 1U));`, `printf("0x%02X\\n", wire);`),
          expected: `0x${byteVal.toString(16).toUpperCase().padStart(2, "0")}`
        };
      },
      hint: "Wire address byte places 7-bit ID in bits [7:1] and R/W bit at bit 0."
    },
    {
      title: (v) => `CAN 2.0B Bus Arbitration Winner (#${v})`,
      prompt: (v) => {
        const idA = 0x100 + (v * 17) % 200;
        const idB = 0x100 + ((v * 31) + 5) % 200;
        const win = Math.min(idA, idB);
        return `Nodes transmit CAN ID 0x${idA.toString(16).toUpperCase()} and 0x${idB.toString(16).toUpperCase()} simultaneously. Print winning ID.`;
      },
      code: (v) => {
        const idA = 0x100 + (v * 17) % 200, idB = 0x100 + ((v * 31) + 5) % 200;
        const win = Math.min(idA, idB);
        return {
          starter: cProg(`uint16_t a=0x${idA.toString(16).toUpperCase()}U, b=0x${idB.toString(16).toUpperCase()}U;\n    uint16_t winner = 0;`, `printf("0x%03X\\n", winner);`),
          sol: cProg(`uint16_t a=0x${idA.toString(16).toUpperCase()}U, b=0x${idB.toString(16).toUpperCase()}U;\n    uint16_t winner = (a < b) ? a : b;`, `printf("0x%03X\\n", winner);`),
          expected: `0x${win.toString(16).toUpperCase()}`
        };
      },
      hint: "Dominant 0 beats recessive 1, so smaller numeric ID wins."
    },
    {
      title: (v) => `Modbus RTU CRC-16 Frame Check (#${v})`,
      prompt: (v) => {
        const reg = v & 0x0F;
        // Precompute exact CRC-16 Modbus in JS
        const frame = [0x01, 0x03, 0x00, reg, 0x00, 0x01];
        let crc = 0xFFFF;
        for (const byte of frame) {
          crc ^= byte;
          for (let b = 0; b < 8; b++) crc = (crc & 1) ? ((crc >> 1) ^ 0xA001) : (crc >> 1);
        }
        return `Compute Modbus RTU CRC-16 (poly 0xA001, init 0xFFFF) over {01,03,00,${reg.toString(16).padStart(2,'0')},00,01}.`;
      },
      code: (v) => {
        const reg = v & 0x0F;
        const frame = [0x01, 0x03, 0x00, reg, 0x00, 0x01];
        let crc = 0xFFFF;
        for (const byte of frame) {
          crc ^= byte;
          for (let b = 0; b < 8; b++) crc = (crc & 1) ? ((crc >> 1) ^ 0xA001) : (crc >> 1);
        }
        const body = `uint8_t f[6]={0x01,0x03,0x00,0x${reg.toString(16).padStart(2,'0')},0x00,0x01};\n    uint16_t crc=0xFFFFU;\n    for(int i=0;i<6;i++){ crc^=f[i]; for(int b=0;b<8;b++) crc=(crc&1U)?((crc>>1)^0xA001U):(crc>>1); }`;
        return {
          starter: cProg(body, `printf("0x%04X\\n", crc);`),
          sol: cProg(body, `printf("0x%04X\\n", crc);`),
          expected: `0x${crc.toString(16).toUpperCase().padStart(4, "0")}`
        };
      },
      hint: "Shift right LSB-first and XOR reversed polynomial 0xA001."
    },
    {
      title: (v) => `UART Baud Divisor Error Percentage (#${v})`,
      prompt: (v) => {
        const baud = 115200;
        const clk = 16000000 + (v % 3) * 8000000;
        const brr = Math.round(clk / baud);
        const actual = Math.floor(clk / brr);
        const err = Math.abs(actual - baud);
        return `Compute integer Hz baud error |actual - ${baud}| for PCLK=${clk/1e6}MHz -> ${err} Hz.`;
      },
      code: (v) => {
        const clk = 16000000 + (v % 3) * 8000000;
        const brr = Math.round(clk / 115200);
        const err = Math.abs(Math.floor(clk / brr) - 115200);
        return {
          starter: cProg(`long clk=${clk}L, target=115200L;\n    long brr=(clk + target/2)/target;\n    long actual=clk/brr;\n    long err=(actual>target)?(actual-target):(target-actual);`, `printf("%ld Hz\\n", err);`),
          sol: cProg(`long clk=${clk}L, target=115200L;\n    long brr=(clk + target/2)/target;\n    long actual=clk/brr;\n    long err=(actual>target)?(actual-target):(target-actual);`, `printf("%ld Hz\\n", err);`),
          expected: `${err} Hz`
        };
      },
      hint: "Keep UART clock error safely below +/- 2% to avoid stop-bit drift."
    }
  ]);

  // 6. RTOS Coding Challenges (28)
  const rtosProblems = genParameterized("rtos", TRACKS.RTOS, 28, [
    {
      title: (v) => `Rate Monotonic CPU Utilization Check (#${v})`,
      prompt: (v) => {
        const c1 = 2 + (v % 2), t1 = 10;
        const c2 = 4 + (v % 3), t2 = 20;
        const pct = Math.round(((c1 / t1) + (c2 / t2)) * 100);
        return `Calculate CPU utilization % for T1(${c1}/${t1}ms) and T2(${c2}/${t2}ms) -> ${pct}%.`;
      },
      code: (v) => {
        const c1 = 2 + (v % 2), c2 = 4 + (v % 3);
        const pct = Math.round(((c1 / 10) + (c2 / 20)) * 100);
        return {
          starter: cProg(`int c1=${c1}, t1=10, c2=${c2}, t2=20;\n    int pct = (c1*100)/t1 + (c2*100)/t2;`, `printf("%d%%\\n", pct);`),
          sol: cProg(`int c1=${c1}, t1=10, c2=${c2}, t2=20;\n    int pct = (c1*100)/t1 + (c2*100)/t2;`, `printf("%d%%\\n", pct);`),
          expected: `${pct}%`
        };
      },
      hint: "U = sum(Ci / Ti); Liu-Layland bound for 2 tasks is 82.8%."
    },
    {
      title: (v) => `Priority Inheritance Resolution Simulator (#${v})`,
      prompt: (v) => {
        const prioL = 1, prioH = 4 + (v % 3);
        return `Task L(prio ${prioL}) holds SPI Mutex when Task H(prio ${prioH}) blocks. Print boosted priority of L (${prioH}).`;
      },
      code: (v) => {
        const prioH = 4 + (v % 3);
        return {
          starter: cProg(`int prioL=1, prioH=${prioH};\n    int effectiveL = (prioH > prioL) ? prioH : prioL;`, `printf("%d\\n", effectiveL);`),
          sol: cProg(`int prioL=1, prioH=${prioH};\n    int effectiveL = (prioH > prioL) ? prioH : prioL;`, `printf("%d\\n", effectiveL);`),
          expected: `${prioH}`
        };
      },
      hint: "Mutex raises holder priority to max waiter priority until unlock."
    },
    {
      title: (v) => `Lock-Free Queue Depth Watermark (#${v})`,
      prompt: (v) => {
        const cap = 16, pushes = 11 + (v % 4), pops = 5;
        const depth = pushes - pops;
        return `Compute remaining items in depth-${cap} queue after ${pushes} ISR pushes and ${pops} task pops (${depth}).`;
      },
      code: (v) => {
        const pushes = 11 + (v % 4), depth = pushes - 5;
        return {
          starter: cProg(`int pushes=${pushes}, pops=5;\n    int remain = pushes - pops;`, `printf("%d\\n", remain);`),
          sol: cProg(`int pushes=${pushes}, pops=5;\n    int remain = pushes - pops;`, `printf("%d\\n", remain);`),
          expected: `${depth}`
        };
      },
      hint: "Track free slots cleanly to detect producer overload early."
    },
    {
      title: (v) => `FreeRTOS Tick-to-Millisecond Macro (#${v})`,
      prompt: (v) => {
        const ticks = 250 + (v * 25), hz = 1000;
        const ms = Math.floor((ticks * 1000) / hz);
        return `With configTICK_RATE_HZ=1000, convert ${ticks} OS ticks to milliseconds (${ms} ms).`;
      },
      code: (v) => {
        const ticks = 250 + (v * 25);
        return {
          starter: cProg(`uint32_t ticks=${ticks}U, hz=1000U;\n    uint32_t ms = (ticks * 1000U) / hz;`, `printf("%u ms\\n", ms);`),
          sol: cProg(`uint32_t ticks=${ticks}U, hz=1000U;\n    uint32_t ms = (ticks * 1000U) / hz;`, `printf("%u ms\\n", ms);`),
          expected: `${ticks} ms`
        };
      },
      hint: "pdMS_TO_TICKS(ms) = (ms * configTICK_RATE_HZ) / 1000."
    }
  ]);

  // 7. Firmware Development Challenges (28)
  const fwProblems = genParameterized("fw", TRACKS.FW, 28, [
    {
      title: (v) => `Bootloader SCB->VTOR Vector Alignment Check (#${v})`,
      prompt: (v) => {
        const offset = 0x08000000 + ((v % 8) + 1) * 0x4000;
        return `Validate that app flash base 0x${offset.toString(16).toUpperCase()} is 512-byte aligned for Cortex-M VTOR -> print VALID.`;
      },
      code: (v) => {
        const offset = 0x08000000 + ((v % 8) + 1) * 0x4000;
        return {
          starter: cProg(`uint32_t vtor=0x${offset.toString(16).toUpperCase()}U;`, `printf("%s\\n", (vtor & 0x1FFU)==0U ? "VALID" : "ALIGN_ERR");`),
          sol: cProg(`uint32_t vtor=0x${offset.toString(16).toUpperCase()}U;`, `printf("%s\\n", (vtor & 0x1FFU)==0U ? "VALID" : "ALIGN_ERR");`),
          expected: "VALID"
        };
      },
      hint: "ARM Cortex-M VTOR lower bits are reserved and require power-of-2 alignment."
    },
    {
      title: (v) => `Dual-Bank OTA Anti-Rollback Version Gate (#${v})`,
      prompt: (v) => {
        const minOtp = 4 + (v % 3), cand = 3 + (v % 4);
        const exp = cand >= minOtp ? "ACCEPT_OTA" : "REJECT_ROLLBACK";
        return `OTP monotonic floor=${minOtp}, OTA header ver=${cand}. Check anti-rollback -> ${exp}.`;
      },
      code: (v) => {
        const minOtp = 4 + (v % 3), cand = 3 + (v % 4);
        const exp = cand >= minOtp ? "ACCEPT_OTA" : "REJECT_ROLLBACK";
        return {
          starter: cProg(`uint32_t otp_floor=${minOtp}U, ota_ver=${cand}U;`, `printf("%s\\n", (ota_ver >= otp_floor) ? "ACCEPT_OTA" : "REJECT_ROLLBACK");`),
          sol: cProg(`uint32_t otp_floor=${minOtp}U, ota_ver=${cand}U;`, `printf("%s\\n", (ota_ver >= otp_floor) ? "ACCEPT_OTA" : "REJECT_ROLLBACK");`),
          expected: exp
        };
      },
      hint: "Only accept candidate images with version >= monotonic OTP counter."
    },
    {
      title: (v) => `Battery Life Budget mAh Calculator (#${v})`,
      prompt: (v) => {
        const capMah = 2000;
        const iAvgUa = 200 + (v % 5) * 50; // 0.2 - 0.4 mA
        const hrs = Math.floor((capMah * 1000) / iAvgUa);
        return `Estimate raw battery hours for ${capMah}mAh Li-Ion at average duty-cycled draw ${iAvgUa}uA (${hrs} h).`;
      },
      code: (v) => {
        const iAvgUa = 200 + (v % 5) * 50;
        const hrs = Math.floor((2000 * 1000) / iAvgUa);
        return {
          starter: cProg(`uint32_t cap_uah=2000000U, i_avg=${iAvgUa}U;\n    uint32_t hrs = cap_uah / i_avg;`, `printf("%u h\\n", hrs);`),
          sol: cProg(`uint32_t cap_uah=2000000U, i_avg=${iAvgUa}U;\n    uint32_t hrs = cap_uah / i_avg;`, `printf("%u h\\n", hrs);`),
          expected: `${hrs} h`
        };
      },
      hint: "Convert mAh to uAh before dividing by average uA."
    },
    {
      title: (v) => `Struct Field Reordering SRAM Saver (#${v})`,
      prompt: (v) => {
        const naive = 12; // {u8, u32, u8} = 12 bytes
        const packed = 8; // {u32, u8, u8} = 8 bytes
        return `Reorder {uint8_t a; uint32_t b; uint8_t c;} to {uint32_t b; uint8_t a; uint8_t c;} printing saved bytes (${naive - packed}).`;
      },
      code: () => ({
        starter: "#include <stdio.h>\n#include <stdint.h>\ntypedef struct { uint8_t a; uint32_t b; uint8_t c; } Bad;\ntypedef struct { uint32_t b; uint8_t a; uint8_t c; } Good;\nint main(void){ printf(\"%zu\\n\", sizeof(Bad) - sizeof(Good)); return 0; }\n",
        sol: "#include <stdio.h>\n#include <stdint.h>\ntypedef struct { uint8_t a; uint32_t b; uint8_t c; } Bad;\ntypedef struct { uint32_t b; uint8_t a; uint8_t c; } Good;\nint main(void){ printf(\"%zu\\n\", sizeof(Bad) - sizeof(Good)); return 0; }\n",
        expected: "4"
      }),
      hint: "Order struct members from largest natural alignment down to smallest."
    }
  ]);

  const ALL = [
    ...cProblems.map((p, idx) => ({ id: "embc_" + (idx + 1), cat: TRACKS.C, ...p })),
    ...mcuProblems,
    ...digProblems,
    ...dbgProblems,
    ...comProblems,
    ...rtosProblems,
    ...fwProblems
  ].map((item, i) => ({ ...item, num: i + 1 }));

  return {
    tracks: Object.values(TRACKS),
    problems: ALL
  };
})();
