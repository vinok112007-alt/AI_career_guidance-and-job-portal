(function () {
  function svgWrap(title, inner) {
    return `
      <svg viewBox="0 0 640 200" width="640" height="200" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="636" height="196" rx="14" fill="#04081a" stroke="#1e3a8a" stroke-width="1.5"/>
        <text x="20" y="26" fill="#67e8f9" font-family="monospace" font-size="12" font-weight="700">${title}</text>
        ${inner}
      </svg>
    `;
  }

  const DIAGRAMS = {
    logic_gate: () => svgWrap("CMOS / Boolean Gate Architecture (NAND2 + XOR Datapath)", `
      <line x1="60" y1="80" x2="150" y2="80" stroke="#22d3ee" stroke-width="2.5"/>
      <line x1="60" y1="125" x2="150" y2="125" stroke="#22d3ee" stroke-width="2.5"/>
      <text x="42" y="84" fill="#e2e8f0" font-family="monospace" font-size="13">A</text>
      <text x="42" y="129" fill="#e2e8f0" font-family="monospace" font-size="13">B</text>
      <path d="M150 62 H205 A40 40 0 0 1 205 142 H150 Z" fill="#172554" stroke="#3b82f6" stroke-width="2.5"/>
      <circle cx="253" cy="102" r="7" fill="#04081a" stroke="#22d3ee" stroke-width="2.5"/>
      <line x1="260" y1="102" x2="345" y2="102" stroke="#a855f7" stroke-width="2.5"/>
      <rect x="345" y="64" width="230" height="76" rx="10" fill="#111942" stroke="#8b5cf6" stroke-width="1.8"/>
      <text x="460" y="96" text-anchor="middle" fill="#e9d5ff" font-family="monospace" font-size="12" font-weight="700">Y = ~(A &amp; B) [4 Transistors]</text>
      <text x="460" y="118" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="11">Universal Gate in CMOS Libraries</text>
    `),

    adder_block: () => svgWrap("1-Bit Full Adder Datapath (Sum & Ripple Carry-Out)", `
      <rect x="190" y="54" width="250" height="114" rx="12" fill="#0f1b47" stroke="#22d3ee" stroke-width="2"/>
      <text x="315" y="95" text-anchor="middle" fill="#67e8f9" font-family="monospace" font-size="14" font-weight="700">FULL ADDER (FA)</text>
      <text x="315" y="118" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="11">Sum = A ^ B ^ Cin</text>
      <text x="315" y="138" text-anchor="middle" fill="#a5f3fc" font-family="monospace" font-size="11">Cout = AB | Cin(A ^ B)</text>
      <line x1="90" y1="78" x2="190" y2="78" stroke="#3b82f6" stroke-width="2.5"/>
      <line x1="90" y1="112" x2="190" y2="112" stroke="#3b82f6" stroke-width="2.5"/>
      <line x1="90" y1="146" x2="190" y2="146" stroke="#a855f7" stroke-width="2.5"/>
      <text x="72" y="82" fill="#e2e8f0" font-family="monospace" font-size="12">A</text>
      <text x="72" y="116" fill="#e2e8f0" font-family="monospace" font-size="12">B</text>
      <text x="58" y="150" fill="#c4b5fd" font-family="monospace" font-size="12">Cin</text>
      <line x1="440" y1="90" x2="545" y2="90" stroke="#10b981" stroke-width="2.5"/>
      <line x1="440" y1="136" x2="545" y2="136" stroke="#f59e0b" stroke-width="2.5"/>
      <text x="554" y="94" fill="#6ee7b7" font-family="monospace" font-size="12">SUM</text>
      <text x="554" y="140" fill="#fcd34d" font-family="monospace" font-size="12">COUT</text>
    `),

    mux_block: () => svgWrap("4:1 Multiplexer & Shannon Expansion Routing", `
      <polygon points="230,52 380,74 380,146 230,168" fill="#172554" stroke="#22d3ee" stroke-width="2.2"/>
      <text x="305" y="114" text-anchor="middle" fill="#67e8f9" font-family="monospace" font-size="14" font-weight="700">4:1 MUX</text>
      <line x1="120" y1="68" x2="230" y2="68" stroke="#3b82f6" stroke-width="2"/><text x="95" y="72" fill="#cbd5e1" font-family="monospace" font-size="11">D0</text>
      <line x1="120" y1="96" x2="230" y2="96" stroke="#3b82f6" stroke-width="2"/><text x="95" y="100" fill="#cbd5e1" font-family="monospace" font-size="11">D1</text>
      <line x1="120" y1="124" x2="230" y2="124" stroke="#3b82f6" stroke-width="2"/><text x="95" y="128" fill="#cbd5e1" font-family="monospace" font-size="11">D2</text>
      <line x1="120" y1="152" x2="230" y2="152" stroke="#3b82f6" stroke-width="2"/><text x="95" y="156" fill="#cbd5e1" font-family="monospace" font-size="11">D3</text>
      <line x1="305" y1="184" x2="305" y2="157" stroke="#f59e0b" stroke-width="2.2"/>
      <text x="315" y="185" fill="#fcd34d" font-family="monospace" font-size="11">SEL[1:0]</text>
      <line x1="380" y1="110" x2="510" y2="110" stroke="#10b981" stroke-width="2.8"/>
      <text x="520" y="114" fill="#6ee7b7" font-family="monospace" font-size="12">Y = D[SEL]</text>
    `),

    flip_flop: () => svgWrap("Edge-Triggered D Flip-Flop (Synchronous RTL Storage)", `
      <rect x="215" y="54" width="190" height="116" rx="12" fill="#172554" stroke="#8b5cf6" stroke-width="2.2"/>
      <polygon points="215,134 233,144 215,154" fill="none" stroke="#22d3ee" stroke-width="2"/>
      <text x="242" y="92" fill="#cbd5e1" font-family="monospace" font-size="13" font-weight="700">D</text>
      <text x="242" y="148" fill="#67e8f9" font-family="monospace" font-size="12">CLK</text>
      <text x="374" y="92" fill="#6ee7b7" font-family="monospace" font-size="13" font-weight="700">Q</text>
      <text x="310" y="122" text-anchor="middle" fill="#c4b5fd" font-family="monospace" font-size="12">Q &lt;= D on posedge</text>
      <line x1="115" y1="88" x2="215" y2="88" stroke="#3b82f6" stroke-width="2.5"/>
      <line x1="115" y1="144" x2="215" y2="144" stroke="#22d3ee" stroke-width="2.5"/>
      <line x1="405" y1="88" x2="515" y2="88" stroke="#10b981" stroke-width="2.5"/>
      <line x1="310" y1="170" x2="310" y2="188" stroke="#f43f5e" stroke-width="2"/>
      <text x="322" y="186" fill="#fda4af" font-family="monospace" font-size="11">rst_n (async reset)</text>
    `),

    clock_timing: () => svgWrap("Static Timing Analysis: Setup (t_su) & Hold (t_h) Clock Window", `
      <path d="M50 135 H140 V75 H250 V135 H370 V75 H490 V135 H590" stroke="#22d3ee" stroke-width="2.5" fill="none"/>
      <text x="60" y="62" fill="#67e8f9" font-family="monospace" font-size="11">CLK</text>
      <line x1="250" y1="55" x2="250" y2="178" stroke="#f59e0b" stroke-dasharray="5,4" stroke-width="1.8"/>
      <rect x="200" y="145" width="50" height="24" rx="4" fill="#1e3a8a" stroke="#60a5fa"/>
      <text x="225" y="161" text-anchor="middle" fill="#fff" font-family="monospace" font-size="10">t_su</text>
      <rect x="250" y="145" width="46" height="24" rx="4" fill="#581c87" stroke="#c084fc"/>
      <text x="273" y="161" text-anchor="middle" fill="#fff" font-family="monospace" font-size="10">t_h</text>
      <text x="435" y="162" fill="#6ee7b7" font-family="monospace" font-size="11">T_clk >= t_cq + t_comb + t_su - skew</text>
    `),

    fsm: () => svgWrap("Moore Finite State Machine (State Register + Next-State + Output Logic)", `
      <rect x="50" y="74" width="145" height="72" rx="10" fill="#172554" stroke="#3b82f6" stroke-width="2"/>
      <text x="122" y="106" text-anchor="middle" fill="#93c5fd" font-family="monospace" font-size="11" font-weight="700">NEXT-STATE</text>
      <text x="122" y="124" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="10">Comb always @(*)</text>
      <line x1="195" y1="110" x2="245" y2="110" stroke="#22d3ee" stroke-width="2.5"/>
      <rect x="245" y="74" width="145" height="72" rx="10" fill="#1e1b4b" stroke="#a855f7" stroke-width="2"/>
      <text x="317" y="106" text-anchor="middle" fill="#e9d5ff" font-family="monospace" font-size="11" font-weight="700">STATE FF REG</text>
      <text x="317" y="124" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="10">posedge clk (&lt;=)</text>
      <line x1="390" y1="110" x2="440" y2="110" stroke="#10b981" stroke-width="2.5"/>
      <rect x="440" y="74" width="150" height="72" rx="10" fill="#064e3b" stroke="#10b981" stroke-width="2"/>
      <text x="515" y="106" text-anchor="middle" fill="#6ee7b7" font-family="monospace" font-size="11" font-weight="700">MOORE OUTPUT</text>
      <text x="515" y="124" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="10">f(current_state)</text>
      <path d="M412 110 V168 H122 V146" stroke="#f59e0b" stroke-width="1.8" fill="none"/>
    `),

    cmos_inverter: () => svgWrap("Static CMOS Complementary Inverter (PMOS Pull-Up + NMOS Pull-Down)", `
      <line x1="160" y1="54" x2="360" y2="54" stroke="#f43f5e" stroke-width="2.5"/>
      <text x="115" y="58" fill="#fda4af" font-family="monospace" font-size="12">VDD</text>
      <rect x="235" y="68" width="54" height="34" rx="6" fill="#4c1d95" stroke="#c084fc"/>
      <text x="262" y="89" text-anchor="middle" fill="#fff" font-family="monospace" font-size="10">PMOS</text>
      <rect x="235" y="122" width="54" height="34" rx="6" fill="#0c4a6e" stroke="#22d3ee"/>
      <text x="262" y="143" text-anchor="middle" fill="#fff" font-family="monospace" font-size="10">NMOS</text>
      <line x1="262" y1="54" x2="262" y2="68" stroke="#94a3b8" stroke-width="2"/>
      <line x1="262" y1="102" x2="262" y2="122" stroke="#94a3b8" stroke-width="2"/>
      <line x1="262" y1="156" x2="262" y2="174" stroke="#94a3b8" stroke-width="2"/>
      <text x="282" y="182" fill="#94a3b8" font-family="monospace" font-size="11">GND (VSS)</text>
      <line x1="145" y1="112" x2="235" y2="112" stroke="#3b82f6" stroke-width="2.2"/>
      <text x="108" y="116" fill="#93c5fd" font-family="monospace" font-size="12">Vin</text>
      <line x1="262" y1="112" x2="415" y2="112" stroke="#10b981" stroke-width="2.5"/>
      <text x="424" y="116" fill="#6ee7b7" font-family="monospace" font-size="12">Vout = ~Vin (P = alpha*C*V^2*f)</text>
    `),

    cpu_datapath: () => svgWrap("RISC CPU Datapath + Memory + Control Architecture", `
      <rect x="45" y="68" width="110" height="84" rx="10" fill="#172554" stroke="#22d3ee"/>
      <text x="100" y="106" text-anchor="middle" fill="#67e8f9" font-family="monospace" font-size="12" font-weight="700">PC + IMEM</text>
      <text x="100" y="124" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="10">Fetch</text>
      <line x1="155" y1="110" x2="195" y2="110" stroke="#3b82f6" stroke-width="2.5"/>
      <rect x="195" y="68" width="120" height="84" rx="10" fill="#1e1b4b" stroke="#8b5cf6"/>
      <text x="255" y="106" text-anchor="middle" fill="#c4b5fd" font-family="monospace" font-size="12" font-weight="700">REG FILE</text>
      <text x="255" y="124" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="10">32x32 Decode</text>
      <line x1="315" y1="110" x2="355" y2="110" stroke="#22d3ee" stroke-width="2.5"/>
      <rect x="355" y="68" width="110" height="84" rx="10" fill="#064e3b" stroke="#10b981"/>
      <text x="410" y="106" text-anchor="middle" fill="#6ee7b7" font-family="monospace" font-size="12" font-weight="700">ALU</text>
      <text x="410" y="124" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="10">Execute</text>
      <line x1="465" y1="110" x2="500" y2="110" stroke="#f59e0b" stroke-width="2.5"/>
      <rect x="500" y="68" width="105" height="84" rx="10" fill="#451a03" stroke="#f59e0b"/>
      <text x="552" y="106" text-anchor="middle" fill="#fde68a" font-family="monospace" font-size="12" font-weight="700">DMEM / WB</text>
    `),

    physical_floorplan: () => svgWrap("Physical Design Chip Floorplan (SRAM Macros + Power Rings + Std Cell Core)", `
      <rect x="120" y="45" width="400" height="135" rx="8" fill="#091334" stroke="#f59e0b" stroke-width="3"/>
      <rect x="142" y="60" width="90" height="48" rx="4" fill="#312e81" stroke="#818cf8"/>
      <text x="187" y="88" text-anchor="middle" fill="#e0e7ff" font-family="monospace" font-size="10">SRAM MACRO</text>
      <rect x="408" y="60" width="90" height="48" rx="4" fill="#312e81" stroke="#818cf8"/>
      <text x="453" y="88" text-anchor="middle" fill="#e0e7ff" font-family="monospace" font-size="10">PLL / SRAM</text>
      <rect x="142" y="118" width="356" height="46" rx="4" fill="#0c4a6e" fill-opacity="0.5" stroke="#22d3ee" stroke-dasharray="4,3"/>
      <text x="320" y="145" text-anchor="middle" fill="#67e8f9" font-family="monospace" font-size="11">Standard Cell Rows + Balanced CTS H-Tree + M1-M10 Routing</text>
    `),
  };

  function renderDiagramHtml(type) {
    const fn = DIAGRAMS[type] || DIAGRAMS.cpu_datapath;
    return `<div class="diagram-box">${fn()}</div>`;
  }

  window.VLSI_DIAGRAMS = {
    renderDiagramHtml,
  };
})();

