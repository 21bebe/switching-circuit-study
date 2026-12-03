/* =========================================================
   Uncovered Topics & Blind Spots (#gaps)
   課題（全12問）＋過去問（全6問）で網羅できていない試験範囲を完全補完
   ========================================================= */
window.SwitchStudy = window.SwitchStudy || {};

(() => {
  const ov = (s) => `<span class="ov">${s}</span>`;
  const D = window.SwitchStudy.Diagrams;

  window.SwitchStudy.GapTopics = {
    meta: {
      title: '課題・過去問の未網羅トピック総まとめ（穴場完全攻略）',
      subtitle: '課題全12問と過去問全6問を解き終えた人が「本番で初見になりやすい盲点」だけを試験範囲から抽出。オーバーフロー検出器・加減算器・プライオリティエンコーダ・SRラッチ/JK発振対策・FF時間定数＆メタステーブル・非同期カウンタ遅延計算など、9つの穴をこれで完全に塞ぎます。'
    },

    coverageTableHtml: `
      <div class="table-wrap"><table class="logic-table">
        <thead>
          <tr><th>試験範囲</th><th>過去問</th><th>課題</th><th>ここで補う未網羅ポイント</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>4.3.1〜4.3.4 加算器・並列加算器</strong></td><td>問3 (2bit CLA)</td><td>課題3 (2bit CLA)</td><td class="left">HA/FA単独回路、<strong>4bit並列加算器の伝搬遅延問題</strong>、CLAの G<sub>i</sub>/P<sub>i</sub> 一般論</td></tr>
          <tr><td><strong>4.3.5 オーバーフロー検出器</strong></td><td class="hi-1">未出題</td><td class="hi-1">未出題</td><td class="left"><strong>完全未網羅！</strong> 2の補数範囲(-8〜+7)、桁上げとの違い、<strong>V = C<sub>3</sub> ⊕ C<sub>2</sub></strong></td></tr>
          <tr><td><strong>4.4 減算器（加減算器）</strong></td><td class="hi-1">未出題</td><td class="hi-1">未出題</td><td class="left"><strong>完全未網羅！</strong> 1の補数器(XOR)＋並列加算器＋C<sup>-</sup>制御による2の補数減算</td></tr>
          <tr><td><strong>4.5 1ビット比較器の中身</strong></td><td>問2 (中身不要)</td><td>課題2 (中身不要)</td><td class="left">1ビット比較器の内部論理式（AB̄, XNOR, ĀB）とゲート回路図</td></tr>
          <tr><td><strong>4.6 エンコーダ・優先エンコーダ</strong></td><td class="hi-1">未出題</td><td class="hi-1">未出題</td><td class="left"><strong>完全未網羅！</strong> 通常エンコーダの欠点、プライオリティエンコーダ・GS・ĒĪ・8→3bit</td></tr>
          <tr><td><strong>4.7 デコーダ利用MUX・多bit MUX</strong></td><td>問5 (1bit 4ch)</td><td>5-1, 5-2</td><td class="left"><strong>デコーダを用いたMUX構成</strong>、4bit 2ch MUX、2bit 4ch DEMUX</td></tr>
          <tr><td><strong>5.1・5.3 順序回路・ラッチ・FF発振</strong></td><td class="hi-1">未出題</td><td class="hi-1">未出題</td><td class="left"><strong>完全未網羅！</strong> 組合せ回路との違い、NAND/NORラッチ、JK-FF発振とエッジ/MS対策</td></tr>
          <tr><td><strong>第7回 FF時間定数・メタステーブル</strong></td><td class="hi-1">未出題</td><td class="hi-1">未出題</td><td class="left"><strong>完全未網羅！</strong> T<sub>setup</sub>/T<sub>hold</sub>/T<sub>acc</sub>、違反とメタステーブル、クロック周期計算</td></tr>
          <tr><td><strong>第7回 非同期カウンタ遅延・ダウン</strong></td><td class="hi-1">未出題</td><td>7-1, 7-2のみ</td><td class="left"><strong>遅延原因と T<sub>Cp</sub> &gt; n·T<sub>acc</sub> 計算</strong>、アップ/ダウン切替、分周、単純リセット欠点</td></tr>
        </tbody>
      </table></div>
    `,

    items: [
      /* ==================== GAP 01 ==================== */
      {
        id: 'gap-01',
        num: '穴場 01',
        severity: 'partial',
        severityLabel: '一部未出題',
        statusText: '過去問・課題は2bit CLAのみ → HA/FA単体と4bit並列遅延が穴！',
        sectionRef: '4.3.1〜4.3.4 (p.73〜78)',
        unitLink: '#unit-2',
        unitLabel: '単元 4.3-5',
        title: '半加算器・全加算器の単体構成と、4ビット並列加算器の遅延問題',
        summaryHtml: `
          <p>過去問（問3）では全加算器の式が問題文に与えられていましたが、<strong>半加算器（HA）・全加算器（FA）の真理値表・論理式・回路図をゼロから書かせる問題</strong>や、<strong>「なぜ並列加算器は遅いのか？なぜCLAが必要か？」の記述問題</strong>は未出題です。</p>
          <div class="formula-block">
            <strong>半加算器（HA）：</strong> S = A ⊕ B,　C = AB<br>
            <strong>全加算器（FA）：</strong> S = C<sup>-</sup> ⊕ (A ⊕ B),　C<sup>+</sup> = C<sup>-</sup>(A ⊕ B) + AB　（HA×2 ＋ OR×1 で構成可能）<br>
            <strong>並列加算器の問題点：</strong> 下位からの桁上げ（キャリー）が確定するまで上位の計算が完了しないため、<strong>桁上げ伝搬遅延がビット数 n に比例して増大する</strong>。<br>
            <strong>CLAの高速化原理：</strong> 生成 <span class="formula">G<sub>i</sub>=A<sub>i</sub>B<sub>i</sub></span> と伝搬 <span class="formula">P<sub>i</sub>=A<sub>i</sub>⊕B<sub>i</sub></span> を全桁同時生成し、桁上げを並列一括計算することで<strong>ゲート遅延段数を一定（高速）</strong>にする。
          </div>
          <div class="grid-2">
            <div class="diagram-box">${D.halfAdder()}<div class="diagram-caption">半加算器（HA）完全回路図</div></div>
            <div class="diagram-box">${D.fullAdder()}<div class="diagram-caption">全加算器（FA）完全回路図</div></div>
          </div>
          <div class="diagram-box">${D.parallelAdder4()}<div class="diagram-caption">4ビット並列加算器（桁上げ伝搬遅延が右→左へ波及）</div></div>
        `,
        problem: {
          id: 'gp-01',
          badge: '予想問題（記述＋式展開）',
          title: '全加算器の構成と4ビットCLAの C₂ の展開',
          question: `
            <ol>
              <li>半加算器と全加算器の機能の違いを一言で説明し、全加算器の和 S と桁上げ C<sup>+</sup> の論理式を書け。</li>
              <li>4ビット並列加算器の問題点と、それを解決する桁上げ先見加算器（CLA）の考え方を説明せよ。</li>
              <li><span class="formula">G<sub>i</sub>=A<sub>i</sub>B<sub>i</sub>, P<sub>i</sub>=A<sub>i</sub>⊕B<sub>i</sub></span> を用いて、CLA の 3桁目の桁上げ <span class="formula">C<sub>2</sub></span> を <span class="formula">G, P, C<sup>-</sup></span> のみで表せ。</li>
            </ol>
          `,
          hint: `<p>(1) 下位からの桁上げ入力 C<sup>-</sup> があるかどうか。(3) C<sub>2</sub> = G<sub>2</sub> + P<sub>2</sub>C<sub>1</sub> に C<sub>1</sub> = G<sub>1</sub> + P<sub>1</sub>G<sub>0</sub> + P<sub>1</sub>P<sub>0</sub>C<sup>-</sup> を代入！</p>`,
          answer: `
            <ol>
              <li>半加算器は2入力（A, B）のみを加算するのに対し、全加算器は<strong>下位からの桁上げ入力 C<sup>-</sup> も含めた3入力</strong>を加算できる。<br>
                <span class="formula">S = C<sup>-</sup> ⊕ (A ⊕ B),　C<sup>+</sup> = C<sup>-</sup>(A ⊕ B) + AB</span></li>
              <li>並列加算器は下位の桁上げが上位へ順次伝搬するためビット数に比例して遅延が増大する。CLAは各桁の生成 G<sub>i</sub> と伝搬 P<sub>i</sub> を用いて、前段の桁上げを待たずに全桁の桁上げを入力から<strong>並列に先取り計算</strong>することで高速化する。</li>
              <li><div class="formula-block"><strong>C<sub>2</sub> = G<sub>2</sub> + P<sub>2</sub>G<sub>1</sub> + P<sub>2</sub>P<sub>1</sub>G<sub>0</sub> + P<sub>2</sub>P<sub>1</sub>P<sub>0</sub>C<sup>-</sup></strong></div></li>
            </ol>
          `
        }
      },

      /* ==================== GAP 02 ==================== */
      {
        id: 'gap-02',
        num: '穴場 02',
        severity: 'critical',
        severityLabel: '完全未出題・最優先',
        statusText: '過去問：未出題 ／ 課題：未出題 ／ 重要事項に明記！',
        sectionRef: '4.3.5 (p.78〜80)',
        unitLink: '#unit-2',
        unitLabel: '単元 4.3-5',
        title: 'オーバーフロー検出器（符号付き2の補数加算）',
        summaryHtml: `
          <p>「特に重要な事項」に名指しされているのに、過去問にも課題にも一度も出ていない<strong>最優先の穴場</strong>です！</p>
          <ul>
            <li>4ビット符号付き2進数（2の補数表現）の範囲は <strong>-8 (1000) 〜 +7 (0111)</strong>。</li>
            <li><strong>オーバーフローが起きる条件</strong>：「正＋正＝負（符号ビット0+0→1）」または「負＋負＝正（符号ビット1+1→0）」のように、計算結果が表現範囲を超えて符号が反転したとき。<strong>異符号の加算では絶対に起きない！</strong></li>
            <li><strong>桁上げ（C<sub>3</sub>）との違い</strong>：たとえば <span class="formula">(-1)+(-1) = 1111+1111 = (1)1110 (-2)</span> では C<sub>3</sub>=1 だが正常（オーバーフローなし）。C<sub>3</sub> だけでは判定できない！</li>
          </ul>
          <div class="formula-block">
            <strong>オーバーフロー検出式（暗記必須）：</strong><br>
            ① 桁上げによる検出（最小回路）： <strong>V = C<sub>3</sub> ⊕ C<sub>2</sub></strong>（符号桁への桁上げ C<sub>2</sub> と符号桁からの桁上げ C<sub>3</sub> が異なるとき 1）<br>
            ② 符号ビットによる定義式： <strong>V = A<sub>3</sub>B<sub>3</sub>${ov('S<sub>3</sub>')} + ${ov('A<sub>3</sub>')}${ov('B<sub>3</sub>')}S<sub>3</sub></strong>
          </div>
          <div class="diagram-box">${D.overflowDetector()}<div class="diagram-caption">4ビット加算器＋オーバーフロー検出器（V = C₃ ⊕ C₂）</div></div>
        `,
        problem: {
          id: 'gp-02',
          badge: '予想問題（超頻出候補・手計算＋記述）',
          title: '2の補数加算のオーバーフロー判定と検出原理',
          question: `
            <ol>
              <li>4ビット符号付き2進数（2の補数表現）で表せる10進数の範囲を答えよ。</li>
              <li>次の2つの加算について、和・桁上げ C<sub>2</sub>, C<sub>3</sub>・オーバーフロー出力 V を求め、オーバーフローの有無を判定せよ。<br>
                (a) <span class="formula">0111 + 0001</span>　　(b) <span class="formula">1001 + 1110</span></li>
              <li>最上位の桁上げ C<sub>3</sub> だけではオーバーフローを判定できない理由を、具体例を1つ挙げて説明せよ。</li>
            </ol>
          `,
          hint: `<p>(a) +7 + +1 = +8（範囲外！）。(b) -7 + -2 = -9（範囲外！）。(3) (-1)+(-1)=-2 や (+5)+(+4)=+9 の例が鉄板です。</p>`,
          answer: `
            <ol>
              <li><strong>-8 〜 +7</strong>（1000 〜 0111）</li>
              <li>
                (a) <span class="formula">0111(+7) + 0001(+1) = (0)1000(-8)</span>：C<sub>2</sub>=1, C<sub>3</sub>=0 → <strong>V = 0⊕1 = 1（オーバーフローあり）</strong><br>
                (b) <span class="formula">1001(-7) + 1110(-2) = (1)0111(+7)</span>：C<sub>2</sub>=0, C<sub>3</sub>=1 → <strong>V = 1⊕0 = 1（オーバーフローあり）</strong>
              </li>
              <li>例えば <span class="formula">1111(-1) + 1111(-1) = (1)1110(-2)</span> では最上位の桁上げ C<sub>3</sub>=1 が発生するが、結果は -2 で正しくオーバーフローではない（C<sub>2</sub>=1, C<sub>3</sub>=1 で V=0）。逆に正＋正のオーバーフローでは C<sub>3</sub>=0 でも誤りとなるため、C<sub>3</sub> と C<sub>2</sub> の XOR で判定する必要がある。</li>
            </ol>
          `
        }
      },

      /* ==================== GAP 03 ==================== */
      {
        id: 'gap-03',
        num: '穴場 03',
        severity: 'critical',
        severityLabel: '完全未出題・最優先',
        statusText: '過去問：未出題 ／ 課題：未出題 ／ 学習のポイント明記！',
        sectionRef: '4.4 (p.80〜81)',
        unitLink: '#unit-2',
        unitLabel: '単元 4.3-5',
        title: '減算器と4ビット加減算器（1の補数器＋並列加算器）',
        summaryHtml: `
          <p>「加減算器の動作を説明できる」が学習のポイントに入っていますが、過去問にも課題にも出ていません。</p>
          <ul>
            <li>2の補数による減算は <strong><span class="formula">A - B = A + (-B) = A + ${ov('B')} + 1</span></strong> で、加算器をそのまま流用できる！</li>
            <li><strong>1の補数器</strong>：各ビット B<sub>i</sub> と切替信号 S を <strong>XORゲート</strong> に入れると、S=0 で B<sub>i</sub> そのまま、S=1 で ${ov('B<sub>i</sub>')}（ビット反転＝1の補数）になる。</li>
            <li>さらに最下位桁上げ <strong>C<sup>-</sup> = S</strong> として入力すれば：
              <ul>
                <li><strong>S = 0（加算）</strong>：B' = B、C<sup>-</sup> = 0 → <strong>A + B</strong></li>
                <li><strong>S = 1（減算）</strong>：B' = ${ov('B')}、C<sup>-</sup> = 1 → <strong>A + ${ov('B')} + 1 = A - B</strong></li>
              </ul>
            </li>
          </ul>
          <div class="diagram-box">${D.adderSubtractor4()}<div class="diagram-caption">4ビット加減算器（XOR×4の1の補数器 ＋ FA×4の並列加算器）</div></div>
        `,
        problem: {
          id: 'gp-03',
          badge: '予想問題（動作説明＋計算）',
          title: '4ビット加減算器の仕組みと減算の実行',
          question: `
            <ol>
              <li>4ビット並列加算器に XOR ゲート4個を追加するだけで減算もできるようになる理由（2の補数との関係）を説明せよ。</li>
              <li>図の4ビット加減算器で <span class="formula">A = 0110 (+6), B = 0010 (+2)</span> として減算（S=1）を行うとき、1の補数器の出力 B'、C<sup>-</sup>、加算器の和 S<sub>3..0</sub>、最上位桁上げ C<sub>3</sub> を求めよ。</li>
            </ol>
          `,
          hint: `<p>B = 0010 を反転すると 1101。そこに C<sup>-</sup> = 1 を足すと 1110（=-2）になり、0110 + 1110 を計算します。</p>`,
          answer: `
            <ol>
              <li>減算 <span class="formula">A - B</span> は2の補数を用いると <span class="formula">A + ${ov('B')} + 1</span> と表せる。減算時（S=1）に XOR で B の全ビットを反転（1の補数 ${ov('B')}）し、同時に最下位桁上げ入力 C<sup>-</sup> に 1 を加えることで 2の補数加算として減算を実現できるため。</li>
              <li>B' = <strong>1101</strong>、C<sup>-</sup> = <strong>1</strong>。<br>
                加算：<span class="formula">0110 + 1101 + 1 = (1)0100</span> → 和 S<sub>3..0</sub> = <strong>0100 (+4)</strong>、C<sub>3</sub> = <strong>1</strong>。</li>
            </ol>
          `
        }
      },

      /* ==================== GAP 04 ==================== */
      {
        id: 'gap-04',
        num: '穴場 04',
        severity: 'partial',
        severityLabel: '一部未出題',
        statusText: '過去問・課題とも「1bit比較器の中身は不要」だった！',
        sectionRef: '4.5 (p.82)',
        unitLink: '#unit-2',
        unitLabel: '単元 4.3-5',
        title: '1ビット比較器の内部論理式とゲート回路図',
        summaryHtml: `
          <p>過去問（問2）も課題（課題2）も「1ビット比較器の中身は不要」でしたが、<strong>1ビット比較器そのものの設計</strong>を問われたときにすぐ描けるようにしておきましょう。</p>
          <div class="grid-2">
            <div>
              <div class="table-wrap"><table class="logic-table">
                <thead><tr><th>A</th><th>B</th><th class="col-sep">Z<sub>0</sub> (A&gt;B)</th><th>Z<sub>1</sub> (A=B)</th><th>Z<sub>2</sub> (A&lt;B)</th></tr></thead>
                <tbody>
                  <tr><td>0</td><td>0</td><td class="col-sep">0</td><td class="hi-1">1</td><td>0</td></tr>
                  <tr><td>0</td><td>1</td><td class="col-sep">0</td><td>0</td><td class="hi-1">1</td></tr>
                  <tr><td>1</td><td>0</td><td class="col-sep hi-1">1</td><td>0</td><td>0</td></tr>
                  <tr><td>1</td><td>1</td><td class="col-sep">0</td><td class="hi-1">1</td><td>0</td></tr>
                </tbody>
              </table></div>
              <div class="formula-block">
                Z<sub>0</sub> = A${ov('B')}<br>
                Z<sub>2</sub> = ${ov('A')}B<br>
                Z<sub>1</sub> = ${ov('A')}${ov('B')} + AB = ${ov('A ⊕ B')} = ${ov('Z<sub>0</sub> + Z<sub>2</sub>')}
              </div>
            </div>
            <div>
              <div class="diagram-box" style="margin:0;">${D.comparator1()}<div class="diagram-caption">1ビット比較器の完全ゲート回路図（NORでZ₁を作る最小構成）</div></div>
            </div>
          </div>
        `,
        problem: {
          id: 'gp-04',
          badge: '確認問題（最小ゲート構成）',
          title: '1ビット比較器の Z₁ を NOR ゲート1個で作る理由',
          question: `<p>1ビット比較器において、<span class="formula">Z<sub>1</sub> = ${ov('A')}${ov('B')} + AB</span> を直接 AND/OR で組む代わりに、<span class="formula">Z<sub>0</sub></span> と <span class="formula">Z<sub>2</sub></span> の <strong>NOR</strong>（<span class="formula">${ov('Z<sub>0</sub> + Z<sub>2</sub>')}</span>）で作れることをド・モルガンの定理で証明せよ。</p>`,
          hint: `<p>Z<sub>0</sub>=A${ov('B')}, Z<sub>2</sub>=${ov('A')}B を代入してド・モルガンで展開するか、「A&gt;B でも A&lt;B でもないなら A=B」を使います。</p>`,
          answer: `
            <div class="formula-block">
              ${ov('Z<sub>0</sub> + Z<sub>2</sub>')} = ${ov('A' + ov('B') + ' + ' + ov('A') + 'B')} = (${ov('A')} + B)(A + ${ov('B')}) = ${ov('A')}A + ${ov('A')}${ov('B')} + BA + B${ov('B')} = <strong>${ov('A')}${ov('B')} + AB = Z<sub>1</sub></strong>
            </div>
            <p>A&gt;B でも A&lt;B でもないときに必ず A=B となるため、NORゲート1個だけでゲート数を節約できる！</p>
          `
        }
      },

      /* ==================== GAP 05 ==================== */
      {
        id: 'gap-05',
        num: '穴場 05',
        severity: 'critical',
        severityLabel: '完全未出題・最優先',
        statusText: '過去問：未出題 ／ 課題：未出題 ／ 重要事項・学習ポイント明記！',
        sectionRef: '4.6 (p.84〜87)',
        unitLink: '#unit-3',
        unitLabel: '単元 4.6',
        title: 'エンコーダ＆プライオリティエンコーダ（4→2bit / 8→3bit）',
        summaryHtml: `
          <p>第4章の課題・過去問は「デコーダ」と「グレイ符号変換」だけで、<strong>エンコーダとプライオリティエンコーダは完全未出題</strong>です！</p>
          <div class="callout callout-exam" style="margin-top:0;">
            <div class="callout-title">記述必出：「なぜプライオリティエンコーダが必要か？」</div>
            <ol style="margin:4px 0 0;">
              <li>通常のエンコーダは<strong>複数入力が同時に1になると正しい2進符号が出力できない</strong>（例：I<sub>1</sub>とI<sub>2</sub>が同時ONで 11=3 が出力されて誤動作）。→ <strong>優先順位</strong>を付けて上位入力を優先する！</li>
              <li>通常のエンコーダは<strong>「全入力が0（無入力）」と「I<sub>0</sub>のみが1」がどちらも出力 00 になり区別できない</strong>。→ <strong>GS（Group Select：有効入力あり信号）</strong>を設けて識別する！</li>
            </ol>
          </div>
          <div class="grid-2">
            <div>
              <h4>4入力2出力（I<sub>3</sub>最優先）</h4>
              <div class="formula-block">
                <strong>通常：</strong> Z<sub>1</sub> = I<sub>2</sub> + I<sub>3</sub>,　Z<sub>0</sub> = I<sub>1</sub> + I<sub>3</sub><br>
                <strong>優先付：</strong> Z<sub>1</sub> = I<sub>2</sub> + I<sub>3</sub>,　Z<sub>0</sub> = ${ov('I<sub>2</sub>')}I<sub>1</sub> + I<sub>3</sub><br>
                GS = I<sub>0</sub> + I<sub>1</sub> + I<sub>2</sub> + I<sub>3</sub>
              </div>
              <div class="diagram-box">${D.priorityEncoder2()}<div class="diagram-caption">4→2bit プライオリティエンコーダ</div></div>
            </div>
            <div>
              <h4>8入力3出力（例題4.10・${ov('EI')} 付き）</h4>
              <div class="formula-block">
                Z<sub>2</sub> = (I<sub>7</sub>+I<sub>6</sub>+I<sub>5</sub>+I<sub>4</sub>)·EI<br>
                Z<sub>1</sub> = (I<sub>7</sub>+I<sub>6</sub>+${ov('I<sub>5</sub>')}${ov('I<sub>4</sub>')}I<sub>3</sub>+${ov('I<sub>5</sub>')}${ov('I<sub>4</sub>')}I<sub>2</sub>)·EI<br>
                Z<sub>0</sub> = (I<sub>7</sub>+${ov('I<sub>6</sub>')}I<sub>5</sub>+${ov('I<sub>6</sub>')}${ov('I<sub>4</sub>')}I<sub>3</sub>+${ov('I<sub>6</sub>')}${ov('I<sub>4</sub>')}${ov('I<sub>2</sub>')}I<sub>1</sub>)·EI<br>
                GS = (I<sub>7</sub>+I<sub>6</sub>+…+I<sub>0</sub>)·EI
              </div>
            </div>
          </div>
          <div class="diagram-box">${D.decoder2()}<div class="diagram-caption">（対比）2ビットデコーダの基本回路（NOT×2＋AND×4）</div></div>
        `,
        problem: {
          id: 'gp-05',
          badge: '予想問題（記述＋真理値表＋論理式）',
          title: 'プライオリティエンコーダの設計と通常エンコーダとの違い',
          question: `
            <ol>
              <li>通常の4入力2出力エンコーダに <span class="formula">I<sub>2</sub>=1, I<sub>1</sub>=1</span> を同時に入力すると出力 (Z<sub>1</sub>, Z<sub>0</sub>) はどうなり、なぜ問題となるか説明せよ。</li>
              <li>I<sub>3</sub> を最優先とする4入力2出力プライオリティエンコーダ（GS付き）の論理式 Z<sub>1</sub>, Z<sub>0</sub>, GS を求めよ。</li>
            </ol>
          `,
          hint: `<p>(1) 通常エンコーダは Z<sub>1</sub>=I<sub>2</sub>+I<sub>3</sub>, Z<sub>0</sub>=I<sub>1</sub>+I<sub>3</sub> なので両方 1 になります。(2) Z<sub>0</sub>=1 になるのは I<sub>3</sub>=1 のとき、または「I<sub>3</sub>=0 かつ I<sub>2</sub>=0 かつ I<sub>1</sub>=1」のとき！</p>`,
          answer: `
            <ol>
              <li>通常エンコーダでは <span class="formula">Z<sub>1</sub> = 1+0 = 1, Z<sub>0</sub> = 1+0 = 1</span> となり、入力されていない <strong>I<sub>3</sub>（3 = 11）を表す誤った符号</strong>が出力されてしまう。</li>
              <li><div class="formula-block"><strong>Z<sub>1</sub> = I<sub>3</sub> + I<sub>2</sub>,　　Z<sub>0</sub> = I<sub>3</sub> + ${ov('I<sub>2</sub>')}I<sub>1</sub>,　　GS = I<sub>3</sub> + I<sub>2</sub> + I<sub>1</sub> + I<sub>0</sub></strong></div></li>
            </ol>
          `
        }
      },

      /* ==================== GAP 06 ==================== */
      {
        id: 'gap-06',
        num: '穴場 06',
        severity: 'partial',
        severityLabel: '一部未出題',
        statusText: '「デコーダを利用した回路構成」は学習ポイント明記なのに未出題！',
        sectionRef: '4.7 (p.90〜92)',
        unitLink: '#unit-4',
        unitLabel: '単元 4.7',
        title: 'デコーダを利用したMUX構成・4bit 2ch MUX・2bit 4ch DEMUX',
        summaryHtml: `
          <p>学習のポイントに<strong>「デコーダを利用した回路構成を説明できる」</strong>と明記されていますが、過去問・課題では出題されていません！</p>
          <ul>
            <li><strong>デコーダによるMUX構成</strong>：セレクト信号 (S<sub>1</sub>, S<sub>0</sub>) を2ビットデコーダに通すと、選ばれた1本の出力 D<sub>k</sub> だけが 1 になり残りは 0 になる。各データ入力（A〜D）と AND をとり OR でまとめれば <span class="formula">Z = D<sub>0</sub>A + D<sub>1</sub>B + D<sub>2</sub>C + D<sub>3</sub>D</span> として 4ch MUX が構成できる。</li>
            <li><strong>4bit 2ch MUX（例題4.15）</strong>：各ビット i=0..3 に <span class="formula">Z<sub>i</sub> = (A<sub>i</sub>S + B<sub>i</sub>${ov('S')})·EI</span>。</li>
          </ul>
          <div class="grid-2">
            <div class="diagram-box">${D.mux4FromDecoder()}<div class="diagram-caption">2ビットデコーダを利用した 1bit 4ch MUX</div></div>
            <div class="diagram-box">${D.mux4bit2ch()}<div class="diagram-caption">4ビット2チャネルMUX（完全ゲート図）</div></div>
          </div>
        `,
        problem: {
          id: 'gp-06',
          badge: '予想問題（デコーダ利用構成）',
          title: 'デコーダを用いた4チャネルMUXの構成と動作説明',
          question: `<p>2ビットデコーダ（入力 S<sub>1</sub>, S<sub>0</sub>、出力 D<sub>0</sub>〜D<sub>3</sub>）とAND・ORゲートを用いて、1ビット4チャネルマルチプレクサ（入力 A,B,C,D、出力 Z）を構成する論理式を書き、その動作原理を説明せよ。</p>`,
          hint: `<p>デコーダ出力は常に1本だけが1になる性質を使います。</p>`,
          answer: `
            <div class="formula-block"><strong>Z = D<sub>0</sub>·A + D<sub>1</sub>·B + D<sub>2</sub>·C + D<sub>3</sub>·D</strong></div>
            <p><strong>動作原理：</strong>2ビットデコーダはセレクト入力 (S<sub>1</sub>S<sub>0</sub>) の2進値に対応する1本の出力 D<sub>k</sub> だけを 1 にし、他をすべて 0 にする。その結果、各ANDゲートがデータの開閉スイッチとして働き、選ばれた1チャネルの入力データだけがORゲートを通って出力 Z に出力される。</p>
          `
        }
      },

      /* ==================== GAP 07 ==================== */
      {
        id: 'gap-07',
        num: '穴場 07',
        severity: 'critical',
        severityLabel: '完全未出題・最優先',
        statusText: '過去問・課題は5.4のみ → 5.1と5.3が丸ごと未出題！',
        sectionRef: '5.1・5.3・5.4 (p.94〜95, 98〜109)',
        unitLink: '#unit-5',
        unitLabel: '単元 5.1-4',
        title: '順序回路の定義・SRラッチ(NAND/NOR)・JK-FF発振対策・SR→JK/T設計',
        summaryHtml: `
          <p>第5章の過去問・課題は「5.4 入力方程式とFF変換の一部」に集中しており、<strong>5.1（順序回路とは）と 5.3（SRラッチ・JK-FFの発振とエッジトリガ/マスタースレーブ型）は完全未出題</strong>です！</p>
          <ul>
            <li><strong>組合せ回路 vs 順序回路</strong>：組合せ回路は「現在の入力のみ」で出力が決まるが、順序回路は「現在の入力」と「<strong>記憶素子（FF）の現在状態 Q</strong>」の両方で次状態 Q<sup>+</sup> と出力が決まる。</li>
            <li><strong>SRラッチ</strong>：NAND構成（負論理 ${ov('S')}, ${ov('R')}、禁止は 00）と NOR構成（正論理 R, S、禁止は 11）の2種類。</li>
            <li><strong>JK-FFのレーシング（発振）と対策</strong>：J=K=1 かつ Cp=1 が長いと出力が反転し続けて<strong>発振</strong>する。対策は <strong>① エッジトリガ型</strong>（立ち上がり/立ち下がりの極短いエッジだけで動作）と <strong>② マスタースレーブ型</strong>（2個のFFを縦続し、Cp=1でマスターに取込み、Cp=0でスレーブへ転送して発振防止）。</li>
          </ul>
          <div class="grid-2">
            <div class="diagram-box">${D.seqBlock()}<div class="diagram-caption">順序回路の基本構成図</div></div>
            <div class="diagram-box">${D.srLatchNandNor()}<div class="diagram-caption">SRラッチ（NAND構成・NOR構成）</div></div>
          </div>
          <div class="grid-2">
            <div class="diagram-box">${D.srToT()}<div class="diagram-caption">SR-FF → T-FF（例題5.6：S=TQ̄, R=TQ）</div></div>
            <div class="diagram-box">${D.srToJK()}<div class="diagram-caption">SR-FF → JK-FF（例題5.7：S=JQ̄, R=KQ）</div></div>
          </div>
        `,
        problem: {
          id: 'gp-07',
          badge: '予想問題（5.1・5.3 記述必出！）',
          title: '順序回路の特徴とJK-FFの発振（レーシング）対策',
          question: `
            <ol>
              <li>組合せ論理回路と順序回路の違いを簡潔に説明せよ。</li>
              <li>単純なJK-FFで <span class="formula">J = K = 1</span> としたときに起こり得る問題点と、それを防ぐ2つの方式を説明せよ。</li>
              <li>SR-FFの入力方程式（<span class="formula">S=g<sub>2</sub>${ov('Q')}, R=${ov('g<sub>1</sub>')}Q</span>）を用いて、SR-FFから T-FF を設計せよ。</li>
            </ol>
          `,
          hint: `<p>(2) クロックが 1 のあいだ出力が反転し続ける現象＝発振（レーシング）。(3) T-FFの特性方程式は <span class="formula">Q<sup>+</sup>=${ov('T')}Q+T${ov('Q')}</span> なので g<sub>1</sub>=${ov('T')}, g<sub>2</sub>=T。</p>`,
          answer: `
            <ol>
              <li>組合せ回路は現在の入力値のみで出力が一意に決まるのに対し、順序回路は記憶素子（FF）を持ち、<strong>現在の入力と過去の履歴（現在状態 Q）</strong>の両方によって次の状態と出力が決まる。</li>
              <li>問題点：Cp=1 の期間が長いと出力が 0 と 1 を繰り返す<strong>発振（レーシング）</strong>が起きる。<br>
                対策：① <strong>エッジトリガ型</strong>（クロックの立ち上がり/立ち下がりの瞬間だけ動作させる）、② <strong>マスタースレーブ型</strong>（2段のFFを使い、Cp=1でマスターに取り込み、Cp=0でスレーブへ出力することで帰還ループを切る）。</li>
              <li><span class="formula">g<sub>1</sub>=${ov('T')}, g<sub>2</sub>=T</span> を代入して <strong><span class="formula">S = T${ov('Q')}, R = TQ</span></strong>（上の例題5.6の回路図）。</li>
            </ol>
          `
        }
      },

      /* ==================== GAP 08 ==================== */
      {
        id: 'gap-08',
        num: '穴場 08',
        severity: 'critical',
        severityLabel: '完全未出題・最優先',
        statusText: '過去問：未出題 ／ 課題：未出題 ／ 試験範囲に詳細記載！',
        sectionRef: '第7回講義資料（FFの時間定数）',
        unitLink: '#unit-6',
        unitLabel: '単元 第7回',
        title: 'FFの時間定数・セットアップ/ホールド違反・メタステーブル・周期計算',
        summaryHtml: `
          <p>試験範囲に<strong>「セットアップタイム、ホールドタイム、アクセスタイム、セットアップタイム違反、ホールドタイム違反、クロック周期の要件、メタステーブル状態」</strong>と細かく書かれているのに、過去問にも課題にも1問も出ていません！<strong>本番で出る確率が極めて高い最重要盲点</strong>です。</p>
          <ul>
            <li><strong>セットアップタイム（T<sub>setup</sub>）</strong>：クロックエッジの<strong>直前</strong>に入力を安定させておくべき時間。</li>
            <li><strong>ホールドタイム（T<sub>hold</sub>）</strong>：クロックエッジの<strong>直後</strong>に入力を保持し続けるべき時間。</li>
            <li><strong>アクセスタイム（T<sub>acc</sub>）</strong>：クロックエッジから出力 Q が確定するまでの遅延時間（最小 <span class="formula">T<sub>acc</sub><sup>-</sup></span>、最大 <span class="formula">T<sub>acc</sub><sup>+</sup></span>）。</li>
            <li><strong>メタステーブル状態</strong>：セットアップ／ホールドタイム違反（変化禁止期間内の入力変化）によって、出力が 0 とも 1 とも定まらない不安定な中間状態に陥ること。</li>
          </ul>
          <div class="formula-block">
            <strong>ホールドタイム要件（違反しない条件）：</strong> T<sub>hold</sub> ≦ T<sub>acc</sub><sup>-</sup><br>
            <strong>クロック周期要件（セットアップ違反しない条件）：</strong> T<sub>setup</sub> + T<sub>acc</sub><sup>+</sup> ≦ T<sub>Cp</sub>　（最大周波数 f<sub>max</sub> = 1 / T<sub>Cp,min</sub>）
          </div>
          <div class="diagram-box">${D.ffTiming()}<div class="diagram-caption">FFの時間定数（Tsetup / Thold / Tacc）とメタステーブル状態</div></div>
        `,
        problem: {
          id: 'gp-08',
          badge: '予想問題（最優先！記述＋手計算）',
          title: 'FFの時間制約チェック・メタステーブル・最小クロック周期',
          question: `
            <p>あるD-FF（出力 ${ov('Q')} を D へ帰還）の時間定数が <span class="formula">T<sub>setup</sub> = 8 ns</span>、<span class="formula">T<sub>hold</sub> = 5 ns</span>、<span class="formula">T<sub>acc</sub><sup>-</sup> = 6 ns</span>、<span class="formula">T<sub>acc</sub><sup>+</sup> = 17 ns</span> であるとする。</p>
            <ol>
              <li>セットアップタイムとホールドタイムの定義をそれぞれ簡潔に説明せよ。</li>
              <li>セットアップタイム違反またはホールドタイム違反が起きると発生し得る不安定な状態を何と呼ぶか？</li>
              <li>このFFはホールドタイム要件を満たすか？また、正常動作する最小クロック周期 <span class="formula">T<sub>Cp,min</sub></span> [ns] と最大クロック周波数 <span class="formula">f<sub>max</sub></span> [MHz] を求めよ。</li>
            </ol>
          `,
          hint: `<p>(3) ホールド：<span class="formula">5 ≦ 6</span> か確認。周期：<span class="formula">8 + 17 = 25 ns</span>。1 / (25 ns) = 1000 / 25 MHz = 40 MHz（電卓なしで暗算OK！）。</p>`,
          answer: `
            <ol>
              <li><strong>セットアップタイム</strong>：クロックエッジの直前に入力信号を確定させておかなければならない時間。<br>
                <strong>ホールドタイム</strong>：クロックエッジの直後に入力信号を保持し続けなければならない時間。</li>
              <li><strong>メタステーブル（Meta-stable）状態</strong>。</li>
              <li>ホールド要件：<span class="formula">T<sub>hold</sub> (5 ns) ≦ T<sub>acc</sub><sup>-</sup> (6 ns)</span> より <strong>満たす（違反なし）</strong>。<br>
                最小クロック周期：<span class="formula">T<sub>Cp,min</sub> = T<sub>setup</sub> + T<sub>acc</sub><sup>+</sup> = 8 + 17 = <strong>25 ns</strong></span>。<br>
                最大クロック周波数：<span class="formula">f<sub>max</sub> = 1 / (25 × 10<sup>-9</sup>) = 1000 / 25 = <strong>40 MHz</strong></span>。</li>
            </ol>
          `
        }
      },

      /* ==================== GAP 09 ==================== */
      {
        id: 'gap-09',
        num: '穴場 09',
        severity: 'critical',
        severityLabel: '完全未出題・最優先',
        statusText: '課題7は7進/5進のみ → 遅延計算・ダウン/分周・単純リセット欠点が穴！',
        sectionRef: '第7回講義資料（非同期式カウンタ）',
        unitLink: '#unit-6',
        unitLabel: '単元 第7回',
        title: '非同期式カウンタの遅延原因・最大周波数・アップ/ダウン切替・単純リセットの欠点',
        summaryHtml: `
          <p>課題7は7進タイミングチャートと5進設計だけでした。<strong>「遅延の原因と最大周波数計算」「ダウン／アップダウンカウンタと分周」「単純リセットの欠点」</strong>がまるごと抜けています！</p>
          <ul>
            <li><strong>アップ／ダウン切替（負エッジ）</strong>：前段の <strong>Q<sub>i</sub></strong> を次段クロックに繋ぐと<strong>アップ</strong>、<strong>${ov('Q<sub>i</sub>')}</strong> を繋ぐと<strong>ダウン</strong>。MUX（<span class="formula">Z = S·Q<sub>i</sub> + ${ov('S')}·${ov('Q<sub>i</sub>')} = ${ov('S ⊕ Q<sub>i</sub>')}</span>）で切替可能。</li>
            <li><strong>分周回路</strong>：n段目の出力 Q<sub>n-1</sub> は入力クロック周波数の <strong>1 / 2<sup>n</sup></strong>（周期は 2<sup>n</sup> 倍）になる。</li>
            <li><strong>遅延の原因と条件</strong>：前段FFの出力変化を待ってから次段が動作する直列構造のため、<strong>各FFのアクセスタイム T<sub>acc</sub> が段数 n 倍に累積する</strong>。
              <div class="formula-block">正常動作条件： <strong>T<sub>Cp</sub> &gt; n · T<sub>acc</sub></strong>　⇔　<strong>f<sub>Cp</sub> &lt; 1 / (n · T<sub>acc</sub>)</strong></div>
            </li>
            <li><strong>単純リセット（NAND→${ov('R')}）の欠点</strong>：① 不要な状態（例：7進なら111）が一瞬だけ出力される（グリッチ）、② FFの遅延ばらつきで一部FFだけ先にリセットされるとNAND出力が即座に1に戻り、他のFFがリセットされず誤動作することがある。</li>
          </ul>
          <div class="diagram-box">${D.asyncCounter4()}<div class="diagram-caption">非同期式4ビットカウンタと遅延累積（+Tacc → +2Tacc → +3Tacc → +4Tacc）</div></div>
        `,
        problem: {
          id: 'gp-09',
          badge: '予想問題（遅延原因＋周波数計算＋記述）',
          title: '非同期式カウンタの遅延原因・最大周波数・ダウンカウンタ接続',
          question: `
            <ol>
              <li>非同期式カウンタで遅延が大きくなる原因を簡潔に説明せよ。</li>
              <li>アクセスタイム <span class="formula">T<sub>acc</sub> = 10 ns</span> の負エッジ型T-FFを <strong>5個</strong> 直列に接続した非同期式 32 進カウンタを考える。正常に読み取れるクロック周期 <span class="formula">T<sub>Cp</sub></span> [ns] と最大クロック周波数 <span class="formula">f<sub>Cp</sub></span> [MHz] の条件を求めよ。</li>
              <li>このカウンタを「アップカウンタ」から「ダウンカウンタ」に変更するには、各FF間の接続をどう変えればよいか？</li>
            </ol>
          `,
          hint: `<p>(2) 5段なので <span class="formula">5 × 10 ns = 50 ns</span> → <span class="formula">1 / (50 ns) = 1000 / 50 = 20 MHz</span>。(3) 負エッジでは Q ではなく ${ov('Q')} を次段のクロックに入れます！</p>`,
          answer: `
            <ol>
              <li>前段のFFの出力が変化してから次段のFFが動作する直列（リプル）構造のため、<strong>各FFのアクセスタイム T<sub>acc</sub> が段数 n 倍に累積する</strong>ため。</li>
              <li>5段分の遅延は <span class="formula">5 × 10 ns = 50 ns</span>。よって <strong><span class="formula">T<sub>Cp</sub> &gt; 50 ns</span></strong>、最大周波数は <strong><span class="formula">f<sub>Cp</sub> &lt; 1 / (50 × 10<sup>-9</sup>) = 20 MHz</span></strong>。</li>
              <li>前段FFの <strong>Q<sub>i</sub> ではなく反転出力 ${ov('Q<sub>i</sub>')}</strong> を次段FFのクロック入力へ接続する。</li>
            </ol>
          `
        }
      }
    ]
  };
})();
