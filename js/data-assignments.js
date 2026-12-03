/* =========================================================
   Assignments Collection (課題問題集.pdf + 課題解答集.pdf 完全収録)
   第1回〜第7回 全12課題（問題・ヒント・公式解答例＆完全SVG図）
   ========================================================= */
window.SwitchStudy = window.SwitchStudy || {};

(() => {
  const ov = (s) => `<span class="ov">${s}</span>`;
  const D = window.SwitchStudy.Diagrams;

  window.SwitchStudy.Assignments = [
    /* ==================== 第1回 ==================== */
    {
      id: 'asg-1-1',
      lecture: 1,
      lectureLabel: '第1回 クワイン・マクラスキー法',
      num: '課題 1-1',
      source: '教科書 p.66（第3版 p.61）演習問題 3.5 (1)〜(3)',
      unitLink: '#unit-1',
      unitLabel: '3.5 Q-M法',
      title: 'Q-M法による論理関数の簡単化（演習問題 3.5 (1)〜(3)）',
      question: `
        <p>次式を Q-M 法を用いて簡単化せよ。</p>
        <ol>
          <li><span class="formula">Z = AB + ${ov('A')}B + ${ov('B')}C</span></li>
          <li><span class="formula">Z = A${ov('B')} + ${ov('A')}${ov('B')} + B${ov('C')}</span></li>
          <li><span class="formula">Z = ${ov('A')}B${ov('C')} + ${ov('A')}BCD + ${ov('A')}${ov('B')}D + B${ov('C')}D</span></li>
        </ol>
      `,
      hint: `
        <ul>
          <li><strong>(1)(2)</strong> 3変数なので欠けている1変数に <span class="formula">(X+${ov('X')})</span> を掛けて6個の最小項に展開し、2段階結合します。</li>
          <li><strong>(3)</strong> 4変数なので最小項6個。1変数項 <span class="formula">${ov('A')}D</span> まで結合できます。</li>
        </ul>
      `,
      answer: `
        <h4>(1) Z = AB + ${ov('A')}B + ${ov('B')}C</h4>
        <div class="formula-block">
          <strong>加法標準形：</strong><br>
          Z = AB(C+${ov('C')}) + ${ov('A')}B(C+${ov('C')}) + (A+${ov('A')})${ov('B')}C<br>
          &nbsp;&nbsp;= ABC + AB${ov('C')} + ${ov('A')}BC + ${ov('A')}B${ov('C')} + A${ov('B')}C + ${ov('A')}${ov('B')}C
        </div>
        <div class="grid-2">
          <div class="table-wrap"><table class="logic-table">
            <thead><tr><th>肯定数</th><th>最小項</th><th>二変数項</th><th>一変数項</th></tr></thead>
            <tbody>
              <tr><td>1</td><td class="mono-cell">${ov('A')}${ov('B')}C ✓<br>${ov('A')}B${ov('C')} ✓</td><td class="mono-cell">${ov('A')}C ✓, ${ov('B')}C ✓<br>${ov('A')}B ✓, B${ov('C')} ✓</td><td class="mono-cell hi-1"><strong>C</strong>（主項）<br><strong>B</strong>（主項）</td></tr>
              <tr><td>2</td><td class="mono-cell">${ov('A')}BC ✓<br>A${ov('B')}C ✓<br>AB${ov('C')} ✓</td><td class="mono-cell">BC ✓<br>AC ✓<br>AB ✓</td><td class="mono-cell">—</td></tr>
              <tr><td>3</td><td class="mono-cell">ABC ✓</td><td class="mono-cell">—</td><td class="mono-cell">—</td></tr>
            </tbody>
          </table></div>
          <div class="table-wrap"><table class="logic-table">
            <thead><tr><th>最小項 ＼ 主項</th><th>B ★</th><th>C ★</th></tr></thead>
            <tbody>
              <tr><td class="mono-cell">${ov('A')}${ov('B')}C</td><td></td><td class="hi-ess">✓</td></tr>
              <tr><td class="mono-cell">${ov('A')}B${ov('C')}</td><td class="hi-ess">✓</td><td></td></tr>
              <tr><td class="mono-cell">${ov('A')}BC</td><td>✓</td><td>✓</td></tr>
              <tr><td class="mono-cell">A${ov('B')}C</td><td></td><td class="hi-ess">✓</td></tr>
              <tr><td class="mono-cell">AB${ov('C')}</td><td class="hi-ess">✓</td><td></td></tr>
              <tr><td class="mono-cell">ABC</td><td>✓</td><td>✓</td></tr>
            </tbody>
          </table></div>
        </div>
        <div class="formula-block"><strong>(1) 解答： Z = B + C</strong></div>

        <h4>(2) Z = A${ov('B')} + ${ov('A')}${ov('B')} + B${ov('C')}</h4>
        <div class="formula-block">
          <strong>加法標準形：</strong><br>
          Z = A${ov('B')}C + A${ov('B')}${ov('C')} + ${ov('A')}${ov('B')}C + ${ov('A')}${ov('B')}${ov('C')} + AB${ov('C')} + ${ov('A')}B${ov('C')}
        </div>
        <div class="grid-2">
          <div class="table-wrap"><table class="logic-table">
            <thead><tr><th>肯定数</th><th>最小項</th><th>二変数項</th><th>一変数項</th></tr></thead>
            <tbody>
              <tr><td>0</td><td class="mono-cell">${ov('A')}${ov('B')}${ov('C')} ✓</td><td class="mono-cell">${ov('A')}${ov('B')} ✓, ${ov('A')}${ov('C')} ✓, ${ov('B')}${ov('C')} ✓</td><td class="mono-cell hi-1"><strong>${ov('B')}</strong>（主項）<br><strong>${ov('C')}</strong>（主項）</td></tr>
              <tr><td>1</td><td class="mono-cell">${ov('A')}${ov('B')}C ✓<br>${ov('A')}B${ov('C')} ✓<br>A${ov('B')}${ov('C')} ✓</td><td class="mono-cell">${ov('B')}C ✓<br>B${ov('C')} ✓<br>A${ov('B')} ✓, A${ov('C')} ✓</td><td class="mono-cell">—</td></tr>
              <tr><td>2</td><td class="mono-cell">A${ov('B')}C ✓<br>AB${ov('C')} ✓</td><td class="mono-cell">—</td><td class="mono-cell">—</td></tr>
            </tbody>
          </table></div>
          <div class="table-wrap"><table class="logic-table">
            <thead><tr><th>最小項 ＼ 主項</th><th>${ov('B')} ★</th><th>${ov('C')} ★</th></tr></thead>
            <tbody>
              <tr><td class="mono-cell">${ov('A')}${ov('B')}${ov('C')}</td><td>✓</td><td>✓</td></tr>
              <tr><td class="mono-cell">${ov('A')}${ov('B')}C</td><td class="hi-ess">✓</td><td></td></tr>
              <tr><td class="mono-cell">${ov('A')}B${ov('C')}</td><td></td><td class="hi-ess">✓</td></tr>
              <tr><td class="mono-cell">A${ov('B')}${ov('C')}</td><td>✓</td><td>✓</td></tr>
              <tr><td class="mono-cell">A${ov('B')}C</td><td class="hi-ess">✓</td><td></td></tr>
              <tr><td class="mono-cell">AB${ov('C')}</td><td></td><td class="hi-ess">✓</td></tr>
            </tbody>
          </table></div>
        </div>
        <div class="formula-block"><strong>(2) 解答： Z = ${ov('B')} + ${ov('C')}</strong></div>

        <h4>(3) Z = ${ov('A')}B${ov('C')} + ${ov('A')}BCD + ${ov('A')}${ov('B')}D + B${ov('C')}D</h4>
        <div class="formula-block">
          <strong>Step 1（加法標準形・6個）：</strong><br>
          Z = ${ov('A')}B${ov('C')}(D+${ov('D')}) + ${ov('A')}BCD + ${ov('A')}${ov('B')}(C+${ov('C')})D + (A+${ov('A')})B${ov('C')}D<br>
          &nbsp;&nbsp;= ${ov('A')}B${ov('C')}D + ${ov('A')}B${ov('C')}${ov('D')} + ${ov('A')}BCD + ${ov('A')}${ov('B')}CD + ${ov('A')}${ov('B')}${ov('C')}D + AB${ov('C')}D + ${ov('A')}B${ov('C')}D<br>
          重複する ${ov('A')}B${ov('C')}D を1つにまとめると：<br>
          <strong>Z = ${ov('A')}${ov('B')}${ov('C')}D + ${ov('A')}B${ov('C')}${ov('D')} + ${ov('A')}${ov('B')}CD + ${ov('A')}B${ov('C')}D + ${ov('A')}BCD + AB${ov('C')}D</strong>
        </div>
        <div class="grid-2">
          <div class="table-wrap"><table class="logic-table">
            <thead><tr><th>肯定数</th><th>最小項（4変数）</th><th>三変数項（1回目結合）</th><th>二変数項（2回目結合）</th></tr></thead>
            <tbody>
              <tr><td>1</td><td class="mono-cell">${ov('A')}${ov('B')}${ov('C')}D ✓<br>${ov('A')}B${ov('C')}${ov('D')} ✓</td><td class="mono-cell">${ov('A')}${ov('B')}D ✓, ${ov('A')}${ov('C')}D ✓<br><span class="hi-1"><strong>${ov('A')}B${ov('C')}</strong></span>（主項）</td><td class="mono-cell hi-1"><strong>${ov('A')}D</strong>（主項）</td></tr>
              <tr><td>2</td><td class="mono-cell">${ov('A')}${ov('B')}CD ✓<br>${ov('A')}B${ov('C')}D ✓</td><td class="mono-cell">${ov('A')}CD ✓<br>${ov('A')}BD ✓, <span class="hi-1"><strong>B${ov('C')}D</strong></span>（主項）</td><td class="mono-cell">—</td></tr>
              <tr><td>3</td><td class="mono-cell">${ov('A')}BCD ✓<br>AB${ov('C')}D ✓</td><td class="mono-cell">—</td><td class="mono-cell">—</td></tr>
            </tbody>
          </table></div>
          <div class="table-wrap"><table class="logic-table">
            <thead><tr><th>最小項 ＼ 主項</th><th>${ov('A')}D ★必須</th><th>${ov('A')}B${ov('C')} ★必須</th><th>B${ov('C')}D ★必須</th></tr></thead>
            <tbody>
              <tr><td class="mono-cell">${ov('A')}${ov('B')}${ov('C')}D</td><td class="hi-ess">✓ (唯一)</td><td></td><td></td></tr>
              <tr><td class="mono-cell">${ov('A')}B${ov('C')}${ov('D')}</td><td></td><td class="hi-ess">✓ (唯一)</td><td></td></tr>
              <tr><td class="mono-cell">${ov('A')}${ov('B')}CD</td><td class="hi-ess">✓ (唯一)</td><td></td><td></td></tr>
              <tr><td class="mono-cell">${ov('A')}B${ov('C')}D</td><td>✓</td><td>✓</td><td>✓</td></tr>
              <tr><td class="mono-cell">${ov('A')}BCD</td><td class="hi-ess">✓ (唯一)</td><td></td><td></td></tr>
              <tr><td class="mono-cell">AB${ov('C')}D</td><td></td><td></td><td class="hi-ess">✓ (唯一)</td></tr>
            </tbody>
          </table></div>
        </div>
        <p style="font-size:13.5px;color:var(--ink-secondary);">※ 3つの主項すべてが必須主項（✓が1つだけの行あり）なので、すべて残ります。</p>
        <div class="formula-block"><strong>(3) 解答： Z = ${ov('A')}D + ${ov('A')}B${ov('C')} + B${ov('C')}D</strong></div>
      `
    },
    {
      id: 'asg-1-2',
      lecture: 1,
      lectureLabel: '第1回 クワイン・マクラスキー法',
      num: '課題 1-2',
      source: '教科書 p.66（第3版 p.61）演習問題 3.8 (3)',
      unitLink: '#unit-1',
      unitLabel: '3.5 Q-M法（ドントケア）',
      title: 'ドントケア項を用いたQ-M法による簡単化（演習問題 3.8 (3)）',
      question: `
        <p>問 3.5(3) <span class="formula">Z = ${ov('A')}B${ov('C')} + ${ov('A')}BCD + ${ov('A')}${ov('B')}D + B${ov('C')}D</span> について、Q-M 法を用いて簡単化せよ。ただし、ドントケア項を <span class="formula">BC${ov('D')}, ABC</span> とする。</p>
      `,
      hint: `<p>元の最小項6個にドントケア項（<span class="formula">${ov('A')}BC${ov('D')}, ABC${ov('D')}, ABCD</span> の3個）を混ぜて結合表を作り、最後の最小項・主項表ではドントケア項を外して元の6行だけを覆います。</p>`,
      answer: `
        <div class="formula-block">
          <strong>Step 1（展開）：</strong><br>
          元の最小項（6個）：${ov('A')}${ov('B')}${ov('C')}D, ${ov('A')}B${ov('C')}${ov('D')}, ${ov('A')}${ov('B')}CD, ${ov('A')}B${ov('C')}D, ${ov('A')}BCD, AB${ov('C')}D<br>
          ドントケア項（×）：BC${ov('D')} → ABC${ov('D')}, ${ov('A')}BC${ov('D')} ／ ABC → ABCD, ABC${ov('D')}（重複を除くと <strong>${ov('A')}BC${ov('D')}, ABC${ov('D')}, ABCD</strong> の3個）
        </div>
        <div class="grid-2">
          <div class="table-wrap"><table class="logic-table">
            <thead><tr><th>肯定数</th><th>最小項（4変数・DC含む）</th><th>三変数項（1回目結合）</th><th>二変数項（2回目結合）</th></tr></thead>
            <tbody>
              <tr><td>1</td><td class="mono-cell">${ov('A')}${ov('B')}${ov('C')}D ✓<br>${ov('A')}B${ov('C')}${ov('D')} ✓</td><td class="mono-cell">${ov('A')}${ov('B')}D ✓, ${ov('A')}${ov('C')}D ✓<br>${ov('A')}B${ov('C')} ✓, ${ov('A')}B${ov('D')} ✓</td><td class="mono-cell hi-1"><strong>${ov('A')}D</strong>（主項）<br><strong>${ov('A')}B</strong>（主項）</td></tr>
              <tr><td>2</td><td class="mono-cell">${ov('A')}${ov('B')}CD ✓<br>${ov('A')}B${ov('C')}D ✓<br>${ov('A')}BC${ov('D')} × ✓</td><td class="mono-cell">${ov('A')}CD ✓<br>${ov('A')}BD ✓, B${ov('C')}D ✓<br>${ov('A')}BC ✓, BC${ov('D')} ✓</td><td class="mono-cell hi-1"><strong>BD</strong>（主項）<br><strong>BC</strong>（主項）</td></tr>
              <tr><td>3</td><td class="mono-cell">${ov('A')}BCD ✓<br>AB${ov('C')}D ✓<br>ABC${ov('D')} × ✓</td><td class="mono-cell">BCD ✓<br>ABD ✓<br>ABC ✓</td><td class="mono-cell">—</td></tr>
              <tr><td>4</td><td class="mono-cell">ABCD × ✓</td><td class="mono-cell">—</td><td class="mono-cell">—</td></tr>
            </tbody>
          </table></div>
          <div class="table-wrap"><table class="logic-table">
            <thead><tr><th>元の最小項 ＼ 主項</th><th>${ov('A')}D ★必須</th><th>${ov('A')}B ★必須</th><th>BD ★必須</th><th>BC（不要）</th></tr></thead>
            <tbody>
              <tr><td class="mono-cell">${ov('A')}${ov('B')}${ov('C')}D</td><td class="hi-ess">✓ (唯一)</td><td></td><td></td><td></td></tr>
              <tr><td class="mono-cell">${ov('A')}B${ov('C')}${ov('D')}</td><td></td><td class="hi-ess">✓ (唯一)</td><td></td><td></td></tr>
              <tr><td class="mono-cell">${ov('A')}${ov('B')}CD</td><td class="hi-ess">✓ (唯一)</td><td></td><td></td><td></td></tr>
              <tr><td class="mono-cell">${ov('A')}B${ov('C')}D</td><td>✓</td><td>✓</td><td>✓</td><td></td></tr>
              <tr><td class="mono-cell">${ov('A')}BCD</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr>
              <tr><td class="mono-cell">AB${ov('C')}D</td><td></td><td></td><td class="hi-ess">✓ (唯一)</td><td></td></tr>
            </tbody>
          </table></div>
        </div>
        <p style="font-size:13.5px;color:var(--ink-secondary);">※ 必須主項 <strong>${ov('A')}D, ${ov('A')}B, BD</strong> の3つだけで元の最小項6行すべてが覆われるため、<strong>BC は冗長で除外</strong>します。</p>
        <div class="formula-block"><strong>解答： Z = ${ov('A')}D + ${ov('A')}B + BD</strong></div>
      `
    },

    /* ==================== 第2回 ==================== */
    {
      id: 'asg-2',
      lecture: 2,
      lectureLabel: '第2回 演算回路1（加算器・比較器）',
      num: '課題 2',
      source: '第2回演習課題',
      unitLink: '#unit-2',
      unitLabel: '4.5 比較器',
      title: '1ビット比較器を用いた3ビット比較器の設計',
      question: `
        <p>3ビットデータの <span class="formula">A</span> と <span class="formula">B</span> を比較し、<span class="formula">A &gt; B</span> のとき <span class="formula">Z<sub>0</sub> = 1</span>、<span class="formula">A = B</span> のとき <span class="formula">Z<sub>1</sub> = 1</span>、<span class="formula">A &lt; B</span> のとき <span class="formula">Z<sub>2</sub> = 1</span> となる比較器を設計しなさい。なお、1ビット比較器を用いて設計すること。</p>
      `,
      hint: `<p>各桁の1ビット比較器出力を <span class="formula">Z<sub>i0</sub>(A<sub>i</sub>&gt;B<sub>i</sub>), Z<sub>i1</sub>(A<sub>i</sub>=B<sub>i</sub>), Z<sub>i2</sub>(A<sub>i</sub>&lt;B<sub>i</sub>)</span>（i=2,1,0）とし、最上位（i=2）から順に比較します。</p>`,
      answer: `
        <h4>1. 3ビット数値の Function Table</h4>
        <p><span class="formula">A = (A<sub>2</sub>A<sub>1</sub>A<sub>0</sub>)<sub>2</sub>, B = (B<sub>2</sub>B<sub>1</sub>B<sub>0</sub>)<sub>2</sub></span> とする。</p>
        <div class="table-wrap"><table class="logic-table">
          <thead><tr><th>A<sub>2</sub>, B<sub>2</sub></th><th>A<sub>1</sub>, B<sub>1</sub></th><th>A<sub>0</sub>, B<sub>0</sub></th><th>Z<sub>0</sub> (A&gt;B)</th><th>Z<sub>1</sub> (A=B)</th><th>Z<sub>2</sub> (A&lt;B)</th></tr></thead>
          <tbody>
            <tr><td>A<sub>2</sub> &gt; B<sub>2</sub></td><td>×</td><td>×</td><td class="hi-1">H</td><td>L</td><td>L</td></tr>
            <tr><td>A<sub>2</sub> &lt; B<sub>2</sub></td><td>×</td><td>×</td><td>L</td><td>L</td><td class="hi-1">H</td></tr>
            <tr><td>A<sub>2</sub> = B<sub>2</sub></td><td>A<sub>1</sub> &gt; B<sub>1</sub></td><td>×</td><td class="hi-1">H</td><td>L</td><td>L</td></tr>
            <tr><td>A<sub>2</sub> = B<sub>2</sub></td><td>A<sub>1</sub> &lt; B<sub>1</sub></td><td>×</td><td>L</td><td>L</td><td class="hi-1">H</td></tr>
            <tr><td>A<sub>2</sub> = B<sub>2</sub></td><td>A<sub>1</sub> = B<sub>1</sub></td><td>A<sub>0</sub> &gt; B<sub>0</sub></td><td class="hi-1">H</td><td>L</td><td>L</td></tr>
            <tr><td>A<sub>2</sub> = B<sub>2</sub></td><td>A<sub>1</sub> = B<sub>1</sub></td><td>A<sub>0</sub> = B<sub>0</sub></td><td>L</td><td class="hi-1">H</td><td>L</td></tr>
            <tr><td>A<sub>2</sub> = B<sub>2</sub></td><td>A<sub>1</sub> = B<sub>1</sub></td><td>A<sub>0</sub> &lt; B<sub>0</sub></td><td>L</td><td>L</td><td class="hi-1">H</td></tr>
          </tbody>
        </table></div>
        <h4>2. 各桁の1ビット比較器出力と論理関数の導出</h4>
        <ul>
          <li>A<sub>2</sub>, B<sub>2</sub> の比較：Z<sub>20</sub>(A<sub>2</sub>&gt;B<sub>2</sub>), Z<sub>21</sub>(A<sub>2</sub>=B<sub>2</sub>), Z<sub>22</sub>(A<sub>2</sub>&lt;B<sub>2</sub>)</li>
          <li>A<sub>1</sub>, B<sub>1</sub> の比較：Z<sub>10</sub>(A<sub>1</sub>&gt;B<sub>1</sub>), Z<sub>11</sub>(A<sub>1</sub>=B<sub>1</sub>), Z<sub>12</sub>(A<sub>1</sub>&lt;B<sub>1</sub>)</li>
          <li>A<sub>0</sub>, B<sub>0</sub> の比較：Z<sub>00</sub>(A<sub>0</sub>&gt;B<sub>0</sub>), Z<sub>01</sub>(A<sub>0</sub>=B<sub>0</sub>), Z<sub>02</sub>(A<sub>0</sub>&lt;B<sub>0</sub>)</li>
        </ul>
        <p style="font-size:13.5px;color:var(--ink-secondary);">「上位で大小が付けば確定、上位が等しい（Z<sub>21</sub>=1 / Z<sub>11</sub>=1）ときだけ下位の結果を AND で通す」ので：</p>
        <div class="formula-block">
          Z<sub>0</sub> = Z<sub>20</sub> + Z<sub>21</sub>Z<sub>10</sub> + Z<sub>21</sub>Z<sub>11</sub>Z<sub>00</sub><br>
          Z<sub>1</sub> = Z<sub>21</sub>Z<sub>11</sub>Z<sub>01</sub><br>
          Z<sub>2</sub> = Z<sub>22</sub> + Z<sub>21</sub>Z<sub>12</sub> + Z<sub>21</sub>Z<sub>11</sub>Z<sub>02</sub>
        </div>
        <h4>3. 回路図</h4>
        <div class="diagram-box">${D.comparator3()}<div class="diagram-caption">1ビット比較器×3による3ビット比較器（完全配線図）</div></div>
      `
    },

    /* ==================== 第3回 ==================== */
    {
      id: 'asg-3',
      lecture: 3,
      lectureLabel: '第3回 演算回路2（桁上げ先見加算器）',
      num: '課題 3',
      source: '教科書 p.93（第3版 p.86）演習問題 4.8',
      unitLink: '#unit-2',
      unitLabel: '4.3.4 けた上げ先取り回路',
      title: 'けた上げ先取り回路付き2ビット全加算器の設計（演習問題 4.8）',
      question: `<p>けた上げ先取り回路付き2ビット全加算器を設計せよ。</p>`,
      hint: `<p>1桁目（最下位ビット）の桁上げ <span class="formula">C<sub>0</sub></span> の式を、2桁目の桁上げ <span class="formula">C<sub>1</sub> = C<sub>0</sub>(A<sub>1</sub>⊕B<sub>1</sub>) + A<sub>1</sub>B<sub>1</sub></span> に代入・展開して、入力から直接 C<sub>1</sub> を求めます。</p>`,
      answer: `
        <h4>1. 1桁目（FA0）と2桁目（FA1）の真理値表（教科書 解表4.3・4.4）</h4>
        <div class="grid-2">
          <div class="table-wrap"><table class="logic-table">
            <thead><tr><th>A<sub>0</sub></th><th>B<sub>0</sub></th><th>C<sup>-</sup></th><th class="col-sep">S<sub>0</sub></th><th>C<sub>0</sub></th></tr></thead>
            <tbody>
              <tr><td>0</td><td>0</td><td>0</td><td class="col-sep">0</td><td>0</td></tr>
              <tr><td>0</td><td>0</td><td>1</td><td class="col-sep hi-1">1</td><td>0</td></tr>
              <tr><td>0</td><td>1</td><td>0</td><td class="col-sep hi-1">1</td><td>0</td></tr>
              <tr><td>0</td><td>1</td><td>1</td><td class="col-sep">0</td><td class="hi-1">1</td></tr>
              <tr><td>1</td><td>0</td><td>0</td><td class="col-sep hi-1">1</td><td>0</td></tr>
              <tr><td>1</td><td>0</td><td>1</td><td class="col-sep">0</td><td class="hi-1">1</td></tr>
              <tr><td>1</td><td>1</td><td>0</td><td class="col-sep">0</td><td class="hi-1">1</td></tr>
              <tr><td>1</td><td>1</td><td>1</td><td class="col-sep hi-1">1</td><td class="hi-1">1</td></tr>
            </tbody>
          </table></div>
          <div class="table-wrap"><table class="logic-table">
            <thead><tr><th>A<sub>1</sub></th><th>B<sub>1</sub></th><th>C<sub>0</sub></th><th class="col-sep">S<sub>1</sub></th><th>C<sub>1</sub></th></tr></thead>
            <tbody>
              <tr><td>0</td><td>0</td><td>0</td><td class="col-sep">0</td><td>0</td></tr>
              <tr><td>0</td><td>0</td><td>1</td><td class="col-sep hi-1">1</td><td>0</td></tr>
              <tr><td>0</td><td>1</td><td>0</td><td class="col-sep hi-1">1</td><td>0</td></tr>
              <tr><td>0</td><td>1</td><td>1</td><td class="col-sep">0</td><td class="hi-1">1</td></tr>
              <tr><td>1</td><td>0</td><td>0</td><td class="col-sep hi-1">1</td><td>0</td></tr>
              <tr><td>1</td><td>0</td><td>1</td><td class="col-sep">0</td><td class="hi-1">1</td></tr>
              <tr><td>1</td><td>1</td><td>0</td><td class="col-sep">0</td><td class="hi-1">1</td></tr>
              <tr><td>1</td><td>1</td><td>1</td><td class="col-sep hi-1">1</td><td class="hi-1">1</td></tr>
            </tbody>
          </table></div>
        </div>
        <h4>2. 桁上げ先取り式と和の導出（途中式）</h4>
        <div class="formula-block">
          <strong>1桁目の和・桁上げ：</strong><br>
          S<sub>0</sub> = C<sup>-</sup>(${ov('A<sub>0</sub>')}${ov('B<sub>0</sub>')}+A<sub>0</sub>B<sub>0</sub>) + ${ov('C<sup>-</sup>')}(${ov('A<sub>0</sub>')}B<sub>0</sub>+A<sub>0</sub>${ov('B<sub>0</sub>')}) = <strong>C<sup>-</sup> ⊕ (A<sub>0</sub> ⊕ B<sub>0</sub>)</strong><br>
          C<sub>0</sub> = C<sup>-</sup>(${ov('A<sub>0</sub>')}B<sub>0</sub>+A<sub>0</sub>${ov('B<sub>0</sub>')}) + A<sub>0</sub>B<sub>0</sub>(${ov('C<sup>-</sup>')}+C<sup>-</sup>) = <strong>C<sup>-</sup>(A<sub>0</sub> ⊕ B<sub>0</sub>) + A<sub>0</sub>B<sub>0</sub></strong><br><br>
          <strong>2桁目の和・桁上げ（C<sub>0</sub> を代入して並列化）：</strong><br>
          S<sub>1</sub> = <strong>C<sub>0</sub> ⊕ (A<sub>1</sub> ⊕ B<sub>1</sub>)</strong><br>
          C<sub>1</sub> = C<sub>0</sub>(A<sub>1</sub> ⊕ B<sub>1</sub>) + A<sub>1</sub>B<sub>1</sub><br>
          &nbsp;&nbsp;&nbsp;= { C<sup>-</sup>(A<sub>0</sub> ⊕ B<sub>0</sub>) + A<sub>0</sub>B<sub>0</sub> }(A<sub>1</sub> ⊕ B<sub>1</sub>) + A<sub>1</sub>B<sub>1</sub><br>
          &nbsp;&nbsp;&nbsp;= <strong>C<sup>-</sup>(A<sub>0</sub> ⊕ B<sub>0</sub>)(A<sub>1</sub> ⊕ B<sub>1</sub>) + A<sub>0</sub>B<sub>0</sub>(A<sub>1</sub> ⊕ B<sub>1</sub>) + A<sub>1</sub>B<sub>1</sub></strong>
        </div>
        <h4>3. 回路図</h4>
        <div class="diagram-box">${D.cla2bit()}<div class="diagram-caption">けた上げ先取り回路付き2ビット全加算器の完全ゲート回路図</div></div>
      `
    },

    /* ==================== 第4回 ==================== */
    {
      id: 'asg-4-1',
      lecture: 4,
      lectureLabel: '第4回 組み合わせ回路1（エンコーダ・デコーダ）',
      num: '課題 4-1',
      source: '教科書 例題 4.12（BCD-10進デコーダ）',
      unitLink: '#unit-3',
      unitLabel: '4.6 デコーダ',
      title: 'BCD-10進デコーダの加法標準形とカルノー図簡単化（例題 4.12）',
      question: `
        <p>例題 4.12 の BCD-10進デコーダの論理関数を加法標準形で表しなさい。また、カルノー図を用いて簡単化しなさい。</p>
        <p style="font-size:13px;font-weight:700;color:var(--accent);margin:8px 0 4px;">【問題に与えられた真理値表（表 4.8：BCD-10進デコーダ）】</p>
        <div class="table-wrap"><table class="logic-table">
          <thead><tr><th>D</th><th>C</th><th>B</th><th>A</th><th class="col-sep">Z</th></tr></thead>
          <tbody>
            <tr><td>0</td><td>0</td><td>0</td><td>0</td><td class="col-sep">Z<sub>0</sub></td></tr>
            <tr><td>0</td><td>0</td><td>0</td><td>1</td><td class="col-sep">Z<sub>1</sub></td></tr>
            <tr><td>0</td><td>0</td><td>1</td><td>0</td><td class="col-sep">Z<sub>2</sub></td></tr>
            <tr><td>0</td><td>0</td><td>1</td><td>1</td><td class="col-sep">Z<sub>3</sub></td></tr>
            <tr><td>0</td><td>1</td><td>0</td><td>0</td><td class="col-sep">Z<sub>4</sub></td></tr>
            <tr><td>0</td><td>1</td><td>0</td><td>1</td><td class="col-sep">Z<sub>5</sub></td></tr>
            <tr><td>0</td><td>1</td><td>1</td><td>0</td><td class="col-sep">Z<sub>6</sub></td></tr>
            <tr><td>0</td><td>1</td><td>1</td><td>1</td><td class="col-sep">Z<sub>7</sub></td></tr>
            <tr><td>1</td><td>0</td><td>0</td><td>0</td><td class="col-sep">Z<sub>8</sub></td></tr>
            <tr><td>1</td><td>0</td><td>0</td><td>1</td><td class="col-sep">Z<sub>9</sub></td></tr>
          </tbody>
        </table></div>
      `,
      hint: `<p>入力 (D,C,B,A) の 0000〜1001（0〜9）が各出力 Z<sub>0</sub>〜Z<sub>9</sub> に対応し、1010〜1111（10〜15）はドントケア（×）としてカルノー図で大きく囲めます。</p>`,
      answer: `
        <h4>1. 加法標準形（真理値表より）</h4>
        <div class="formula-block">
          Z<sub>0</sub> = ${ov('D')}${ov('C')}${ov('B')}${ov('A')},　Z<sub>1</sub> = ${ov('D')}${ov('C')}${ov('B')}A,　Z<sub>2</sub> = ${ov('D')}${ov('C')}B${ov('A')},　Z<sub>3</sub> = ${ov('D')}${ov('C')}BA,　Z<sub>4</sub> = ${ov('D')}C${ov('B')}${ov('A')}<br>
          Z<sub>5</sub> = ${ov('D')}C${ov('B')}A,　Z<sub>6</sub> = ${ov('D')}CB${ov('A')},　Z<sub>7</sub> = ${ov('D')}CBA,　Z<sub>8</sub> = D${ov('C')}${ov('B')}${ov('A')},　Z<sub>9</sub> = D${ov('C')}${ov('B')}A
        </div>
        <h4>2. カルノー図による簡単化（10〜15の6マスがすべて ×）</h4>
        <div class="table-wrap"><table class="logic-table">
          <thead><tr><th>DC ＼ BA</th><th>00</th><th>01</th><th>11</th><th>10</th></tr></thead>
          <tbody>
            <tr><td><strong>00</strong></td><td class="mono-cell">Z<sub>0</sub></td><td class="mono-cell">Z<sub>1</sub></td><td class="mono-cell">Z<sub>3</sub></td><td class="mono-cell">Z<sub>2</sub></td></tr>
            <tr><td><strong>01</strong></td><td class="mono-cell">Z<sub>4</sub></td><td class="mono-cell">Z<sub>5</sub></td><td class="mono-cell">Z<sub>7</sub></td><td class="mono-cell">Z<sub>6</sub></td></tr>
            <tr><td><strong>11</strong></td><td class="mono-cell hi-x">×</td><td class="mono-cell hi-x">×</td><td class="mono-cell hi-x">×</td><td class="mono-cell hi-x">×</td></tr>
            <tr><td><strong>10</strong></td><td class="mono-cell">Z<sub>8</sub></td><td class="mono-cell">Z<sub>9</sub></td><td class="mono-cell hi-x">×</td><td class="mono-cell hi-x">×</td></tr>
          </tbody>
        </table></div>
        <div class="formula-block">
          <strong>Z<sub>0</sub> = ${ov('D')}${ov('C')}${ov('B')}${ov('A')},　Z<sub>1</sub> = ${ov('D')}${ov('C')}${ov('B')}A</strong>（×と隣接しない）<br>
          <strong>Z<sub>2</sub> = ${ov('C')}B${ov('A')},　Z<sub>3</sub> = ${ov('C')}BA</strong>（11行の×と縦に2マス囲み）<br>
          <strong>Z<sub>4</sub> = C${ov('B')}${ov('A')},　Z<sub>5</sub> = C${ov('B')}A,　Z<sub>6</sub> = CB${ov('A')},　Z<sub>7</sub> = CBA</strong>（11行の×と縦に2マス囲み）<br>
          <strong>Z<sub>8</sub> = D${ov('A')},　Z<sub>9</sub> = DA</strong>（11行・10行の×と4マス囲み）
        </div>
        <div class="diagram-box">${D.bcdDecoder()}<div class="diagram-caption">BCD-10進デコーダの完全ゲート回路図</div></div>
      `
    },
    {
      id: 'asg-4-2',
      lecture: 4,
      lectureLabel: '第4回 組み合わせ回路1（エンコーダ・デコーダ）',
      num: '課題 4-2',
      source: '教科書 p.93（第3版 p.86）演習問題 4.10',
      unitLink: '#unit-3',
      unitLabel: '4.6 符号変換',
      title: '4ビットBCD符号→グレイ符号変換回路（演習問題 4.10）',
      question: `<p>4ビットBCD符号をグレイ符号に変換する符号変換回路を求めよ。</p>`,
      hint: `<p>BCD符号は 0〜9（0000〜1001）のみで、10〜15（1010〜1111）はドントケア（×）です。G<sub>3</sub>〜G<sub>0</sub> をカルノー図で簡単化するとすべて綺麗な形になります。</p>`,
      answer: `
        <h4>1. 真理値表（10〜15はドントケア ×）</h4>
        <div class="table-wrap"><table class="logic-table">
          <thead><tr><th>D</th><th>C</th><th>B</th><th>A</th><th class="col-sep">G<sub>3</sub></th><th>G<sub>2</sub></th><th>G<sub>1</sub></th><th>G<sub>0</sub></th></tr></thead>
          <tbody>
            <tr><td>0</td><td>0</td><td>0</td><td>0</td><td class="col-sep">0</td><td>0</td><td>0</td><td>0</td></tr>
            <tr><td>0</td><td>0</td><td>0</td><td>1</td><td class="col-sep">0</td><td>0</td><td>0</td><td>1</td></tr>
            <tr><td>0</td><td>0</td><td>1</td><td>0</td><td class="col-sep">0</td><td>0</td><td>1</td><td>1</td></tr>
            <tr><td>0</td><td>0</td><td>1</td><td>1</td><td class="col-sep">0</td><td>0</td><td>1</td><td>0</td></tr>
            <tr><td>0</td><td>1</td><td>0</td><td>0</td><td class="col-sep">0</td><td>1</td><td>1</td><td>0</td></tr>
            <tr><td>0</td><td>1</td><td>0</td><td>1</td><td class="col-sep">0</td><td>1</td><td>1</td><td>1</td></tr>
            <tr><td>0</td><td>1</td><td>1</td><td>0</td><td class="col-sep">0</td><td>1</td><td>0</td><td>1</td></tr>
            <tr><td>0</td><td>1</td><td>1</td><td>1</td><td class="col-sep">0</td><td>1</td><td>0</td><td>0</td></tr>
            <tr><td>1</td><td>0</td><td>0</td><td>0</td><td class="col-sep">1</td><td>1</td><td>0</td><td>0</td></tr>
            <tr><td>1</td><td>0</td><td>0</td><td>1</td><td class="col-sep">1</td><td>1</td><td>0</td><td>1</td></tr>
            <tr><td>1</td><td>0</td><td>1</td><td>0〜1</td><td class="col-sep hi-x">×</td><td class="hi-x">×</td><td class="hi-x">×</td><td class="hi-x">×</td></tr>
            <tr><td>1</td><td>1</td><td>×</td><td>×</td><td class="col-sep hi-x">×</td><td class="hi-x">×</td><td class="hi-x">×</td><td class="hi-x">×</td></tr>
          </tbody>
        </table></div>
        <h4>2. G<sub>3</sub>〜G<sub>0</sub> のカルノー図（10〜15の6マスが ×）と論理関数</h4>
        <div class="grid-2">
          <div class="table-wrap"><table class="logic-table">
            <thead><tr><th colspan="5">G<sub>3</sub>（= D）</th></tr><tr><th>DC＼BA</th><th>00</th><th>01</th><th>11</th><th>10</th></tr></thead>
            <tbody>
              <tr><td><strong>00</strong></td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
              <tr><td><strong>01</strong></td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
              <tr><td><strong>11</strong></td><td class="hi-x">×</td><td class="hi-x">×</td><td class="hi-x">×</td><td class="hi-x">×</td></tr>
              <tr><td><strong>10</strong></td><td class="hi-1">1</td><td class="hi-1">1</td><td class="hi-x">×</td><td class="hi-x">×</td></tr>
            </tbody>
          </table></div>
          <div class="table-wrap"><table class="logic-table">
            <thead><tr><th colspan="5">G<sub>2</sub>（= ${ov('C')}D + C${ov('D')} = C ⊕ D）</th></tr><tr><th>DC＼BA</th><th>00</th><th>01</th><th>11</th><th>10</th></tr></thead>
            <tbody>
              <tr><td><strong>00</strong></td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
              <tr><td><strong>01</strong></td><td class="hi-1">1</td><td class="hi-1">1</td><td class="hi-1">1</td><td class="hi-1">1</td></tr>
              <tr><td><strong>11</strong></td><td class="hi-x">×</td><td class="hi-x">×</td><td class="hi-x">×</td><td class="hi-x">×</td></tr>
              <tr><td><strong>10</strong></td><td class="hi-1">1</td><td class="hi-1">1</td><td class="hi-x">×</td><td class="hi-x">×</td></tr>
            </tbody>
          </table></div>
          <div class="table-wrap"><table class="logic-table">
            <thead><tr><th colspan="5">G<sub>1</sub>（= ${ov('B')}C + B${ov('C')} = B ⊕ C）</th></tr><tr><th>DC＼BA</th><th>00</th><th>01</th><th>11</th><th>10</th></tr></thead>
            <tbody>
              <tr><td><strong>00</strong></td><td>0</td><td>0</td><td class="hi-1">1</td><td class="hi-1">1</td></tr>
              <tr><td><strong>01</strong></td><td class="hi-1">1</td><td class="hi-1">1</td><td>0</td><td>0</td></tr>
              <tr><td><strong>11</strong></td><td class="hi-x">×</td><td class="hi-x">×</td><td class="hi-x">×</td><td class="hi-x">×</td></tr>
              <tr><td><strong>10</strong></td><td>0</td><td>0</td><td class="hi-x">×</td><td class="hi-x">×</td></tr>
            </tbody>
          </table></div>
          <div class="table-wrap"><table class="logic-table">
            <thead><tr><th colspan="5">G<sub>0</sub>（= ${ov('A')}B + A${ov('B')} = A ⊕ B）</th></tr><tr><th>DC＼BA</th><th>00</th><th>01</th><th>11</th><th>10</th></tr></thead>
            <tbody>
              <tr><td><strong>00</strong></td><td>0</td><td class="hi-1">1</td><td>0</td><td class="hi-1">1</td></tr>
              <tr><td><strong>01</strong></td><td>0</td><td class="hi-1">1</td><td>0</td><td class="hi-1">1</td></tr>
              <tr><td><strong>11</strong></td><td class="hi-x">×</td><td class="hi-x">×</td><td class="hi-x">×</td><td class="hi-x">×</td></tr>
              <tr><td><strong>10</strong></td><td>0</td><td class="hi-1">1</td><td class="hi-x">×</td><td class="hi-x">×</td></tr>
            </tbody>
          </table></div>
        </div>
        <div class="formula-block">
          G<sub>3</sub> = D<br>
          G<sub>2</sub> = ${ov('C')}D + C${ov('D')} = C ⊕ D<br>
          G<sub>1</sub> = ${ov('B')}C + B${ov('C')} = B ⊕ C<br>
          G<sub>0</sub> = ${ov('A')}B + A${ov('B')} = A ⊕ B
        </div>
        <h4>3. 回路図</h4>
        <div class="diagram-box">${D.bcdToGray4Xor()}<div class="diagram-caption">4ビット BCD-グレイ符号変換回路（XOR×3）</div></div>
      `
    },

    /* ==================== 第5回 ==================== */
    {
      id: 'asg-5-1',
      lecture: 5,
      lectureLabel: '第5回 組み合わせ回路2（MUX・DEMUX）',
      num: '課題 5-1',
      source: '第5回演習課題',
      unitLink: '#unit-4',
      unitLabel: '4.7 マルチプレクサ',
      title: '1ビット2ch MUX を組み合わせた 1ビット4ch MUX の作成',
      question: `<p>1ビット2チャネルマルチプレクサを組み合わせて、1ビット4チャネルマルチプレクサを作成しなさい。</p>`,
      hint: `<p>2ch MUX を3個使い、1段目の2個（入力 A,B と C,D）を S<sub>0</sub> で切り替え、2段目の1個を S<sub>1</sub> で切り替えます。</p>`,
      answer: `
        <h4>1. 各段の真理値表</h4>
        <div class="grid-3">
          <div class="table-wrap"><table class="logic-table">
            <thead><tr><th>S<sub>0</sub></th><th>B</th><th>A</th><th class="col-sep">Z<sub>0</sub></th></tr></thead>
            <tbody>
              <tr><td>0</td><td class="hi-x">×</td><td>d<sub>0</sub></td><td class="col-sep hi-1">d<sub>0</sub></td></tr>
              <tr><td>1</td><td>d<sub>1</sub></td><td class="hi-x">×</td><td class="col-sep hi-1">d<sub>1</sub></td></tr>
            </tbody>
          </table></div>
          <div class="table-wrap"><table class="logic-table">
            <thead><tr><th>S<sub>0</sub></th><th>D</th><th>C</th><th class="col-sep">Z<sub>1</sub></th></tr></thead>
            <tbody>
              <tr><td>0</td><td class="hi-x">×</td><td>d<sub>2</sub></td><td class="col-sep hi-1">d<sub>2</sub></td></tr>
              <tr><td>1</td><td>d<sub>3</sub></td><td class="hi-x">×</td><td class="col-sep hi-1">d<sub>3</sub></td></tr>
            </tbody>
          </table></div>
          <div class="table-wrap"><table class="logic-table">
            <thead><tr><th>S<sub>1</sub></th><th>S<sub>0</sub></th><th>Z<sub>1</sub></th><th>Z<sub>0</sub></th><th class="col-sep">Z</th></tr></thead>
            <tbody>
              <tr><td>0</td><td>0</td><td class="hi-x">×</td><td>d<sub>0</sub></td><td class="col-sep hi-1">d<sub>0</sub></td></tr>
              <tr><td>0</td><td>1</td><td class="hi-x">×</td><td>d<sub>1</sub></td><td class="col-sep hi-1">d<sub>1</sub></td></tr>
              <tr><td>1</td><td>0</td><td>d<sub>2</sub></td><td class="hi-x">×</td><td class="col-sep hi-1">d<sub>2</sub></td></tr>
              <tr><td>1</td><td>1</td><td>d<sub>3</sub></td><td class="hi-x">×</td><td class="col-sep hi-1">d<sub>3</sub></td></tr>
            </tbody>
          </table></div>
        </div>
        <h4>2. 論理式での確認（なぜ 1段目=S<sub>0</sub>, 2段目=S<sub>1</sub> か）</h4>
        <div class="formula-block">
          1段目： Z<sub>0</sub> = ${ov('S<sub>0</sub>')}A + S<sub>0</sub>B,　Z<sub>1</sub> = ${ov('S<sub>0</sub>')}C + S<sub>0</sub>D<br>
          2段目： Z = ${ov('S<sub>1</sub>')}Z<sub>0</sub> + S<sub>1</sub>Z<sub>1</sub> = ${ov('S<sub>1</sub>')}${ov('S<sub>0</sub>')}A + ${ov('S<sub>1</sub>')}S<sub>0</sub>B + S<sub>1</sub>${ov('S<sub>0</sub>')}C + S<sub>1</sub>S<sub>0</sub>D
        </div>
        <h4>3. 回路図</h4>
        <div class="diagram-box">${D.mux4From2()}<div class="diagram-caption">1ビット2ch MUX×3 による 1ビット4ch MUX</div></div>
      `
    },
    {
      id: 'asg-5-2',
      lecture: 5,
      lectureLabel: '第5回 組み合わせ回路2（MUX・DEMUX）',
      num: '課題 5-2',
      source: '第5回演習課題',
      unitLink: '#unit-4',
      unitLabel: '4.7 デマルチプレクサ',
      title: '4ビット2チャネルデマルチプレクサの設計',
      question: `<p>4ビット2チャネルデマルチプレクサを設計しなさい。</p>`,
      hint: `<p>入力 (D<sub>3</sub>D<sub>2</sub>D<sub>1</sub>D<sub>0</sub>)、セレクト S、イネーブル ${ov('EI')}（0で有効）とし、S=0 で ch.0（Z<sub>03</sub>..Z<sub>00</sub>）、S=1 で ch.1（Z<sub>13</sub>..Z<sub>10</sub>）へ出力します。</p>`,
      answer: `
        <h4>1. 真理値表</h4>
        <div class="table-wrap"><table class="logic-table">
          <thead>
            <tr><th rowspan="2">${ov('EI')}</th><th rowspan="2">S</th><th rowspan="2">D<sub>3</sub></th><th rowspan="2">D<sub>2</sub></th><th rowspan="2">D<sub>1</sub></th><th rowspan="2">D<sub>0</sub></th><th colspan="4" class="col-sep">ch.1</th><th colspan="4" class="col-sep">ch.0</th></tr>
            <tr><th class="col-sep">Z<sub>13</sub></th><th>Z<sub>12</sub></th><th>Z<sub>11</sub></th><th>Z<sub>10</sub></th><th class="col-sep">Z<sub>03</sub></th><th>Z<sub>02</sub></th><th>Z<sub>01</sub></th><th>Z<sub>00</sub></th></tr>
          </thead>
          <tbody>
            <tr><td>1</td><td class="hi-x">×</td><td class="hi-x">×</td><td class="hi-x">×</td><td class="hi-x">×</td><td class="hi-x">×</td><td class="col-sep">0</td><td>0</td><td>0</td><td>0</td><td class="col-sep">0</td><td>0</td><td>0</td><td>0</td></tr>
            <tr><td>0</td><td>0</td><td>d<sub>3</sub></td><td>d<sub>2</sub></td><td>d<sub>1</sub></td><td>d<sub>0</sub></td><td class="col-sep">0</td><td>0</td><td>0</td><td>0</td><td class="col-sep hi-1">d<sub>3</sub></td><td class="hi-1">d<sub>2</sub></td><td class="hi-1">d<sub>1</sub></td><td class="hi-1">d<sub>0</sub></td></tr>
            <tr><td>0</td><td>1</td><td>d<sub>3</sub></td><td>d<sub>2</sub></td><td>d<sub>1</sub></td><td>d<sub>0</sub></td><td class="col-sep hi-1">d<sub>3</sub></td><td class="hi-1">d<sub>2</sub></td><td class="hi-1">d<sub>1</sub></td><td class="hi-1">d<sub>0</sub></td><td class="col-sep">0</td><td>0</td><td>0</td><td>0</td></tr>
          </tbody>
        </table></div>
        <h4>2. 論理関数</h4>
        <div class="formula-block">
          Z<sub>1i</sub> = D<sub>i</sub> · S · EI,　　Z<sub>0i</sub> = D<sub>i</sub> · ${ov('S')} · EI　（i = 0, 1, 2, 3）
        </div>
        <h4>3. 回路図</h4>
        <div class="diagram-box">${D.demux4bit2ch()}<div class="diagram-caption">4ビット2チャネルデマルチプレクサの完全ゲート回路図</div></div>
      `
    },

    /* ==================== 第6回 ==================== */
    {
      id: 'asg-6-1',
      lecture: 6,
      lectureLabel: '第6回 フリップフロップの復習・タイミングチャート',
      num: '課題 6-1',
      source: '教科書 p.126（第3版 p.115）演習問題 5.3・5.4',
      unitLink: '#unit-5',
      unitLabel: '5.4 順序回路の設計',
      title: 'T-FF・D-FFの入力方程式導出（5.3）と SR-FFによるD-FF設計（5.4）',
      question: `
        <ol>
          <li><strong>[5.3]</strong> T-FF と D-FF について、応用方程式と特性方程式の関係を示し、これからそれぞれ入力方程式（式(5.16)と式(5.17)）を求めよ。</li>
          <li><strong>[5.4]</strong> D-FF を SR-FF で設計せよ。</li>
        </ol>
      `,
      hint: `<p>5.3 は 8行の表（g<sub>1</sub>, g<sub>2</sub>, Q → Q<sup>+</sup>）から T, D を埋めてカルノー図で簡単化。5.4 は D-FF の特性方程式 Q<sup>+</sup> = D = DQ + D${ov('Q')} から g<sub>1</sub>=D, g<sub>2</sub>=D を読み取り SR-FF の入力方程式に代入します。</p>`,
      answer: `
        <h4>[5.3] T-FF と D-FF の入力方程式（T-FF: Q<sup>+</sup> = ${ov('T')}Q+T${ov('Q')}, D-FF: Q<sup>+</sup> = D）</h4>
        <div class="table-wrap"><table class="logic-table">
          <thead><tr><th>g<sub>1</sub></th><th>g<sub>2</sub></th><th>Q</th><th class="col-sep">Q<sup>+</sup></th><th class="col-sep">T</th><th class="col-sep">D</th></tr></thead>
          <tbody>
            <tr><td>0</td><td>0</td><td>0</td><td class="col-sep">0</td><td class="col-sep">0</td><td class="col-sep">0</td></tr>
            <tr><td>0</td><td>0</td><td>1</td><td class="col-sep">0</td><td class="col-sep hi-1">1</td><td class="col-sep">0</td></tr>
            <tr><td>0</td><td>1</td><td>0</td><td class="col-sep hi-1">1</td><td class="col-sep hi-1">1</td><td class="col-sep hi-1">1</td></tr>
            <tr><td>0</td><td>1</td><td>1</td><td class="col-sep">0</td><td class="col-sep hi-1">1</td><td class="col-sep">0</td></tr>
            <tr><td>1</td><td>0</td><td>0</td><td class="col-sep">0</td><td class="col-sep">0</td><td class="col-sep">0</td></tr>
            <tr><td>1</td><td>0</td><td>1</td><td class="col-sep hi-1">1</td><td class="col-sep">0</td><td class="col-sep hi-1">1</td></tr>
            <tr><td>1</td><td>1</td><td>0</td><td class="col-sep hi-1">1</td><td class="col-sep hi-1">1</td><td class="col-sep hi-1">1</td></tr>
            <tr><td>1</td><td>1</td><td>1</td><td class="col-sep hi-1">1</td><td class="col-sep">0</td><td class="col-sep hi-1">1</td></tr>
          </tbody>
        </table></div>
        <div class="grid-2">
          <div class="table-wrap"><table class="logic-table">
            <thead><tr><th colspan="3">T のカルノー図</th></tr><tr><th>g<sub>1</sub>g<sub>2</sub> ＼ Q</th><th>0</th><th>1</th></tr></thead>
            <tbody>
              <tr><td><strong>00</strong></td><td>0</td><td class="hi-1">1</td></tr>
              <tr><td><strong>01</strong></td><td class="hi-1">1</td><td class="hi-1">1</td></tr>
              <tr><td><strong>11</strong></td><td class="hi-1">1</td><td>0</td></tr>
              <tr><td><strong>10</strong></td><td>0</td><td>0</td></tr>
            </tbody>
          </table></div>
          <div class="table-wrap"><table class="logic-table">
            <thead><tr><th colspan="3">D のカルノー図</th></tr><tr><th>g<sub>1</sub>g<sub>2</sub> ＼ Q</th><th>0</th><th>1</th></tr></thead>
            <tbody>
              <tr><td><strong>00</strong></td><td>0</td><td>0</td></tr>
              <tr><td><strong>01</strong></td><td class="hi-1">1</td><td>0</td></tr>
              <tr><td><strong>11</strong></td><td class="hi-1">1</td><td class="hi-1">1</td></tr>
              <tr><td><strong>10</strong></td><td>0</td><td class="hi-1">1</td></tr>
            </tbody>
          </table></div>
        </div>
        <div class="formula-block">
          <strong>T-FF の入力方程式：</strong> T = ${ov('g<sub>1</sub>')}Q + g<sub>2</sub>${ov('Q')}<br>
          <strong>D-FF の入力方程式：</strong> D = g<sub>1</sub>Q + g<sub>2</sub>${ov('Q')}
        </div>

        <h4>[5.4] SR-FF を用いた D-FF の設計（図5.19）</h4>
        <p>D-FF の特性方程式 <span class="formula">Q<sup>+</sup> = D = D(Q+${ov('Q')}) = DQ + D${ov('Q')}</span> を応用方程式 <span class="formula">Q<sup>+</sup> = g<sub>1</sub>Q + g<sub>2</sub>${ov('Q')}</span> に対応させると <strong>g<sub>1</sub> = D, g<sub>2</sub> = D</strong>。SR-FF の入力方程式に代入して：</p>
        <div class="formula-block">
          <strong>S = g<sub>2</sub>${ov('Q')} = D${ov('Q')},　　R = ${ov('g<sub>1</sub>')}Q = ${ov('D')}Q</strong>
        </div>
        <p style="font-size:13.5px;color:var(--ink-secondary);">※ クロック入力 Cp を含めると、3入力ANDゲート2個を用いて <span class="formula">S = D·Cp·${ov('Q')}</span>、<span class="formula">R = ${ov('D')}·Cp·Q</span> の形（教科書 図5.19）になります。</p>
        <div class="diagram-box">${D.srToD()}<div class="diagram-caption">SR-FF による D-FF の構成（図5.19：S = D·Cp·Q̄, R = D̄·Cp·Q）</div></div>
      `
    },
    {
      id: 'asg-6-2',
      lecture: 6,
      lectureLabel: '第6回 フリップフロップの復習・タイミングチャート',
      num: '課題 6-2',
      source: '教科書 p.126（第3版 p.115）演習問題 5.5・5.6',
      unitLink: '#unit-5',
      unitLabel: '5.4 順序回路の設計',
      title: 'JK-FFによるD-FF設計（5.5）と D-FFによるT-FF設計（5.6）',
      question: `
        <ol>
          <li><strong>[5.5]</strong> D-FF を JK-FF で設計せよ。</li>
          <li><strong>[5.6]</strong> T-FF を D-FF で設計せよ。</li>
        </ol>
      `,
      hint: `<p>5.5：g<sub>1</sub>=D, g<sub>2</sub>=D を JK-FF の入力方程式（J=g<sub>2</sub>, K=${ov('g<sub>1</sub>')}）へ代入。5.6：g<sub>1</sub>=${ov('T')}, g<sub>2</sub>=T を D-FF の入力方程式へ代入し、特に T=Cp=1 のとき D=${ov('Q')} になります。</p>`,
      answer: `
        <h4>[5.5] JK-FF を用いた D-FF の設計</h4>
        <p>D-FF の特性方程式 <span class="formula">Q<sup>+</sup> = D = DQ + D${ov('Q')}</span> より <strong>g<sub>1</sub> = D, g<sub>2</sub> = D</strong>。JK-FF の入力方程式に代入：</p>
        <div class="formula-block"><strong>J = g<sub>2</sub> = D,　　K = ${ov('g<sub>1</sub>')} = ${ov('D')}</strong></div>
        <div class="diagram-box">${D.jkToD()}<div class="diagram-caption">JK-FF による D-FF の構成</div></div>

        <h4>[5.6] D-FF を用いた T-FF の設計</h4>
        <p>T-FF の特性方程式 <span class="formula">Q<sup>+</sup> = ${ov('T')}Q + T${ov('Q')}</span> より <strong>g<sub>1</sub> = ${ov('T')}, g<sub>2</sub> = T</strong>。D-FF の入力方程式に代入：</p>
        <div class="formula-block">
          <strong>一般形：</strong> D = ${ov('T')}Q + T${ov('Q')} = T ⊕ Q<br>
          <strong>T = Cp = 1 とした実用接続：</strong> D = 0·Q + 1·${ov('Q')} = <strong>${ov('Q')}</strong>
        </div>
        <div class="diagram-box">${D.dToT()}<div class="diagram-caption">D-FF による T-FF の構成（一般形と T=1 固定型）</div></div>
      `
    },

    /* ==================== 第7回 ==================== */
    {
      id: 'asg-7-1',
      lecture: 7,
      lectureLabel: '第7回 FFの時間定数・非同期式カウンタ',
      num: '課題 7-1',
      source: '第7回演習課題（講義資料：非同期式7進カウンタ）',
      unitLink: '#unit-6',
      unitLabel: '第7回 非同期式カウンタ',
      title: '非同期式7進カウンタのタイミングチャート（J₀ と Cp₁ の作図）',
      question: `
        <p>非同期式7進カウンタ（<span class="formula">J<sub>0</sub> = ${ov('Q<sub>1</sub>Q<sub>2</sub>')}</span>、<span class="formula">Cp<sub>1</sub> = Q<sub>0</sub> + Q<sub>1</sub>Q<sub>2</sub>Cp</span>）のタイミングチャートに <strong>J<sub>0</sub></strong> と <strong>Cp<sub>1</sub></strong> を書き加えなさい。</p>
        <p style="font-size:13px;font-weight:700;color:var(--accent);margin:8px 0 4px;">【問題に与えられた状態遷移表（カウント 0〜6 → 7で 000 へ戻る）】</p>
        <div class="table-wrap"><table class="logic-table">
          <thead><tr><th>カウント</th><th>Q<sub>2</sub><sup>+</sup></th><th>Q<sub>1</sub><sup>+</sup></th><th>Q<sub>0</sub><sup>+</sup></th><th>備考</th></tr></thead>
          <tbody>
            <tr><td>0</td><td>0</td><td>0</td><td>0</td><td></td></tr>
            <tr><td>1</td><td>0</td><td>0</td><td>1</td><td></td></tr>
            <tr><td>2</td><td>0</td><td>1</td><td>0</td><td></td></tr>
            <tr><td>3</td><td>0</td><td>1</td><td>1</td><td></td></tr>
            <tr><td>4</td><td>1</td><td>0</td><td>0</td><td></td></tr>
            <tr><td>5</td><td>1</td><td>0</td><td>1</td><td></td></tr>
            <tr><td><strong>6</strong></td><td class="hi-1"><strong>1</strong></td><td class="hi-1"><strong>1</strong></td><td>0</td><td>Q<sub>2</sub>=1 かつ Q<sub>1</sub>=1</td></tr>
            <tr><td><strong>7 (→0)</strong></td><td>1→0</td><td>1→0</td><td>0保持</td><td>J<sub>0</sub>=0 で Q<sub>0</sub> 反転禁止、Cp<sub>1</sub> に Cp 追加</td></tr>
          </tbody>
        </table></div>
      `,
      hint: `<p>カウント 6（Q<sub>2</sub>=1, Q<sub>1</sub>=1, Q<sub>0</sub>=0）の期間だけ <span class="formula">J<sub>0</sub> = 0</span> になり、7発目の Cp 立下りで Q<sub>0</sub> が反転しません。同時にカウント 6 で Cp が立ち上がり→立ち下がるとき、<span class="formula">Cp<sub>1</sub></span> にパルスが現れて Q<sub>1</sub>, Q<sub>2</sub> が 1→0 にリセットされます。</p>`,
      answer: `
        <h4>1. 非同期式7進カウンタの回路図と状態遷移（講義資料 3/4・4/4）</h4>
        <div class="diagram-box">${D.assignment71Circuit()}<div class="diagram-caption">非同期式7進カウンタの完全回路図（J₀ = (Q₁Q₂)̄, Cp₁ = Q₀ + Q₁Q₂Cp）</div></div>
        <h4>2. 作図のポイント（カウント6 → 0 のリセット動作）</h4>
        <ul>
          <li><strong>J<sub>0</sub>（赤線）</strong>：<span class="formula">J<sub>0</sub> = ${ov('Q<sub>1</sub>Q<sub>2</sub>')}</span> なので、普段（0〜5）は <strong>1</strong>（トグル動作）、カウント 6（Q<sub>2</sub>=1, Q<sub>1</sub>=1, Q<sub>0</sub>=0）の区間だけ <strong>0</strong> になる。そのため次の Cp 立下りで J<sub>0</sub>=0, K<sub>0</sub>=1（リセット動作）となり <strong>Q<sub>0</sub> は 0 のまま反転しない</strong>。</li>
          <li><strong>Cp<sub>1</sub>（緑線）</strong>：<span class="formula">Cp<sub>1</sub> = Q<sub>0</sub> + Q<sub>1</sub>Q<sub>2</sub>Cp</span> なので、普段は <strong>Q<sub>0</sub> と同じ波形</strong>だが、カウント 6（Q<sub>1</sub>=Q<sub>2</sub>=1）の区間だけ <strong>Cp と同じパルスが1発追加</strong>される。その立下りで FF1（Q<sub>1</sub>: 1→0）が反転し、Q<sub>1</sub> の立下りを受けて FF2（Q<sub>2</sub>: 1→0）も反転するため、<strong>110(6) → 000(0)</strong> へ戻る！</li>
        </ul>
        <h4>3. タイミングチャート（J<sub>0</sub> と Cp<sub>1</sub> を記入済）</h4>
        <div class="diagram-box">${D.assignment71Timing()}<div class="diagram-caption">非同期式7進カウンタのタイミングチャート（カウント0〜6→0→1、J₀ と Cp₁ を記入済）</div></div>
      `
    },
    {
      id: 'asg-7-2',
      lecture: 7,
      lectureLabel: '第7回 FFの時間定数・非同期式カウンタ',
      num: '課題 7-2',
      source: '教科書 p.126（第3版 p.116）演習問題 5.10',
      unitLink: '#unit-6',
      unitLabel: '第7回 任意進数カウンタ',
      title: '非同期式5進カウンタの設計（演習問題 5.10）',
      question: `<p>非同期式 5 進カウンタを JK-FF で設計せよ。</p>`,
      hint: `<p>5進（0〜4：000〜100）には <span class="formula">2<sup>2</sup> &lt; 5 ≦ 2<sup>3</sup></span> より <strong>JK-FF が 3 個</strong>必要です。5（101 = Q<sub>2</sub>Q<sub>1</sub>Q<sub>0</sub>）を検出して非同期リセット ${ov('R')} を掛ける設計（または J=K 制御）を行います。</p>`,
      answer: `
        <h4>1. 必要なFF数と状態遷移表</h4>
        <p><span class="formula">2<sup>2</sup> = 4 &lt; 5 ≦ 8 = 2<sup>3</sup></span> より、負エッジトリガ型 JK-FF（<span class="formula">J<sub>i</sub>=K<sub>i</sub>=1</span> でトグル動作、非同期リセット ${ov('R')} 付き）を <strong>3個</strong> 用いる。</p>
        <div class="table-wrap"><table class="logic-table">
          <thead><tr><th>カウント</th><th>Q<sub>2</sub></th><th>Q<sub>1</sub></th><th>Q<sub>0</sub></th><th class="col-sep">${ov('R')} = ${ov('Q<sub>2</sub>·Q<sub>0</sub>')}</th><th>動作</th></tr></thead>
          <tbody>
            <tr><td>0</td><td>0</td><td>0</td><td>0</td><td class="col-sep">1</td><td>通常カウント</td></tr>
            <tr><td>1</td><td>0</td><td>0</td><td>1</td><td class="col-sep">1</td><td>通常カウント</td></tr>
            <tr><td>2</td><td>0</td><td>1</td><td>0</td><td class="col-sep">1</td><td>通常カウント</td></tr>
            <tr><td>3</td><td>0</td><td>1</td><td>1</td><td class="col-sep">1</td><td>通常カウント</td></tr>
            <tr><td>4</td><td>1</td><td>0</td><td>0</td><td class="col-sep">1</td><td>通常カウント</td></tr>
            <tr><td><strong>5 (瞬間)</strong></td><td class="hi-1"><strong>1</strong></td><td>0</td><td class="hi-1"><strong>1</strong></td><td class="col-sep hi-1"><strong>0</strong></td><td><strong>即座に全FFを 000 へリセット！</strong></td></tr>
          </tbody>
        </table></div>
        <h4>2. リセット論理と回路図</h4>
        <div class="formula-block">
          0〜4 の間で Q<sub>2</sub> と Q<sub>0</sub> が同時に 1 になることはないため、最小限の検出論理は：<br>
          <strong>${ov('R')} = ${ov('Q<sub>2</sub> · Q<sub>0</sub>')}</strong>（Q<sub>2</sub> と Q<sub>0</sub> の2入力NANDを全FFの ${ov('R')} へ接続）
        </div>
        <div class="diagram-box">${D.asyncMod5()}<div class="diagram-caption">非同期式5進カウンタの完全回路図（Q₂·Q₀ の2入力NANDリセット方式）</div></div>
      `
    }
  ];
})();
