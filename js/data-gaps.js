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
      subtitle: '課題全12問と過去問全6問でカバーできていない試験範囲の盲点9テーマを整理。問題はオリジナル予想問題ではなく、教科書に実在する未出題の例題（例題 4.5〜4.7, 4.9〜4.10, 4.15〜4.16, 5.3, 5.6）だけを収録しています。'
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
          badge: '教科書 例題 4.5・4.6（p.73〜74）',
          title: '【例題 4.5・4.6】1ビット半加算器および全加算器の設計',
          question: `
            <ol>
              <li><strong>[例題 4.5]</strong> 2つの1ビット入力 A, B を加算し、和 S と桁上げ C を出力する半加算器（HA）の真理値表と論理式を求めよ。</li>
              <li><strong>[例題 4.6]</strong> 下位からの桁上げ C<sup>-</sup> も含めて加算する1ビット全加算器（FA）の和 S と桁上げ C<sup>+</sup> の論理式を求めよ。</li>
            </ol>
          `,
          hint: `<p>半加算器は XOR と AND 各1個。全加算器は真理値表（8行）から加法標準形を作り、XOR を使って <span class="formula">A ⊕ B</span> でくくると綺麗にまとまります。</p>`,
          answer: `
            <ol>
              <li><strong>半加算器（例題 4.5）：</strong><br>
                <div class="formula-block"><strong>S = A ⊕ B,　　C = A · B</strong></div>
              </li>
              <li><strong>全加算器（例題 4.6）：</strong><br>
                <div class="formula-block">
                  <strong>S = C<sup>-</sup> ⊕ (A ⊕ B)</strong><br>
                  <strong>C<sup>+</sup> = C<sup>-</sup>(A ⊕ B) + AB</strong>
                </div>
                <p style="font-size:13px;"><a href="#textbook">→ 教科書ページで例題 4.5・4.6 の全8行真理値表・途中変形を見る</a></p>
              </li>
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
        problem: null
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
        problem: null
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
          badge: '教科書 例題 4.7（p.82）',
          title: '【例題 4.7】1ビット比較器の設計',
          question: `<p>2つの1ビットデータ A, B を比較し、<span class="formula">A&gt;B</span> のとき Z<sub>0</sub>=1、<span class="formula">A=B</span> のとき Z<sub>1</sub>=1、<span class="formula">A&lt;B</span> のとき Z<sub>2</sub>=1 となる1ビット比較器を設計せよ。</p>`,
          hint: `<p>A, B の4通りの真理値表から Z<sub>0</sub>=A${ov('B')}, Z<sub>2</sub>=${ov('A')}B を求め、Z<sub>1</sub> は <span class="formula">${ov('Z<sub>0</sub> + Z<sub>2</sub>')}</span>（NORゲート1個）で表すと最小構成になります。</p>`,
          answer: `
            <div class="formula-block">
              Z<sub>0</sub> = A${ov('B')}　(A &gt; B)<br>
              Z<sub>1</sub> = ${ov('A')}${ov('B')} + AB = ${ov('Z<sub>0</sub> + Z<sub>2</sub>')}　(A = B)<br>
              Z<sub>2</sub> = ${ov('A')}B　(A &lt; B)
            </div>
            <p style="font-size:13px;">※ 回路図は上の「1ビット比較器の完全ゲート回路図」を参照。</p>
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
          badge: '教科書 例題 4.9・4.10（p.84〜86）',
          title: '【例題 4.9・4.10】2ビットエンコーダと8入力3出力プライオリティエンコーダの設計',
          question: `
            <ol>
              <li><strong>[例題 4.9]</strong> 4入力（I<sub>0</sub>〜I<sub>3</sub>）2出力（Z<sub>1</sub>, Z<sub>0</sub>）の通常エンコーダの論理式を求めよ。また、I<sub>3</sub> を最優先とするプライオリティエンコーダ（GS付き）の論理式を求めよ。</li>
              <li><strong>[例題 4.10]</strong> イネーブル入力 ${ov('EI')}（0でON）と GS を持つ8入力3出力プライオリティエンコーダ（I<sub>7</sub>最優先）の論理式 Z<sub>2</sub>, Z<sub>1</sub>, Z<sub>0</sub>, GS を示せ。</li>
            </ol>
          `,
          hint: `<p>例題 4.10 では上位入力が 1 なら下位はすべて ×（ドントケア）になるため、上位が 0 の条件（否定）を掛けてORをとります。</p>`,
          answer: `
            <ol>
              <li><strong>例題 4.9：</strong><br>
                通常：<span class="formula">Z<sub>1</sub> = I<sub>2</sub> + I<sub>3</sub>,　Z<sub>0</sub> = I<sub>1</sub> + I<sub>3</sub></span><br>
                優先付：<span class="formula">Z<sub>1</sub> = I<sub>3</sub> + I<sub>2</sub>,　Z<sub>0</sub> = I<sub>3</sub> + ${ov('I<sub>2</sub>')}I<sub>1</sub>,　GS = I<sub>3</sub> + I<sub>2</sub> + I<sub>1</sub> + I<sub>0</sub></span>
              </li>
              <li><strong>例題 4.10：</strong><br>
                <div class="formula-block">
                  Z<sub>2</sub> = (I<sub>7</sub> + I<sub>6</sub> + I<sub>5</sub> + I<sub>4</sub>) · EI<br>
                  Z<sub>1</sub> = (I<sub>7</sub> + I<sub>6</sub> + ${ov('I<sub>5</sub>')}${ov('I<sub>4</sub>')}I<sub>3</sub> + ${ov('I<sub>5</sub>')}${ov('I<sub>4</sub>')}I<sub>2</sub>) · EI<br>
                  Z<sub>0</sub> = (I<sub>7</sub> + ${ov('I<sub>6</sub>')}I<sub>5</sub> + ${ov('I<sub>6</sub>')}${ov('I<sub>4</sub>')}I<sub>3</sub> + ${ov('I<sub>6</sub>')}${ov('I<sub>4</sub>')}${ov('I<sub>2</sub>')}I<sub>1</sub>) · EI<br>
                  GS = (I<sub>7</sub> + I<sub>6</sub> + I<sub>5</sub> + I<sub>4</sub> + I<sub>3</sub> + I<sub>2</sub> + I<sub>1</sub> + I<sub>0</sub>) · EI
                </div>
              </li>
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
          badge: '教科書 例題 4.15・4.16（p.91〜92）',
          title: '【例題 4.15・4.16】4ビット2ch MUX と 2ビット4ch DEMUX の設計',
          question: `
            <ol>
              <li><strong>[例題 4.15]</strong> S=1 で A チャネル (A<sub>3..0</sub>)、S=0 で B チャネル (B<sub>3..0</sub>) を出力する4ビット2チャネルマルチプレクサ（${ov('EI')} 付き）の論理関数 Z<sub>i</sub>（i=0..3）を求めよ。</li>
              <li><strong>[例題 4.16]</strong> 2ビット入力 (D<sub>1</sub>D<sub>0</sub>) をセレクト (S<sub>1</sub>S<sub>0</sub>) に応じて4チャネル（ch.0〜ch.3）へ出力する2ビット4チャネルデマルチプレクサ（${ov('EI')} 付き）の論理関数を求めよ。</li>
            </ol>
          `,
          hint: `<p>多ビット構成は1ビットの論理式にビット添字 i を付けるだけで全ビット同じ形になります。</p>`,
          answer: `
            <ol>
              <li><strong>例題 4.15（4ビット2ch MUX）：</strong>
                <div class="formula-block"><strong>Z<sub>i</sub> = (A<sub>i</sub>S + B<sub>i</sub>${ov('S')}) · EI</strong>　（i = 0, 1, 2, 3）</div>
              </li>
              <li><strong>例題 4.16（2ビット4ch DEMUX）：</strong>
                <div class="formula-block">
                  i = 0, 1 について：<br>
                  <strong>Z<sub>3i</sub> = D<sub>i</sub>S<sub>1</sub>S<sub>0</sub>EI,　Z<sub>2i</sub> = D<sub>i</sub>S<sub>1</sub>${ov('S<sub>0</sub>')}EI,　Z<sub>1i</sub> = D<sub>i</sub>${ov('S<sub>1</sub>')}S<sub>0</sub>EI,　Z<sub>0i</sub> = D<sub>i</sub>${ov('S<sub>1</sub>')}${ov('S<sub>0</sub>')}EI</strong>
                </div>
                <div class="diagram-box">${D.demux2bit4ch()}<div class="diagram-caption">例題 4.16：2ビット4チャネルデマルチプレクサ完全回路図</div></div>
              </li>
            </ol>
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
          badge: '教科書 例題 5.3・5.6・5.7（p.100, 109〜110）',
          title: '【例題 5.3・5.6・5.7】SR-FFのNAND/NOR構成と、SR-FFによるT-FF・JK-FF設計',
          question: `
            <ol>
              <li><strong>[例題 5.3]</strong> SR-FFの特性方程式 <span class="formula">Q<sup>+</sup> = S + ${ov('R')}Q</span> から、NAND構成およびNOR構成を導け。</li>
              <li><strong>[例題 5.6]</strong> SR-FFの入力方程式（<span class="formula">S = g<sub>2</sub>${ov('Q')}, R = ${ov('g<sub>1</sub>')}Q</span>）を用いて、SR-FF から T-FF を設計せよ。</li>
              <li><strong>[例題 5.7]</strong> 同様に、SR-FF から JK-FF を設計せよ。</li>
            </ol>
          `,
          hint: `<p>例題 5.3 は二重否定＋ド・モルガン。例題 5.6 は T-FF の特性方程式より g<sub>1</sub>=${ov('T')}, g<sub>2</sub>=T。例題 5.7 は JK-FF より g<sub>1</sub>=${ov('K')}, g<sub>2</sub>=J。</p>`,
          answer: `
            <ol>
              <li><strong>例題 5.3：</strong><br>
                NAND構成：<span class="formula">Q<sup>+</sup> = ${ov(ov('S') + ' · ' + ov(ov('R') + 'Q'))}</span>（負論理 ${ov('S')}, ${ov('R')} のクロスカップルNANDラッチ）<br>
                NOR構成：<span class="formula">Q<sup>+</sup> = ${ov('R + ' + ov('S + Q'))}</span>（正論理 R, S のクロスカップルNORラッチ）
              </li>
              <li><strong>例題 5.6（SR→T）：</strong> <span class="formula">g<sub>1</sub>=${ov('T')}, g<sub>2</sub>=T</span> を代入 → <strong><span class="formula">S = T${ov('Q')},　R = TQ</span></strong></li>
              <li><strong>例題 5.7（SR→JK）：</strong> <span class="formula">g<sub>1</sub>=${ov('K')}, g<sub>2</sub>=J</span> を代入 → <strong><span class="formula">S = J${ov('Q')},　R = KQ</span></strong></li>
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
        problem: null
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
        problem: null
      }
    ]
  };
})();
