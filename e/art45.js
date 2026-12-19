// ④ま〜よ・⑤ら〜ん の絵（viewBox 0 0 200 200）。④⑤の動画とプリントの両方で使う
Object.assign(ART2, {
  mado: () => `<rect x="30" y="26" width="140" height="140" rx="10" fill="#e0b07a"/>
<rect x="42" y="38" width="116" height="116" rx="4" fill="#a5d8ff"/>
<path d="M100 38 V154 M42 96 H158" fill="none" style="stroke:#e0b07a;stroke-width:10"/>
<path class="n" d="M54 56 L74 50 M118 56 L138 50" fill="none" style="stroke:#fff;stroke-width:6;stroke-linecap:round"/>
<path d="M22 166 H178 L170 182 H30Z" fill="#c98b52"/>
<circle cx="60" cy="166" r="12" fill="#ff8fab"/><circle cx="140" cy="166" r="12" fill="#ffd43b"/>${F(100, 116, 1.1)}`,
  mikan: () => `<circle cx="100" cy="110" r="72" fill="#ff922b"/>
${dots([[60, 84, 2.5], [78, 70, 2.5], [140, 86, 2.5], [150, 120, 2.5], [56, 136, 2.5], [126, 156, 2.5], [84, 160, 2.5]], '#e8590c')}
<path d="M100 42 Q118 18 146 26 Q132 50 100 42Z" fill="#51cf66"/><path d="M100 44 V34" fill="none" style="stroke:#a0603a;stroke-width:6"/>
${F(100, 112, 1.2)}${shine(64, 66)}`,
  mushi: () => `<circle cx="150" cy="138" r="26" fill="#8ce99a"/><circle cx="114" cy="146" r="28" fill="#69db7c"/><circle cx="76" cy="138" r="30" fill="#8ce99a"/>
<path d="M150 164 V176 M114 174 V184 M76 168 V180" fill="none" style="stroke-width:6"/>
<path d="M40 64 Q30 34 18 30 M66 58 Q70 30 84 22" fill="none" style="stroke-width:5"/><circle cx="18" cy="30" r="7" fill="#ffd43b"/><circle cx="84" cy="22" r="7" fill="#ffd43b"/>
<circle cx="56" cy="96" r="44" fill="#51cf66"/>${F(56, 96, 1.1)}${shine(34, 70)}`,
  medaka: () => `<circle cx="100" cy="100" r="86" fill="#d0ebff"/>
<path d="M136 104 L172 76 Q166 104 172 132Z" fill="#ffa94d"/>
<path d="M28 104 Q60 62 112 72 Q144 80 146 104 Q144 128 112 136 Q60 146 28 104Z" fill="#ffc078"/>
<path d="M84 74 Q100 54 116 76Z M84 134 Q100 152 112 134Z" fill="#ffa94d"/>
${F(72, 98, .85)}
<circle cx="150" cy="54" r="7" fill="#fff" style="stroke-width:3"/><circle cx="164" cy="36" r="5" fill="#fff" style="stroke-width:3"/>`,
  momo: () => `<path d="M100 26 Q112 48 146 52 Q184 66 180 116 Q174 168 100 176 Q26 168 20 116 Q16 66 54 52 Q88 48 100 26Z" fill="#ffc9d6"/>
<path class="n" d="M100 30 Q92 92 100 170" fill="none" style="stroke:#ff8fab;stroke-width:5"/>
<path d="M96 174 Q60 186 34 168 Q64 150 96 174Z" fill="#51cf66"/><path d="M104 174 Q140 186 166 168 Q136 150 104 174Z" fill="#69db7c"/>
${F(100, 118, 1.1)}${shine(58, 86)}`,
  yagi: () => `<path d="M76 56 Q60 20 82 14 Q70 34 88 52Z M124 56 Q140 20 118 14 Q130 34 112 52Z" fill="#e0b07a"/>
<ellipse cx="44" cy="78" rx="26" ry="11" fill="#fff" transform="rotate(-20 44 78)"/><ellipse cx="156" cy="78" rx="26" ry="11" fill="#fff" transform="rotate(20 156 78)"/>
<path d="M60 70 Q100 44 140 70 Q152 120 124 150 Q100 166 76 150 Q48 120 60 70Z" fill="#fff"/>
<path d="M86 156 Q100 196 114 156" fill="#fff"/>
${FW2(100, 104, 22, 1)}<path d="M93 132 Q100 129 107 132 Q104 139 100 140 Q96 139 93 132Z" fill="#ff8fab" style="stroke-width:2.5"/>`,
  yuki: () => `<circle cx="100" cy="100" r="86" fill="#d0ebff"/>
<path d="M52 118 L22 96 M30 102 L20 110 M148 118 L178 96 M170 102 L180 110" fill="none" style="stroke:#a0603a;stroke-width:6"/>
<circle cx="100" cy="140" r="44" fill="#fff"/><circle cx="100" cy="80" r="34" fill="#fff"/>
<path d="M72 66 Q72 34 100 34 Q128 34 128 66Z" fill="#ff6b6b"/><rect x="68" y="60" width="64" height="12" rx="6" fill="#fff0f6"/><circle cx="100" cy="30" r="9" fill="#fff0f6"/>
<path d="M70 106 Q100 118 130 106 L132 116 Q100 128 68 116Z" fill="#ff6b6b"/><path d="M114 118 L120 146 L108 146 L104 120Z" fill="#ff6b6b"/>
${dots([[100, 138, 4.5], [100, 156, 4.5]], '#5d3a2e')}${F(100, 86, .85)}
${dots([[40, 56, 4], [160, 52, 5], [36, 150, 4], [166, 150, 4], [150, 84, 3]], '#fff')}`,
  yoru: () => `<circle cx="100" cy="100" r="86" fill="#364fc7"/>
<circle cx="90" cy="108" r="48" fill="#ffe066"/>${dots([[70, 84, 6], [114, 132, 5], [108, 82, 4]], '#ffd43b')}${F(90, 112, 1)}
<path d="${star(156, 60, 14, 6)}" fill="#ffd43b"/><path d="${star(54, 46, 9, 4)}" fill="#ffd43b"/><path d="${star(160, 124, 8, 3.5)}" fill="#ffd43b"/>
${dots([[40, 120, 3], [138, 30, 3], [84, 172, 3]], '#fff')}`,
  rappa: () => `<path d="M26 90 H110 L176 50 Q186 100 176 150 L110 110 H26Z" fill="#ffd43b"/>
<rect x="18" y="84" width="16" height="32" rx="5" fill="#fab005"/>
<path d="M56 110 V138 H96 V110" fill="none" style="stroke:#fab005;stroke-width:9"/>
<rect x="58" y="74" width="10" height="18" rx="3" fill="#fab005"/><rect x="76" y="74" width="10" height="18" rx="3" fill="#fab005"/><rect x="94" y="74" width="10" height="18" rx="3" fill="#fab005"/>
<path d="M188 70 L198 62 M190 100 H200 M188 130 L198 138" fill="none" style="stroke-width:5"/>${F(146, 102, .8)}${shine(160, 66)}`,
  ringo: () => `<path d="M100 56 Q140 30 168 70 Q186 120 150 162 Q128 184 100 170 Q72 184 50 162 Q14 120 32 70 Q60 30 100 56Z" fill="#ff5c6c"/>
<path d="M100 58 Q98 34 108 20" fill="none" style="stroke:#a0603a;stroke-width:7"/><path d="M106 40 Q130 16 156 28 Q138 52 106 40Z" fill="#51cf66"/>
${F(100, 112, 1.2)}${shine(56, 82)}`,
  rusuban: () => `<path d="M24 92 L100 24 L176 92Z" fill="#ff8787"/>
<rect x="40" y="88" width="120" height="90" fill="#fff4e6"/>
<rect x="84" y="126" width="34" height="52" rx="4" fill="#e0b07a"/><circle class="n" cx="110" cy="154" r="3.5" fill="#5d3a2e"/>
<rect x="52" y="104" width="24" height="22" rx="3" fill="#a5d8ff"/><rect x="126" y="104" width="24" height="22" rx="3" fill="#ffe066"/>
<g transform="translate(64 156) rotate(-30)"><circle cx="0" cy="0" r="10" fill="#ffd43b"/><path d="M8 0 H34 M26 0 V8 M32 0 V8" fill="none" style="stroke:#fab005;stroke-width:6"/></g>
${F(100, 66, .8)}`,
  remon: () => `<path d="M16 104 Q24 90 40 86 Q70 46 120 52 Q160 58 172 94 Q186 100 184 108 Q176 114 168 116 Q150 152 100 152 Q56 150 38 120 Q22 116 16 104Z" fill="#ffe066"/>
<path d="M120 54 Q132 30 156 32 Q148 56 120 54Z" fill="#51cf66"/>
${dots([[60, 86, 2.5], [150, 84, 2.5], [70, 132, 2.5], [140, 130, 2.5]], '#fcc419')}
${F(100, 104, 1.1)}${shine(70, 70)}`,
  rousoku: () => `<path d="M100 18 Q122 44 112 62 Q100 74 88 62 Q78 44 100 18Z" fill="#ffa94d"/>
<path class="n" d="M100 38 Q108 50 104 58 Q100 62 96 58 Q92 50 100 38Z" fill="#ffe066"/>
<path d="M100 66 V78" fill="none" style="stroke-width:5"/>
<rect x="72" y="78" width="56" height="94" rx="8" fill="#fff0f6"/>
<path d="M112 78 Q116 96 110 104 Q104 96 106 78Z" fill="#fff0f6"/>
<ellipse cx="100" cy="176" rx="52" ry="12" fill="#ffd43b"/>${F(100, 126, .9)}`,
  wani: () => `<path d="M150 112 Q186 110 196 92 Q190 132 150 140Z" fill="#69db7c"/>
<path d="M98 92 L104 80 L112 92 L118 80 L126 92 L132 80 L140 92 L146 82 L152 94Z" fill="#40c057"/>
<path d="M84 130 V156 H100 V138 M132 136 V156 H148 V134" fill="#69db7c"/>
<ellipse cx="122" cy="118" rx="44" ry="30" fill="#69db7c"/>
<path class="n" d="M88 134 Q122 150 156 132 Q122 142 88 134Z" fill="#b2f2bb"/>
<path d="M12 116 Q12 98 32 98 H96 Q110 98 110 116 V124 Q110 146 88 146 H32 Q12 146 12 128Z" fill="#69db7c"/>
<path d="M18 126 Q60 138 104 124" fill="none" style="stroke-width:4"/>
<path class="n" d="M34 129 L38 136 L42 130 M54 132 L58 139 L62 132 M76 132 L80 138 L84 130" fill="#fff"/>
<circle cx="60" cy="96" r="17" fill="#69db7c"/><circle cx="90" cy="94" r="17" fill="#69db7c"/>
<circle cx="60" cy="96" r="9" fill="#fff" style="stroke-width:3"/><circle cx="90" cy="94" r="9" fill="#fff" style="stroke-width:3"/>
<circle class="n" cx="62" cy="97" r="5" fill="#4a2c2a"/><circle class="n" cx="92" cy="95" r="5" fill="#4a2c2a"/><circle class="n" cx="63.5" cy="95" r="1.8" fill="#fff"/><circle class="n" cx="93.5" cy="93" r="1.8" fill="#fff"/>
${dots([[22, 108, 2.6], [30, 106, 2.6]], '#2b8a3e')}<ellipse class="n" cx="92" cy="116" rx="8" ry="4.5" fill="#ff8fab" opacity=".8"/>`,
  tewotsunagu: () => `<path d="M40 110 Q38 86 56 86 Q74 86 74 110 V160 H40Z" fill="#74c0fc"/><circle cx="57" cy="62" r="26" fill="#ffe6d5"/>
<path d="M126 110 Q126 86 144 86 Q162 86 160 110 V160 H126Z" fill="#ff8fab"/><circle cx="143" cy="62" r="26" fill="#ffe6d5"/>
<path d="M32 50 Q40 26 60 34 Q78 30 82 50 Q66 40 48 46Z" fill="#5d3a2e"/><path d="M118 52 Q122 28 146 34 Q170 30 170 56 Q160 40 140 42Z" fill="#a0603a"/>
<path d="M72 104 Q90 128 100 124 Q110 128 128 104" fill="none" style="stroke:#5d3a2e;stroke-width:20"/>
<path d="M72 104 Q90 128 100 124 Q110 128 128 104" fill="none" style="stroke:#ffe6d5;stroke-width:12"/>
<path d="M44 160 V180 M70 160 V180 M130 160 V180 M156 160 V180" fill="none" style="stroke-width:6"/>
${F(57, 64, .7)}${F(143, 64, .7)}<path d="${heart(100, 30, .7)}" fill="#ff5c93"/>`,
  saigo: () => `<path d="M48 20 V184" fill="none" style="stroke:#a0603a;stroke-width:9"/>
<path d="M52 26 Q92 12 124 30 Q156 48 188 34 V120 Q156 134 124 116 Q92 98 52 112Z" fill="#fff0f6"/>
<text class="n" x="120" y="96" text-anchor="middle" font-size="76" font-family="Zen Maru Gothic" font-weight="900" fill="#ff5c93">ん</text>
<path d="${star(150, 162, 24, 10)}" fill="#ffd43b"/>${shine(112, 150)}${shine(184, 146, .8)}`
});
