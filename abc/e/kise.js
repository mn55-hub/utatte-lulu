// きせかえの ルルちゃん：dollHTML({ hair（前髪）, hs（髪型）, hc, dress, shoes, head, ribbon（シュシュも）, neck, wings, bag, wand, wrist（時計）, face（めがね） }) → 820×1328 の 中に かさねた 絵
// 服は 'dress1_red' の ような 名前。場所は KPOS（e/k/pos.js）
const RIB = [[118, 292, -18], [702, 292, 18]];            // リボンの 場所（ツインテールの ねもと）
const RIBS = { 5: [[128, 196, -48], [684, 196, 48]], 6: [[588, 66, 38]] };   // おだんご・ポニーテールの ねもと
// あたまだけ（hs：1 ツインテール、2 三つ編み、3 くるくる、4 ボブ、5 おだんご、6 ポニーテール、7 ロング。2〜7 は 髪型の 上に 前髪を かさねる）
// 絵の 場所。ためしページ（Claudeの ページ）は ファイルの 数に 上限が あるので、新しい色の 絵は KX（1つの ファイルに まとめた もの）から 出す。ふだんは ファイルの まま
const kimg = (dir, n) => (window.KX && window.KX[n]) || dir + n + '.webp';
function headHTML(w, dir = 'e/k/', back = true) {  // ロングの うしろ髪（back7）は、体が あるときは dollHTML が 体の うしろに 出す
  const c = w.hc || 'brown', im = f => `<img src="${kimg(dir, f + '_' + c)}" alt="" style="position:absolute;left:${KPOS[f][0]}px;top:${KPOS[f][1]}px;width:${KPOS[f][2]}px;height:${KPOS[f][3]}px">`;
  return w.hs > 1 ? (back && w.hs === 7 ? backOnly(im('back7')) : '') + im('style' + w.hs) + (w.hair > 1 ? im('front' + w.hair) : '') : im('head' + (w.hair || 1));
}
// あたまだけの とき：うしろ髪の、かたの ところを くりぬいて、内がわに ふちの 線を つける
const backOnly = img => `<div style="position:absolute;left:0;top:0;width:820px;height:900px;clip-path:path('M-40 0H860V880H612C606 740 572 600 476 545H340C246 600 212 740 206 880H-40Z')">${img}</div><svg style="position:absolute;left:0;top:0" width="820" height="900" viewBox="0 0 820 900"><path d="M206 776C212 700 246 600 340 545M476 545C572 600 606 700 612 776" fill="none" stroke="#5f2008" stroke-width="13" stroke-linecap="round"/></svg>`;
// かぶっている ぼうし（あたまに すっぽり。たなや カードの 絵は hat_〇〇.webp の まま）
const HATC = { yellow: ['#ffcf36', '#dcae28', '#ffe48a'], red: ['#ff4046', '#cf2a33', '#ff9a9c'], blue: ['#4593f7', '#2f6fd0', '#a5cdff'], pink: ['#ff92c9', '#dd6ba8', '#ffd0e8'],
  green: ['#4fc66a', '#2f9e4c', '#aee8ba'], black: ['#4e4e5a', '#2f2f38', '#8d8d9a'], white: ['#ffffff', '#d5d5e0', '#ffffff'] };   // みどり・くろ・しろ（2026-12-31）
function hatHTML(id, big) {
  const [a, b, c] = HATC[id.split('_')[1]] || HATC.yellow, L = 'stroke="#5f2008" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"';
  return `<svg style="position:absolute;left:0;top:0;overflow:visible${big ? ';transform:scale(1.055);transform-origin:410px 200px' : ''}" width="820" height="400" viewBox="0 0 820 400">
  <path d="M8 196 C40 120 190 92 410 92 C630 92 780 120 812 196 C826 236 770 258 706 246 C610 226 510 214 410 214 C310 214 210 226 114 246 C50 258 -6 236 8 196Z" fill="${a}" ${L}/>
  <path d="M26 212 C120 196 250 184 410 184 C570 184 700 196 794 212 C800 236 760 244 708 234 C610 214 510 203 410 203 C310 203 210 214 112 234 C60 244 20 236 26 212Z" fill="${b}"/>
  <path d="M150 158 C150 30 226 -58 410 -58 C594 -58 670 30 670 158 C590 132 500 124 410 124 C320 124 230 132 150 158Z" fill="${a}" ${L}/>
  <path d="M663 149 C658 40 606 -30 520 -46 C594 -6 622 60 618 136Z" fill="${b}" opacity=".55"/>
  <ellipse cx="268" cy="20" rx="44" ry="18" transform="rotate(-36 268 20)" fill="${c}"/></svg>`;
}
// シュシュ：髪の ねもとに まいた 形を ここで かく（[x, y, かたむき, 長さ, ふとさ, そり]）。むすばない 髪型（4・7）は 手首に つける（おだんご・ポニーテールで ぼうしの ときも）
const SCR = { 1: [[104, 314, -66, 132, 100, -4], [716, 314, 66, 132, 100, -4]], 2: [[124, 700, 6, 126, 92, 3], [696, 700, -6, 126, 92, 3]], 3: [[102, 340, -66, 128, 100, -4], [718, 340, 66, 128, 100, -4]],
  5: [[186, 124, -52, 190, 98, -14], [634, 124, 52, 190, 98, -14]], 6: [[632, 122, 52, 190, 102, -14]], 4: [[230, 768, 28, 104, 78, 2]], 7: [[230, 768, 28, 104, 78, 2]] };
// 形の もと：[はば, ふち（さいしょの 点と、まるみ 3点ずつ）, しわ, 明るい ところ]。長い ほうは おだんごと ポニーテール用
const SCS = [120, [[-52, -14], [-50, -34, -30, -39, -21, -26], [-15, -43, 10, -45, 15, -29], [23, -42, 45, -36, 47, -17], [64, -15, 67, 4, 54, 9], [58, 26, 38, 35, 27, 25], [19, 41, -7, 43, -13, 28], [-21, 39, -45, 34, -47, 15], [-64, 13, -67, -9, -52, -14]],
  [[-21, -26, -13, -14, -18, 0], [15, -29, 7, -16, 11, -4], [27, 25, 20, 14, 25, 3], [-13, 28, -5, 17, -8, 9]], [[-43, -23, -38, -29, -31, -28], [-6, -32, 0, -35, 6, -32]]];
const SCL = [180, [[-82, -12], [-80, -33, -60, -37, -50, -25], [-44, -43, -18, -45, -11, -29], [-3, -45, 23, -45, 29, -28], [37, -42, 67, -38, 73, -16], [93, -15, 95, 5, 81, 9], [84, 27, 60, 36, 49, 25], [41, 41, 16, 43, 9, 28], [1, 41, -24, 43, -32, 27], [-40, 39, -69, 34, -74, 15], [-93, 13, -95, -9, -82, -12]],
  [[-50, -25, -42, -13, -47, 0], [-11, -29, -19, -15, -14, -3], [29, -28, 21, -15, 26, -2], [49, 25, 42, 14, 47, 4], [9, 28, 16, 17, 11, 9], [-32, 27, -25, 16, -30, 6]], [[-73, -21, -68, -28, -60, -27], [-33, -32, -26, -35, -20, -32], [44, -30, 50, -33, 56, -29]]];
function scrBand(c, L, T, B) {
  const [a, b, h] = HATC[c] || HATC.red, [W, out, fold, hi] = L > 150 ? SCL : SCS;
  const m = q => { const r = []; for (let i = 0; i < q.length; i += 2) r.push((q[i] * L / W).toFixed(1), (q[i + 1] * T / 84 + B * (1 - (2 * q[i] / W) ** 2)).toFixed(1)); return r; };
  const line = l => l.map(q => { const r = m(q); return `M${r[0]} ${r[1]}Q${r.slice(2).join(' ')}`; }).join('');
  return `<path d="M${m(out[0]).join(' ')}${out.slice(1).map(q => 'C' + m(q).join(' ')).join('')}Z" fill="${a}" stroke="#5f2008" stroke-width="10" stroke-linejoin="round"/><path d="${line(fold)}" fill="none" stroke="${b}" stroke-width="9" stroke-linecap="round" transform="translate(4 0)"/><path d="${line(fold)}" fill="none" stroke="#5f2008" stroke-width="4.5" stroke-linecap="round"/><path d="${line(hi)}" fill="none" stroke="${h}" stroke-width="7" stroke-linecap="round"/>`;
}
const scrHTML = w => `<svg style="position:absolute;left:0;top:0;overflow:visible" width="820" height="900" viewBox="0 0 820 900">${SCR[/^hat/.test(w.head || '') && (w.hs === 5 || w.hs === 6) ? 4 : w.hs || 1].map(([x, y, r, L, T, B]) => `<g transform="translate(${x} ${y}) rotate(${r})">${scrBand(w.ribbon.split('_')[1], L, T, B)}</g>`).join('')}</svg>`;
// たなと プレゼントの 絵：わっかの シュシュ
function scrPic(c) {
  const [a, b, h] = HATC[c] || HATC.red, n = 8, G = [0, .12, -.1, .08, -.06, .1, -.12, .05], K = [1.02, .95, 1.06, .97, 1.05, .94, 1.04, .98];
  const R = (i, x, y, k = 1) => { const t = i / n * 2 * Math.PI - 1.2; return [130 + x * k * Math.cos(t), 100 + y * k * Math.sin(t)].map(v => v.toFixed(1)).join(' '); }, A = i => i + G[i % n];
  let o = 'M' + R(A(0), 88, 63), f = '', s = ''; for (let i = 0; i < n; i++) o += `C${R(A(i) - .02, 132, 100, K[i])} ${R(A(i + 1) + .02, 132, 100, K[i])} ${R(A(i + 1), 88, 63)}`;
  for (let i = 0; i < n; i++) { f += `M${R(A(i), 88, 63)}Q${R(A(i) + .2, 78, 52)} ${R(A(i) + .1, 58, 36)}`; s += `M${R(A(i) + .52, 40, 19)}Q${R(A(i) + .4, 52, 28)} ${R(A(i) + .5, 66, 42)}`; }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="390" height="300" viewBox="0 0 260 200"><path d="${o}Z" fill="${a}" stroke="#5f2008" stroke-width="9" stroke-linejoin="round"/><path d="${f}" fill="none" stroke="${b}" stroke-width="12" stroke-linecap="round" transform="translate(4 1)"/><path d="${f}${s}" fill="none" stroke="#5f2008" stroke-width="5" stroke-linecap="round"/><ellipse cx="130" cy="98" rx="40" ry="18" fill="#fffdf8" stroke="#5f2008" stroke-width="9"/><path d="M52 58q6 -10 17 -15M108 27q8 -4 17 -3" fill="none" stroke="${h}" stroke-width="7" stroke-linecap="round"/></svg>`;
}
// つえを にぎった 手（ひらいた 手の 絵は 手くびで 切って、上に かく）
const FIST = `<svg style="position:absolute;left:0;top:0;overflow:visible" width="820" height="1000" viewBox="0 0 820 1000"><g stroke="#5f2008" stroke-width="12" stroke-linecap="round" stroke-linejoin="round">
  <path d="M578 824 C568 846 572 876 590 890 C610 906 654 908 676 894 C698 880 702 846 690 826 C680 808 658 799 639 801" fill="#fee1cb"/>
  <path d="M662 846 Q676 842 690 848 M662 868 Q676 865 688 870 M596 852 Q612 836 634 842" fill="none" stroke="#c9875f" stroke-width="7"/></g></svg>`;
function dollHTML(w, dir = 'e/k/') {
  const im = (file, p, st = '') => `<img src="${kimg(dir, file)}" alt="" style="position:absolute;left:${p[0]}px;top:${p[1]}px;width:${p[2]}px;height:${p[3]}px;${st}">`;
  const it = (id, st) => id ? im(id, KPOS[id.split('_')[0]], st) : '';
  const two = id => { if (!id) return ''; const [t, c] = id.split('_'); return ['L', 'R'].map(s => im(`${t}${s}_${c}`, KPOS[t + s])).join(''); };
  const dr = w.dress, ar = dr ? 'arm_' + dr.split('_')[0] : 'arm';
  const P = KPOS, cl = a => w.wand ? `clip-path:polygon(0 0,100% 0,100% ${800 - P[a][1]}px,${640 - P[a][0]}px ${806 - P[a][1]}px,${572 - P[a][0]}px ${834 - P[a][1]}px,${540 - P[a][0]}px 100%,0 100%)` : '';  // つえの ときは ひらいた 手を かくす
  const hat = /^hat/.test(w.head || ''), hd = headHTML(w, dir, false);
  return it(w.wings) + (w.hs === 7 ? im('back7_' + (w.hc || 'brown'), P.back7) : '') + im('base', P.base) + (dr ? '' : im('shirt', P.shirt)) + (dr ? im('arm', P.arm, cl('arm')) : '') +
    two(w.shoes) + it(dr) + it(w.neck) +
    (hat && (w.hs === 5 || w.hs === 6) ? `<div style="position:absolute;inset:0;clip-path:polygon(-20% 14.5%,120% 14.5%,120% 100%,-20% 100%)">${hd}</div>` : hd) + it(w.bag) + (w.wand ? im(w.wand, [549, 592, P.wand[2], P.wand[3]], 'transform:rotate(16deg);transform-origin:50% 70%') : '') +
    im(ar, P[ar], cl(ar)) + (w.wand ? FIST : '') +
    (w.wrist ? im(w.wrist, [590 - P.watch[2] / 2, 772 - P.watch[3] / 2, P.watch[2], P.watch[3]], 'transform:rotate(-28deg)') : '') + it(w.face) +
    (/^scrunchie/.test(w.ribbon || '') ? scrHTML(w) : w.ribbon ? (hat && w.hs === 6 ? [[724, 296, 14]] : !hat && RIBS[w.hs] || RIB).map(([x, y, r]) => { const q = P[w.ribbon.split('_')[0]]; return im(w.ribbon, [x - q[2] / 2, y - q[3] / 2, q[2], q[3]], `transform:rotate(${r}deg)`); }).join('') : '') +
    (hat ? hatHTML(w.head, w.hs === 6) : it(w.head));
}
