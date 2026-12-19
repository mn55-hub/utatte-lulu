// てんてんちょんちょん表の絵（viewBox 0 0 200 200）。F・star・dots・shine は ../カタカナ/art.js のものを使う
// 目とほっぺだけの顔（口は絵ごとに、鼻の下にかく）
function FE(x, y, s, c) { return F(x, y, s, c).replace(/<path d="M-5 5[^>]*\/>/, ''); }
var ART3 = {
  gakkou: () => `<path d="M14 174 H186" fill="none"/>
<rect x="30" y="80" width="140" height="94" fill="#ffe8cc"/>
<path d="M20 86 L100 40 L180 86Z" fill="#ff8787"/>
<path d="M100 40 V12" fill="none"/><path d="M100 12 L126 19 L100 26Z" fill="#ffd43b"/>
<circle cx="100" cy="66" r="13" fill="#fff"/><path d="M100 58 V66 H106" fill="none" style="stroke-width:3"/>
<rect x="40" y="96" width="22" height="22" rx="3" fill="#a5d8ff"/><rect x="138" y="96" width="22" height="22" rx="3" fill="#a5d8ff"/>
<rect x="40" y="132" width="22" height="22" rx="3" fill="#a5d8ff"/><rect x="138" y="132" width="22" height="22" rx="3" fill="#a5d8ff"/>
<rect x="84" y="134" width="32" height="40" rx="3" fill="#c98b52"/>${F(100, 108, .75)}`,
  ginkou: () => `<path d="M20 70 L100 26 L180 70Z" fill="#dee2e6"/>
<circle cx="100" cy="52" r="14" fill="#ffd43b"/><path d="M93 44 L100 53 L107 44 M100 53 V62 M94 54 H106 M94 58.5 H106" fill="none" style="stroke-width:3"/>
<rect x="24" y="70" width="152" height="12" fill="#adb5bd"/>
<rect x="36" y="82" width="16" height="72" fill="#fff"/><rect x="62" y="82" width="16" height="72" fill="#fff"/>
<rect x="122" y="82" width="16" height="72" fill="#fff"/><rect x="148" y="82" width="16" height="72" fill="#fff"/>
<rect x="86" y="112" width="28" height="42" rx="3" fill="#c98b52"/>
<rect x="18" y="154" width="164" height="16" fill="#adb5bd"/>${F(100, 96, .55)}`,
  guruguru: () => `<rect x="94" y="140" width="12" height="52" rx="4" fill="#fff"/>
<circle cx="100" cy="84" r="60" fill="#ffc9d6"/>
<path d="M100 84 a8 8 0 0 1 16 0 a16 16 0 0 1 -32 0 a24 24 0 0 1 48 0 a32 32 0 0 1 -64 0 a40 40 0 0 1 80 0 a48 48 0 0 1 -96 0" fill="none" style="stroke:#ff5c93;stroke-width:9"/>
${shine(70, 50)}`,
  geta: () => `<rect x="44" y="118" width="22" height="46" rx="4" fill="#c98b52"/><rect x="134" y="118" width="22" height="46" rx="4" fill="#c98b52"/>
<rect x="22" y="88" width="156" height="32" rx="10" fill="#e0b07a"/>
<path d="M50 90 Q100 22 150 90" fill="none" style="stroke:#ff6b6b;stroke-width:12"/>
<circle cx="100" cy="46" r="8" fill="#ff6b6b"/>${F(100, 104, .6)}`,
  gohan: () => `<path d="M38 94 Q44 70 68 74 Q80 50 100 58 Q122 48 134 74 Q158 70 162 94Z" fill="#fff"/>
${dots([[70, 80, 3], [100, 68, 3], [128, 82, 3]], '#e9ecef')}
<path d="M22 92 H178 Q174 160 100 164 Q26 160 22 92Z" fill="#74c0fc"/>
<rect x="74" y="162" width="52" height="14" rx="5" fill="#4dabf7"/>
<path class="n" d="M40 112 Q60 118 80 112 M120 112 Q140 118 160 112" fill="none" style="stroke:#e7f5ff;stroke-width:5"/>${F(100, 128, 1)}`,
  zarigani: () => `<path d="M88 74 Q70 30 40 14 M112 74 Q130 30 160 14" fill="none" style="stroke-width:4"/>
<path d="M76 100 L54 72 M124 100 L146 72" fill="none" style="stroke:#e03131;stroke-width:9"/>
<path d="M54 76 Q24 76 22 48 Q22 22 44 18 L50 40 L62 30 Q70 56 54 76Z" fill="#ff6b6b"/>
<path d="M146 76 Q176 76 178 48 Q178 22 156 18 L150 40 L138 30 Q130 56 146 76Z" fill="#ff6b6b"/>
<path d="M70 120 L46 132 M70 132 L48 148 M130 120 L154 132 M130 132 L152 148" fill="none" style="stroke-width:5"/>
<path d="M78 170 L100 194 L122 170Z" fill="#ff6b6b"/>
<ellipse cx="100" cy="164" rx="22" ry="11" fill="#ff8787"/><ellipse cx="100" cy="148" rx="28" ry="12" fill="#ff8787"/>
<ellipse cx="100" cy="112" rx="38" ry="34" fill="#ff6b6b"/>${F(100, 108, .85)}`,
  niji: () => `<path d="M20 150 A80 80 0 0 1 180 150" fill="none" style="stroke:#ff6b6b;stroke-width:11"/>
<path d="M31 150 A69 69 0 0 1 169 150" fill="none" style="stroke:#ffa94d;stroke-width:11"/>
<path d="M42 150 A58 58 0 0 1 158 150" fill="none" style="stroke:#ffe066;stroke-width:11"/>
<path d="M53 150 A47 47 0 0 1 147 150" fill="none" style="stroke:#69db7c;stroke-width:11"/>
<path d="M64 150 A36 36 0 0 1 136 150" fill="none" style="stroke:#74c0fc;stroke-width:11"/>
<path d="M75 150 A25 25 0 0 1 125 150" fill="none" style="stroke:#b197fc;stroke-width:11"/>
<path d="M6 170 Q4 144 28 146 Q36 126 58 136 Q78 134 76 170Z" fill="#fff"/>
<path d="M124 170 Q122 134 142 136 Q164 126 172 146 Q196 144 194 170Z" fill="#fff"/>${F(42, 156, .55)}${F(158, 156, .55)}`,
  zubon: () => `<path d="M48 34 H152 L166 178 H112 L100 90 L88 178 H34Z" fill="#4dabf7"/>
<rect x="48" y="30" width="104" height="20" rx="3" fill="#339af0"/><circle cx="100" cy="40" r="4.5" fill="#ffd43b"/>
<path d="M60 52 Q66 74 86 60 M140 52 Q134 74 114 60" fill="none" style="stroke-width:4"/>
<path d="M100 50 V88" fill="none" style="stroke-width:3"/>
<path class="n" d="M40 160 H86 M114 160 H160" fill="none" style="stroke:#1c7ed6;stroke-width:5"/>`,
  kaze: () => `<path d="M14 74 H118 Q150 74 150 48 Q150 24 128 26 Q110 28 114 46" fill="none" style="stroke:#74c0fc;stroke-width:11"/>
<path d="M14 112 H150 Q182 112 182 138 Q182 162 160 160 Q142 158 146 140" fill="none" style="stroke:#74c0fc;stroke-width:11"/>
<path d="M14 150 H96" fill="none" style="stroke:#74c0fc;stroke-width:11"/>
<path d="M54 22 Q74 0 98 18 Q76 40 54 22Z" fill="#69db7c"/><path d="M58 22 H92" fill="none" style="stroke-width:3"/>
<path d="M104 176 Q124 152 148 168 Q128 192 104 176Z" fill="#ffa94d"/><path d="M108 176 H142" fill="none" style="stroke-width:3"/>
<path d="M30 180 Q42 164 58 174 Q44 192 30 180Z" fill="#ff8fab"/>`,
  zou: () => `<rect x="76" y="150" width="22" height="34" rx="6" fill="#b8c4d6"/><rect x="136" y="150" width="22" height="34" rx="6" fill="#b8c4d6"/>
<path d="M174 126 Q190 128 190 146" fill="none"/>
<ellipse cx="122" cy="132" rx="56" ry="42" fill="#b8c4d6"/>
<circle cx="66" cy="94" r="44" fill="#b8c4d6"/>
<path d="M34 112 Q20 140 26 168 Q36 178 46 166 Q42 140 58 126Z" fill="#b8c4d6"/>
<ellipse cx="108" cy="96" rx="28" ry="38" fill="#d0d8e4"/><ellipse class="n" cx="108" cy="96" rx="16" ry="25" fill="#ffc9d6"/>
${FE(60, 88, .65)}<path d="M60 126 Q67 133 74 126" fill="none" style="stroke-width:3"/>`,
  dango: () => `<g transform="rotate(14 100 100)"><rect x="96" y="14" width="8" height="182" rx="3" fill="#e0b07a"/>
<circle cx="100" cy="148" r="30" fill="#8ce99a"/><circle cx="100" cy="100" r="30" fill="#fff"/><circle cx="100" cy="52" r="30" fill="#ffadc6"/>
${F(100, 102, .75)}</g>`,
  chijimu: () => `<path d="M40 40 L80 30 Q100 44 120 30 L160 40 L182 92 L156 102 L148 76 L148 172 L52 172 L52 76 L44 102 L18 92Z" fill="none" style="stroke:#ced4da;stroke-width:4;stroke-dasharray:9 7"/>
<g transform="translate(100 116) scale(.52)"><path d="M-60 -76 L-20 -86 Q0 -72 20 -86 L60 -76 L82 -24 L56 -14 L48 -40 L48 56 L-48 56 L-48 -40 L-56 -14 L-82 -24Z" fill="#ff8787"/>
<path class="n" d="M-48 30 H48 M-48 42 H48" fill="none" style="stroke:#fff;stroke-width:6"/></g>
${F(100, 112, .5)}
<path d="M30 28 L58 54 M58 54 L56 40 M58 54 L44 54 M170 28 L142 54 M142 54 L144 40 M142 54 L156 54" fill="none" style="stroke:#f03e3e;stroke-width:5"/>`,
  mikazuki: () => `<path d="M120 24 A80 80 0 1 0 120 176 A100 100 0 0 1 120 24Z" fill="#ffd43b"/>
<path d="${star(152, 58, 16, 7)}" fill="#ffe066"/><path d="${star(168, 140, 11, 5)}" fill="#ffe066"/><path d="${star(132, 104, 8, 3.5)}" fill="#ffe066"/>
${F(52, 100, .62)}`,
  denwa: () => `<path d="M38 172 Q34 112 70 102 H130 Q166 112 162 172Z" fill="#ff8fab"/>
<circle cx="100" cy="140" r="26" fill="#fff"/>
<path d="M28 88 Q28 60 56 58 H144 Q172 60 172 88 L148 96 Q142 80 128 82 H72 Q58 80 52 96Z" fill="#ff5c93"/>
<path d="M172 86 Q192 100 184 120 Q176 138 162 132" fill="none" style="stroke-width:4"/>${F(100, 138, .7)}`,
  donguri: () => `<path d="M100 48 V26" fill="none" style="stroke-width:9"/>
<path d="M58 92 Q54 168 100 184 Q146 168 142 92Z" fill="#c98b52"/>
<path d="M48 98 Q48 50 100 48 Q152 50 152 98Z" fill="#8d5a3a"/>
<path class="n" d="M62 74 L70 66 M82 64 L90 58 M110 58 L118 64 M130 66 L138 74 M70 88 L78 80 M96 78 L104 78 M122 80 L130 88" fill="none" style="stroke:#5d3a2e;stroke-width:3"/>
${F(100, 130, 1)}${shine(76, 112)}`,
  banana: () => `<path d="M26 66 Q30 176 156 156 Q184 150 176 132 Q96 136 66 58Z" fill="#ffe066"/>
<path d="M176 132 Q186 132 186 140 Q182 148 174 146Z" fill="#8d5a3a"/>
<path d="M26 66 L16 52 L32 46 L44 58Z" fill="#94d82d"/>
<path class="n" d="M44 88 Q60 140 120 148" fill="none" style="stroke:#fcc419;stroke-width:4"/>${F(98, 138, .62)}`,
  ebi: () => `<path d="M150 62 Q182 110 140 150 Q100 182 62 160 L72 140 Q100 154 124 132 Q148 108 132 74Z" fill="#ff8787"/>
<path d="M66 150 L28 136 L38 160 L26 184 L68 168Z" fill="#ff6b6b"/>
<path d="M150 108 L130 104 M142 132 L122 124 M120 150 L104 136 M96 160 L86 144" fill="none" style="stroke-width:4"/>
<path d="M150 42 Q160 14 192 10 M136 44 Q120 12 94 12" fill="none" style="stroke-width:4"/>
<circle cx="144" cy="66" r="26" fill="#ff8787"/>${F(144, 66, .6)}`,
  buta: () => `<path d="M46 66 L36 22 L84 44Z" fill="#ffc9d6"/><path d="M154 66 L164 22 L116 44Z" fill="#ffc9d6"/>
<ellipse cx="100" cy="110" rx="72" ry="64" fill="#ffc9d6"/>
<ellipse cx="100" cy="132" rx="28" ry="19" fill="#ffa8c0"/>
<ellipse class="n" cx="91" cy="132" rx="4.5" ry="6.5" fill="#5d3a2e"/><ellipse class="n" cx="109" cy="132" rx="4.5" ry="6.5" fill="#5d3a2e"/>
${FE(100, 96, 1.1)}<path d="M90 159 Q100 167 110 159" fill="none" style="stroke-width:3"/>`,
  bentou: () => `<rect x="18" y="50" width="164" height="124" rx="16" fill="#ff8787"/>
<rect x="30" y="62" width="140" height="100" rx="8" fill="#fff9db"/>
<rect x="30" y="62" width="70" height="100" rx="8" fill="#fff"/>
<circle cx="65" cy="134" r="11" fill="#ff6b6b"/>
<path d="M102 62 V162" fill="none" style="stroke-width:4"/>
<rect x="110" y="70" width="52" height="30" rx="6" fill="#ffe066"/><path d="M128 70 V100 M144 70 V100" fill="none" style="stroke-width:3"/>
<path d="M112 152 Q112 116 128 116 Q144 116 144 152 L138 144 L132 154 L126 144 L120 154 Z" fill="#ff6b6b"/>
<circle cx="154" cy="138" r="12" fill="#69db7c"/><circle cx="160" cy="124" r="9" fill="#69db7c"/>${F(65, 98, .6)}`,
  boushi: () => `<ellipse cx="100" cy="138" rx="88" ry="30" fill="#ffe8a3"/>
<path d="M46 138 Q44 62 100 60 Q156 62 154 138Z" fill="#ffe066"/>
<path d="M46 114 Q100 126 154 114 L154 132 Q100 144 46 132Z" fill="#ff6b6b"/>
<path d="M140 128 L168 156 L152 160 L138 134Z" fill="#ff6b6b"/>${F(100, 92, .85)}`,
  panda: () => `<circle cx="48" cy="52" r="22" fill="#495057"/><circle cx="152" cy="52" r="22" fill="#495057"/>
<ellipse cx="100" cy="110" rx="76" ry="68" fill="#fff"/>
<ellipse cx="68" cy="104" rx="18" ry="25" fill="#495057" transform="rotate(30 68 104)"/><ellipse cx="132" cy="104" rx="18" ry="25" fill="#495057" transform="rotate(-30 132 104)"/>
<circle class="n" cx="71" cy="102" r="6.5" fill="#fff"/><circle class="n" cx="129" cy="102" r="6.5" fill="#fff"/>
<circle class="n" cx="72" cy="103" r="3.5" fill="#212529"/><circle class="n" cx="128" cy="103" r="3.5" fill="#212529"/>
<ellipse cx="100" cy="132" rx="10" ry="7" fill="#495057"/>
<ellipse class="n" cx="50" cy="138" rx="9" ry="5" fill="#ff8fab" opacity=".75"/><ellipse class="n" cx="150" cy="138" rx="9" ry="5" fill="#ff8fab" opacity=".75"/>`,
  piano: () => `<rect x="36" y="156" width="14" height="30" rx="4" fill="#c2255c"/><rect x="150" y="156" width="14" height="30" rx="4" fill="#c2255c"/>
<rect x="24" y="40" width="152" height="120" rx="12" fill="#ff8fab"/>
<rect x="16" y="30" width="168" height="18" rx="6" fill="#ff5c93"/>
<rect x="34" y="102" width="132" height="46" fill="#fff"/>
<path d="M50.5 102 V148 M67 102 V148 M83.5 102 V148 M100 102 V148 M116.5 102 V148 M133 102 V148 M149.5 102 V148" fill="none" style="stroke-width:2.5"/>
${[50.5, 67, 100, 116.5, 133].map(x => `<rect x="${x - 5}" y="102" width="10" height="26" fill="#495057"/>`).join('')}
${F(100, 74, .9)}`,
  purin: () => `<ellipse cx="100" cy="172" rx="84" ry="16" fill="#fff"/>
<path d="M50 170 L66 70 Q100 58 134 70 L150 170Z" fill="#ffe066"/>
<path d="M66 70 Q100 58 134 70 L131 92 Q120 102 110 90 Q100 106 88 92 Q78 102 69 90Z" fill="#c4772f"/>
<path d="M100 42 Q104 26 118 20" fill="none" style="stroke-width:4"/><circle cx="100" cy="52" r="13" fill="#ff5c6c"/>
${F(100, 130, 1)}`,
  pengin: () => `<ellipse cx="80" cy="184" rx="16" ry="7" fill="#ffa94d"/><ellipse cx="120" cy="184" rx="16" ry="7" fill="#ffa94d"/>
<ellipse cx="46" cy="126" rx="13" ry="36" fill="#3b4a6b" transform="rotate(16 46 126)"/><ellipse cx="154" cy="126" rx="13" ry="36" fill="#3b4a6b" transform="rotate(-16 154 126)"/>
<ellipse cx="100" cy="112" rx="58" ry="72" fill="#3b4a6b"/>
<ellipse cx="100" cy="126" rx="42" ry="56" fill="#fff"/>
<ellipse class="n" cx="84" cy="96" rx="5" ry="7" fill="#4a2c2a"/><ellipse class="n" cx="116" cy="96" rx="5" ry="7" fill="#4a2c2a"/>
<circle class="n" cx="85.4" cy="93.6" r="1.7" fill="#fff"/><circle class="n" cx="117.4" cy="93.6" r="1.7" fill="#fff"/>
<ellipse class="n" cx="72" cy="110" rx="7" ry="4" fill="#ff8fab" opacity=".75"/><ellipse class="n" cx="128" cy="110" rx="7" ry="4" fill="#ff8fab" opacity=".75"/>
<path d="M90 106 L110 106 L100 120Z" fill="#ffa94d"/>`,
  posuto: () => `<rect x="38" y="162" width="124" height="18" rx="4" fill="#868e96"/>
<path d="M50 62 Q50 22 100 22 Q150 22 150 62 V162 H50Z" fill="#ff5c6c"/>
<rect x="68" y="60" width="64" height="11" rx="4" fill="#495057"/>
<rect x="76" y="82" width="48" height="30" rx="4" fill="#fff"/>
<path d="M88 90 H112 M88 97 H112 M100 97 V107" fill="none" style="stroke:#f03e3e;stroke-width:3.5"/>
${F(100, 136, .9)}`
};
