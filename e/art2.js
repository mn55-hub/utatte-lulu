// ひらがな動画用のイラスト（viewBox 0 0 200 200）とうごくルルちゃん
// 口なしの顔（eyes＝目だけ、ほっぺも消す）。2026-11-27 あひる・きつねに使う
function FNM(x, y, s, eyesOnly) { let f = F(x, y, s).replace(/<path d="M-5 5[^>]*\/>/, ''); if (eyesOnly) f = f.replace(/<ellipse class="n" cx="-?24"[^>]*\/>/g, ''); return f; }
// 離れめの目とほっぺ（口なし）。x,y＝まんなか、g＝まんなかから目までのはば。口は鼻の下に別にかく（2026-11-27）
function FW2(x, y, g, s) {
  s = s || 1; const c = '#4a2c2a', e = dx => `<g transform="translate(${x + dx} ${y}) scale(${s})"><ellipse class="n" cx="0" cy="0" rx="4.4" ry="5.8" fill="${c}"/><circle class="n" cx="1.4" cy="-2.2" r="1.7" fill="#fff"/></g>`;
  const k = dx => `<ellipse class="n" cx="${x + dx}" cy="${y + 9 * s}" rx="${7 * s}" ry="${4 * s}" fill="#ff8fab" opacity=".75"/>`;
  return e(-g) + e(g) + k(-g - 10 * s) + k(g + 10 * s);
}
var ART2 = {
  ahiru: () => `<path d="M20 170 Q60 160 100 170 T180 170" fill="none" style="stroke:#74c0fc;stroke-width:8"/>
<path d="M150 120 Q185 95 178 135 Q170 170 110 168 Q45 170 42 128 Q40 100 70 98 L110 100 Q130 118 150 120Z" fill="#ffe066"/>
<path d="M88 122 Q110 112 128 128 Q110 146 88 122Z" fill="#ffd43b"/>
<circle cx="80" cy="70" r="40" fill="#ffe066"/>${FNM(70, 65, .75)}
<path d="M30 76 Q38 64 52 70 Q50 84 34 86 Q24 84 30 76Z" fill="#ff922b"/>${shine(66, 48)}`,
  ichigo: () => `<path d="M100 182 Q36 150 38 92 Q42 62 100 66 Q158 62 162 92 Q164 150 100 182Z" fill="#ff5c6c"/>
<path d="M100 72 L76 50 L92 60 L100 34 L108 60 L124 50 Z" fill="#51cf66"/>
${dots([[66, 100, 3.5], [134, 100, 3.5], [60, 132, 3.5], [140, 132, 3.5], [84, 160, 3.5], [116, 160, 3.5], [100, 88, 3.5]], '#ffe066')}
${F(100, 122, 1)}${shine(66, 82)}`,
  usagi: () => `<ellipse cx="74" cy="58" rx="20" ry="48" fill="#fff" transform="rotate(-10 74 58)"/><ellipse cx="126" cy="58" rx="20" ry="48" fill="#fff" transform="rotate(10 126 58)"/>
<ellipse class="n" cx="74" cy="60" rx="9" ry="34" fill="#ffc9d6" transform="rotate(-10 74 60)"/><ellipse class="n" cx="126" cy="60" rx="9" ry="34" fill="#ffc9d6" transform="rotate(10 126 60)"/>
<ellipse cx="100" cy="134" rx="66" ry="56" fill="#fff"/>${FW2(100, 132, 25, 1.1)}<ellipse class="n" cx="100" cy="146" rx="6.5" ry="4.5" fill="#ff8fab"/><path d="M100 150 V154 M93 154 Q96.5 159 100 154 Q103.5 159 107 154" fill="none" style="stroke-width:2.8"/>`,
  enpitsu: () => `<g transform="rotate(-40 100 100)"><rect x="34" y="78" width="104" height="44" fill="#ffd43b"/>
<path d="M138 78 L180 100 L138 122Z" fill="#f8d9a8"/><path class="n" d="M166 93 L180 100 L166 107Z" fill="#5d3a2e"/>
<rect x="24" y="78" width="16" height="44" fill="#dee2e6"/><rect x="4" y="78" width="22" height="44" rx="8" fill="#ff8fab"/>
<path d="M40 92 H138 M40 108 H138" fill="none" style="stroke-width:3;opacity:.4"/></g>${F(96, 104, .8)}`,
  onigiri: () => `<path d="M100 24 Q116 24 166 122 Q184 170 140 172 L60 172 Q16 170 34 122 Q84 24 100 24Z" fill="#fff"/>
<rect x="66" y="124" width="68" height="50" rx="6" fill="#2f3e46"/>${F(100, 98, 1)}${dots([[78, 58, 3], [124, 66, 3], [92, 40, 3]], '#e9ecef')}`,
  kame: () => `<ellipse cx="62" cy="152" rx="14" ry="10" fill="#b2f2bb"/><ellipse cx="126" cy="152" rx="14" ry="10" fill="#b2f2bb"/>
<path d="M26 140 Q16 146 20 134" fill="#b2f2bb"/>
<circle cx="164" cy="112" r="26" fill="#b2f2bb"/>${F(168, 110, .6)}
<path d="M30 146 Q30 64 96 64 Q160 64 160 146Z" fill="#51cf66"/>
<path d="M96 84 L120 98 L120 122 L96 136 L72 122 L72 98Z M96 84 V68 M120 98 L146 90 M72 98 L46 90 M120 122 L148 140 M72 122 L44 140 M96 136 V146" fill="none" style="stroke-width:4"/>
<rect x="24" y="138" width="142" height="14" rx="7" fill="#40c057"/>`,
  kitsune: () => `<path d="M40 74 L56 22 L88 62 Q100 58 112 62 L144 22 L160 74 Q168 136 100 172 Q32 136 40 74Z" fill="#ff922b"/>
<path class="n" d="M58 40 L68 62 L54 66Z M142 40 L132 62 L146 66Z" fill="#fff4e6"/>
${FNM(100, 108, 1, true)}
<ellipse class="n" cx="100" cy="146" rx="7" ry="5" fill="#5d3a2e"/><path d="M86 142 L54 134 M86 150 L54 154 M114 142 L146 134 M114 150 L146 154" fill="none" style="stroke-width:3"/>`,
  kutsu: () => `<path d="M26 150 Q24 92 58 88 L96 88 Q108 116 140 118 Q178 122 178 150 Z" fill="#ff6b81"/>
<rect x="22" y="148" width="160" height="18" rx="9" fill="#fff"/>
<path d="M58 88 Q76 112 100 104" fill="none" style="stroke-width:5"/><circle cx="102" cy="104" r="7" fill="#ffd43b"/>${F(70, 128, .8)}`,
  kendama: () => `<path d="M100 98 Q150 120 128 170" fill="none" style="stroke:#868e96;stroke-width:3"/>
<rect x="90" y="104" width="20" height="78" rx="6" fill="#e0b07a"/>
<path d="M54 104 Q54 138 100 138 Q146 138 146 104Z" fill="#f4c88a"/><rect x="50" y="98" width="100" height="12" rx="6" fill="#e0b07a"/>
<circle cx="100" cy="54" r="40" fill="#ff5c6c"/>${F(100, 58, .9)}${shine(80, 34)}`,
  koala: () => `<circle cx="46" cy="74" r="32" fill="#ced4da"/><circle cx="154" cy="74" r="32" fill="#ced4da"/>
<circle class="n" cx="48" cy="76" r="17" fill="#f8f9fa"/><circle class="n" cx="152" cy="76" r="17" fill="#f8f9fa"/>
<circle cx="100" cy="114" r="62" fill="#ced4da"/>${F(100, 100, 1.25)}
<ellipse cx="100" cy="126" rx="16" ry="21" fill="#495057"/>`
,
  // ===== ② さ〜と =====
  sakana: () => `<path d="M150 100 L190 62 Q182 100 190 138Z" fill="#4dabf7"/>
<path d="M84 66 Q100 34 128 64Z" fill="#4dabf7"/>
<path d="M16 100 Q56 46 126 60 Q160 70 162 100 Q160 130 126 140 Q56 154 16 100Z" fill="#74c0fc"/>
<path class="n" d="M112 70 Q126 100 112 130" fill="none" style="stroke:#d0ebff;stroke-width:6"/>
${F(66, 98, .9)}${shine(48, 78)}`,
  shika: () => `<path d="M72 64 L60 30 L42 22 M60 30 L68 10 M128 64 L140 30 L158 22 M140 30 L132 10" fill="none" style="stroke:#a0603a;stroke-width:9"/>
<ellipse cx="44" cy="82" rx="26" ry="13" fill="#e8a46a" transform="rotate(-25 44 82)"/><ellipse cx="156" cy="82" rx="26" ry="13" fill="#e8a46a" transform="rotate(25 156 82)"/>
<path d="M58 76 Q100 50 142 76 Q156 132 120 168 Q100 182 80 168 Q44 132 58 76Z" fill="#e8a46a"/>
<ellipse class="n" cx="100" cy="150" rx="26" ry="20" fill="#fff4e6"/>${FW2(100, 116, 25, 1.05)}<ellipse class="n" cx="100" cy="144" rx="8" ry="5.5" fill="#5d3a2e"/><path d="M100 149.5 V154 M93 154 Q96.5 159 100 154 Q103.5 159 107 154" fill="none" style="stroke-width:2.8"/>
${dots([[78, 80, 5], [122, 80, 5], [100, 70, 5]], '#fff4e6')}`,
  suika: () => `<path d="M12 78 L188 78 Q188 180 100 180 Q12 180 12 78Z" fill="#40c057"/>
<path class="n" d="M26 78 L174 78 Q174 166 100 166 Q26 166 26 78Z" fill="#f1f3f5"/>
<path d="M34 78 L166 78 Q166 158 100 158 Q34 158 34 78Z" fill="#ff6b6b"/>
${dots([[54, 92, 4], [146, 92, 4], [66, 128, 4], [134, 128, 4], [100, 146, 4]], '#3d2b26')}${F(100, 106, 1)}`,
  semi: () => `<path d="M100 72 Q36 76 26 150 Q58 164 96 112Z" fill="#e7f5ff"/>
<path d="M100 72 Q164 76 174 150 Q142 164 104 112Z" fill="#e7f5ff"/>
<ellipse cx="100" cy="124" rx="28" ry="56" fill="#8d6e63"/>
<path class="n" d="M80 132 H120 M80 150 H120 M86 166 H114" fill="none" style="stroke:#6d4c41;stroke-width:4"/>
<ellipse cx="100" cy="74" rx="40" ry="28" fill="#a1887f"/>${F(100, 76, .9)}`,
  sora: () => `<circle cx="100" cy="100" r="86" fill="#a5d8ff"/>
<path d="M138 18 V30 M170 32 L162 40 M184 62 H172 M106 32 L114 40" fill="none" style="stroke:#fab005;stroke-width:5;stroke-linecap:round"/>
<circle cx="138" cy="62" r="22" fill="#ffd43b"/>
<g transform="translate(88 132) scale(.62) translate(-100 -116)"><path d="M40 134 Q36 104 64 104 Q70 78 98 84 Q122 70 134 98 Q164 96 160 124 Q164 148 138 148 L62 148 Q38 150 40 134Z" fill="#fff" style="stroke-width:8"/>${F(100, 122, 1.3)}</g>`,
  taiko: () => `<path d="M30 70 L36 150 Q36 174 100 174 Q164 174 164 150 L170 70Z" fill="#ff5c6c"/>
<ellipse cx="100" cy="70" rx="70" ry="22" fill="#fff4e6"/>
<path d="M112 66 L166 14 M132 70 L190 30" fill="none" style="stroke:#e0b07a;stroke-width:9"/><circle cx="112" cy="66" r="7" fill="#e0b07a"/><circle cx="132" cy="70" r="7" fill="#e0b07a"/>
${dots([[46, 100, 5], [154, 100, 5], [50, 148, 5], [150, 148, 5]], '#ffd43b')}${F(100, 120, 1)}`,
  chikuwa: () => `<g transform="rotate(-15 100 100)">
<path class="n" d="M30 68 H164 Q176 100 164 132 H30 Q18 100 30 68Z" fill="#fbe7c0"/>
<path class="n" d="M30 68 H164 Q171 82 172 96 Q100 108 23 96 Q24 80 30 68Z" fill="#e08a3c"/>
<path class="n" d="M42 76 Q58 70 74 78 Q58 88 42 76Z M90 74 Q110 68 128 78 Q108 88 90 74Z M138 76 Q152 70 162 80 Q150 88 138 76Z" fill="#b8642a" opacity=".75"/>
<path d="M30 68 H164 Q176 100 164 132 H30 Q18 100 30 68Z" fill="none"/>
<ellipse cx="166" cy="100" rx="14" ry="32" fill="#fbe7c0"/><ellipse cx="166" cy="100" rx="6" ry="16" fill="#a0603a"/>
${F(94, 114, 1)}</g>`,
  tsumiki: () => `<rect x="22" y="116" width="74" height="66" fill="#4dabf7"/><rect x="104" y="116" width="74" height="66" fill="#ffd43b"/>
<rect x="58" y="58" width="84" height="60" fill="#ff8fab"/><path d="M62 58 L100 16 L138 58Z" fill="#69db7c"/>${F(100, 88, .9)}`,
  tegami: () => `<rect x="20" y="50" width="160" height="112" rx="10" fill="#fff"/>
<path d="M24 56 L100 114 L176 56" fill="none"/>
<path d="M100 130 Q82 112 90 104 Q98 98 100 108 Q102 98 110 104 Q118 112 100 130Z" fill="#ff5c93"/>${F(100, 146, .8)}`,
  tokei: () => `<path d="M62 160 L46 184 M138 160 L154 184" fill="none" style="stroke-width:9"/>
<circle cx="50" cy="40" r="20" fill="#ffd43b"/><circle cx="150" cy="40" r="20" fill="#ffd43b"/>
<circle cx="100" cy="104" r="70" fill="#ff8787"/><circle cx="100" cy="104" r="56" fill="#fff"/>
<path d="M100 56 V64 M100 144 V152 M52 104 H60 M140 104 H148" fill="none" style="stroke-width:5"/>
<path d="M100 98 V72 M100 98 L120 88" fill="none" style="stroke-width:6"/>${F(100, 122, .9)}`,
  // ===== ③ な〜ほ =====
  nasu: () => `<path d="M84 52 Q140 40 160 92 Q178 150 128 176 Q76 196 50 150 Q34 118 62 92 Q74 74 84 52Z" fill="#7048e8"/>
<path d="M70 58 Q86 34 112 50 Q98 46 96 60 Q84 54 70 58Z" fill="#51cf66"/><path d="M92 46 Q96 26 108 18" fill="none" style="stroke:#51cf66;stroke-width:9"/>
${F(108, 128, 1, '#fff')}${shine(132, 84)}`,
  ninjin: () => `<path d="M88 44 Q74 14 60 18 Q76 30 84 46Z M100 42 Q100 8 112 8 Q110 30 106 44Z M112 46 Q130 18 146 22 Q130 34 118 50Z" fill="#51cf66"/>
<path d="M62 52 Q100 34 140 52 Q136 96 110 168 Q100 190 90 168 Q66 96 62 52Z" fill="#ff922b"/>
<path d="M76 80 H90 M112 104 H124 M86 128 H98" fill="none" style="stroke:#e8590c;stroke-width:5;stroke-linecap:round"/>${F(100, 76, .9)}`,
  nuigurumi: () => `<circle cx="56" cy="48" r="22" fill="#d9a066"/><circle cx="144" cy="48" r="22" fill="#d9a066"/>
<circle class="n" cx="56" cy="48" r="11" fill="#f5d0a9"/><circle class="n" cx="144" cy="48" r="11" fill="#f5d0a9"/>
<ellipse cx="100" cy="150" rx="52" ry="40" fill="#d9a066"/><ellipse class="n" cx="100" cy="156" rx="28" ry="24" fill="#f5d0a9"/>
<circle cx="100" cy="86" r="52" fill="#d9a066"/><ellipse class="n" cx="100" cy="104" rx="21" ry="15" fill="#f5d0a9"/><ellipse class="n" cx="100" cy="98" rx="6.5" ry="4.5" fill="#5d3a2e"/>
<path d="M80 136 L100 146 L120 136 L120 156 L100 146 L80 156Z" fill="#ff6b9d"/>${FW2(100, 84, 21, .95)}<path d="M100 103 V107 M93 107 Q96.5 112 100 107 Q103.5 112 107 107" fill="none" style="stroke-width:2.8"/>`,
  // ねこは、ユーザーがかいた ちゃちゃまる の絵（九九の猫の絵）にした（2026-11-27）
  neko: () => `<image href="e/cha_sit.png" x="0" y="0" width="200" height="200" preserveAspectRatio="xMidYMid meet"/>`,
  nori: () => `<rect x="36" y="36" width="128" height="128" rx="8" fill="#2b3a2e" transform="rotate(-6 100 100)"/>
<path class="n" d="M52 70 L150 60 M54 100 L152 90 M56 130 L154 120" fill="none" style="stroke:#40524a;stroke-width:4"/>${F(100, 104, 1.1, '#fff')}${shine(138, 58)}`,
  hana: () => `<path d="M100 120 Q104 160 96 192" fill="none" style="stroke:#40c057;stroke-width:9"/>
<path d="M100 168 Q130 140 150 158 Q128 178 100 168Z" fill="#69db7c"/>
${[0, 72, 144, 216, 288].map(a => `<ellipse cx="100" cy="46" rx="26" ry="34" fill="#ff8fab" transform="rotate(${a} 100 86)"/>`).join('')}
<circle cx="100" cy="86" r="30" fill="#ffd43b"/>${F(100, 88, .9)}`,
  hiyoko: () => `<path d="M88 34 Q92 18 100 30 Q106 16 112 32" fill="none" style="stroke-width:5"/>
<ellipse cx="100" cy="112" rx="66" ry="64" fill="#ffe066"/>
<path d="M152 112 Q178 122 168 146 Q154 152 148 136Z" fill="#ffd43b"/>
<path d="M92 112 L108 112 L100 124Z" fill="#ff922b"/>
<path d="M78 174 V188 M122 174 V188" fill="none" style="stroke:#ff922b;stroke-width:7"/>${F(100, 98, 1.1)}`,
  fune: () => `<path d="M30 168 Q60 158 100 168 T170 168" fill="none" style="stroke:#74c0fc;stroke-width:8"/>
<path d="M104 24 V122" fill="none" style="stroke-width:6"/><path d="M108 30 L160 108 L108 108Z" fill="#fff"/><path d="M100 46 L58 108 L100 108Z" fill="#ffd43b"/>
<path d="M24 118 L176 118 L150 158 L50 158Z" fill="#ff6b6b"/>${F(100, 138, 1, '#fff')}`,
  hebi: () => `<path d="M30 160 Q30 120 80 124 Q130 128 130 96 Q130 64 92 64" fill="none" style="stroke:#5d3a2e;stroke-width:34"/>
<path d="M30 160 Q30 120 80 124 Q130 128 130 96 Q130 64 92 64" fill="none" style="stroke:#69db7c;stroke-width:24"/>
<ellipse cx="80" cy="60" rx="36" ry="28" fill="#69db7c"/><path d="M46 66 L28 70 L22 64 M28 70 L22 76" fill="none" style="stroke:#ff6b6b;stroke-width:4"/>
${dots([[48, 140, 4], [96, 125, 4], [128, 104, 4]], '#ffd43b')}${FNM(70, 52, .8)}<path d="M47 64 Q57 73 68 67" fill="none" style="stroke-width:3"/>`,
  hoshi: () => `<path d="${star(100, 104, 86, 40)}" fill="#ffd43b"/>${F(100, 110, 1.2)}${shine(150, 50)}`
};

// えんぴつ（先が 0,0。右上にのびる）
function pencil(s, col) {
  col = col || '#ffd43b';
  return `<g transform="scale(${s}) rotate(-38)">
<path d="M0 0 L40 -16 L40 16Z" fill="#f8d9a8"/><path class="n" d="M0 0 L13 -5.2 L13 5.2Z" fill="#5d3a2e"/>
<rect x="40" y="-16" width="140" height="32" fill="${col}"/><path d="M40 -5 H180 M40 5 H180" fill="none" style="stroke-width:3;opacity:.35"/>
<rect x="180" y="-16" width="18" height="32" fill="#dee2e6"/><rect x="196" y="-16" width="28" height="32" rx="10" fill="#ff8fab"/></g>`;
}
// ゆび（指先が 0,0）
function finger(s) {
  return `<g transform="scale(${s}) rotate(-20)"><path d="M-14 4 Q-16 -30 0 -32 Q16 -30 14 4 L18 90 Q0 104 -26 90Z" fill="#ffe6d5"/>
<path d="M-7 -20 Q0 -26 7 -20" fill="none" style="stroke-width:3"/></g>`;
}

// うごくルルちゃん（viewBox 0 0 400 660）
// o: mouth 0〜1（口のあき）, blink 0〜1, tilt（頭のかたむき・度）, sway（かみのゆれ・度）,
//    armL / armR: [うでの角度（下から外へ・度）, まがり], pen: 'R' でみぎ手にえんぴつ, happy: にっこり目
function lulu2(o) {
  o = o || {};
  const SK = '#ffe6d5', HR = '#a0603a';
  const tilt = o.tilt || 0, sway = o.sway || 0, m = o.mouth || 0, bl = o.blink || 0;
  const armPath = (sx, sy, a, bend, side) => {
    const len = 108 + 40 * Math.min(1, Math.max(0, (a - 30) / 90)), r = a * Math.PI / 180, hx = sx + side * Math.sin(r) * len, hy = sy + Math.cos(r) * len;
    const mx = (sx + hx) / 2, my = (sy + hy) / 2, nx = -(hy - sy) / len, ny = (hx - sx) / len;
    const cx = mx + nx * bend * side, cy = my + ny * bend * side;
    return { d: `M${sx} ${sy} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${hx.toFixed(1)} ${hy.toFixed(1)}`, hx, hy };
  };
  const drawArm = (A) => `<path d="${A.d}" fill="none" style="stroke:${INK};stroke-width:36;stroke-linecap:round"/><path d="${A.d}" fill="none" style="stroke:${SK};stroke-width:24;stroke-linecap:round"/><circle cx="${A.hx.toFixed(1)}" cy="${A.hy.toFixed(1)}" r="20" fill="${SK}"/>`;
  const aL = o.armL || [12, 10], aR = o.armR || [12, -10];
  // うでのつけ根は肩（ワンピースのはし近く）。ふくらんだ袖でつけ根をかくす
  const AL = armPath(150, 356, aL[0], aL[1], -1), AR = armPath(250, 356, aR[0], aR[1], 1);
  const sleeve = (x, side) => `<path d="M${x - 30} ${364} Q${x - 32} ${330} ${x} ${332} Q${x + 32} ${330} ${x + 30} ${364} Q${x} ${378} ${x - 30} ${364}Z" fill="#ff9ec4"/><path class="n" d="M${x - 14 * side} 342 Q${x} 338 ${x + 12 * side} 344" fill="none" style="stroke:#fff;stroke-width:5;opacity:.6"/>`;
  const SL = sleeve(150, -1), SR = sleeve(250, 1);
  const pen = o.pen === 'R' ? `<g transform="translate(${(AR.hx - 6).toFixed(1)} ${(AR.hy + 16).toFixed(1)})">${pencil(.62, '#ffd43b')}</g>` : '';
  const tail = (sw) => `<g transform="rotate(${sw} 120 200)"><path d="M100 170 Q16 220 40 350 Q52 420 26 476 Q98 448 104 360 Q112 282 128 224Z" fill="${HR}"/></g>`;
  const bow = (x, y) => `<path d="M${x} ${y} L${x - 42} ${y - 30} L${x - 46} ${y + 26}Z M${x} ${y} L${x + 42} ${y - 30} L${x + 46} ${y + 26}Z" fill="#ff6b9d"/><circle cx="${x}" cy="${y}" r="13" fill="#ff4d88"/>`;
  const eyes = o.happy
    ? `<path d="M134 240 Q155 214 176 240 M224 240 Q245 214 266 240" fill="none" style="stroke:#4a2c2a;stroke-width:8"/>`
    : `<g transform="translate(0 238) scale(1 ${(1 - .92 * bl).toFixed(3)}) translate(0 -238)">
<ellipse class="n" cx="155" cy="236" rx="21" ry="28" fill="#4a2c2a"/><ellipse class="n" cx="245" cy="236" rx="21" ry="28" fill="#4a2c2a"/>
<ellipse class="n" cx="155" cy="248" rx="13" ry="10" fill="#8a5a44"/><ellipse class="n" cx="245" cy="248" rx="13" ry="10" fill="#8a5a44"/>
<circle class="n" cx="148" cy="225" r="8" fill="#fff"/><circle class="n" cx="238" cy="225" r="8" fill="#fff"/><circle class="n" cx="162" cy="248" r="3.5" fill="#fff"/><circle class="n" cx="252" cy="248" r="3.5" fill="#fff"/></g>
<path d="M132 216 L124 208 M268 216 L276 208" fill="none" style="stroke-width:5"/>`;
  const mouth = m < .08
    ? `<path d="M184 280 Q200 296 216 280" fill="none" style="stroke:#4a2c2a;stroke-width:6"/>`
    : `<ellipse cx="200" cy="${284 + m * 4}" rx="${14 + m * 4}" ry="${5 + m * 14}" fill="#c2255c" style="stroke:#4a2c2a;stroke-width:5"/><ellipse class="n" cx="200" cy="${290 + m * 10}" rx="${8 + m * 2}" ry="${2 + m * 5}" fill="#ff8fab"/>`;
  const head = `<circle cx="200" cy="210" r="126" fill="${SK}"/>
<path d="M74 220 Q64 80 200 76 Q336 80 326 220 Q306 158 264 150 Q256 186 218 176 Q206 146 176 150 Q160 182 120 170 Q96 182 74 220Z" fill="${HR}"/>
<path class="n" d="M130 110 Q170 92 210 98" fill="none" style="stroke:#c98a5e;stroke-width:9;stroke-linecap:round"/>
${bow(96, 150)}${bow(304, 150)}${eyes}
<ellipse class="n" cx="120" cy="278" rx="20" ry="11" fill="#ff8fab" opacity=".7"/><ellipse class="n" cx="280" cy="278" rx="20" ry="11" fill="#ff8fab" opacity=".7"/>${mouth}`;
  const hg = (inner) => `<g transform="rotate(${tilt.toFixed(2)} 200 330)">${inner}</g>`;
  const armsLow = (AL.hy > 300 ? drawArm(AL) + SL : '') + (AR.hy > 300 ? drawArm(AR) + SR + pen : '');
  const armsUp = (AL.hy <= 300 ? drawArm(AL) + SL : '') + (AR.hy <= 300 ? drawArm(AR) + SR + pen : '');
  return hg(tail(sway) + `<g transform="translate(400 0) scale(-1 1)">${tail(-sway)}</g>`) + `
<path d="M180 318 L220 318 L220 340 L180 340Z" fill="${SK}"/>
<rect x="158" y="510" width="32" height="94" rx="16" fill="${SK}"/><rect x="210" y="510" width="32" height="94" rx="16" fill="${SK}"/>
<rect x="158" y="560" width="32" height="40" fill="#fff"/><rect x="210" y="560" width="32" height="40" fill="#fff"/>
<ellipse cx="170" cy="610" rx="32" ry="17" fill="#ff6b6b"/><ellipse cx="232" cy="610" rx="32" ry="17" fill="#ff6b6b"/>
<path d="M148 330 L252 330 L306 516 Q200 546 94 516Z" fill="#ff9ec4"/>
${dots([[130, 470, 8], [200, 490, 8], [270, 470, 8], [170, 420, 7], [235, 420, 7]], '#fff')}
<path d="M96 512 Q200 548 304 512 L308 526 Q200 562 92 526Z" fill="#fff"/>
<path d="M160 330 Q178 362 200 336 Q222 362 240 330Z" fill="#fff"/><circle cx="200" cy="380" r="7" fill="#ff4d88"/>
${armsLow}${hg(head)}${armsUp}`;
}
