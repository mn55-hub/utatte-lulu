// かわいいイラスト集（すべて viewBox 0 0 200 200）
var INK = '#5d3a2e';
function F(x, y, s, c) {
  s = s || 1; c = c || '#4a2c2a';
  return `<g transform="translate(${x} ${y}) scale(${s})" class="face">
<ellipse class="n" cx="-13" cy="0" rx="4.4" ry="5.8" fill="${c}"/><ellipse class="n" cx="13" cy="0" rx="4.4" ry="5.8" fill="${c}"/>
<circle class="n" cx="-11.6" cy="-2.2" r="1.7" fill="#fff"/><circle class="n" cx="14.4" cy="-2.2" r="1.7" fill="#fff"/>
<ellipse class="n" cx="-24" cy="8" rx="7" ry="4" fill="#ff8fab" opacity=".75"/><ellipse class="n" cx="24" cy="8" rx="7" ry="4" fill="#ff8fab" opacity=".75"/>
<path d="M-5 5 Q0 10.5 5 5" fill="none" style="stroke-width:3"/></g>`;
}
function star(cx, cy, R, r, rot) {
  rot = rot || -90; let p = [];
  for (let i = 0; i < 10; i++) {
    const a = (rot + i * 36) * Math.PI / 180, rr = i % 2 ? r : R;
    p.push((cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1));
  }
  return 'M' + p.join(' L') + 'Z';
}
function heart(x, y, s) {
  return `M${x} ${y + 18 * s} C${x - 26 * s} ${y + 2 * s} ${x - 18 * s} ${y - 20 * s} ${x} ${y - 8 * s} C${x + 18 * s} ${y - 20 * s} ${x + 26 * s} ${y + 2 * s} ${x} ${y + 18 * s}Z`;
}
function dots(list, c) { return list.map(d => `<circle class="n" cx="${d[0]}" cy="${d[1]}" r="${d[2] || 5}" fill="${c}"/>`).join(''); }
function shine(x, y, s) { s = s || 1; return `<path class="n" d="${star(x, y, 9 * s, 3 * s)}" fill="#fff"/>`; }

var ART = {
  ice: () => `<circle cx="74" cy="92" r="32" fill="#fff6e0"/><circle cx="126" cy="92" r="32" fill="#ffc2d6"/><circle cx="100" cy="64" r="31" fill="#c99a6e"/>
<path d="M108 33 Q112 14 128 8" fill="none"/><circle cx="106" cy="36" r="12" fill="#ff4d6d"/>${shine(102, 32, .6)}
<path d="M44 108 L156 108 L138 178 L62 178Z" fill="#ffb3c7"/><path d="M48 124 L152 124" fill="none"/>${F(100, 148)}`,
  earring: () => [62, 138].map(x => `<circle cx="${x}" cy="34" r="13" fill="#ffd43b"/><line x1="${x}" y1="47" x2="${x}" y2="72"/><circle cx="${x}" cy="86" r="15" fill="#fff"/>${shine(x - 4, 82, .5)}<path d="${heart(x, 132, 1.25)}" fill="#ff8fab"/>`).join('') + `<circle class="n" cx="62" cy="129" r="3" fill="#fff"/><circle class="n" cx="138" cy="129" r="3" fill="#fff"/>` + shine(100, 60, 1),
  wiener: () => `<path d="M48 120 Q46 42 100 40 Q154 42 152 120 L156 160 Q150 172 140 160 L134 132 L128 166 Q118 176 110 164 L108 132 L100 168 Q90 176 84 164 L84 132 L74 166 Q64 174 58 160 L64 132 L48 160 Q38 164 42 146Z" fill="#ff6b6b"/>
<ellipse class="n" cx="80" cy="62" rx="10" ry="6" fill="#fff" opacity=".6"/>${F(100, 92)}`,
  apron: () => `<path d="M72 54 Q100 12 128 54" fill="none" style="stroke:#ff6b9d;stroke-width:9"/><path d="M34 102 Q12 108 8 132 M166 102 Q188 108 192 132" fill="none" style="stroke:#ff6b9d;stroke-width:8"/>
<path d="M70 52 L130 52 L132 96 L166 102 L158 178 Q100 192 42 178 L34 102 L68 96Z" fill="#ffb3c7"/>
${dots([[56, 166, 9], [76, 172, 9], [100, 174, 9], [124, 172, 9], [144, 166, 9]], '#fff')}
<rect x="76" y="118" width="48" height="36" rx="9" fill="#fff"/><path class="n" d="${heart(100, 134, .55)}" fill="#ff6b9d"/>${F(100, 76, .7)}`,
  orange: () => `<circle cx="100" cy="112" r="68" fill="#ffa94d"/><path d="M100 46 L102 32" fill="none"/><path d="M102 40 Q124 14 150 28 Q128 52 102 40Z" fill="#69db7c"/>
${dots([[60, 100, 2.5], [140, 96, 2.5], [130, 150, 2.5], [70, 150, 2.5], [100, 160, 2.5]], '#e8590c')}<ellipse class="n" cx="72" cy="80" rx="12" ry="8" fill="#fff" opacity=".55"/>${F(100, 116)}`,
  cupcake: () => `<path d="M40 114 Q36 86 64 84 Q60 54 92 56 Q100 26 124 50 Q156 54 142 84 Q166 90 160 114Z" fill="#ffb3d1"/>
${['#ffd43b:70:96', '#74c0fc:100:76', '#69db7c:126:98', '#b197fc:92:102', '#ff6b6b:118:70'].map(s => { const [c, x, y] = s.split(':'); return `<rect class="n" x="${x}" y="${y}" width="10" height="4" rx="2" fill="${c}" transform="rotate(${x % 50 - 25} ${x} ${y})"/>` }).join('')}
<circle cx="112" cy="36" r="11" fill="#ff4d6d"/><path d="M114 26 Q118 12 130 10" fill="none"/>
<path d="M48 112 L152 112 L136 182 L64 182Z" fill="#91d5ff"/><path d="M74 114 L80 180 M100 114 L100 182 M126 114 L120 180" fill="none" style="stroke-width:3"/>${F(100, 146)}`,
  keychain: () => `<circle cx="100" cy="30" r="20" fill="none" style="stroke:#adb5bd;stroke-width:7"/><path d="M100 50 L100 76" fill="none" style="stroke:#adb5bd;stroke-width:6;stroke-dasharray:6 4"/>
<path d="${star(100, 132, 62, 30)}" fill="#ffd43b"/>${F(100, 138, .9)}`,
  cookie: () => `<circle cx="100" cy="106" r="72" fill="#e8b878"/>${dots([[60, 82, 7], [140, 80, 6], [146, 130, 7], [62, 140, 6], [96, 60, 6], [104, 160, 6]], '#6b4226')}${F(100, 108)}`,
  cake: () => `<path d="M38 98 L162 98 L138 64 L62 64Z" fill="#fff"/><rect x="38" y="98" width="124" height="78" fill="#ffe8a3"/>
<rect x="38" y="124" width="124" height="16" fill="#fff"/>${dots([[56, 132, 6], [84, 132, 6], [116, 132, 6], [144, 132, 6]], '#ff4d6d')}
<rect x="38" y="98" width="124" height="10" fill="#fff"/><ellipse cx="100" cy="66" rx="24" ry="10" fill="#fff"/>
<path d="M100 22 C80 30 80 56 100 62 C120 56 120 30 100 22Z" fill="#ff4d6d"/><path d="M88 26 L100 18 L112 26 L100 32Z" fill="#69db7c"/>${dots([[94, 40, 1.8], [106, 46, 1.8], [100, 52, 1.8]], '#ffe066')}${F(100, 160, .85)}`,
  croquette: () => `<path d="M10 150 Q20 120 50 134 Q70 110 100 132 Q130 110 150 134 Q180 120 190 150 Q180 176 100 172 Q20 176 10 150Z" fill="#b2f2bb"/>
<ellipse cx="100" cy="108" rx="80" ry="54" fill="#e0a050"/>${dots([[50, 90, 4], [72, 70, 3], [130, 72, 4], [150, 100, 3], [56, 130, 3], [146, 132, 4], [100, 66, 3], [118, 146, 3]], '#b8742a')}${F(100, 112)}`,
  sandwich: () => {
    const band = (y1, y2, c) => { const h = y => (y - 52) / 100 * 58; return `<path class="n" d="M${100 - h(y1)} ${y1} L${100 + h(y1)} ${y1} L${100 + h(y2)} ${y2} L${100 - h(y2)} ${y2}Z" fill="${c}"/>`; };
    return `<path d="M24 166 L176 166 L100 30Z" fill="#e8b878"/><path class="n" d="M42 156 L158 156 L100 52Z" fill="#fffbe8"/>${band(96, 110, '#8ce99a')}${band(110, 122, '#ffd8a8')}${band(122, 134, '#ffe066')}${F(100, 144, .75)}<path d="M24 166 L176 166 L100 30Z" fill="none"/>`;
  },
  sticker: () => `<rect x="36" y="26" width="128" height="152" rx="12" fill="#e7f5ff"/><path d="${star(72, 66, 22, 10)}" fill="#ffd43b"/><path d="${heart(128, 64, 1)}" fill="#ff8fab"/>
${[0, 72, 144, 216, 288].map(a => `<circle class="n" cx="${72 + 13 * Math.cos(a * Math.PI / 180)}" cy="${124 + 13 * Math.sin(a * Math.PI / 180)}" r="10" fill="#b197fc"/>`).join('')}<circle cx="72" cy="124" r="8" fill="#ffe066"/>
<circle cx="128" cy="122" r="20" fill="#8ce99a"/>${F(128, 122, .5)}<path d="M164 146 L164 178 L132 178Z" fill="#fff"/>`,
  skirt: () => `<path d="M58 62 L142 62 L178 162 Q100 180 22 162Z" fill="#ffb3c7"/><path d="M80 64 L66 168 M100 64 L100 172 M120 64 L134 168" fill="none" style="stroke-width:3"/>
${dots([[56, 120, 6], [90, 100, 6], [120, 132, 6], [150, 110, 6], [74, 150, 6], [140, 154, 6]], '#fff')}<rect x="56" y="44" width="88" height="22" rx="8" fill="#ff8fab"/>
<path d="M100 55 L80 40 L80 70Z M100 55 L120 40 L120 70Z" fill="#ff4d88"/><circle cx="100" cy="55" r="7" fill="#ff4d88"/>`,
  sweater: () => `<path d="M62 40 Q100 58 138 40 L176 66 L188 142 L160 148 L150 96 L152 178 L48 178 L50 96 L40 148 L12 142 L24 66Z" fill="#96f2d7"/>
<path d="M62 40 Q100 70 138 40" fill="#fff"/><path d="M48 166 L152 166 M16 130 L42 134 M184 130 L158 134" fill="none" style="stroke-width:3"/>
<path d="${heart(100, 112, 1.3)}" fill="#ff8fab"/>${dots([[70, 90, 4], [130, 90, 4], [70, 140, 4], [130, 140, 4]], '#fff')}`,
  softcream: () => `<path d="M68 112 L132 112 L100 188Z" fill="#f4c27a"/><path d="M78 124 L112 160 M122 124 L90 160" fill="none" style="stroke-width:3"/>
<path d="M56 114 Q50 92 76 88 Q70 64 98 62 Q98 38 114 26 Q118 48 128 62 Q154 66 142 88 Q152 94 144 114Z" fill="#fffaf0"/>${F(100, 92, .85)}`,
  tambourine: () => `<path d="M80 166 Q70 186 52 192 M96 168 Q96 188 84 198" fill="none" style="stroke:#ff6b9d;stroke-width:7"/><circle cx="100" cy="100" r="72" fill="#ff8787"/><circle cx="100" cy="100" r="54" fill="#fff8e1"/>
${[0, 60, 120, 180, 240, 300].map(a => { const x = 100 + 63 * Math.cos(a * Math.PI / 180), y = 100 + 63 * Math.sin(a * Math.PI / 180); return `<ellipse cx="${x}" cy="${y}" rx="11" ry="7" fill="#ffd43b" transform="rotate(${a + 90} ${x} ${y})"/>` }).join('')}
<path d="${star(100, 100, 22, 10)}" fill="#ffe066"/>`,
  choco: () => `<rect x="48" y="26" width="104" height="120" rx="8" fill="#8b5a3c"/><path d="M48 66 L152 66 M100 26 L100 100" fill="none" style="stroke:#a87454;stroke-width:4"/>${F(100, 88, .9, '#2b1810')}
<path d="M44 112 L58 104 L72 114 L86 104 L100 114 L114 104 L128 114 L142 104 L156 112 L156 182 L44 182Z" fill="#ff6b6b"/><rect class="n" x="56" y="138" width="88" height="20" rx="10" fill="#fff" opacity=".85"/>`,
  tuna: () => `<path d="M38 72 L38 150 A62 22 0 0 0 162 150 L162 72Z" fill="#74c0fc"/><ellipse cx="100" cy="72" rx="62" ry="22" fill="#dee2e6"/><ellipse cx="100" cy="72" rx="48" ry="15" fill="#f1f3f5"/>
<path d="M88 66 L112 66" fill="none" style="stroke-width:6"/><path d="M62 124 Q92 98 128 124 Q92 150 62 124Z M128 124 L150 108 L150 140Z" fill="#fff"/><circle class="n" cx="80" cy="120" r="4" fill="${INK}"/>`,
  tape: () => `<path d="M140 132 L182 178 L170 182 L164 174 L156 186 L120 150Z" fill="#ffc9de"/><circle cx="92" cy="96" r="66" fill="#ffc9de"/>
${dots([[50, 80, 6], [70, 50, 6], [110, 38, 6], [140, 66, 6], [148, 110, 6], [124, 146, 6], [80, 154, 6], [46, 124, 6]], '#fff')}<circle cx="92" cy="96" r="30" fill="#fff"/>${F(92, 98, .6)}`,
  tomato: () => `<circle cx="100" cy="114" r="68" fill="#ff6b6b"/><path d="${star(100, 52, 34, 12)}" fill="#51cf66"/><path d="M100 46 L102 26" fill="none" style="stroke-width:7;stroke:#2f9e44"/>
<ellipse class="n" cx="70" cy="86" rx="13" ry="8" fill="#fff" opacity=".55"/>${F(100, 120)}`,
  nugget: () => `<path d="M118 124 L182 124 L172 176 L128 176Z" fill="#fff"/><ellipse cx="150" cy="124" rx="32" ry="10" fill="#ff6b6b"/>
<path d="M60 90 Q56 54 92 56 Q126 56 122 92 Q120 116 90 114 Q62 116 60 90Z" fill="#e8a33a"/>
<path d="M18 132 Q14 96 52 94 Q92 92 96 128 Q98 168 56 168 Q20 170 18 132Z" fill="#f2b94b"/>${dots([[36, 112, 3], [80, 108, 3], [44, 156, 3], [84, 152, 3], [80, 70, 3], [104, 84, 3]], '#c87f1a')}${F(57, 132, .85)}`,
  carrot: () => `<path d="M96 56 Q80 22 66 18 M104 54 Q104 18 100 8 M110 56 Q124 22 140 18" fill="none" style="stroke:#51cf66;stroke-width:12"/>
<path d="M66 64 Q100 46 136 64 Q128 128 100 190 Q72 128 66 64Z" fill="#ff922b"/><path d="M76 120 L92 118 M110 146 L122 144" fill="none" style="stroke-width:3"/>${F(101, 92, .8)}`,
  noodle: () => `<path d="M64 52 Q54 40 64 28 M100 50 Q90 38 100 26 M136 52 Q126 40 136 28" fill="none" style="stroke:#adb5bd;stroke-width:5"/><path d="M120 92 L176 30 M136 96 L186 42" fill="none" style="stroke:#c98a4b;stroke-width:7"/>
<ellipse cx="100" cy="96" rx="78" ry="20" fill="#ffe8a3"/><path d="M42 94 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0" fill="none" style="stroke:#e0a83a;stroke-width:4"/>
<circle cx="74" cy="98" r="11" fill="#fff"/><path d="M70 98 q4 -6 8 0" fill="none" style="stroke:#ff6b9d;stroke-width:3"/>
<path d="M22 98 L178 98 Q172 176 100 178 Q28 176 22 98Z" fill="#ff8787"/>${dots([[50, 120, 5], [150, 120, 5], [70, 158, 5], [130, 158, 5]], '#fff')}${F(100, 132)}`,
  necklace: () => { let b = ''; for (let i = 1; i < 12; i++) { const t = i / 12, x = (1 - t) * (1 - t) * 34 + 2 * (1 - t) * t * 100 + t * t * 166, y = (1 - t) * (1 - t) * 30 + 2 * (1 - t) * t * 170 + t * t * 30; if (Math.abs(t - .5) > .06) b += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="#fff"/>`; } return `<path d="M34 30 Q100 170 166 30" fill="none" style="stroke:#e0b04a;stroke-width:4"/>${b}<path d="${heart(100, 132, 1.7)}" fill="#ff6b9d"/>${shine(92, 124, .7)}${shine(150, 150, 1)}`; },
  notebook: () => `<rect x="48" y="24" width="116" height="156" rx="10" fill="#b197fc"/>${[44, 72, 100, 128, 156].map(y => `<rect x="38" y="${y - 5}" width="22" height="10" rx="5" fill="#dee2e6"/>`).join('')}
<rect x="72" y="52" width="72" height="48" rx="6" fill="#fff"/><path d="M82 70 L134 70 M82 84 L120 84" fill="none" style="stroke-width:3"/><path d="${star(108, 140, 20, 9)}" fill="#ffe066"/>`,
  hanky: () => { let sc = ''; for (let i = 0; i < 7; i++) { const p = 38 + i * 20.7; sc += `<circle cx="${p}" cy="36" r="10"/><circle cx="${p}" cy="164" r="10"/><circle cx="36" cy="${p}" r="10"/><circle cx="164" cy="${p}" r="10"/>`; } return `<g fill="#ffc9de">${sc}</g><rect x="36" y="36" width="128" height="128" rx="4" fill="#fff0f6"/>
${[0, 72, 144, 216, 288].map(a => `<circle cx="${100 + 18 * Math.cos(a * Math.PI / 180)}" cy="${100 + 18 * Math.sin(a * Math.PI / 180)}" r="14" fill="#ff8fab"/>`).join('')}<circle cx="100" cy="100" r="11" fill="#ffe066"/>
${dots([[60, 60, 5], [140, 60, 5], [60, 140, 5], [140, 140, 5]], '#b197fc')}`; },
  sunflower: () => `<path d="M100 120 L100 196" fill="none" style="stroke:#40c057;stroke-width:9"/><path d="M100 166 Q130 140 158 156 Q132 182 100 166Z" fill="#69db7c"/>
${Array.from({ length: 14 }, (_, i) => `<ellipse cx="100" cy="34" rx="13" ry="28" fill="#ffd43b" transform="rotate(${i * 360 / 14} 100 84)"/>`).join('')}<circle cx="100" cy="84" r="34" fill="#a0522d"/>${F(100, 86, .9, '#2b1810')}`,
  fruits: () => `<path d="M100 40 Q160 30 176 92 Q178 120 160 124 Q160 80 108 62Z" fill="#ffe066"/>
${[[80, 64], [104, 64], [68, 86], [92, 86], [116, 86], [80, 108], [104, 108], [92, 128]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="14" fill="#b197fc"/>`).join('')}<path d="M92 50 L96 34" fill="none" style="stroke:#2f9e44;stroke-width:5"/>
<circle cx="76" cy="138" r="46" fill="#ff6b6b"/><path d="M76 92 L80 76" fill="none" style="stroke-width:5"/><path d="M80 82 Q98 66 112 76 Q96 92 80 82Z" fill="#69db7c"/>${F(76, 142, .8)}`,
  hairtie: () => `${Array.from({ length: 12 }, (_, i) => { const a = i * 30 * Math.PI / 180; return `<circle cx="${100 + 54 * Math.cos(a)}" cy="${100 + 54 * Math.sin(a)}" r="26" fill="#ffa8c5"/>` }).join('')}<circle class="n" cx="100" cy="100" r="58" fill="#ffa8c5"/>
<circle cx="100" cy="100" r="30" fill="#fff"/>${Array.from({ length: 12 }, (_, i) => { const a = (i * 30 + 15) * Math.PI / 180; return `<circle class="n" cx="${100 + 58 * Math.cos(a)}" cy="${100 + 58 * Math.sin(a)}" r="5" fill="#fff"/>` }).join('')}`,
  pancake: () => `<ellipse cx="100" cy="168" rx="88" ry="18" fill="#fff"/>${[148, 122, 96].map(y => `<rect x="28" y="${y - 14}" width="144" height="30" rx="15" fill="#f0b061"/>`).join('')}
<path d="M34 82 Q100 66 166 82 Q168 92 156 94 L154 112 Q148 120 142 112 L140 96 Q104 102 70 96 L66 120 Q60 128 54 120 L52 96 Q32 94 34 82Z" fill="#c2702a"/>
<rect x="84" y="56" width="32" height="22" rx="5" fill="#fff3bf"/>${F(100, 136, .8)}`,
  macaron: () => { const m = (x, y, c, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-60 0 Q-60 -36 0 -36 Q60 -36 60 0Z" fill="${c}"/><rect x="-58" y="0" width="116" height="15" fill="#fff"/><path d="M-60 15 L60 15 Q60 42 0 42 Q-60 42 -60 15Z" fill="${c}"/></g>`; return m(128, 76, '#8ce99a', .75) + m(90, 118, '#ffa8c5', 1) + F(90, 104, .8); },
  milk: () => `<rect x="84" y="20" width="32" height="18" fill="#fff"/><path d="M58 74 L100 38 L142 74Z" fill="#e7f5ff"/><rect x="58" y="74" width="84" height="110" fill="#fff"/>
<rect class="n" x="60" y="150" width="80" height="32" fill="#74c0fc"/><path class="n" d="M66 84 q12 -4 16 6 q-2 12 -14 8Z M118 104 q14 -2 16 10 q-6 10 -16 4Z" fill="${INK}"/>${F(100, 124, .8)}<rect x="58" y="74" width="84" height="110" fill="none"/>`,
  mousse: () => `<path class="n" d="M54 104 L146 104 L138 172 Q100 182 62 172Z" fill="#ffa8c5"/><path class="n" d="M52 80 L148 80 L146 104 L54 104Z" fill="#fff"/>
<circle cx="100" cy="66" r="15" fill="#e64980"/>${dots([[95, 61, 2.5], [104, 64, 2.5], [98, 71, 2.5]], '#ffc9de')}<path d="M112 62 Q130 46 146 56 Q130 70 112 62Z" fill="#69db7c"/>
${F(100, 136, .85)}<path d="M48 60 L152 60 L140 176 Q100 188 60 176Z" fill="#e7f5ff" fill-opacity=".25"/>`,
  melon: () => `<circle cx="100" cy="114" r="68" fill="#b2f2bb"/><path d="M50 80 Q80 100 70 140 M100 50 Q120 90 100 130 Q90 160 110 180 M150 80 Q120 104 140 150 M40 120 Q100 100 160 120 M50 150 Q100 140 150 160" fill="none" style="stroke:#e6fcf5;stroke-width:4"/>
<path d="M100 48 L100 28 M84 28 L116 28" fill="none" style="stroke:#8d6e63;stroke-width:7"/>${F(100, 118)}`,
  montblanc: () => `<path d="M46 112 Q44 50 100 46 Q156 50 154 112Z" fill="#d9a066"/>${[60, 72, 84, 96].map(y => `<path d="M${54 + (y - 60) * .3} ${y + 14} q12 -10 24 0 q12 10 24 0 q12 -10 24 0 q12 10 22 0" fill="none" style="stroke:#a8743c;stroke-width:3"/>`).join('')}
<path d="M100 14 Q122 28 116 44 Q100 52 84 44 Q78 28 100 14Z" fill="#8b4513"/>${dots([[94, 30, 2], [104, 36, 2]], '#fff')}
<path d="M50 112 L150 112 L136 182 L64 182Z" fill="#fff3bf"/><path d="M74 114 L80 180 M100 114 L100 182 M126 114 L120 180" fill="none" style="stroke-width:3"/>${F(100, 146)}`,
  yakiimo: () => `<path d="M60 40 Q50 28 60 16 M86 36 Q76 24 86 12" fill="none" style="stroke:#adb5bd;stroke-width:5"/>
<path d="M4 118 Q32 74 70 66 L100 70 L104 150 L70 160 Q32 158 4 118Z" fill="#9c5fb5"/><ellipse cx="100" cy="110" rx="16" ry="42" fill="#ffd43b"/>
<path d="M196 106 Q168 148 136 156 L118 154 L114 74 L136 66 Q168 68 196 106Z" fill="#9c5fb5"/><ellipse cx="116" cy="114" rx="14" ry="40" fill="#ffe066"/>${F(58, 116, .85)}`,
  unicorn: () => `<path d="M60 150 L62 196 L132 196 L128 150Z" fill="#fff"/><ellipse cx="96" cy="112" rx="58" ry="52" fill="#fff"/><ellipse cx="138" cy="134" rx="36" ry="28" fill="#fff"/>
<path d="M98 66 L114 8 L124 70Z" fill="#ffd43b"/><path d="M104 46 L120 42 M108 30 L118 28" fill="none" style="stroke-width:3"/><path d="M70 66 L72 36 L90 60Z" fill="#fff"/>
${[['#ff8fab', 56, 66], ['#ffd43b', 40, 90], ['#8ce99a', 36, 118], ['#74c0fc', 42, 146], ['#b197fc', 54, 170]].map(m => `<circle cx="${m[1]}" cy="${m[2]}" r="20" fill="${m[0]}"/>`).join('')}
<path d="M84 108 Q94 98 104 108" fill="none" style="stroke-width:5"/><ellipse class="n" cx="98" cy="128" rx="9" ry="5" fill="#ff8fab"/><circle class="n" cx="154" cy="130" r="3.5" fill="${INK}"/><path d="M134 148 Q142 154 150 148" fill="none" style="stroke-width:3"/>`,
  yogurt: () => `<g transform="rotate(10 160 110)"><rect x="153" y="66" width="14" height="118" rx="7" fill="#dee2e6"/><ellipse cx="160" cy="48" rx="19" ry="26" fill="#dee2e6"/><ellipse class="n" cx="160" cy="46" rx="12" ry="17" fill="#ffc9de"/></g>
<g transform="translate(-24 0)"><path d="M48 72 L152 72 L138 178 L62 178Z" fill="#fff"/><ellipse cx="100" cy="72" rx="56" ry="15" fill="#ffc9de"/>
<rect class="n" x="56" y="140" width="88" height="22" fill="#ffc9de"/><path d="M90 146 C80 150 82 160 90 162 C98 160 100 150 90 146Z" fill="#ff4d6d"/>${F(100, 112, .85)}</g>`,
  ramune: () => `<path d="M80 186 L120 186 Q138 186 138 166 L138 112 Q138 96 118 86 L118 62 Q130 52 118 42 L118 24 L82 24 L82 42 Q70 52 82 62 L82 86 Q62 96 62 112 L62 166 Q62 186 80 186Z" fill="#a5d8ff"/>
<rect x="80" y="12" width="40" height="16" rx="5" fill="#ff8fab"/><circle cx="100" cy="52" r="12" fill="#e3fafc"/>${shine(96, 48, .5)}<rect class="n" x="64" y="120" width="72" height="22" fill="#4dabf7"/>
${dots([[78, 162, 4], [116, 156, 3], [90, 104, 3]], '#fff')}${F(100, 166, .7)}`,
  ribbon: () => `<path d="M94 108 L66 178 L82 170 L92 184 L106 112Z M106 108 L134 178 L118 170 L108 184 L94 112Z" fill="#ff4d88"/>
<path d="M100 98 Q40 34 24 78 Q12 128 100 104Z" fill="#ff6b9d"/><path d="M100 98 Q160 34 176 78 Q188 128 100 104Z" fill="#ff6b9d"/>
${dots([[50, 76, 6], [70, 92, 5], [150, 76, 6], [130, 92, 5], [44, 104, 4], [156, 104, 4]], '#fff')}<rect x="84" y="84" width="32" height="32" rx="12" fill="#ff4d88"/>`,
  lemon: () => `<path d="M14 112 Q36 48 100 48 Q164 48 186 112 Q164 172 100 172 Q36 172 14 112Z" fill="#ffe066"/><path d="M100 50 Q114 24 140 28 Q128 54 100 50Z" fill="#69db7c"/>
<ellipse class="n" cx="64" cy="84" rx="14" ry="8" fill="#fff" opacity=".6"/>${F(100, 116)}`,
  rollcake: () => `<path d="M86 52 L156 52 Q190 112 156 172 L86 172Z" fill="#f0b061"/><ellipse cx="160" cy="112" rx="22" ry="60" fill="#e8a85b"/>
<circle cx="86" cy="112" r="60" fill="#f6c97f"/><path class="sp" d="M86 112 m-6 0 a6 6 0 1 1 12 0 a14 14 0 1 1 -26 0 a24 24 0 1 1 46 0 a34 34 0 1 1 -64 0" fill="none" style="stroke:#fff;stroke-width:10"/>
<ellipse cx="120" cy="48" rx="20" ry="10" fill="#fff"/><path d="M120 18 C104 24 104 44 120 48 C136 44 136 24 120 18Z" fill="#ff4d6d"/>${F(150, 140, .55)}<circle cx="86" cy="112" r="60" fill="none"/>`,
  dress: () => `<circle cx="66" cy="58" r="16" fill="#cc9cff"/><circle cx="134" cy="58" r="16" fill="#cc9cff"/><path d="M72 38 L128 38 L132 92 L174 176 Q100 194 26 176 L68 92Z" fill="#cc9cff"/>
<path d="M76 40 Q86 62 100 44 Q114 62 124 40Z" fill="#fff"/><rect x="66" y="88" width="68" height="14" rx="6" fill="#ff8fab"/><path d="M100 95 L84 84 L84 108Z M100 95 L116 84 L116 108Z" fill="#ff6b9d"/>
${dots([[60, 140, 6], [92, 128, 6], [124, 146, 6], [150, 166, 5], [76, 168, 5], [108, 166, 5]], '#fff')}`,
  bread: () => `<path d="M34 104 Q24 56 66 56 Q80 34 100 48 Q120 34 134 56 Q176 56 166 104 L166 170 L34 170Z" fill="#f4c27a"/><path class="n" d="M48 104 Q42 72 72 72 Q86 56 100 66 Q114 56 128 72 Q158 72 152 104 L152 160 L48 160Z" fill="#fff6e0"/>${F(100, 118)}`,
};

// ルルちゃん（viewBox 0 0 400 660）
function lulu(o) {
  o = o || {}; const pose = o.pose || 'basket', happy = !!o.happy, items = o.items || [];
  const SK = '#ffe6d5', HR = '#a0603a';
  const arm = (d) => `<path d="${d}" fill="none" style="stroke:${INK};stroke-width:36;stroke-linecap:round"/><path d="${d}" fill="none" style="stroke:${SK};stroke-width:24;stroke-linecap:round"/>`;
  const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="20" fill="${SK}"/>`;
  const tail = `<path d="M100 170 Q16 220 40 350 Q52 420 26 476 Q98 448 104 360 Q112 282 128 224Z" fill="${HR}"/>`;
  const bow = (x, y) => `<path d="M${x} ${y} L${x - 42} ${y - 30} L${x - 46} ${y + 26}Z M${x} ${y} L${x + 42} ${y - 30} L${x + 46} ${y + 26}Z" fill="#ff6b9d"/><circle cx="${x}" cy="${y}" r="13" fill="#ff4d88"/>`;
  let a1, a2, extra = '';
  const basket = (hx, hy) => {
    const bx = hx - 62, by = hy + 50;
    let it = items.slice(-5).map((k, i) => { const n = items.slice(-5).length, x = bx + 8 + (i + .5) * (110 / n) - 40, y = by - 66 + (i % 2) * 12; return `<svg x="${x}" y="${y}" width="80" height="80" viewBox="0 0 200 200" class="it">${ART[k]()}</svg>`; }).join('');
    return `<path d="M${bx + 8} ${by + 6} Q${hx} ${hy - 70} ${bx + 116} ${by + 6}" fill="none" style="stroke:${INK};stroke-width:16"/><path d="M${bx + 8} ${by + 6} Q${hx} ${hy - 70} ${bx + 116} ${by + 6}" fill="none" style="stroke:#d4a373;stroke-width:8"/>
${it}<path d="M${bx - 6} ${by} L${bx + 130} ${by} L${bx + 114} ${by + 92} L${bx + 10} ${by + 92}Z" fill="#e0b07a"/>
<path d="M${bx} ${by + 30} L${bx + 124} ${by + 30} M${bx + 4} ${by + 60} L${bx + 120} ${by + 60}" fill="none" style="stroke:#b07d4a;stroke-width:5"/><rect x="${bx - 10}" y="${by - 8}" width="144" height="16" rx="8" fill="#ff8fab"/>`;
  };
  // パフスリーブ：x,y が肩、r は腕の向き（度）
  const puff = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-23" y="15" width="46" height="14" rx="7" fill="#fff"/><path d="M-22 17 Q-46 -6 -26 -26 Q0 -40 26 -26 Q46 -6 22 17 Q0 24 -22 17Z" fill="#ff9ec4"/><path d="M-11 15 Q-15 2 -12 -9 M11 15 Q15 2 12 -9" fill="none" style="stroke:#e8749f;stroke-width:4"/></g>`;
  let up = '', sl = '';
  const sw = o.sw || 0; // 手のふり（度）
  if (pose === 'jump') { a1 = ''; a2 = ''; up = `<g transform="rotate(${sw} 136 352)">${arm('M136 352 Q84 338 46 262') + hand(46, 262) + puff(136, 352, 108)}</g><g transform="rotate(${-sw} 264 352)">${arm('M264 352 Q316 338 354 262') + hand(354, 262) + puff(264, 352, -108)}</g>`; }
  else if (pose === 'wave') { a1 = ''; up = `<g transform="rotate(${sw} 136 352)">${arm('M136 352 Q84 338 46 262') + hand(46, 262) + puff(136, 352, 108)}</g>`; a2 = arm('M264 356 Q290 388 296 420'); sl = puff(264, 352, -32); extra = (o.noBasket ? "" : basket(296, 420)) + hand(296, 420); }
  else { a1 = arm('M136 356 Q104 406 116 452'); a2 = arm('M264 356 Q290 388 296 420'); sl = puff(136, 352, 14) + puff(264, 352, -32); extra = hand(116, 456) + (o.noBasket ? "" : basket(296, 420)) + hand(296, 420); }
  const eyes = o.blink && !happy
    ? `<path d="M134 238 Q155 250 176 238 M224 238 Q245 250 266 238" fill="none" style="stroke:#4a2c2a;stroke-width:8"/>`
    : happy
    ? `<path d="M134 240 Q155 214 176 240 M224 240 Q245 214 266 240" fill="none" style="stroke:#4a2c2a;stroke-width:8"/>`
    : `<ellipse class="n" cx="155" cy="236" rx="21" ry="28" fill="#4a2c2a"/><ellipse class="n" cx="245" cy="236" rx="21" ry="28" fill="#4a2c2a"/>
<ellipse class="n" cx="155" cy="248" rx="13" ry="10" fill="#8a5a44"/><ellipse class="n" cx="245" cy="248" rx="13" ry="10" fill="#8a5a44"/>
<circle class="n" cx="148" cy="225" r="8" fill="#fff"/><circle class="n" cx="238" cy="225" r="8" fill="#fff"/><circle class="n" cx="162" cy="248" r="3.5" fill="#fff"/><circle class="n" cx="252" cy="248" r="3.5" fill="#fff"/>
<path d="M132 216 L124 208 M268 216 L276 208" fill="none" style="stroke-width:5"/>`;
  return `${tail}<g transform="translate(400 0) scale(-1 1)">${tail}</g>
<path d="M180 318 L220 318 L220 340 L180 340Z" fill="${SK}"/>
<g transform="rotate(${o.legL || 0} 174 510)"><rect x="158" y="510" width="32" height="94" rx="16" fill="${SK}"/><rect x="158" y="560" width="32" height="40" fill="#fff"/><ellipse cx="170" cy="610" rx="32" ry="17" fill="#ff6b6b"/></g>
<g transform="rotate(${o.legR || 0} 226 510)"><rect x="210" y="510" width="32" height="94" rx="16" fill="${SK}"/><rect x="210" y="560" width="32" height="40" fill="#fff"/><ellipse cx="232" cy="610" rx="32" ry="17" fill="#ff6b6b"/></g>
<path d="M148 330 L252 330 L306 516 Q200 546 94 516Z" fill="#ff9ec4"/>
${dots([[130, 470, 8], [200, 490, 8], [270, 470, 8], [170, 420, 7], [235, 420, 7]], '#fff')}
<path d="M96 512 Q200 548 304 512 L308 526 Q200 562 92 526Z" fill="#fff"/>
<path d="M160 330 Q178 362 200 336 Q222 362 240 330Z" fill="#fff"/><circle cx="200" cy="380" r="7" fill="#ff4d88"/>
${a1}${a2}${sl}${extra}
<circle cx="200" cy="210" r="126" fill="${SK}"/>
<path d="M74 220 Q64 80 200 76 Q336 80 326 220 Q306 158 264 150 Q256 186 218 176 Q206 146 176 150 Q160 182 120 170 Q96 182 74 220Z" fill="${HR}"/>
<path class="n" d="M130 110 Q170 92 210 98" fill="none" style="stroke:#c98a5e;stroke-width:9;stroke-linecap:round"/>
${o.noBow ? '' : bow(96, 150) + bow(304, 150)}
${eyes}
<ellipse class="n" cx="120" cy="278" rx="20" ry="11" fill="#ff8fab" opacity=".7"/><ellipse class="n" cx="280" cy="278" rx="20" ry="11" fill="#ff8fab" opacity=".7"/>
${o.sing ? `<ellipse cx="200" cy="284" rx="15" ry="${(5 + 13 * o.sing).toFixed(1)}" fill="#ff6b81"/>` : `<path d="M182 276 Q200 300 218 276 Q200 284 182 276Z" fill="#ff6b81"/>`}${up}`;
}
function luluHead() {
  return `<svg viewBox="60 60 280 280" class="it"><g>${lulu({ pose: 'jump' })}</g></svg>`;
}
