/* =========================================================
   SVG Circuit Diagrams & Timing Charts
   ========================================================= */
window.SwitchStudy = window.SwitchStudy || {};

window.SwitchStudy.Diagrams = {
  // Helper for standard logic gate SVG shapes
  _svg(w, h, inner) {
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" role="img" style="font-family:'JetBrains Mono','Noto Sans JP',sans-serif;">
      <style>
        .w { stroke:#0f172a; stroke-width:1.8; fill:none; stroke-linecap:round; stroke-linejoin:round; }
        .wb { stroke:#1d4ed8; stroke-width:2; fill:none; stroke-linecap:round; stroke-linejoin:round; }
        .wr { stroke:#dc2626; stroke-width:2; fill:none; stroke-linecap:round; stroke-linejoin:round; }
        .wg { stroke:#047857; stroke-width:2; fill:none; stroke-linecap:round; stroke-linejoin:round; }
        .wd { stroke:#94a3b8; stroke-width:1.2; stroke-dasharray:4 3; fill:none; }
        .box { fill:#ffffff; stroke:#0f172a; stroke-width:1.8; rx:4; }
        .box-b { fill:#eff6ff; stroke:#1d4ed8; stroke-width:1.8; rx:4; }
        .box-w { fill:#fffbeb; stroke:#b45309; stroke-width:1.8; rx:4; }
        .gate { fill:#ffffff; stroke:#0f172a; stroke-width:1.8; }
        .dot { fill:#0f172a; }
        .lbl { font-size:12px; fill:#0f172a; font-weight:600; }
        .lbl-s { font-size:10.5px; fill:#475569; font-weight:500; }
        .lbl-b { font-size:12px; fill:#1d4ed8; font-weight:700; }
        .lbl-r { font-size:11.5px; fill:#dc2626; font-weight:700; }
        .lbl-g { font-size:11.5px; fill:#047857; font-weight:700; }
      </style>
      ${inner}
    </svg>`;
  },

  _andGate(x, y, s = 1) {
    return `<g transform="translate(${x},${y}) scale(${s})">
      <path class="gate" d="M0,0 L18,0 A16,16 0 0,1 18,32 L0,32 Z"/>
    </g>`;
  },

  _orGate(x, y, s = 1) {
    return `<g transform="translate(${x},${y}) scale(${s})">
      <path class="gate" d="M0,0 Q10,16 0,32 L14,32 Q28,32 36,16 Q28,0 14,0 Z"/>
    </g>`;
  },

  _xorGate(x, y, s = 1) {
    return `<g transform="translate(${x},${y}) scale(${s})">
      <path class="w" d="M-5,0 Q5,16 -5,32"/>
      <path class="gate" d="M0,0 Q10,16 0,32 L14,32 Q28,32 36,16 Q28,0 14,0 Z"/>
    </g>`;
  },

  _notGate(x, y, s = 1) {
    return `<g transform="translate(${x},${y}) scale(${s})">
      <polygon class="gate" points="0,0 20,10 0,20"/>
      <circle class="gate" cx="23.5" cy="10" r="3.5"/>
    </g>`;
  },

  _nandGate(x, y, s = 1) {
    return `<g transform="translate(${x},${y}) scale(${s})">
      <path class="gate" d="M0,0 L18,0 A16,16 0 0,1 18,32 L0,32 Z"/>
      <circle class="gate" cx="38" cy="16" r="4"/>
    </g>`;
  },

  _norGate(x, y, s = 1) {
    return `<g transform="translate(${x},${y}) scale(${s})">
      <path class="gate" d="M0,0 Q10,16 0,32 L14,32 Q28,32 36,16 Q28,0 14,0 Z"/>
      <circle class="gate" cx="40" cy="16" r="4"/>
    </g>`;
  },

  halfAdder() {
    return this._svg(340, 140, `
      <!-- Inputs -->
      <text x="14" y="38" class="lbl">A</text>
      <text x="14" y="102" class="lbl">B</text>
      <path class="w" d="M30,34 L125,34"/>
      <path class="w" d="M30,98 L125,98"/>
      <!-- Branches -->
      <circle class="dot" cx="72" cy="34" r="3"/>
      <path class="w" d="M72,34 L72,82 L125,82"/>
      <circle class="dot" cx="92" cy="98" r="3"/>
      <path class="w" d="M92,98 L92,50 L125,50"/>
      <!-- XOR -->
      ${this._xorGate(126, 26)}
      <text x="133" y="46" class="lbl-s">XOR</text>
      <!-- AND -->
      ${this._andGate(126, 74)}
      <text x="131" y="94" class="lbl-s">AND</text>
      <!-- Outputs -->
      <path class="wb" d="M162,42 L230,42"/>
      <text x="238" y="46" class="lbl-b">S = A ⊕ B</text>
      <path class="wb" d="M160,90 L230,90"/>
      <text x="238" y="94" class="lbl-b">C = A · B</text>
    `);
  },

  fullAdder() {
    return this._svg(520, 190, `
      <text x="10" y="34" class="lbl">A</text>
      <text x="10" y="64" class="lbl">B</text>
      <text x="6" y="124" class="lbl">Cin</text>

      <!-- Wires into XOR1 -->
      <path class="w" d="M28,30 L94,30"/>
      <path class="w" d="M28,60 L94,60"/>
      <circle class="dot" cx="56" cy="30" r="3"/>
      <path class="w" d="M56,30 L56,144 L230,144"/>
      <circle class="dot" cx="72" cy="60" r="3"/>
      <path class="w" d="M72,60 L72,162 L230,162"/>

      <!-- XOR1 -->
      ${this._xorGate(95, 29)}
      <text x="142" y="36" class="lbl-s">A⊕B</text>
      <path class="w" d="M131,45 L228,45"/>
      <circle class="dot" cx="176" cy="45" r="3"/>
      <path class="w" d="M176,45 L176,102 L230,102"/>

      <!-- Cin wire -->
      <path class="w" d="M32,120 L196,120 L196,61 L228,61"/>
      <circle class="dot" cx="196" cy="120" r="3"/>
      <path class="w" d="M196,120 L230,120"/>

      <!-- XOR2 -> S -->
      ${this._xorGate(230, 37)}
      <path class="wb" d="M266,53 L395,53"/>
      <text x="402" y="57" class="lbl-b">S = Cin⊕(A⊕B)</text>

      <!-- AND1 & AND2 -->
      ${this._andGate(230, 95)}
      ${this._andGate(230, 137)}

      <!-- OR -> Cout -->
      <path class="w" d="M264,111 L304,111 L304,124 L330,124"/>
      <path class="w" d="M264,153 L304,153 L304,140 L330,140"/>
      ${this._orGate(328, 116)}
      <path class="wb" d="M364,132 L395,132"/>
      <text x="402" y="136" class="lbl-b">Cout = Cin(A⊕B)+AB</text>
    `);
  },

  parallelAdder4() {
    const blocks = [0, 1, 2, 3].map((i) => {
      const x = 420 - i * 115;
      return `
        <rect class="box-b" x="${x}" y="52" width="70" height="58"/>
        <text x="${x + 25}" y="86" class="lbl-b">FA${i}</text>
        <path class="w" d="M${x + 20},26 L${x + 20},52"/>
        <text x="${x + 13}" y="20" class="lbl">A${i}</text>
        <path class="w" d="M${x + 50},26 L${x + 50},52"/>
        <text x="${x + 43}" y="20" class="lbl">B${i}</text>
        <path class="wb" d="M${x + 35},110 L${x + 35},142"/>
        <text x="${x + 27}" y="158" class="lbl-b">S${i}</text>
      `;
    }).join('');
    return this._svg(560, 195, `
      ${blocks}
      <!-- Carry chain right to left -->
      <path class="wr" d="M525,81 L490,81"/>
      <text x="528" y="85" class="lbl-r">C⁻=0</text>
      <path class="wr" d="M420,81 L375,81"/>
      <text x="390" y="74" class="lbl-r">C0</text>
      <path class="wr" d="M305,81 L260,81"/>
      <text x="275" y="74" class="lbl-r">C1</text>
      <path class="wr" d="M190,81 L145,81"/>
      <text x="160" y="74" class="lbl-r">C2</text>
      <path class="wr" d="M75,81 L35,81"/>
      <text x="12" y="85" class="lbl-r">C3</text>
      <!-- Delay note -->
      <path class="wr" d="M490,178 L75,178" stroke-dasharray="4 3"/>
      <polygon points="75,178 84,173 84,183" fill="#dc2626"/>
      <text x="165" y="173" class="lbl-r">桁上げ伝搬遅延（下位から順に確定するまで待たされる）</text>
    `);
  },

  adderSubtractor4() {
    const bits = [0, 1, 2, 3].map((i) => {
      const x = 445 - i * 120;
      return `
        <!-- Bit ${i}: XOR (1's complementer) + FA${i} -->
        <text x="${x + 12}" y="18" class="lbl">B${i}</text>
        <path class="w" d="M${x + 18},22 L${x + 18},54"/>
        <circle class="dot" cx="${x + 48}" cy="38" r="2.8"/>
        <path class="wr" d="M${x + 48},38 L${x + 48},54"/>
        <!-- XOR rotated down -->
        <g transform="translate(${x + 54},54) rotate(90) scale(0.85)">
          <path class="w" d="M-5,0 Q5,16 -5,32"/>
          <path class="gate" d="M0,0 Q10,16 0,32 L14,32 Q28,32 36,16 Q28,0 14,0 Z"/>
        </g>
        <path class="w" d="M${x + 40},85 L${x + 40},116"/>
        <text x="${x + 45}" y="106" class="lbl-s">B'${i}</text>

        <!-- A${i} -->
        <text x="${x - 2}" y="104" class="lbl">A${i}</text>
        <path class="w" d="M${x + 16},98 L${x + 16},116"/>

        <!-- FA${i} -->
        <rect class="box-b" x="${x}" y="116" width="66" height="54"/>
        <text x="${x + 19}" y="148" class="lbl-b">FA${i}</text>

        <!-- S${i} -->
        <path class="wb" d="M${x + 33},170 L${x + 33},202"/>
        <text x="${x + 25}" y="218" class="lbl-b">S${i}</text>
      `;
    }).join('');
    return this._svg(590, 235, `
      <!-- Control line S (0:加算 / 1:減算) -->
      <path class="wr" d="M555,38 L133,38"/>
      <text x="530" y="24" class="lbl-r">S (0:加算 / 1:減算)</text>
      <circle class="dot" cx="545" cy="38" r="3"/>
      <path class="wr" d="M545,38 L545,143 L511,143"/>
      <text x="518" y="136" class="lbl-r">C⁻=S</text>

      ${bits}

      <!-- Carry chain -->
      <path class="wr" d="M445,143 L391,143"/><text x="410" y="136" class="lbl-r">C0</text>
      <path class="wr" d="M325,143 L271,143"/><text x="290" y="136" class="lbl-r">C1</text>
      <path class="wr" d="M205,143 L151,143"/><text x="170" y="136" class="lbl-r">C2</text>
      <path class="wr" d="M85,143 L38,143"/><text x="14" y="147" class="lbl-r">C3</text>
    `);
  },

  claBlock() {
    return this._svg(540, 210, `
      <!-- Stage 1: G, P generators -->
      <rect class="box" x="20" y="22" width="110" height="42"/>
      <text x="34" y="40" class="lbl">G0=A0B0</text>
      <text x="34" y="56" class="lbl-s">P0=A0⊕B0</text>

      <rect class="box" x="20" y="84" width="110" height="42"/>
      <text x="34" y="102" class="lbl">G1=A1B1</text>
      <text x="34" y="118" class="lbl-s">P1=A1⊕B1</text>

      <rect class="box" x="20" y="146" width="110" height="42"/>
      <text x="34" y="164" class="lbl">G2,G3 / P2,P3</text>
      <text x="34" y="180" class="lbl-s">全桁を同時生成</text>

      <!-- Stage 2: CLA unit -->
      <rect class="box-b" x="190" y="24" width="175" height="162"/>
      <text x="208" y="54" class="lbl-b">桁上げ先見回路 (CLA)</text>
      <text x="202" y="80" class="lbl-s">C0 = C⁻P0 + G0</text>
      <text x="202" y="100" class="lbl-s">C1 = C⁻P0P1 + G0P1 + G1</text>
      <text x="202" y="120" class="lbl-s">C2 = ... (前段Ci不要!)</text>
      <text x="202" y="140" class="lbl-s">C3 = ... (並列一括計算)</text>
      <text x="210" y="170" class="lbl-g">高速：ゲート段数が一定</text>

      <!-- Arrows -->
      <path class="w" d="M130,43 L190,43"/>
      <path class="w" d="M130,105 L190,105"/>
      <path class="w" d="M130,167 L190,167"/>
      <path class="wr" d="M277,4 L277,24"/>
      <text x="284" y="16" class="lbl-r">C⁻</text>

      <!-- Stage 3: Sum XORs -->
      <rect class="box-w" x="420" y="42" width="105" height="126"/>
      <text x="434" y="70" class="lbl">和の計算</text>
      <text x="430" y="96" class="lbl-s">S0 = C⁻⊕P0</text>
      <text x="430" y="116" class="lbl-s">S1 = C0⊕P1</text>
      <text x="430" y="136" class="lbl-s">S2 = C1⊕P2</text>
      <text x="430" y="156" class="lbl-s">S3 = C2⊕P3</text>

      <path class="wb" d="M365,68 L420,68"/>
      <path class="wb" d="M365,105 L420,105"/>
      <path class="wb" d="M365,142 L420,142"/>
      <text x="372" y="61" class="lbl-b">C0..C2</text>
    `);
  },

  overflowDetector() {
    const fas = [
      { i: 3, x: 85, cls: 'box-w', sub: '符号部' },
      { i: 2, x: 195, cls: 'box-b', sub: '数値MSB' },
      { i: 1, x: 305, cls: 'box', sub: 'bit 1' },
      { i: 0, x: 415, cls: 'box', sub: 'bit 0' }
    ].map((f) => `
      <rect class="${f.cls}" x="${f.x}" y="34" width="72" height="54"/>
      <text x="${f.x + 22}" y="58" class="${f.i === 2 ? 'lbl-b' : 'lbl'}">FA${f.i}</text>
      <text x="${f.x + 14}" y="76" class="lbl-s">${f.sub}</text>
      <path class="w" d="M${f.x + 20},14 L${f.x + 20},34"/><text x="${f.x + 12}" y="11" class="lbl-s">A${f.i}</text>
      <path class="w" d="M${f.x + 52},14 L${f.x + 52},34"/><text x="${f.x + 44}" y="11" class="lbl-s">B${f.i}</text>
      <path class="wb" d="M${f.x + 36},88 L${f.x + 36},106"/><text x="${f.x + 28}" y="118" class="lbl-s">S${f.i}</text>
    `).join('');
    return this._svg(540, 195, `
      ${fas}
      <!-- Carry lines -->
      <path class="w" d="M518,61 L487,61"/><text x="518" y="55" class="lbl-s">C⁻</text>
      <path class="w" d="M415,61 L377,61"/><text x="388" y="54" class="lbl-s">C0</text>
      <path class="w" d="M305,61 L267,61"/><text x="278" y="54" class="lbl-s">C1</text>
      <path class="wr" d="M195,61 L157,61"/><text x="168" y="54" class="lbl-r">C2</text>
      <path class="wr" d="M85,61 L32,61"/><text x="10" y="65" class="lbl-r">C3</text>

      <!-- Taps to XOR -->
      <circle class="dot" cx="56" cy="61" r="3"/>
      <path class="wr" d="M56,61 L56,144 L178,144"/>
      <circle class="dot" cx="176" cy="61" r="3"/>
      <path class="wr" d="M176,61 L176,120 L158,120 L158,160 L178,160"/>

      ${this._xorGate(180, 136)}
      <path class="wr" d="M216,152 L272,152"/>
      <text x="280" y="156" class="lbl-r">Overflow V = C3 ⊕ C2</text>
      <text x="280" y="176" class="lbl-s">C3とC2が異なるとき 1（オーバーフロー）</text>
    `);
  },

  comparator2() {
    return this._svg(520, 235, `
      <!-- Upper 1-bit comparator -->
      <rect class="box-b" x="55" y="18" width="95" height="84"/>
      <text x="64" y="54" class="lbl-b">1bit比較器</text>
      <text x="72" y="72" class="lbl-s">(上位 A1,B1)</text>
      <path class="w" d="M24,42 L55,42"/><text x="6" y="46" class="lbl">A1</text>
      <path class="w" d="M24,78 L55,78"/><text x="6" y="82" class="lbl">B1</text>

      <!-- Lower 1-bit comparator -->
      <rect class="box-b" x="55" y="130" width="95" height="84"/>
      <text x="64" y="166" class="lbl-b">1bit比較器</text>
      <text x="72" y="184" class="lbl-s">(下位 A0,B0)</text>
      <path class="w" d="M24,154 L55,154"/><text x="6" y="158" class="lbl">A0</text>
      <path class="w" d="M24,190 L55,190"/><text x="6" y="194" class="lbl">B0</text>

      <!-- Z10 -> OR0 -->
      <path class="w" d="M150,34 L364,34"/>
      <text x="158" y="28" class="lbl-s">Z10 (A1&gt;B1)</text>

      <!-- Z11 trunk -->
      <path class="wb" d="M150,60 L225,60 L225,180 L280,180"/>
      <text x="158" y="54" class="lbl-b">Z11 (A1=B1)</text>
      <circle class="dot" cx="225" cy="60" r="3"/>
      <path class="wb" d="M225,60 L280,60"/>
      <circle class="dot" cx="225" cy="116" r="3"/>
      <path class="wb" d="M225,116 L280,116"/>

      <!-- Z12 -> OR2 -->
      <path class="w" d="M150,86 L195,86 L195,212 L364,212"/>
      <text x="158" y="82" class="lbl-s">Z12 (A1&lt;B1)</text>

      <!-- Z00 -> AND0 -->
      <path class="w" d="M150,146 L252,146 L252,76 L280,76"/>
      <text x="158" y="142" class="lbl-s">Z00</text>

      <!-- Z01 -> AND1 -->
      <path class="w" d="M150,172 L264,172 L264,132 L280,132"/>
      <text x="158" y="168" class="lbl-s">Z01</text>

      <!-- Z02 -> AND2 -->
      <path class="w" d="M150,196 L280,196"/>
      <text x="158" y="192" class="lbl-s">Z02</text>

      <!-- AND gates -->
      ${this._andGate(280, 52)}
      ${this._andGate(280, 108)}
      ${this._andGate(280, 172)}

      <!-- OR gates -->
      <path class="w" d="M314,68 L340,68 L340,50 L364,50"/>
      ${this._orGate(362, 26)}
      <path class="wb" d="M398,42 L438,42"/>
      <text x="444" y="46" class="lbl-b">Z0 (A&gt;B)</text>

      <path class="wb" d="M314,124 L438,124"/>
      <text x="444" y="128" class="lbl-b">Z1 (A=B)</text>

      <path class="w" d="M314,188 L340,188 L340,196 L364,196"/>
      ${this._orGate(362, 188)}
      <path class="wb" d="M398,204 L438,204"/>
      <text x="444" y="208" class="lbl-b">Z2 (A&lt;B)</text>
    `);
  },

  priorityEncoder2() {
    return this._svg(420, 155, `
      <text x="12" y="34" class="lbl">I3</text>
      <text x="12" y="72" class="lbl">I2</text>
      <text x="12" y="114" class="lbl">I1</text>
      <text x="12" y="144" class="lbl-s">I0 (未接続)</text>

      <path class="w" d="M32,30 L260,30"/>
      <circle class="dot" cx="80" cy="30" r="3"/>
      <path class="w" d="M80,30 L80,104 L260,104"/>

      <path class="w" d="M32,68 L220,68 L220,46 L260,46"/>
      <circle class="dot" cx="105" cy="68" r="3"/>
      <path class="w" d="M105,68 L105,86 L124,86"/>
      ${this._notGate(124, 76, 0.9)}
      <path class="w" d="M149,85 L186,85 L186,112"/>

      <path class="w" d="M32,110 L150,110 L150,128 L186,128"/>
      ${this._andGate(186, 104)}
      <path class="w" d="M220,120 L260,120"/>

      ${this._orGate(260, 22)}
      ${this._orGate(260, 96)}

      <path class="wb" d="M296,38 L330,38"/>
      <text x="336" y="42" class="lbl-b">Z1 = I2 + I3</text>
      <path class="wb" d="M296,112 L330,112"/>
      <text x="336" y="116" class="lbl-b">Z0 = Ī2·I1 + I3</text>
    `);
  },

  grayConverter3() {
    return this._svg(380, 155, `
      <text x="16" y="36" class="lbl">C (MSB)</text>
      <text x="16" y="84" class="lbl">B</text>
      <text x="16" y="132" class="lbl">A (LSB)</text>

      <path class="wb" d="M74,32 L264,32"/>
      <circle class="dot" cx="130" cy="32" r="3"/>
      <path class="w" d="M130,32 L130,66 L176,66"/>

      <path class="w" d="M74,80 L176,80"/>
      <circle class="dot" cx="130" cy="80" r="3"/>
      <path class="w" d="M130,80 L130,114 L176,114"/>

      <path class="w" d="M74,128 L176,128"/>

      ${this._xorGate(176, 58)}
      ${this._xorGate(176, 106)}

      <path class="wb" d="M212,74 L264,74"/>
      <path class="wb" d="M212,122 L264,122"/>

      <text x="272" y="36" class="lbl-b">G2 = C</text>
      <text x="272" y="78" class="lbl-b">G1 = C ⊕ B</text>
      <text x="272" y="126" class="lbl-b">G0 = B ⊕ A</text>
    `);
  },

  mux4From2() {
    return this._svg(500, 265, `
      <!-- MUX0 (A, B) -->
      <polygon class="box-b" points="110,18 176,34 176,86 110,102"/>
      <text x="120" y="52" class="lbl-s">0</text>
      <text x="120" y="76" class="lbl-s">1</text>
      <text x="135" y="64" class="lbl-b">MUX0</text>
      <path class="w" d="M40,44 L110,44"/><text x="18" y="48" class="lbl">A</text>
      <path class="w" d="M40,74 L110,74"/><text x="18" y="78" class="lbl">B</text>

      <!-- MUX1 (C, D) -->
      <polygon class="box-b" points="110,122 176,138 176,190 110,206"/>
      <text x="120" y="156" class="lbl-s">0</text>
      <text x="120" y="180" class="lbl-s">1</text>
      <text x="135" y="168" class="lbl-b">MUX1</text>
      <path class="w" d="M40,148 L110,148"/><text x="18" y="152" class="lbl">C</text>
      <path class="w" d="M40,178 L110,178"/><text x="18" y="182" class="lbl">D</text>

      <!-- MUX2 -->
      <polygon class="box-w" points="282,70 348,86 348,138 282,154"/>
      <text x="292" y="104" class="lbl-s">0</text>
      <text x="292" y="128" class="lbl-s">1</text>
      <text x="307" y="116" class="lbl">MUX2</text>

      <!-- Inter-stage outputs Z0, Z1 -->
      <path class="w" d="M176,60 L230,60 L230,96 L282,96"/>
      <text x="190" y="53" class="lbl-s">Z0</text>
      <path class="w" d="M176,164 L230,164 L230,128 L282,128"/>
      <text x="190" y="157" class="lbl-s">Z1</text>

      <!-- Final output Z -->
      <path class="wb" d="M348,112 L438,112"/>
      <text x="446" y="116" class="lbl-b">Z</text>

      <!-- Select lines (clean textbook/past-exam style) -->
      <path class="wr" d="M142,226 L142,198"/>
      <text x="134" y="242" class="lbl-r">S0</text>
      <path class="wr" d="M142,115 L142,94"/>
      <text x="134" y="122" class="lbl-r" style="font-size:10px;">S0</text>

      <path class="wr" d="M314,226 L314,146"/>
      <text x="306" y="242" class="lbl-r">S1</text>

      <text x="16" y="258" class="lbl-s">※ ĒĪ 端子がある場合は全MUXの ĒĪ 端子へ共通接続</text>
    `);
  },

  seqBlock() {
    return this._svg(480, 170, `
      <rect class="box-b" x="120" y="18" width="220" height="58"/>
      <text x="176" y="45" class="lbl-b">組合せ論理回路</text>
      <text x="158" y="64" class="lbl-s">出力と次の状態を計算</text>

      <rect class="box-w" x="155" y="108" width="150" height="46"/>
      <text x="176" y="130" class="lbl">記憶素子 (FF)</text>
      <text x="180" y="146" class="lbl-s">現在状態 Q を保持</text>

      <!-- External input / output -->
      <path class="w" d="M24,42 L120,42"/>
      <polygon points="120,42 112,38 112,46" fill="#0f172a"/>
      <text x="14" y="34" class="lbl">外部入力</text>

      <path class="wb" d="M340,42 L440,42"/>
      <polygon points="440,42 432,38 432,46" fill="#1d4ed8"/>
      <text x="380" y="34" class="lbl-b">外部出力 Z</text>

      <!-- Next state Q+ -->
      <path class="wr" d="M340,60 L385,60 L385,131 L305,131"/>
      <polygon points="305,131 313,127 313,135" fill="#dc2626"/>
      <text x="392" y="102" class="lbl-r">次の状態 Q⁺</text>

      <!-- Present state Q -->
      <path class="wg" d="M155,131 L76,131 L76,60 L120,60"/>
      <polygon points="120,60 112,56 112,64" fill="#047857"/>
      <text x="6" y="102" class="lbl-g">現在状態 Q</text>
    `);
  },

  ffTiming() {
    return this._svg(560, 235, `
      <!-- Labels -->
      <text x="12" y="46" class="lbl">クロック Cp</text>
      <text x="12" y="108" class="lbl">入力 D (正常)</text>
      <text x="12" y="164" class="lbl-b">出力 Q</text>
      <text x="12" y="216" class="lbl-r">違反時 Q</text>

      <!-- Rising edge guide -->
      <line x1="230" y1="18" x2="230" y2="225" class="wd"/>
      <rect x="180" y="20" width="50" height="106" fill="#eff6ff" opacity="0.7"/>
      <rect x="230" y="20" width="42" height="106" fill="#fffbeb" opacity="0.8"/>

      <!-- Setup / Hold annotations -->
      <text x="184" y="16" class="lbl-b">Tsetup</text>
      <text x="234" y="16" class="lbl" style="fill:#b45309">Thold</text>

      <!-- Cp waveform -->
      <path class="w" d="M110,56 L230,56 L230,28 L380,28 L380,56 L530,56"/>
      <polygon points="230,36 225,45 235,45" fill="#0f172a"/>

      <!-- D waveform (valid: changes before Tsetup and after Thold) -->
      <path class="wg" d="M110,118 L156,118 L164,90 L300,90 L308,118 L530,118"/>
      <text x="192" y="84" class="lbl-g">変化禁止期間</text>

      <!-- Q waveform (valid: changes after Tacc) -->
      <path class="wb" d="M110,174 L298,174 L306,146 L530,146"/>
      <line x1="298" y1="136" x2="298" y2="180" class="wd"/>
      <path class="wb" d="M232,160 L296,160" stroke-width="1.3"/>
      <text x="246" y="155" class="lbl-b">Tacc</text>

      <!-- Metastable Q -->
      <path class="wr" d="M110,224 L250,224 L264,209 L276,216 L288,205 L300,217 L312,208 L328,212 L345,212 L360,196 L530,196"/>
      <text x="366" y="220" class="lbl-r">メタステーブル状態（0/1不定）</text>
    `);
  },

  asyncCounter4() {
    const ffs = [0, 1, 2, 3].map((i) => {
      const x = 75 + i * 115;
      return `
        <rect class="box-b" x="${x}" y="22" width="76" height="68"/>
        <text x="${x + 22}" y="44" class="lbl-b">FF${i}</text>
        <text x="${x + 12}" y="64" class="lbl-s">T${i} (負エッジ)</text>
        <circle class="gate" cx="${x - 4}" cy="56" r="4"/>
        <path class="wb" d="M${x + 76},42 L${x + 94},42 L${x + 94},12"/>
        <text x="${x + 86}" y="10" class="lbl-b">Q${i}</text>
        ${i < 3 ? `<path class="w" d="M${x + 94},42 L${x + 94},56 L${x + 107},56"/>` : ''}
      `;
    }).join('');
    return this._svg(560, 255, `
      ${ffs}
      <path class="wr" d="M22,56 L67,56"/>
      <text x="8" y="48" class="lbl-r">Cp</text>

      <!-- Timing delay illustration -->
      <text x="10" y="128" class="lbl">Cp</text>
      <path class="w" d="M55,132 L95,132 L95,114 L135,114 L135,132 L255,132 L255,114 L295,114 L295,132 L520,132"/>

      <text x="10" y="156" class="lbl-b">Q0</text>
      <path class="wb" d="M55,144 L152,144 L152,160 L520,160"/>
      <text x="158" y="154" class="lbl-s">+Tacc</text>

      <text x="10" y="182" class="lbl-b">Q1</text>
      <path class="wb" d="M55,170 L178,170 L178,186 L520,186"/>
      <text x="184" y="180" class="lbl-s">+2Tacc</text>

      <text x="10" y="208" class="lbl-b">Q2</text>
      <path class="wb" d="M55,196 L204,196 L204,212 L520,212"/>
      <text x="210" y="206" class="lbl-s">+3Tacc</text>

      <text x="10" y="234" class="lbl-r">Q3</text>
      <path class="wr" d="M55,238 L230,238 L230,222 L520,222"/>
      <text x="238" y="236" class="lbl-r">+4Tacc (TCp &gt; 4Tacc が必須!)</text>
    `);
  },

  asyncMod7() {
    return this._svg(580, 235, `
      <!-- FF0, FF1, FF2 (T-FF with active-low async reset R̄) -->
      ${[0, 1, 2].map((i) => {
        const x = 90 + i * 155;
        return `
          <rect class="box-b" x="${x}" y="34" width="84" height="74"/>
          <text x="${x + 24}" y="58" class="lbl-b">FF${i}</text>
          <text x="${x + 14}" y="76" class="lbl-s">T${i} (負エッジ)</text>
          <text x="${x + 36}" y="102" class="lbl-r">R̄</text>
          <circle class="gate" cx="${x - 4}" cy="71" r="4"/>
          <circle class="gate" cx="${x + 42}" cy="112" r="4"/>
          <path class="wb" d="M${x + 84},52 L${x + 112},52 L${x + 112},18"/>
          <text x="${x + 104}" y="14" class="lbl-b">Q${i}</text>
          ${i < 2 ? `<path class="w" d="M${x + 112},52 L${x + 112},71 L${x + 147},71"/>` : ''}
        `;
      }).join('')}

      <!-- Clock input -->
      <path class="wr" d="M22,71 L82,71"/>
      <text x="8" y="65" class="lbl-r">Cp</text>

      <!-- Feedback taps from Q0, Q1, Q2 to 3-input NAND -->
      <circle class="dot" cx="202" cy="52" r="3"/>
      <path class="wb" d="M202,52 L202,158 L266,158"/>
      <circle class="dot" cx="357" cy="52" r="3"/>
      <path class="wb" d="M357,52 L357,172 L266,172"/>
      <circle class="dot" cx="512" cy="52" r="3"/>
      <path class="wb" d="M512,52 L512,186 L266,186"/>

      <!-- 3-input NAND gate (detects Q2Q1Q0 = 111) -->
      ${this._nandGate(266, 156)}
      <text x="272" y="206" class="lbl-s">3入力NAND (111検出)</text>

      <!-- Reset rail from NAND output to all R̄ pins -->
      <path class="wr" d="M308,172 L334,172 L334,132 L132,132"/>
      <path class="wr" d="M132,132 L132,116"/>
      <circle class="dot" cx="287" cy="132" r="3"/>
      <path class="wr" d="M287,132 L287,116"/>
      <path class="wr" d="M334,132 L442,132 L442,116"/>
      <text x="140" y="128" class="lbl-r">R̄ = (Q2·Q1·Q0)̄ → 111になった瞬間に全FFを000へリセット</text>
    `);
  },

  /* ---------- 追加：教科書・演習の回路構成問題用 SVG 一式 ---------- */

  comparator1() {
    return this._svg(460, 175, `
      <text x="12" y="34" class="lbl">A</text>
      <text x="12" y="128" class="lbl">B</text>
      <path class="w" d="M28,30 L175,30"/>
      <path class="w" d="M28,124 L62,124 L62,148 L175,148"/>
      <!-- A NOT -> AND2 -->
      <circle class="dot" cx="55" cy="30" r="3"/>
      <path class="w" d="M55,30 L55,102 L78,102"/>
      ${this._notGate(78, 92, 0.9)}
      <path class="w" d="M103,101 L135,101 L135,132 L175,132"/>
      <!-- B NOT -> AND1 -->
      <circle class="dot" cx="62" cy="124" r="3"/>
      <path class="w" d="M62,124 L62,56 L78,56"/>
      ${this._notGate(78, 46, 0.9)}
      <path class="w" d="M103,55 L145,55 L145,46 L175,46"/>
      <!-- AND1 (Z0) & AND2 (Z2) -->
      ${this._andGate(175, 22)}
      ${this._andGate(175, 124)}
      <path class="wb" d="M209,38 L350,38"/>
      <text x="358" y="42" class="lbl-b">Z0 = AB̄ (A&gt;B)</text>
      <path class="wb" d="M209,140 L350,140"/>
      <text x="358" y="144" class="lbl-b">Z2 = ĀB (A&lt;B)</text>
      <!-- Taps to NOR -> Z1 -->
      <circle class="dot" cx="242" cy="38" r="3"/>
      <path class="w" d="M242,38 L242,80 L276,80"/>
      <circle class="dot" cx="242" cy="140" r="3"/>
      <path class="w" d="M242,140 L242,96 L276,96"/>
      ${this._norGate(274, 72)}
      <path class="wb" d="M318,88 L350,88"/>
      <text x="358" y="92" class="lbl-b">Z1 = (Z0+Z2)̄ (A=B)</text>
    `);
  },

  comparator3() {
    return this._svg(600, 310, `
      <!-- Three 1-bit comparators -->
      <rect class="box-b" x="42" y="14" width="86" height="72"/>
      <text x="48" y="46" class="lbl-b">1bit比較2</text>
      <text x="55" y="64" class="lbl-s">(A2, B2)</text>
      <path class="w" d="M18,34 L42,34"/><text x="2" y="38" class="lbl-s">A2</text>
      <path class="w" d="M18,66 L42,66"/><text x="2" y="70" class="lbl-s">B2</text>

      <rect class="box-b" x="42" y="116" width="86" height="72"/>
      <text x="48" y="148" class="lbl-b">1bit比較1</text>
      <text x="55" y="166" class="lbl-s">(A1, B1)</text>
      <path class="w" d="M18,136 L42,136"/><text x="2" y="140" class="lbl-s">A1</text>
      <path class="w" d="M18,168 L42,168"/><text x="2" y="172" class="lbl-s">B1</text>

      <rect class="box-b" x="42" y="218" width="86" height="72"/>
      <text x="48" y="250" class="lbl-b">1bit比較0</text>
      <text x="55" y="268" class="lbl-s">(A0, B0)</text>
      <path class="w" d="M18,238 L42,238"/><text x="2" y="242" class="lbl-s">A0</text>
      <path class="w" d="M18,270 L42,270"/><text x="2" y="274" class="lbl-s">B0</text>

      <!-- Z20 -> OR0 (top) -->
      <path class="w" d="M128,28 L426,28"/><text x="134" y="23" class="lbl-s">Z20</text>

      <!-- Z21 vertical trunk (blue) -->
      <path class="wb" d="M128,50 L212,50 L212,262 L308,262"/><text x="134" y="45" class="lbl-b">Z21</text>
      <circle class="dot" cx="212" cy="50" r="2.8"/><path class="wb" d="M212,50 L308,50"/>
      <circle class="dot" cx="212" cy="96" r="2.8"/><path class="wb" d="M212,96 L308,96"/>
      <circle class="dot" cx="212" cy="148" r="2.8"/><path class="wb" d="M212,148 L308,148"/>
      <circle class="dot" cx="212" cy="210" r="2.8"/><path class="wb" d="M212,210 L308,210"/>

      <!-- Z22 -> OR2 (bottom) -->
      <path class="w" d="M128,72 L176,72 L176,292 L426,292"/><text x="134" y="68" class="lbl-s">Z22</text>

      <!-- Z10 -> AND(Z21·Z10) -->
      <path class="w" d="M128,130 L248,130 L248,66 L308,66"/><text x="134" y="125" class="lbl-s">Z10</text>

      <!-- Z11 vertical trunk (green) -->
      <path class="wg" d="M128,152 L230,152 L230,274 L308,274"/><text x="134" y="148" class="lbl-g">Z11</text>
      <circle class="dot" cx="230" cy="152" r="2.8"/><path class="wg" d="M230,152 L230,106 L308,106"/>
      <circle class="dot" cx="230" cy="160" r="2.8"/><path class="wg" d="M230,160 L308,160"/>

      <!-- Z12 -> AND(Z21·Z12) -->
      <path class="w" d="M128,174 L264,174 L264,226 L308,226"/><text x="134" y="170" class="lbl-s">Z12</text>

      <!-- Z00 -> AND(Z21·Z11·Z00) -->
      <path class="w" d="M128,232 L278,232 L278,116 L308,116"/><text x="134" y="227" class="lbl-s">Z00</text>

      <!-- Z01 -> AND(Z21·Z11·Z01) -->
      <path class="w" d="M128,254 L290,254 L290,172 L308,172"/><text x="134" y="250" class="lbl-s">Z01</text>

      <!-- Z02 -> AND(Z21·Z11·Z02) -->
      <path class="w" d="M128,284 L308,284"/><text x="134" y="280" class="lbl-s">Z02</text>

      <!-- 5 AND gates -->
      ${this._andGate(308, 42, 0.9)}
      ${this._andGate(308, 92, 0.9)}
      ${this._andGate(308, 146, 0.9)}
      ${this._andGate(308, 202, 0.9)}
      ${this._andGate(308, 258, 0.9)}

      <!-- OR0 (Z0: A>B) -->
      <path class="w" d="M339,56 L384,56 L384,42 L426,42"/>
      <path class="w" d="M339,106 L396,106 L396,54 L426,54"/>
      ${this._orGate(424, 24)}
      <path class="wb" d="M460,40 L504,40"/><text x="510" y="44" class="lbl-b">Z0 (A&gt;B)</text>

      <!-- Z1 (A=B) -->
      <path class="wb" d="M339,160 L504,160"/><text x="510" y="164" class="lbl-b">Z1 (A=B)</text>

      <!-- OR2 (Z2: A<B) -->
      <path class="w" d="M339,216 L396,216 L396,266 L426,266"/>
      <path class="w" d="M339,272 L384,272 L384,280 L426,280"/>
      ${this._orGate(424, 262)}
      <path class="wb" d="M460,278 L504,278"/><text x="510" y="282" class="lbl-b">Z2 (A&lt;B)</text>
    `);
  },

  encoder2() {
    return this._svg(360, 145, `
      <text x="12" y="28" class="lbl">I3</text>
      <text x="12" y="62" class="lbl">I2</text>
      <text x="12" y="96" class="lbl">I1</text>
      <text x="12" y="128" class="lbl-s">I0 (未接続)</text>
      <path class="w" d="M32,24 L152,24"/>
      <circle class="dot" cx="85" cy="24" r="3"/>
      <path class="w" d="M85,24 L85,78 L152,78"/>
      <path class="w" d="M32,58 L120,58 L120,40 L152,40"/>
      <path class="w" d="M32,92 L152,92"/>
      ${this._orGate(150, 16)}
      ${this._orGate(150, 70)}
      <path class="wb" d="M186,32 L230,32"/><text x="238" y="36" class="lbl-b">Z1 = I2 + I3</text>
      <path class="wb" d="M186,86 L230,86"/><text x="238" y="90" class="lbl-b">Z0 = I1 + I3</text>
    `);
  },

  priorityEncoder8() {
    return this._svg(540, 225, `
      <text x="8" y="34" class="lbl">I7..I0</text>
      <text x="8" y="198" class="lbl-r">ĒĪ (0でON)</text>
      <path class="w" d="M52,30 L105,30 L105,155"/>
      <path class="wr" d="M76,194 L112,194"/>
      ${this._notGate(112, 184, 0.9)}
      <path class="wr" d="M136,193 L410,193 L410,36"/>
      <text x="148" y="186" class="lbl-r">EI (有効時=1) を全出力ANDへ共通供給</text>

      <!-- Z2 -->
      <rect class="box-b" x="125" y="16" width="235" height="34"/>
      <text x="136" y="37" class="lbl-s">OR: I7 + I6 + I5 + I4</text>
      ${this._andGate(395, 17)}
      <path class="w" d="M360,33 L395,33"/>
      <path class="wb" d="M429,33 L465,33"/><text x="472" y="37" class="lbl-b">Z2</text>

      <!-- Z1 -->
      <rect class="box-b" x="125" y="60" width="235" height="34"/>
      <text x="136" y="81" class="lbl-s">OR: I7 + I6 + Ī5Ī4I3 + Ī5Ī4I2</text>
      ${this._andGate(395, 61)}
      <path class="w" d="M360,77 L395,77"/>
      <path class="wb" d="M429,77 L465,77"/><text x="472" y="81" class="lbl-b">Z1</text>

      <!-- Z0 -->
      <rect class="box-b" x="125" y="104" width="235" height="34"/>
      <text x="136" y="125" class="lbl-s">OR: I7 + Ī6I5 + Ī6Ī4I3 + Ī6Ī4Ī2I1</text>
      ${this._andGate(395, 105)}
      <path class="w" d="M360,121 L395,121"/>
      <path class="wb" d="M429,121 L465,121"/><text x="472" y="125" class="lbl-b">Z0</text>

      <!-- GS -->
      <rect class="box-w" x="125" y="146" width="235" height="30"/>
      <text x="136" y="165" class="lbl-s">8入力OR: I7 + I6 + … + I1 + I0</text>
      ${this._andGate(395, 146)}
      <path class="w" d="M360,161 L395,161"/>
      <path class="wb" d="M429,161 L465,161"/><text x="472" y="165" class="lbl-b">GS</text>
    `);
  },

  decoder2() {
    return this._svg(420, 200, `
      <text x="18" y="20" class="lbl">B</text>
      <text x="98" y="20" class="lbl">A</text>
      <!-- Vertical rails: B, B̄, A, Ā -->
      <path class="w" d="M22,26 L22,188"/>
      <path class="w" d="M22,36 L40,36"/>
      ${this._notGate(40, 26, 0.8)}
      <path class="w" d="M62,34 L62,188"/>
      <text x="58" y="20" class="lbl-s">B̄</text>

      <path class="w" d="M102,26 L102,188"/>
      <path class="w" d="M102,36 L120,36"/>
      ${this._notGate(120, 26, 0.8)}
      <path class="w" d="M142,34 L142,188"/>
      <text x="138" y="20" class="lbl-s">Ā</text>

      <!-- 4 AND gates -->
      <!-- Z0 = B̄Ā -->
      <circle class="dot" cx="62" cy="58" r="3"/><path class="w" d="M62,58 L205,58"/>
      <circle class="dot" cx="142" cy="70" r="3"/><path class="w" d="M142,70 L205,70"/>
      ${this._andGate(205, 48, 0.9)}
      <path class="wb" d="M236,62 L285,62"/><text x="292" y="66" class="lbl-b">Z0 = B̄Ā</text>

      <!-- Z1 = B̄A -->
      <circle class="dot" cx="62" cy="96" r="3"/><path class="w" d="M62,96 L205,96"/>
      <circle class="dot" cx="102" cy="108" r="3"/><path class="w" d="M102,108 L205,108"/>
      ${this._andGate(205, 86, 0.9)}
      <path class="wb" d="M236,100 L285,100"/><text x="292" y="104" class="lbl-b">Z1 = B̄A</text>

      <!-- Z2 = BĀ -->
      <circle class="dot" cx="22" cy="134" r="3"/><path class="w" d="M22,134 L205,134"/>
      <circle class="dot" cx="142" cy="146" r="3"/><path class="w" d="M142,146 L205,146"/>
      ${this._andGate(205, 124, 0.9)}
      <path class="wb" d="M236,138 L285,138"/><text x="292" y="142" class="lbl-b">Z2 = BĀ</text>

      <!-- Z3 = BA -->
      <circle class="dot" cx="22" cy="172" r="3"/><path class="w" d="M22,172 L205,172"/>
      <circle class="dot" cx="102" cy="184" r="3"/><path class="w" d="M102,184 L205,184"/>
      ${this._andGate(205, 162, 0.9)}
      <path class="wb" d="M236,176 L285,176"/><text x="292" y="180" class="lbl-b">Z3 = BA</text>
    `);
  },

  bcdDecoder() {
    // 8 vertical rails: D(24), D̄(58), C(92), C̄(126), B(160), B̄(194), A(228), Ā(262)
    const rails = { D: 24, Dn: 58, C: 92, Cn: 126, B: 160, Bn: 194, A: 228, An: 262 };
    const railDefs = [
      ['D', 24, 'D̄', 58], ['C', 92, 'C̄', 126], ['B', 160, 'B̄', 194], ['A', 228, 'Ā', 262]
    ].map(([p, px, n, nx]) => `
      <text x="${px - 4}" y="14" class="lbl">${p}</text>
      <path class="w" d="M${px},20 L${px},385"/>
      <circle class="dot" cx="${px}" cy="30" r="2.5"/>
      <path class="w" d="M${px},30 L${px + 10},30"/>
      ${this._notGate(px + 10, 22, 0.72)}
      <path class="w" d="M${nx},29 L${nx},385"/>
      <text x="${nx - 4}" y="14" class="lbl-s">${n}</text>
    `).join('');

    const specs = [
      ['Z0', 'D̄C̄B̄Ā', ['Dn', 'Cn', 'Bn', 'An']],
      ['Z1', 'D̄C̄B̄A', ['Dn', 'Cn', 'Bn', 'A']],
      ['Z2', 'C̄BĀ', ['Cn', 'B', 'An']],
      ['Z3', 'C̄BA', ['Cn', 'B', 'A']],
      ['Z4', 'CB̄Ā', ['C', 'Bn', 'An']],
      ['Z5', 'CB̄A', ['C', 'Bn', 'A']],
      ['Z6', 'CBĀ', ['C', 'B', 'An']],
      ['Z7', 'CBA', ['C', 'B', 'A']],
      ['Z8', 'DĀ', ['D', 'An']],
      ['Z9', 'DA', ['D', 'A']]
    ];

    const gates = specs.map(([name, expr, taps], idx) => {
      const y = 48 + idx * 33;
      const lines = taps.map((t, ti) => {
        const rx = rails[t];
        const py = y + 4 + ti * (20 / Math.max(taps.length - 1, 1));
        return `<circle class="dot" cx="${rx}" cy="${py}" r="2.5"/><path class="w" d="M${rx},${py} L316,${py}"/>`;
      }).join('');
      return `
        ${lines}
        ${this._andGate(316, y, 0.8)}
        <path class="wb" d="M344,${y + 13} L388,${y + 13}"/>
        <text x="394" y="${y + 17}" class="lbl-b">${name} = ${expr}</text>
      `;
    }).join('');

    return this._svg(500, 395, `${railDefs}${gates}`);
  },

  mux4Gate() {
    // Textbook/Lecture Ex.4.14 style: D, C, B, A on upper-left; S1, S0, ĒĪ -> NOT on lower-left; vertical buses rising to 4 AND gates -> 4-input OR
    const rx = { S1: 112, S1n: 138, S0: 164, S0n: 190, EI: 216 };
    const chs = [
      ['D', ['S1', 'S0', 'EI'], 22],
      ['C', ['S1', 'S0n', 'EI'], 68],
      ['B', ['S1n', 'S0', 'EI'], 114],
      ['A', ['S1n', 'S0n', 'EI'], 160]
    ];
    const gates = chs.map(([name, taps, y], idx) => {
      const orY = 104 + (idx - 1.5) * 9;
      const tapLines = taps.map((t, ti) => {
        const py = y + 10 + ti * 7;
        const cls = t === 'EI' ? 'wg' : 'wr';
        return `<circle class="dot" cx="${rx[t]}" cy="${py}" r="2.4"/><path class="${cls}" d="M${rx[t]},${py} L264,${py}"/>`;
      }).join('');
      return `
        <text x="16" y="${y + 7}" class="lbl">${name}</text>
        <path class="w" d="M34,${y + 3} L264,${y + 3}"/>
        ${tapLines}
        ${this._andGate(264, y, 0.9)}
        <path class="w" d="M295,${y + 14} L352,${y + 14} L352,${orY} L380,${orY}"/>
      `;
    }).join('');

    return this._svg(475, 315, `
      ${gates}

      <!-- Vertical bus lines rising from bottom-left controls -->
      <!-- S1 (x=112) & S̄1 (x=138) -->
      <text x="12" y="218" class="lbl-r">S1</text>
      <path class="wr" d="M34,214 L112,214 L112,32"/>
      <circle class="dot" cx="56" cy="214" r="2.4"/>
      <path class="wr" d="M56,214 L56,232 L68,232"/>
      ${this._notGate(68, 224, 0.78)}
      <path class="wr" d="M90,232 L138,232 L138,124"/>

      <!-- S0 (x=164) & S̄0 (x=190) -->
      <text x="12" y="258" class="lbl-r">S0</text>
      <path class="wr" d="M34,254 L164,254 L164,39"/>
      <circle class="dot" cx="56" cy="254" r="2.4"/>
      <path class="wr" d="M56,254 L56,272 L68,272"/>
      ${this._notGate(68, 264, 0.78)}
      <path class="wr" d="M90,272 L190,272 L190,85"/>

      <!-- ĒĪ -> NOT -> EI (x=216) -->
      <text x="12" y="302" class="lbl-g">ĒĪ</text>
      <path class="wg" d="M34,298 L68,298"/>
      ${this._notGate(68, 290, 0.78)}
      <path class="wg" d="M90,298 L216,298 L216,46"/>

      <!-- Output OR -->
      ${this._orGate(378, 88)}
      <path class="wb" d="M414,104 L444,104"/>
      <text x="450" y="108" class="lbl-b">Z</text>
    `);
  },

  mux4bit2ch() {
    // Textbook/Lecture Ex.4.15 style: A3,B3..A0,B0 on upper-left; S (with NOT) & ĒĪ (with NOT) at bottom-left
    const rx = { S: 120, Sn: 152, EI: 184 };
    const bits = [3, 2, 1, 0].map((b, idx) => {
      const y = 18 + idx * 72;
      return `
        <text x="12" y="${y + 11}" class="lbl">A${b}</text>
        <path class="w" d="M34,${y + 7} L222,${y + 7}"/>
        <circle class="dot" cx="${rx.S}" cy="${y + 15}" r="2.4"/><path class="wr" d="M${rx.S},${y + 15} L222,${y + 15}"/>
        <circle class="dot" cx="${rx.EI}" cy="${y + 23}" r="2.4"/><path class="wg" d="M${rx.EI},${y + 23} L222,${y + 23}"/>
        ${this._andGate(222, y + 2, 0.8)}

        <text x="12" y="${y + 45}" class="lbl">B${b}</text>
        <path class="w" d="M34,${y + 41} L222,${y + 41}"/>
        <circle class="dot" cx="${rx.Sn}" cy="${y + 49}" r="2.4"/><path class="wr" d="M${rx.Sn},${y + 49} L222,${y + 49}"/>
        <circle class="dot" cx="${rx.EI}" cy="${y + 57}" r="2.4"/><path class="wg" d="M${rx.EI},${y + 57} L222,${y + 57}"/>
        ${this._andGate(222, y + 36, 0.8)}

        <path class="w" d="M250,${y + 15} L292,${y + 15} L292,${y + 26} L320,${y + 26}"/>
        <path class="w" d="M250,${y + 49} L292,${y + 49} L292,${y + 38} L320,${y + 38}"/>
        ${this._orGate(318, y + 18, 0.85)}
        <path class="wb" d="M349,${y + 32} L398,${y + 32}"/>
        <text x="404" y="${y + 36}" class="lbl-b">Z${b} = (A${b}S + B${b}S̄)EI</text>
      `;
    }).join('');
    return this._svg(545, 375, `
      ${bits}

      <!-- Bottom-left controls: S -> NOT -> S̄, ĒĪ -> NOT -> EI -->
      <text x="14" y="320" class="lbl-r">S</text>
      <path class="wr" d="M34,316 L120,316 L120,33"/>
      <circle class="dot" cx="56" cy="316" r="2.4"/>
      <path class="wr" d="M56,316 L56,334 L68,334"/>
      ${this._notGate(68, 326, 0.78)}
      <path class="wr" d="M90,334 L152,334 L152,67"/>

      <text x="12" y="362" class="lbl-g">ĒĪ</text>
      <path class="wg" d="M34,358 L68,358"/>
      ${this._notGate(68, 350, 0.78)}
      <path class="wg" d="M90,358 L184,358 L184,41"/>
    `);
  },

  demux2bit4ch() {
    // Textbook/Lecture Ex.4.16 style: D1, D0 top-left; S1, S0 mid-left; ĒĪ bottom-left; Z31..Z00 top-to-bottom on right
    const rx = { D1: 112, D0: 136, S1: 162, S1n: 186, S0: 210, S0n: 234, EI: 258 };
    const chs = [
      ['Z31', 'D1·S1S0·EI', ['D1', 'S1', 'S0', 'EI']],
      ['Z30', 'D0·S1S0·EI', ['D0', 'S1', 'S0', 'EI']],
      ['Z21', 'D1·S1S̄0·EI', ['D1', 'S1', 'S0n', 'EI']],
      ['Z20', 'D0·S1S̄0·EI', ['D0', 'S1', 'S0n', 'EI']],
      ['Z11', 'D1·S̄1S0·EI', ['D1', 'S1n', 'S0', 'EI']],
      ['Z10', 'D0·S̄1S0·EI', ['D0', 'S1n', 'S0', 'EI']],
      ['Z01', 'D1·S̄1S̄0·EI', ['D1', 'S1n', 'S0n', 'EI']],
      ['Z00', 'D0·S̄1S̄0·EI', ['D0', 'S1n', 'S0n', 'EI']]
    ];
    const gates = chs.map(([out, expr, taps], idx) => {
      const y = 18 + idx * 36;
      const lines = taps.map((t, ti) => {
        const py = y + 3 + ti * 7;
        const cls = t === 'EI' ? 'wg' : (t.startsWith('S') ? 'wr' : 'w');
        return `<circle class="dot" cx="${rx[t]}" cy="${py}" r="2.3"/><path class="${cls}" d="M${rx[t]},${py} L302,${py}"/>`;
      }).join('');
      return `
        ${lines}
        ${this._andGate(302, y, 0.85)}
        <path class="wb" d="M332,${y + 14} L374,${y + 14}"/>
        <text x="380" y="${y + 18}" class="lbl-b">${out} = ${expr}</text>
      `;
    }).join('');
    return this._svg(535, 395, `
      <!-- Top-left data inputs D1, D0 -->
      <text x="12" y="25" class="lbl">D1</text><path class="w" d="M34,21 L112,21 L112,273"/>
      <text x="12" y="61" class="lbl">D0</text><path class="w" d="M34,57 L136,57 L136,273"/>

      ${gates}

      <!-- Bottom-left control inputs S1, S0, ĒĪ (Lecture Ex.4.16 layout) -->
      <text x="12" y="312" class="lbl-r">S1</text>
      <path class="wr" d="M34,308 L162,308 L162,28"/>
      <circle class="dot" cx="56" cy="308" r="2.3"/>
      <path class="wr" d="M56,308 L56,326 L68,326"/>
      ${this._notGate(68, 318, 0.78)}
      <path class="wr" d="M90,326 L186,326 L186,172"/>

      <text x="12" y="348" class="lbl-r">S0</text>
      <path class="wr" d="M34,344 L210,344 L210,35"/>
      <circle class="dot" cx="56" cy="344" r="2.3"/>
      <path class="wr" d="M56,344 L56,362 L68,362"/>
      ${this._notGate(68, 354, 0.78)}
      <path class="wr" d="M90,362 L234,362 L234,107"/>

      <text x="12" y="386" class="lbl-g">ĒĪ</text>
      <path class="wg" d="M34,382 L68,382"/>
      ${this._notGate(68, 374, 0.78)}
      <path class="wg" d="M90,382 L258,382 L258,42"/>
    `);
  },

  demux4bit2ch() {
    // Assignment 5-2 official answer style: D3..D0 upper-left; S & ĒĪ bottom-left; Z13..Z10, Z03..Z00 top-to-bottom on right
    const rx = { D3: 98, D2: 118, D1: 138, D0: 158, S: 184, Sn: 210, EI: 236 };
    const specs = [
      ['Z13', 'D3·S·EI', ['D3', 'S', 'EI']],
      ['Z12', 'D2·S·EI', ['D2', 'S', 'EI']],
      ['Z11', 'D1·S·EI', ['D1', 'S', 'EI']],
      ['Z10', 'D0·S·EI', ['D0', 'S', 'EI']],
      ['Z03', 'D3·S̄·EI', ['D3', 'Sn', 'EI']],
      ['Z02', 'D2·S̄·EI', ['D2', 'Sn', 'EI']],
      ['Z01', 'D1·S̄·EI', ['D1', 'Sn', 'EI']],
      ['Z00', 'D0·S̄·EI', ['D0', 'Sn', 'EI']]
    ];
    const gates = specs.map(([out, expr, taps], idx) => {
      const y = 18 + idx * 36;
      const lines = taps.map((t, ti) => {
        const py = y + 4 + ti * 9;
        const cls = t === 'EI' ? 'wg' : (t.startsWith('S') ? 'wr' : 'w');
        return `<circle class="dot" cx="${rx[t]}" cy="${py}" r="2.3"/><path class="${cls}" d="M${rx[t]},${py} L282,${py}"/>`;
      }).join('');
      return `
        ${lines}
        ${this._andGate(282, y, 0.85)}
        <path class="wb" d="M312,${y + 14} L356,${y + 14}"/>
        <text x="362" y="${y + 18}" class="lbl-b">${out} = ${expr}</text>
      `;
    }).join('');
    return this._svg(495, 372, `
      <!-- Upper-left data inputs D3..D0 -->
      <text x="12" y="26" class="lbl">D3</text><path class="w" d="M34,22 L98,22 L98,166"/>
      <text x="12" y="62" class="lbl">D2</text><path class="w" d="M34,58 L118,58 L118,202"/>
      <text x="12" y="98" class="lbl">D1</text><path class="w" d="M34,94 L138,94 L138,238"/>
      <text x="12" y="134" class="lbl">D0</text><path class="w" d="M34,130 L158,130 L158,274"/>

      ${gates}

      <!-- Bottom-left control inputs S & ĒĪ (Assignment 5-2 official layout) -->
      <text x="14" y="318" class="lbl-r">S</text>
      <path class="wr" d="M34,314 L184,314 L184,31"/>
      <circle class="dot" cx="56" cy="314" r="2.3"/>
      <path class="wr" d="M56,314 L56,332 L68,332"/>
      ${this._notGate(68, 324, 0.78)}
      <path class="wr" d="M90,332 L210,332 L210,175"/>

      <text x="12" y="360" class="lbl-g">ĒĪ</text>
      <path class="wg" d="M34,356 L68,356"/>
      ${this._notGate(68, 348, 0.78)}
      <path class="wg" d="M90,356 L236,356 L236,40"/>
    `);
  },

  cla2bit() {
    return this._svg(620, 315, `
      <!-- Inputs: C⁻, A0, B0, A1, B1 -->
      <text x="8" y="24" class="lbl-r">C⁻</text>
      <path class="wr" d="M28,20 L488,20"/>

      <text x="8" y="64" class="lbl">A0</text>
      <text x="8" y="84" class="lbl">B0</text>
      <path class="w" d="M28,60 L92,60"/>
      <path class="w" d="M28,80 L92,80"/>
      <circle class="dot" cx="52" cy="60" r="2.5"/><path class="w" d="M52,60 L52,110 L92,110"/>
      <circle class="dot" cx="66" cy="80" r="2.5"/><path class="w" d="M66,80 L66,126 L92,126"/>

      <!-- P0 = A0⊕B0, G0 = A0B0 -->
      ${this._xorGate(94, 56, 0.85)}
      ${this._andGate(94, 104, 0.85)}
      <text x="130" y="64" class="lbl-b">P0</text>
      <text x="130" y="112" class="lbl-g">G0</text>

      <!-- A1, B1 -->
      <text x="8" y="192" class="lbl">A1</text>
      <text x="8" y="212" class="lbl">B1</text>
      <path class="w" d="M28,188 L92,188"/>
      <path class="w" d="M28,208 L92,208"/>
      <circle class="dot" cx="52" cy="188" r="2.5"/><path class="w" d="M52,188 L52,248 L92,248"/>
      <circle class="dot" cx="66" cy="208" r="2.5"/><path class="w" d="M66,208 L66,264 L92,264"/>

      <!-- P1 = A1⊕B1, G1 = A1B1 -->
      ${this._xorGate(94, 184, 0.85)}
      ${this._andGate(94, 242, 0.85)}
      <text x="130" y="192" class="lbl-b">P1</text>
      <text x="130" y="250" class="lbl-g">G1</text>

      <!-- P0 trunk (blue): to S0, AND(C⁻P0), AND(C⁻P0P1) -->
      <path class="wb" d="M125,70 L185,70"/>
      <circle class="dot" cx="185" cy="70" r="2.5"/>
      <path class="wb" d="M185,70 L185,36 L488,36"/>
      <path class="wb" d="M185,70 L185,172 L274,172"/>
      <circle class="dot" cx="185" cy="88" r="2.5"/>
      <path class="wb" d="M185,88 L274,88"/>

      <!-- C⁻ taps -->
      <circle class="dot" cx="225" cy="20" r="2.5"/>
      <path class="wr" d="M225,20 L225,162 L274,162"/>
      <circle class="dot" cx="225" cy="74" r="2.5"/>
      <path class="wr" d="M225,74 L274,74"/>

      <!-- G0 trunk (green): to OR(C0), AND(G0P1) -->
      <path class="wg" d="M123,118 L248,118"/>
      <circle class="dot" cx="248" cy="118" r="2.5"/>
      <path class="wg" d="M248,118 L374,118"/>
      <path class="wg" d="M248,118 L248,214 L274,214"/>

      <!-- P1 trunk (blue): to S1, AND(C⁻P0P1), AND(G0P1) -->
      <path class="wb" d="M125,198 L206,198"/>
      <circle class="dot" cx="206" cy="198" r="2.5"/>
      <path class="wb" d="M206,198 L206,144 L488,144"/>
      <circle class="dot" cx="206" cy="182" r="2.5"/>
      <path class="wb" d="M206,182 L274,182"/>
      <path class="wb" d="M206,198 L206,228 L274,228"/>

      <!-- G1 -> OR(C1) -->
      <path class="wg" d="M123,256 L374,256"/>

      <!-- CLA AND gates: C⁻P0, C⁻P0P1, G0P1 -->
      ${this._andGate(274, 68, 0.85)}
      <text x="275" y="106" class="lbl-s">C⁻P0</text>
      ${this._andGate(274, 158, 0.85)}
      <text x="268" y="196" class="lbl-s">C⁻P0P1</text>
      ${this._andGate(274, 208, 0.85)}
      <text x="275" y="246" class="lbl-s">G0P1</text>

      <!-- C0 = C⁻P0 + G0 (OR gate) -->
      <path class="w" d="M304,82 L344,82 L344,104 L374,104"/>
      ${this._orGate(372, 96, 0.9)}
      <path class="wr" d="M404,110 L452,110 L452,128 L488,128"/>
      <text x="412" y="104" class="lbl-r">C0</text>

      <!-- C1 = C⁻P0P1 + G0P1 + G1 (3-input OR gate) -->
      <path class="w" d="M304,172 L344,172 L344,234 L374,234"/>
      <path class="w" d="M304,222 L332,222 L332,245 L374,245"/>
      ${this._orGate(372, 230, 0.95)}
      <path class="wr" d="M406,245 L535,245"/>
      <text x="542" y="249" class="lbl-r">C1</text>

      <!-- Sum XOR gates: S0 = C⁻⊕P0, S1 = C0⊕P1 -->
      ${this._xorGate(488, 14, 0.85)}
      <path class="wb" d="M519,28 L545,28"/><text x="550" y="32" class="lbl-b">S0</text>

      ${this._xorGate(488, 122, 0.85)}
      <path class="wb" d="M519,136 L545,136"/><text x="550" y="140" class="lbl-b">S1</text>

      <text x="14" y="302" class="lbl-s">C0 = C⁻P0 + G0　／　C1 = C⁻P0P1 + G0P1 + G1　／　S0 = C⁻⊕P0, S1 = C0⊕P1</text>
    `);
  },

  bcdToGray4() {
    return this._svg(410, 195, `
      <text x="14" y="32" class="lbl">D (MSB)</text>
      <text x="14" y="76" class="lbl">C</text>
      <text x="14" y="122" class="lbl">B</text>
      <text x="14" y="168" class="lbl">A (LSB)</text>

      <path class="wb" d="M74,28 L272,28"/>
      <circle class="dot" cx="122" cy="28" r="3"/>
      <path class="w" d="M122,28 L122,60 L176,60"/>

      <path class="w" d="M74,72 L176,72"/>
      <circle class="dot" cx="122" cy="72" r="3"/>
      <path class="w" d="M122,72 L122,106 L176,106"/>

      <path class="w" d="M74,118 L176,118"/>
      <circle class="dot" cx="122" cy="118" r="3"/>
      <path class="w" d="M122,118 L122,152 L176,152"/>

      <path class="w" d="M74,164 L176,164"/>

      <!-- OR for G2 (BCD don't-care simplification!), XOR for G1, G0 -->
      ${this._orGate(174, 50)}
      <text x="184" y="70" class="lbl-r">OR</text>
      ${this._xorGate(176, 98)}
      ${this._xorGate(176, 144)}

      <path class="wb" d="M210,66 L272,66"/>
      <path class="wb" d="M212,114 L272,114"/>
      <path class="wb" d="M212,160 L272,160"/>

      <text x="280" y="32" class="lbl-b">G3 = D</text>
      <text x="280" y="70" class="lbl-r">G2 = C + D (OR!)</text>
      <text x="280" y="118" class="lbl-b">G1 = B ⊕ C</text>
      <text x="280" y="164" class="lbl-b">G0 = A ⊕ B</text>
    `);
  },

  grayToBin4() {
    return this._svg(460, 195, `
      <text x="14" y="32" class="lbl">G3</text>
      <text x="14" y="78" class="lbl">G2</text>
      <text x="14" y="124" class="lbl">G1</text>
      <text x="14" y="170" class="lbl">G0</text>

      <!-- B3 = G3 -->
      <path class="wb" d="M40,28 L345,28"/>
      <circle class="dot" cx="110" cy="28" r="3"/>
      <path class="w" d="M110,28 L110,62 L135,62"/>

      <!-- B2 = B3 XOR G2 -->
      <path class="w" d="M40,74 L135,74"/>
      ${this._xorGate(135, 52)}
      <path class="wb" d="M171,68 L345,68"/>
      <circle class="dot" cx="195" cy="68" r="3"/>
      <path class="w" d="M195,68 L195,108 L218,108"/>

      <!-- B1 = B2 XOR G1 -->
      <path class="w" d="M40,120 L218,120"/>
      ${this._xorGate(218, 98)}
      <path class="wb" d="M254,114 L345,114"/>
      <circle class="dot" cx="278" cy="114" r="3"/>
      <path class="w" d="M278,114 L278,154 L300,154"/>

      <!-- B0 = B1 XOR G0 -->
      <path class="w" d="M40,166 L300,166"/>
      ${this._xorGate(300, 144)}
      <path class="wb" d="M336,160 L345,160"/>

      <text x="352" y="32" class="lbl-b">B3 = G3</text>
      <text x="352" y="72" class="lbl-b">B2 = B3⊕G2</text>
      <text x="352" y="118" class="lbl-b">B1 = B2⊕G1</text>
      <text x="352" y="164" class="lbl-b">B0 = B1⊕G0</text>
    `);
  },

  srLatchNandNor() {
    return this._svg(540, 165, `
      <!-- Left: NAND SR Latch -->
      <text x="60" y="18" class="lbl-b">(a) NAND構成（負論理 S̄, R̄）</text>
      <text x="16" y="46" class="lbl">S̄</text>
      <text x="16" y="138" class="lbl">R̄</text>
      <path class="w" d="M34,42 L95,42"/>
      <path class="w" d="M34,134 L95,134"/>
      ${this._nandGate(95, 34)}
      ${this._nandGate(95, 110)}
      <path class="wb" d="M137,50 L218,50"/><text x="224" y="54" class="lbl-b">Q</text>
      <path class="wb" d="M137,126 L218,126"/><text x="224" y="130" class="lbl-b">Q̄</text>
      <!-- Cross feedback -->
      <circle class="dot" cx="168" cy="50" r="3"/>
      <path class="wr" d="M168,50 L168,78 L72,102 L72,118 L95,118"/>
      <circle class="dot" cx="168" cy="126" r="3"/>
      <path class="wg" d="M168,126 L168,100 L72,74 L72,58 L95,58"/>

      <!-- Divider -->
      <line x1="268" y1="12" x2="268" y2="155" class="wd"/>

      <!-- Right: NOR SR Latch -->
      <text x="320" y="18" class="lbl-b">(b) NOR構成（正論理 R, S）</text>
      <text x="284" y="46" class="lbl">R</text>
      <text x="284" y="138" class="lbl">S</text>
      <path class="w" d="M302,42 L364,42"/>
      <path class="w" d="M302,134 L364,134"/>
      ${this._norGate(362, 34)}
      ${this._norGate(362, 110)}
      <path class="wb" d="M406,50 L488,50"/><text x="494" y="54" class="lbl-b">Q</text>
      <path class="wb" d="M406,126 L488,126"/><text x="494" y="130" class="lbl-b">Q̄</text>
      <!-- Cross feedback -->
      <circle class="dot" cx="438" cy="50" r="3"/>
      <path class="wr" d="M438,50 L438,78 L340,102 L340,118 L364,118"/>
      <circle class="dot" cx="438" cy="126" r="3"/>
      <path class="wg" d="M438,126 L438,100 L340,74 L340,58 L364,58"/>
    `);
  },

  srToT() {
    return this._svg(420, 170, `
      <text x="16" y="88" class="lbl">T</text>
      <path class="w" d="M32,84 L75,84"/>
      <circle class="dot" cx="75" cy="84" r="3"/>
      <path class="w" d="M75,84 L75,58 L112,58"/>
      <path class="w" d="M75,84 L75,112 L112,112"/>
      ${this._andGate(112, 34)}
      ${this._andGate(112, 102)}

      <!-- SR-FF -->
      <rect class="box-b" x="215" y="34" width="96" height="100"/>
      <text x="240" y="88" class="lbl-b">SR-FF</text>
      <text x="222" y="54" class="lbl-s">S</text>
      <text x="222" y="122" class="lbl-s">R</text>
      <text x="294" y="54" class="lbl-s">Q</text>
      <text x="292" y="122" class="lbl-s">Q̄</text>

      <path class="w" d="M146,50 L215,50"/><text x="158" y="44" class="lbl-s">S=TQ̄</text>
      <path class="w" d="M146,118 L215,118"/><text x="158" y="112" class="lbl-s">R=TQ</text>

      <path class="wb" d="M311,50 L375,50"/><text x="382" y="54" class="lbl-b">Q</text>
      <path class="wb" d="M311,118 L375,118"/><text x="382" y="122" class="lbl-b">Q̄</text>

      <!-- Feedback: Q -> lower AND, Q̄ -> upper AND -->
      <circle class="dot" cx="342" cy="50" r="3"/>
      <path class="wr" d="M342,50 L342,154 L94,154 L94,126 L112,126"/>
      <circle class="dot" cx="356" cy="118" r="3"/>
      <path class="wg" d="M356,118 L356,16 L94,16 L94,42 L112,42"/>
    `);
  },

  srToJK() {
    return this._svg(440, 175, `
      <text x="14" y="64" class="lbl">J</text>
      <text x="14" y="118" class="lbl">K</text>
      <path class="w" d="M30,60 L112,60"/>
      <path class="w" d="M30,114 L112,114"/>
      ${this._andGate(112, 36)}
      ${this._andGate(112, 104)}

      <rect class="box-b" x="220" y="34" width="102" height="104"/>
      <text x="248" y="86" class="lbl-b">SR-FF</text>
      <text x="228" y="56" class="lbl-s">S</text>
      <text x="228" y="124" class="lbl-s">R</text>
      <text x="304" y="56" class="lbl-s">Q</text>
      <text x="302" y="124" class="lbl-s">Q̄</text>

      <path class="w" d="M146,52 L220,52"/><text x="158" y="46" class="lbl-s">S=JQ̄</text>
      <path class="w" d="M146,120 L220,120"/><text x="158" y="114" class="lbl-s">R=KQ</text>

      <path class="wb" d="M322,52 L390,52"/><text x="396" y="56" class="lbl-b">Q</text>
      <path class="wb" d="M322,120 L390,120"/><text x="396" y="124" class="lbl-b">Q̄</text>

      <!-- Feedback -->
      <circle class="dot" cx="352" cy="52" r="3"/>
      <path class="wr" d="M352,52 L352,158 L88,158 L88,128 L112,128"/>
      <circle class="dot" cx="366" cy="120" r="3"/>
      <path class="wg" d="M366,120 L366,16 L88,16 L88,44 L112,44"/>
    `);
  },

  jkToT() {
    return this._svg(520, 145, `
      <!-- (a) Synchronous J=K=T -->
      <text x="32" y="18" class="lbl-b">(a) 同期型 (J = K = T)</text>
      <text x="14" y="76" class="lbl">T</text>
      <path class="w" d="M30,72 L62,72"/>
      <circle class="dot" cx="62" cy="72" r="3"/>
      <path class="w" d="M62,72 L62,48 L96,48"/>
      <path class="w" d="M62,72 L62,108 L96,108"/>
      <path class="wr" d="M30,124 L76,124 L76,78 L96,78"/>
      <text x="8" y="128" class="lbl-r">Cp</text>
      <rect class="box-b" x="96" y="32" width="88" height="92"/>
      <text x="118" y="82" class="lbl-b">JK-FF</text>
      <text x="102" y="52" class="lbl-s">J</text>
      <text x="102" y="82" class="lbl-s">Cp</text>
      <text x="102" y="112" class="lbl-s">K</text>
      <path class="wb" d="M184,52 L222,52"/><text x="226" y="56" class="lbl-b">Q</text>
      <path class="wb" d="M184,106 L222,106"/><text x="226" y="110" class="lbl-b">Q̄</text>

      <line x1="258" y1="12" x2="258" y2="136" class="wd"/>

      <!-- (b) Practical J=K=1, T -> neg edge Cp -->
      <text x="292" y="18" class="lbl-b">(b) 実用型 (J=K=1, T→Cp)</text>
      <text x="284" y="52" class="lbl-g">1</text>
      <text x="284" y="112" class="lbl-g">1</text>
      <path class="wg" d="M298,48 L352,48"/>
      <path class="wg" d="M298,108 L352,108"/>
      <text x="282" y="82" class="lbl-r">T</text>
      <path class="wr" d="M298,78 L344,78"/>
      <circle class="gate" cx="348" cy="78" r="4"/>
      <rect class="box-b" x="352" y="32" width="88" height="92"/>
      <text x="374" y="82" class="lbl-b">JK-FF</text>
      <text x="358" y="52" class="lbl-s">J</text>
      <text x="358" y="82" class="lbl-s">Cp</text>
      <text x="358" y="112" class="lbl-s">K</text>
      <path class="wb" d="M440,52 L480,52"/><text x="484" y="56" class="lbl-b">Q</text>
      <path class="wb" d="M440,106 L480,106"/><text x="484" y="110" class="lbl-b">Q̄</text>
    `);
  },

  srToD() {
    return this._svg(460, 185, `
      <!-- Inputs D and Cp -->
      <text x="14" y="54" class="lbl">D</text>
      <text x="8" y="138" class="lbl-r">Cp</text>

      <!-- D line to upper AND & NOT -> lower AND -->
      <path class="w" d="M32,50 L146,50"/>
      <circle class="dot" cx="56" cy="50" r="3"/>
      <path class="w" d="M56,50 L56,74"/>
      <!-- NOT gate pointing down -->
      <g transform="translate(65,74) rotate(90) scale(0.85)">
        <polygon class="gate" points="0,0 20,10 0,20"/>
        <circle class="gate" cx="23.5" cy="10" r="3.5"/>
      </g>
      <path class="w" d="M56,97 L56,122 L146,122"/>

      <!-- Cp line to both AND gates -->
      <path class="wr" d="M32,134 L146,134"/>
      <circle class="dot" cx="98" cy="134" r="3"/>
      <path class="wr" d="M98,134 L98,62 L146,62"/>

      <!-- 3-input AND gates (S = D·Cp·Q̄, R = D̄·Cp·Q) -->
      ${this._andGate(146, 40)}
      ${this._andGate(146, 114)}

      <!-- SR-FF -->
      <rect class="box-b" x="242" y="34" width="96" height="114"/>
      <text x="266" y="96" class="lbl-b">SR-FF</text>
      <text x="250" y="60" class="lbl-s">S</text>
      <text x="250" y="134" class="lbl-s">R</text>
      <text x="320" y="60" class="lbl-s">Q</text>
      <text x="318" y="134" class="lbl-s">Q̄</text>

      <!-- AND outputs to S, R -->
      <path class="w" d="M180,56 L242,56"/><text x="188" y="48" class="lbl-s">S=DQ̄</text>
      <path class="w" d="M180,130 L242,130"/><text x="188" y="122" class="lbl-s">R=D̄Q</text>

      <!-- Q and Q̄ outputs -->
      <path class="wb" d="M338,56 L408,56"/><text x="414" y="60" class="lbl-b">Q⁺</text>
      <path class="wb" d="M338,130 L408,130"/><text x="414" y="134" class="lbl-b">Q̄⁺</text>

      <!-- Feedback: Q -> lower AND (bottom input), Q̄ -> upper AND (top input) -->
      <circle class="dot" cx="364" cy="56" r="3"/>
      <path class="wg" d="M364,56 L364,166 L118,166 L118,142 L146,142"/>
      <circle class="dot" cx="382" cy="130" r="3"/>
      <path class="wb" d="M382,130 L382,18 L118,18 L118,44 L146,44"/>
    `);
  },

  jkToD() {
    return this._svg(390, 145, `
      <text x="16" y="44" class="lbl">D</text>
      <path class="w" d="M34,40 L180,40"/>
      <circle class="dot" cx="68" cy="40" r="3"/>
      <path class="w" d="M68,40 L68,108 L95,108"/>
      ${this._notGate(95, 98, 0.9)}
      <path class="w" d="M120,107 L180,107"/>
      <text x="132" y="34" class="lbl-s">J=D</text>
      <text x="132" y="100" class="lbl-s">K=D̄</text>
      <text x="10" y="78" class="lbl-r">Cp</text>
      <path class="wr" d="M34,74 L180,74"/>
      <rect class="box-b" x="180" y="22" width="96" height="104"/>
      <text x="205" y="78" class="lbl-b">JK-FF</text>
      <text x="187" y="44" class="lbl-s">J</text>
      <text x="187" y="78" class="lbl-s">Cp</text>
      <text x="187" y="110" class="lbl-s">K</text>
      <path class="wb" d="M276,44 L334,44"/><text x="340" y="48" class="lbl-b">Q</text>
      <path class="wb" d="M276,108 L334,108"/><text x="340" y="112" class="lbl-b">Q̄</text>
    `);
  },

  dToT() {
    return this._svg(520, 155, `
      <!-- (a) D = T XOR Q -->
      <text x="38" y="18" class="lbl-b">(a) 一般形 (D = T ⊕ Q)</text>
      <text x="10" y="64" class="lbl">T</text>
      <path class="w" d="M26,60 L66,60"/>
      ${this._xorGate(66, 52)}
      <path class="w" d="M102,68 L142,68"/>
      <rect class="box-b" x="142" y="38" width="76" height="78"/>
      <text x="160" y="82" class="lbl-b">D-FF</text>
      <text x="148" y="72" class="lbl-s">D</text>
      <path class="wb" d="M218,58 L252,58"/><text x="255" y="62" class="lbl-b">Q</text>
      <circle class="dot" cx="234" cy="58" r="3"/>
      <path class="wr" d="M234,58 L234,136 L44,136 L44,76 L66,76"/>

      <line x1="280" y1="12" x2="280" y2="146" class="wd"/>

      <!-- (b) T=1 fixed (D = Q̄) -->
      <text x="308" y="18" class="lbl-b">(b) T=1固定 (D = Q̄)</text>
      <rect class="box-b" x="348" y="38" width="84" height="78"/>
      <text x="370" y="82" class="lbl-b">D-FF</text>
      <text x="354" y="64" class="lbl-s">D</text>
      <text x="354" y="100" class="lbl-s">Cp</text>
      <path class="wr" d="M300,96 L348,96"/><text x="284" y="100" class="lbl-r">Cp</text>
      <path class="wb" d="M432,58 L480,58"/><text x="486" y="62" class="lbl-b">Q</text>
      <path class="wg" d="M432,96 L464,96 L464,136 L322,136 L322,60 L348,60"/>
      <text x="438" y="90" class="lbl-g">Q̄</text>
    `);
  },

  mux4FromDecoder() {
    const chs = [
      ['A', 'D0', 28],
      ['B', 'D1', 72],
      ['C', 'D2', 116],
      ['D', 'D3', 160]
    ];
    const rows = chs.map(([inp, dec, y]) => `
      <text x="195" y="${y + 4}" class="lbl-r">${dec}</text>
      <path class="wr" d="M180,${y + 8} L260,${y + 8}"/>
      <text x="215" y="${y + 24}" class="lbl">${inp}</text>
      <path class="w" d="M230,${y + 20} L260,${y + 20}"/>
      ${this._andGate(260, y, 0.88)}
      <path class="w" d="M291,${y + 14} L364,${y + 14} L364,104 L402,104"/>
    `).join('');
    return this._svg(520, 215, `
      <!-- 2-bit Decoder -->
      <rect class="box-b" x="78" y="24" width="102" height="162"/>
      <text x="90" y="96" class="lbl-b">2ビット</text>
      <text x="90" y="116" class="lbl-b">デコーダ</text>
      <text x="92" y="138" class="lbl-s">(2→4出力)</text>

      <path class="wr" d="M24,78 L78,78"/><text x="4" y="82" class="lbl-r">S1</text>
      <path class="wr" d="M24,132 L78,132"/><text x="4" y="136" class="lbl-r">S0</text>

      ${rows}

      ${this._orGate(400, 88)}
      <path class="wb" d="M436,104 L478,104"/>
      <text x="484" y="108" class="lbl-b">Z</text>
      <text x="394" y="138" class="lbl-s">4入力OR</text>
    `);
  },

  asyncMod10() {
    const ffs = [0, 1, 2, 3].map((i) => {
      const x = 68 + i * 126;
      return `
        <rect class="box-b" x="${x}" y="34" width="76" height="72"/>
        <text x="${x + 22}" y="58" class="lbl-b">FF${i}</text>
        <text x="${x + 12}" y="76" class="lbl-s">T${i} (負エッジ)</text>
        <text x="${x + 32}" y="100" class="lbl-r">R̄</text>
        <circle class="gate" cx="${x - 4}" cy="70" r="4"/>
        <circle class="gate" cx="${x + 38}" cy="110" r="4"/>
        <path class="wb" d="M${x + 76},52 L${x + 98},52 L${x + 98},16"/>
        <text x="${x + 90}" y="13" class="lbl-b">Q${i}</text>
        ${i < 3 ? `<path class="w" d="M${x + 98},52 L${x + 98},70 L${x + 118},70"/>` : ''}
      `;
    }).join('');
    return this._svg(595, 225, `
      ${ffs}
      <path class="wr" d="M18,70 L60,70"/>
      <text x="4" y="64" class="lbl-r">Cp</text>

      <!-- Tap Q1 (x=292) and Q3 (x=544) to 2-input NAND -->
      <circle class="dot" cx="292" cy="52" r="3"/>
      <path class="wb" d="M292,52 L292,162 L352,162"/>
      <circle class="dot" cx="544" cy="52" r="3"/>
      <path class="wb" d="M544,52 L544,180 L352,180"/>

      ${this._nandGate(352, 155)}
      <text x="348" y="205" class="lbl-s">2入力NAND (Q3·Q1 = 1010検出)</text>

      <!-- Reset rail from NAND output to all 4 R̄ pins -->
      <path class="wr" d="M394,171 L426,171 L426,130 L106,130"/>
      <path class="wr" d="M106,130 L106,114"/>
      <circle class="dot" cx="232" cy="130" r="3"/><path class="wr" d="M232,130 L232,114"/>
      <circle class="dot" cx="358" cy="130" r="3"/><path class="wr" d="M358,130 L358,114"/>
      <path class="wr" d="M426,130 L484,130 L484,114"/>
      <text x="116" y="126" class="lbl-r">R̄ = (Q3·Q1)̄ → 1010(10)になった瞬間に全FFを0000へリセット</text>
    `);
  },

  bcdToGray4Xor() {
    return this._svg(410, 195, `
      <text x="14" y="32" class="lbl">D (MSB)</text>
      <text x="14" y="76" class="lbl">C</text>
      <text x="14" y="122" class="lbl">B</text>
      <text x="14" y="168" class="lbl">A (LSB)</text>

      <path class="wb" d="M74,28 L272,28"/>
      <circle class="dot" cx="122" cy="28" r="3"/>
      <path class="w" d="M122,28 L122,60 L176,60"/>

      <path class="w" d="M74,72 L176,72"/>
      <circle class="dot" cx="122" cy="72" r="3"/>
      <path class="w" d="M122,72 L122,106 L176,106"/>

      <path class="w" d="M74,118 L176,118"/>
      <circle class="dot" cx="122" cy="118" r="3"/>
      <path class="w" d="M122,118 L122,152 L176,152"/>

      <path class="w" d="M74,164 L176,164"/>

      ${this._xorGate(176, 52)}
      ${this._xorGate(176, 98)}
      ${this._xorGate(176, 144)}

      <path class="wb" d="M212,68 L272,68"/>
      <path class="wb" d="M212,114 L272,114"/>
      <path class="wb" d="M212,160 L272,160"/>

      <text x="280" y="32" class="lbl-b">G3 = D</text>
      <text x="280" y="72" class="lbl-b">G2 = C ⊕ D</text>
      <text x="280" y="118" class="lbl-b">G1 = B ⊕ C</text>
      <text x="280" y="164" class="lbl-b">G0 = A ⊕ B</text>
    `);
  },

  assignment71Timing() {
    // 8 clock pulses: neg edge k at e(k) = x0 + k*sw + hw (k=0..7)
    // States between neg edges:
    //   before e(0): 0 (000)
    //   e(0)..e(1):  1 (001)
    //   e(1)..e(2):  2 (010)
    //   e(2)..e(3):  3 (011)
    //   e(3)..e(4):  4 (100)
    //   e(4)..e(5):  5 (101)
    //   e(5)..e(6):  6 (110)  <- Q2=1, Q1=1 -> J0=0, Cp1 gets Cp pulse!
    //   e(6)..e(7):  0 (000)  <- reset to 000!
    //   after e(7):  1 (001)
    const x0 = 80;
    const sw = 48;
    const hw = 24;
    const e = (k) => x0 + k * sw + hw;
    const endX = x0 + 8 * sw;

    let cpD = `M${x0 - 24},42 L${x0},42`;
    for (let k = 0; k < 8; k++) {
      const cx = x0 + k * sw;
      cpD += ` L${cx},22 L${cx + hw},22 L${cx + hw},42 L${cx + sw},42`;
    }

    const stateLabels = [
      ['0', x0 - 4, false],
      ['1', e(0) + 18, false],
      ['2', e(1) + 18, false],
      ['3', e(2) + 18, false],
      ['4', e(3) + 18, false],
      ['5', e(4) + 18, false],
      ['6', e(5) + 18, true],
      ['0', e(6) + 18, true],
      ['1', e(7) + 8, false]
    ].map(([txt, lx, hi]) => `<text x="${lx}" y="14" class="${hi ? 'lbl-r' : 'lbl-s'}">${txt}</text>`).join('');

    const guides = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
      const gx = e(k);
      return `<line x1="${gx}" y1="18" x2="${gx}" y2="256" class="wd"/>`;
    }).join('');

    // Q0: 0 -> 1(e0) -> 0(e1) -> 1(e2) -> 0(e3) -> 1(e4) -> 0(e5) -> 0(e6: stays 0!) -> 1(e7)
    const q0D = `M${x0 - 24},84 L${e(0)},84 L${e(0)},64 L${e(1)},64 L${e(1)},84 L${e(2)},84 L${e(2)},64 L${e(3)},64 L${e(3)},84 L${e(4)},84 L${e(4)},64 L${e(5)},64 L${e(5)},84 L${e(7)},84 L${e(7)},64 L${endX},64`;
    // Q1: 0 -> 1(e1) -> 0(e3) -> 1(e5) -> 0(e6)
    const q1D = `M${x0 - 24},122 L${e(1)},122 L${e(1)},102 L${e(3)},102 L${e(3)},122 L${e(5)},122 L${e(5)},102 L${e(6)},102 L${e(6)},122 L${endX},122`;
    // Q2: 0 -> 1(e3) -> 0(e6)
    const q2D = `M${x0 - 24},160 L${e(3)},160 L${e(3)},140 L${e(6)},140 L${e(6)},160 L${endX},160`;
    // J0 = (Q1·Q2)̄ : 1 everywhere except state 6 (e5..e6) where Q1=1 & Q2=1
    const j0D = `M${x0 - 24},182 L${e(5)},182 L${e(5)},202 L${e(6)},202 L${e(6)},182 L${endX},182`;
    // Cp1 = Q0 + Q1·Q2·Cp : follows Q0, PLUS high pulse at k=6 (x0+6*sw .. e(6))
    const cp1D = `M${x0 - 24},244 L${e(0)},244 L${e(0)},224 L${e(1)},224 L${e(1)},244 L${e(2)},244 L${e(2)},224 L${e(3)},224 L${e(3)},244 L${e(4)},244 L${e(4)},224 L${e(5)},224 L${e(5)},244 L${x0 + 6 * sw},244 L${x0 + 6 * sw},224 L${e(6)},224 L${e(6)},244 L${e(7)},244 L${e(7)},224 L${endX},224`;

    return this._svg(505, 282, `
      <!-- Highlight state 6 region -->
      <rect x="${e(5)}" y="18" width="${sw}" height="238" fill="#fffbeb" opacity="0.65"/>
      ${stateLabels}
      ${guides}
      <text x="10" y="36" class="lbl">Cp</text>
      <path class="w" d="${cpD}"/>

      <text x="10" y="78" class="lbl-b">Q0</text>
      <path class="wb" d="${q0D}"/>

      <text x="10" y="116" class="lbl-b">Q1</text>
      <path class="wb" d="${q1D}"/>

      <text x="10" y="154" class="lbl-b">Q2</text>
      <path class="wb" d="${q2D}"/>

      <text x="10" y="196" class="lbl-r">J0</text>
      <path class="wr" d="${j0D}"/>
      <text x="${e(5) - 6}" y="216" class="lbl-r">J0=0 (反転禁止)</text>

      <text x="10" y="238" class="lbl-g">Cp1</text>
      <path class="wg" d="${cp1D}"/>
      <text x="${x0 + 5 * sw - 12}" y="270" class="lbl-g">Q1=Q2=1のときCpパルス付加 → 立下りでQ1,Q2を0に</text>
    `);
  },

  assignment71Circuit() {
    return this._svg(610, 245, `
      <!-- FF0, FF1, FF2 (JK-FF negative edge) -->
      <rect class="box-b" x="78" y="64" width="84" height="84"/>
      <text x="104" y="102" class="lbl-b">FF0</text>
      <text x="84" y="82" class="lbl-s">J0</text>
      <text x="84" y="108" class="lbl-s">Cp0</text>
      <text x="84" y="136" class="lbl-s">K0</text>
      <text x="142" y="82" class="lbl-s">Q0</text>
      <circle class="gate" cx="74" cy="104" r="3.5"/>

      <rect class="box-b" x="292" y="64" width="84" height="84"/>
      <text x="318" y="102" class="lbl-b">FF1</text>
      <text x="298" y="82" class="lbl-s">J1</text>
      <text x="298" y="108" class="lbl-s">Cp1</text>
      <text x="298" y="136" class="lbl-s">K1</text>
      <text x="356" y="82" class="lbl-s">Q1</text>
      <circle class="gate" cx="288" cy="104" r="3.5"/>

      <rect class="box-b" x="454" y="64" width="84" height="84"/>
      <text x="480" y="102" class="lbl-b">FF2</text>
      <text x="460" y="82" class="lbl-s">J2</text>
      <text x="460" y="108" class="lbl-s">Cp2</text>
      <text x="460" y="136" class="lbl-s">K2</text>
      <text x="518" y="82" class="lbl-s">Q2</text>
      <circle class="gate" cx="450" cy="104" r="3.5"/>

      <!-- Constant 1 inputs -->
      <text x="50" y="136" class="lbl-g">1</text><path class="wg" d="M60,132 L78,132"/>
      <text x="264" y="82" class="lbl-g">1</text><path class="wg" d="M274,78 L292,78"/>
      <text x="264" y="136" class="lbl-g">1</text><path class="wg" d="M274,132 L292,132"/>
      <text x="426" y="82" class="lbl-g">1</text><path class="wg" d="M436,78 L454,78"/>
      <text x="426" y="136" class="lbl-g">1</text><path class="wg" d="M436,132 L454,132"/>

      <!-- Cp input & branch to AND(Q1·Q2·Cp) -->
      <text x="8" y="108" class="lbl-r">Cp</text>
      <path class="wr" d="M28,104 L70,104"/>
      <circle class="dot" cx="42" cy="104" r="3"/>
      <path class="wr" d="M42,104 L42,212 L182,212"/>

      <!-- Q0 output & to OR(Cp1) -->
      <path class="wb" d="M162,78 L206,78 L206,96 L236,96"/>
      <circle class="dot" cx="186" cy="78" r="3"/>
      <path class="wb" d="M186,78 L186,44"/><text x="178" y="38" class="lbl-b">Q0</text>

      <!-- Q1 output -> FF2 Cp2 & feedback -->
      <path class="wb" d="M376,78 L412,78 L412,104 L446,104"/>
      <circle class="dot" cx="412" cy="78" r="3"/>
      <path class="wb" d="M412,78 L412,30 L114,30"/>
      <text x="416" y="42" class="lbl-b">Q1</text>
      <circle class="dot" cx="412" cy="104" r="3"/>
      <path class="wb" d="M412,104 L412,190 L182,190"/>

      <!-- Q2 output & feedback -->
      <path class="wb" d="M538,78 L580,78"/>
      <text x="584" y="82" class="lbl-b">Q2</text>
      <circle class="dot" cx="562" cy="78" r="3"/>
      <path class="wb" d="M562,78 L562,16 L114,16"/>
      <path class="wb" d="M562,78 L562,201 L182,201"/>

      <!-- NAND for J0 = (Q1·Q2)̄ -->
      <g transform="translate(114,10) scale(0.8) scale(-1,1) translate(-42,0)">
        <path class="gate" d="M0,0 L18,0 A16,16 0 0,1 18,32 L0,32 Z"/>
        <circle class="gate" cx="38" cy="16" r="4"/>
      </g>
      <path class="wr" d="M80,23 L52,23 L52,78 L78,78"/>
      <text x="122" y="48" class="lbl-r">J0 = (Q1·Q2)̄</text>

      <!-- 3-input AND (Q1·Q2·Cp) -> OR with Q0 -> Cp1 -->
      ${this._andGate(182, 184, 0.9)}
      <text x="166" y="230" class="lbl-s">Q1·Q2·Cp</text>
      <path class="wg" d="M214,199 L224,199 L224,112 L236,112"/>
      ${this._orGate(234, 90, 0.9)}
      <path class="wg" d="M266,104 L284,104"/>
      <text x="220" y="138" class="lbl-g">Cp1</text>
    `);
  },

  asyncMod5() {
    const ffs = [0, 1, 2].map((i) => {
      const x = 88 + i * 150;
      return `
        <rect class="box-b" x="${x}" y="34" width="84" height="74"/>
        <text x="${x + 18}" y="58" class="lbl-b">FF${i} (JK)</text>
        <text x="${x + 12}" y="76" class="lbl-s">J${i}=1, K${i}=1</text>
        <text x="${x + 36}" y="102" class="lbl-r">R̄</text>
        <circle class="gate" cx="${x - 4}" cy="71" r="4"/>
        <circle class="gate" cx="${x + 42}" cy="112" r="4"/>
        <path class="wb" d="M${x + 84},52 L${x + 112},52 L${x + 112},18"/>
        <text x="${x + 104}" y="14" class="lbl-b">Q${i}</text>
        ${i < 2 ? `<path class="w" d="M${x + 112},52 L${x + 112},71 L${x + 142},71"/>` : ''}
      `;
    }).join('');
    return this._svg(560, 225, `
      ${ffs}
      <path class="wr" d="M22,71 L80,71"/>
      <text x="8" y="65" class="lbl-r">Cp</text>

      <!-- Tap Q0 (x=200) and Q2 (x=500) to 2-input NAND (detects Q2Q1Q0 = 101) -->
      <circle class="dot" cx="200" cy="52" r="3"/>
      <path class="wb" d="M200,52 L200,162 L275,162"/>
      <circle class="dot" cx="500" cy="52" r="3"/>
      <path class="wb" d="M500,52 L500,180 L275,180"/>

      ${this._nandGate(275, 155)}
      <text x="266" y="205" class="lbl-s">2入力NAND (Q2·Q0 = 101検出)</text>

      <!-- Reset rail from NAND output to all 3 R̄ pins -->
      <path class="wr" d="M317,171 L355,171 L355,132 L130,132"/>
      <path class="wr" d="M130,132 L130,116"/>
      <circle class="dot" cx="280" cy="132" r="3"/><path class="wr" d="M280,132 L280,116"/>
      <path class="wr" d="M355,132 L430,132 L430,116"/>
      <text x="142" y="128" class="lbl-r">R̄ = (Q2·Q0)̄ → 101(5)になった瞬間に全FFを000へリセット</text>
    `);
  }
};
