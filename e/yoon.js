// ちっちゃいやゆよ表の絵（viewBox 0 0 200 200）。F・star・heart・dots・shine は ../カタカナ/art.js、ART2 は ../ひらがな③/art2.js、ART3 は ../てんてん表/art.js
function coin(x, y, r) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="#dee2e6"/><circle class="n" cx="${x}" cy="${y}" r="${r * .78}" fill="none" stroke="#adb5bd" stroke-width="${r * .08}"/>
<text x="${x}" y="${y + r * .26}" text-anchor="middle" font-size="${r * .72}" font-family="Zen Maru Gothic" font-weight="900" fill="#868e96">100</text>`;
}
function cat(n) { return `<image href="e/${n}.png" x="0" y="0" width="200" height="200" preserveAspectRatio="xMidYMid meet"/>`; }
// 離れめの目とほっぺ（x,y＝まんなか、g＝まんなかから目までのはば、s＝大きさ）
function FW(x, y, g, s) {
  s = s || 1; const c = '#4a2c2a', e = dx => `<g transform="translate(${x + dx} ${y}) scale(${s})"><ellipse class="n" cx="0" cy="0" rx="4.4" ry="5.8" fill="${c}"/><circle class="n" cx="1.4" cy="-2.2" r="1.7" fill="#fff"/></g>`;
  const k = dx => `<ellipse class="n" cx="${x + dx}" cy="${y + 9 * s}" rx="${7 * s}" ry="${4 * s}" fill="#ff8fab" opacity=".75"/>`;
  return e(-g) + e(g) + k(-g - 10 * s) + k(g + 10 * s);
}
var ART4 = {
  kyabetsu: () => `<circle cx="100" cy="106" r="76" fill="#b2f2bb"/>
<path d="M44 66 Q92 76 100 118 M156 66 Q108 76 100 118 M100 30 V118" fill="none" style="stroke-width:4"/>
<path d="M26 120 Q60 98 100 104 Q140 98 174 120 Q162 172 100 184 Q38 172 26 120Z" fill="#8ce99a"/>
<path class="n" d="M100 112 V180" fill="none" style="stroke:#d3f9d8;stroke-width:5"/>${F(100, 142, .95)}`,
  kyuuri: () => `<g transform="rotate(-32 100 100)"><rect x="176" y="92" width="14" height="16" rx="4" fill="#2f9e44"/>
<rect x="18" y="74" width="164" height="52" rx="26" fill="#51cf66"/>
${dots([[44, 86, 2.5], [70, 116, 2.5], [96, 84, 2.5], [126, 114, 2.5], [152, 88, 2.5]], '#2b8a3e')}
<circle cx="14" cy="100" r="9" fill="#ffe066"/></g>${F(100, 104, .85)}`,
  kyouryuu: () => `<path d="M150 124 Q196 128 194 96 Q184 142 146 152Z" fill="#8ce99a"/>
<rect x="82" y="146" width="20" height="36" rx="6" fill="#8ce99a"/><rect x="132" y="146" width="20" height="36" rx="6" fill="#8ce99a"/>
<path d="M90 96 L100 80 L110 94 L122 80 L130 96 L144 84 L148 102Z" fill="#ffa94d"/>
<ellipse cx="118" cy="132" rx="54" ry="36" fill="#8ce99a"/>
<path d="M66 128 Q46 80 54 52 L94 52 Q86 80 98 122Z" fill="#8ce99a"/>
<ellipse cx="72" cy="46" rx="30" ry="24" fill="#8ce99a"/>${F(70, 44, .6)}`,
  shabondama: () => `<path d="M24 186 L74 136" fill="none" style="stroke:#ffa94d;stroke-width:7"/><circle cx="82" cy="128" r="13" fill="none" style="stroke:#ffa94d;stroke-width:5"/>
<circle cx="126" cy="74" r="46" fill="#e7f5ff"/><path class="n" d="M94 52 A40 40 0 0 1 126 34" fill="none" style="stroke:#b197fc;stroke-width:5"/><path class="n" d="M150 108 A40 40 0 0 0 166 82" fill="none" style="stroke:#ffc9d6;stroke-width:5"/>
<circle cx="52" cy="56" r="22" fill="#e7f5ff"/><path class="n" d="M38 48 A16 16 0 0 1 52 40" fill="none" style="stroke:#b197fc;stroke-width:4"/>
<circle cx="164" cy="156" r="18" fill="#e7f5ff"/><path class="n" d="M154 150 A12 12 0 0 1 164 144" fill="none" style="stroke:#ffc9d6;stroke-width:4"/>
${F(126, 80, .85)}`,
  shuppatsu: () => `<path d="M8 180 H192" fill="none"/><path class="n" d="M14 186 H186" fill="none" style="stroke:#c98a5e;stroke-width:6;stroke-dasharray:6 8"/>
<path d="M2 96 H22 M6 120 H24 M2 144 H20" fill="none" style="stroke:#74c0fc;stroke-width:5"/>
<path d="M36 56 H156 Q190 56 190 100 V160 H36Z" fill="#ff8fab"/>
<rect x="48" y="70" width="30" height="28" rx="6" fill="#e7f5ff"/><rect x="90" y="70" width="30" height="28" rx="6" fill="#e7f5ff"/><path d="M134 70 H156 Q176 72 178 98 H134Z" fill="#e7f5ff"/>
<rect class="n" x="38" y="138" width="150" height="10" fill="#fff"/>
<circle cx="66" cy="164" r="13" fill="#5d6d7e"/><circle cx="160" cy="164" r="13" fill="#5d6d7e"/>${F(156, 122, .6)}`,
  shoubousha: () => `<rect x="16" y="88" width="172" height="62" rx="10" fill="#ff6b6b"/>
<path d="M132 88 V62 Q132 54 140 54 H170 Q182 54 186 70 L188 88Z" fill="#ff6b6b"/><rect x="142" y="62" width="32" height="20" rx="4" fill="#a5d8ff"/>
<rect x="150" y="42" width="16" height="12" rx="3" fill="#ffd43b"/>
<rect x="20" y="66" width="106" height="14" rx="3" fill="#dee2e6"/><path d="M38 66 V80 M58 66 V80 M78 66 V80 M98 66 V80" fill="none" style="stroke-width:3"/>
<rect class="n" x="18" y="128" width="168" height="8" fill="#fff"/>
<circle cx="56" cy="156" r="17" fill="#495057"/><circle class="n" cx="56" cy="156" r="6" fill="#dee2e6"/><circle cx="150" cy="156" r="17" fill="#495057"/><circle class="n" cx="150" cy="156" r="6" fill="#dee2e6"/>
${F(74, 108, .85)}`,
  chawan: () => `<path d="M118 34 L184 70 M130 24 L190 58" fill="none" style="stroke:#a0603a;stroke-width:7"/>
<path d="M20 86 H180 Q176 158 100 162 Q24 158 20 86Z" fill="#ffc9d6"/>
<ellipse cx="100" cy="86" rx="80" ry="15" fill="#fff"/>
<rect x="72" y="160" width="56" height="16" rx="5" fill="#ffa8c0"/>
${dots([[42, 112, 6], [158, 112, 6], [56, 140, 5], [144, 140, 5]], '#ff8fab')}${F(100, 122, 1)}`,
  tulip: () => `<path d="M100 112 V188" fill="none" style="stroke:#51cf66;stroke-width:9"/>
<path d="M100 170 Q58 160 48 116 Q88 124 100 160Z" fill="#69db7c"/><path d="M100 170 Q142 160 152 116 Q112 124 100 160Z" fill="#69db7c"/>
<path d="M54 50 L72 76 L86 40 L100 72 L114 40 L128 76 L146 50 Q154 124 100 126 Q46 124 54 50Z" fill="#ff6b6b"/>${F(100, 98, .85)}`,
  choucho: () => `<path d="M94 58 Q82 28 66 22 M106 58 Q118 28 134 22" fill="none" style="stroke-width:4"/><circle cx="66" cy="22" r="6" fill="#5d3a2e"/><circle cx="134" cy="22" r="6" fill="#5d3a2e"/>
<ellipse cx="62" cy="76" rx="42" ry="34" fill="#ffd43b" transform="rotate(-24 62 76)"/><ellipse cx="138" cy="76" rx="42" ry="34" fill="#ffd43b" transform="rotate(24 138 76)"/>
<ellipse cx="70" cy="136" rx="28" ry="26" fill="#ffa94d"/><ellipse cx="130" cy="136" rx="28" ry="26" fill="#ffa94d"/>
${dots([[52, 70, 9], [148, 70, 9], [66, 138, 6], [134, 138, 6]], '#fff')}
<ellipse cx="100" cy="108" rx="13" ry="52" fill="#8d5a3a"/>${F(100, 78, .45, '#fff')}`,
  hyaku: () => `${coin(100, 104, 74)}${shine(54, 50)}`,
  sanbyaku: () => `${coin(60, 132, 42)}${coin(140, 132, 42)}${coin(100, 64, 42)}`,
  roppyaku: () => `${[[42, 142], [100, 142], [158, 142], [42, 70], [100, 70], [158, 70]].map(p => coin(p[0], p[1], 30)).join('')}`,
  hyou: () => `<path d="M34 76 L40 30 L78 54Z M166 76 L160 30 L122 54Z" fill="#ffc94d"/><path class="n" d="M44 62 L46 42 L64 54Z M156 62 L154 42 L136 54Z" fill="#ffa8c0"/>
<ellipse cx="100" cy="112" rx="74" ry="64" fill="#ffc94d"/>
${[[46, 96], [154, 96], [62, 64], [138, 64], [100, 56], [80, 72], [120, 72], [42, 130], [158, 130], [60, 156], [140, 156]].map((p, i) => `<circle class="n" cx="${p[0]}" cy="${p[1]}" r="${i < 5 ? 8 : 6}" fill="#8d5a3a"/>`).join('')}
<ellipse cx="100" cy="138" rx="32" ry="22" fill="#fff9db"/><path d="M90 126 L110 126 L100 136Z" fill="#5d3a2e"/>
<path d="M66 136 L30 128 M66 144 L30 148 M134 136 L170 128 M134 144 L170 148" fill="none" style="stroke-width:3"/>${FW(100, 110, 26, 1.05)}<path d="M100 136 V143 M89 143 Q94.5 150 100 143 Q105.5 150 111 143" fill="none" style="stroke-width:3"/>`,
  music: () => `<path d="M76 150 V54 L160 32 V128" fill="none" style="stroke-width:7"/><path d="M76 54 L160 32 V54 L76 76Z" fill="#7048e8"/>
<ellipse cx="58" cy="152" rx="24" ry="18" fill="#b197fc" transform="rotate(-18 58 152)"/><ellipse cx="142" cy="130" rx="24" ry="18" fill="#b197fc" transform="rotate(-18 142 130)"/>
${F(58, 152, .5)}${F(142, 130, .5)}<path d="${star(30, 70, 12, 5)}" fill="#ffd43b"/><path d="${star(180, 170, 10, 4)}" fill="#ffd43b"/>`,
  oryaa: () => `<g transform="rotate(-20 70 150)"><path d="M26 182 Q24 128 52 124 L84 124 Q94 146 120 148 Q150 152 150 182 Z" fill="#ff6b81"/><path class="n" d="M30 168 H146" fill="none" style="stroke:#fff;stroke-width:6"/></g>
<path d="M120 112 L104 100 M128 98 L118 80 M114 128 L94 126" fill="none" style="stroke:#f03e3e;stroke-width:6"/>
<circle cx="148" cy="64" r="40" fill="#fff"/><path d="M148 48 L163 59 L157 76 L139 76 L133 59Z" fill="#495057"/>
<path d="M148 48 V26 M163 59 L184 52 M157 76 L170 96 M139 76 L126 96 M133 59 L112 52" fill="none" style="stroke-width:3"/>${F(148, 64, .5, '#fff')}`,
  ryukku: () => `<path d="M72 52 Q72 24 100 24 Q128 24 128 52" fill="none" style="stroke:#e8590c;stroke-width:9"/>
<rect x="42" y="44" width="116" height="138" rx="30" fill="#ff922b"/>
<path d="M42 94 Q42 44 100 44 Q158 44 158 94 Q100 110 42 94Z" fill="#ffa94d"/>
<rect x="90" y="94" width="20" height="16" rx="3" fill="#ffd43b"/>
<rect x="62" y="126" width="76" height="44" rx="12" fill="#ffc078"/>${F(100, 72, .75)}`,
  ryouri: () => `<rect x="132" y="92" width="64" height="18" rx="9" fill="#8d5a3a"/>
<circle cx="80" cy="100" r="70" fill="#495057"/><circle class="n" cx="80" cy="100" r="58" fill="#868e96"/>
<path d="M40 92 Q36 60 70 58 Q96 44 118 70 Q136 98 114 126 Q92 148 62 136 Q36 124 40 92Z" fill="#fff"/>
<circle cx="80" cy="96" r="22" fill="#ffd43b"/>${F(80, 96, .6)}`,
  gyaoo: () => `<path d="M60 74 L58 46 L80 62Z M92 60 L100 32 L112 58Z M124 62 L142 46 L140 74Z" fill="#ffa94d"/>
<path d="M54 130 L30 116 M146 130 L170 116" fill="none" style="stroke:#51cf66;stroke-width:10"/>
<path d="M44 186 Q36 86 100 62 Q164 86 156 186Z" fill="#69db7c"/>
<ellipse class="n" cx="84" cy="98" rx="5" ry="7" fill="#4a2c2a"/><ellipse class="n" cx="116" cy="98" rx="5" ry="7" fill="#4a2c2a"/>
<ellipse cx="100" cy="130" rx="24" ry="18" fill="#c92a2a"/><path class="n" d="M84 118 L90 128 L96 118Z M104 118 L110 128 L116 118Z" fill="#fff"/>
<path d="M28 76 L10 64 M172 76 L190 64 M22 100 L4 100 M178 100 L196 100" fill="none" style="stroke:#f03e3e;stroke-width:6"/>`,
  gyu: () => `<circle cx="58" cy="42" r="18" fill="#c98b52"/><circle cx="142" cy="42" r="18" fill="#c98b52"/>
<ellipse cx="100" cy="152" rx="56" ry="40" fill="#e0b07a"/>
<circle cx="100" cy="76" r="48" fill="#e0b07a"/><ellipse class="n" cx="100" cy="94" rx="20" ry="14" fill="#fff3e0"/>${FW(100, 78, 19, .9)}<ellipse class="n" cx="100" cy="88" rx="6.5" ry="4.5" fill="#5d3a2e"/><path d="M100 92 V96 M93 96 Q96.5 101 100 96 Q103.5 101 107 96" fill="none" style="stroke-width:2.6"/>
<path d="${heart(100, 140, 1.7)}" fill="#ff6b81"/>
<ellipse cx="60" cy="146" rx="13" ry="24" fill="#c98b52" transform="rotate(-50 60 146)"/><ellipse cx="140" cy="146" rx="13" ry="24" fill="#c98b52" transform="rotate(50 140 146)"/>`,
  gyouza: () => `<ellipse cx="100" cy="150" rx="92" ry="26" fill="#e7f5ff"/>
<path d="M22 132 Q28 70 100 62 Q172 70 178 132 Q100 152 22 132Z" fill="#fff3bf"/>
<path d="M22 132 Q100 152 178 132 Q172 154 100 160 Q28 154 22 132Z" fill="#e8a54b"/>
<path d="M58 78 Q66 94 62 108 M84 68 Q92 86 88 102 M112 66 Q120 84 116 100 M138 72 Q146 90 142 106" fill="none" style="stroke-width:4"/>${F(100, 120, .8)}`,
  janken: () => `<g fill="#ffe0c2"><rect x="30" y="98" width="24" height="56" rx="12" transform="rotate(-52 42 126)"/>
<rect x="56" y="30" width="24" height="76" rx="12" transform="rotate(-14 68 68)"/><rect x="88" y="20" width="24" height="82" rx="12"/>
<rect x="120" y="28" width="24" height="76" rx="12" transform="rotate(12 132 66)"/><rect x="146" y="54" width="22" height="60" rx="11" transform="rotate(28 157 84)"/>
<rect x="54" y="80" width="100" height="96" rx="42"/></g>${F(104, 130, .85)}`,
  juusu: () => `<path d="M120 96 L144 18 L166 22" fill="none" style="stroke:#ff6b6b;stroke-width:8"/>
<path d="M50 48 L66 182 H134 L150 48Z" fill="#e7f5ff"/><path d="M55 86 L66 182 H134 L145 86Z" fill="#ffa94d"/>
<circle cx="150" cy="54" r="24" fill="#ffd43b"/><path class="n" d="M150 34 V74 M130 54 H170 M136 40 L164 68 M164 40 L136 68" fill="none" style="stroke:#fff3bf;stroke-width:3"/>
${F(100, 134, .9)}`,
  jouro: () => `<path d="M60 82 Q60 38 96 38 Q132 38 132 82" fill="none" style="stroke:#4dabf7;stroke-width:11"/>
<path d="M136 138 L178 78 L192 88 L148 152Z" fill="#74c0fc"/><ellipse cx="186" cy="80" rx="10" ry="16" fill="#4dabf7" transform="rotate(35 186 80)"/>
<rect x="44" y="76" width="100" height="100" rx="18" fill="#74c0fc"/>
<path class="n" d="M184 104 Q186 116 180 122 M194 98 Q198 112 194 120" fill="none" style="stroke:#4dabf7;stroke-width:5"/>${F(94, 126, .95)}`,
  byuun: () => `<path d="M14 168 L52 130 M30 186 L62 154 M8 140 L36 112" fill="none" style="stroke:#74c0fc;stroke-width:6"/>
<g transform="rotate(40 108 96)"><path d="M88 132 Q108 196 128 132Z" fill="#ffa94d"/>
<path d="M78 112 L52 152 L80 142Z M138 112 L164 152 L136 142Z" fill="#ff6b6b"/>
<path d="M108 14 Q150 46 144 138 H72 Q66 46 108 14Z" fill="#fff"/><circle cx="108" cy="72" r="18" fill="#a5d8ff"/>${F(108, 110, .6)}</g>`,
  byouin: () => `<rect x="30" y="58" width="140" height="118" fill="#fff"/><rect x="22" y="46" width="156" height="16" rx="4" fill="#a5d8ff"/>
<path d="M90 70 H110 V84 H124 V104 H110 V118 H90 V104 H76 V84 H90Z" fill="#ff6b6b"/>
<rect x="40" y="76" width="24" height="24" rx="3" fill="#a5d8ff"/><rect x="136" y="76" width="24" height="24" rx="3" fill="#a5d8ff"/>
<rect x="40" y="122" width="24" height="24" rx="3" fill="#a5d8ff"/><rect x="136" y="122" width="24" height="24" rx="3" fill="#a5d8ff"/>
<rect x="82" y="136" width="36" height="40" rx="3" fill="#a5d8ff"/><path d="M14 176 H186" fill="none"/>${F(100, 128, .55)}`,
  pyuu: () => `<path d="M150 98 Q180 88 194 126" fill="none" style="stroke:#74c0fc;stroke-width:9"/>${dots([[186, 146, 5], [176, 160, 4], [194, 162, 4]], '#74c0fc')}
<circle cx="96" cy="70" r="22" fill="#ffd43b"/>
<path d="M30 88 H134 Q152 88 152 104 Q152 120 134 120 H92 L82 166 H52 L62 120 H30Z" fill="#69db7c"/>${F(100, 104, .6)}`,
  pyonpyon: () => `<path d="M4 190 Q22 150 40 190" fill="none" style="stroke:#b197fc;stroke-width:5;stroke-dasharray:6 8"/>
<g transform="translate(46 -6) scale(.8)">${ART2.usagi()}</g>`,
  hyuu: () => ART3.kaze(),
  nyanko: () => cat('nya_sit'),
  myaa: () => cat('cha_wave'),
  myoon: () => cat('cha_stretch'),
  gyuunyuu: () => ART.milk(),
  // にょろにょろ（へび）：ひらがな③の へび をもとに、口を舌の出るところ（左）に動かしたもの
  nyoro: () => `<path d="M30 160 Q30 120 80 124 Q130 128 130 96 Q130 64 92 64" fill="none" style="stroke:#5d3a2e;stroke-width:34"/>
<path d="M30 160 Q30 120 80 124 Q130 128 130 96 Q130 64 92 64" fill="none" style="stroke:#69db7c;stroke-width:24"/>
<ellipse cx="80" cy="60" rx="36" ry="28" fill="#69db7c"/><path d="M46 66 L28 70 L22 64 M28 70 L22 76" fill="none" style="stroke:#ff6b6b;stroke-width:4"/>
${dots([[48, 140, 4], [96, 125, 4], [128, 104, 4]], '#ffd43b')}${FE(70, 52, .8)}<path d="M47 64 Q57 73 68 67" fill="none" style="stroke-width:3"/>`
};
