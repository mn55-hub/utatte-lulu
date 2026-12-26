// きせかえの ルルちゃん：dollHTML({ hair（前髪）, hs（髪型）, hc, dress, shoes, head, ribbon, neck, wings, bag, wand }) → 820×1328 の 中に かさねた 絵
// 服は 'dress1_red' の ような 名前。場所は KPOS（e/k/pos.js）
const RIB = [[118, 292, -18], [702, 292, 18]];            // リボンの 場所（ツインテールの ねもと）
// あたまだけ（hs：1 ツインテール、2 三つ編み、3 くるくる、4 ボブ。2〜4 は 髪型の 上に 前髪を かさねる）
function headHTML(w, dir = 'e/k/') {
  const c = w.hc || 'brown', im = f => `<img src="${dir}${f}_${c}.webp" alt="" style="position:absolute;left:${KPOS[f][0]}px;top:${KPOS[f][1]}px;width:${KPOS[f][2]}px;height:${KPOS[f][3]}px">`;
  return w.hs > 1 ? im('style' + w.hs) + (w.hair > 1 ? im('front' + w.hair) : '') : im('head' + (w.hair || 1));
}
// かぶっている ぼうし（あたまに すっぽり。たなや カードの 絵は hat_〇〇.webp の まま）
const HATC = { yellow: ['#ffcf36', '#dcae28', '#ffe48a'], red: ['#ff4046', '#cf2a33', '#ff9a9c'], blue: ['#4593f7', '#2f6fd0', '#a5cdff'], pink: ['#ff92c9', '#dd6ba8', '#ffd0e8'] };
function hatHTML(id) {
  const [a, b, c] = HATC[id.split('_')[1]] || HATC.yellow, L = 'stroke="#5f2008" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"';
  return `<svg style="position:absolute;left:0;top:0;overflow:visible" width="820" height="400" viewBox="0 0 820 400">
  <path d="M8 196 C40 120 190 92 410 92 C630 92 780 120 812 196 C826 236 770 258 706 246 C610 226 510 214 410 214 C310 214 210 226 114 246 C50 258 -6 236 8 196Z" fill="${a}" ${L}/>
  <path d="M26 212 C120 196 250 184 410 184 C570 184 700 196 794 212 C800 236 760 244 708 234 C610 214 510 203 410 203 C310 203 210 214 112 234 C60 244 20 236 26 212Z" fill="${b}"/>
  <path d="M150 158 C150 30 226 -58 410 -58 C594 -58 670 30 670 158 C590 132 500 124 410 124 C320 124 230 132 150 158Z" fill="${a}" ${L}/>
  <path d="M663 149 C658 40 606 -30 520 -46 C594 -6 622 60 618 136Z" fill="${b}" opacity=".55"/>
  <ellipse cx="268" cy="20" rx="44" ry="18" transform="rotate(-36 268 20)" fill="${c}"/></svg>`;
}
// つえを にぎった 手（ひらいた 手の 絵は 手くびで 切って、上に かく）
const FIST = `<svg style="position:absolute;left:0;top:0;overflow:visible" width="820" height="1000" viewBox="0 0 820 1000"><g stroke="#5f2008" stroke-width="12" stroke-linecap="round" stroke-linejoin="round">
  <path d="M578 824 C568 846 572 876 590 890 C610 906 654 908 676 894 C698 880 702 846 690 826 C680 808 658 799 639 801" fill="#fee1cb"/>
  <path d="M662 846 Q676 842 690 848 M662 868 Q676 865 688 870 M596 852 Q612 836 634 842" fill="none" stroke="#c9875f" stroke-width="7"/></g></svg>`;
function dollHTML(w, dir = 'e/k/') {
  const im = (file, p, st = '') => `<img src="${dir}${file}.webp" alt="" style="position:absolute;left:${p[0]}px;top:${p[1]}px;width:${p[2]}px;height:${p[3]}px;${st}">`;
  const it = (id, st) => id ? im(id, KPOS[id.split('_')[0]], st) : '';
  const two = id => { if (!id) return ''; const [t, c] = id.split('_'); return ['L', 'R'].map(s => im(`${t}${s}_${c}`, KPOS[t + s])).join(''); };
  const dr = w.dress, ar = dr ? 'arm_' + dr.split('_')[0] : 'arm';
  const P = KPOS, cl = a => w.wand ? `clip-path:polygon(0 0,100% 0,100% ${800 - P[a][1]}px,${640 - P[a][0]}px ${806 - P[a][1]}px,${572 - P[a][0]}px ${834 - P[a][1]}px,${540 - P[a][0]}px 100%,0 100%)` : '';  // つえの ときは ひらいた 手を かくす
  return it(w.wings) + im('base', P.base) + (dr ? '' : im('shirt', P.shirt)) + (dr ? im('arm', P.arm, cl('arm')) : '') +
    two(w.shoes) + it(dr) + it(w.neck) +
    headHTML(w, dir) + it(w.bag) + (w.wand ? im(w.wand, [549, 592, P.wand[2], P.wand[3]], 'transform:rotate(16deg);transform-origin:50% 70%') : '') +
    im(ar, P[ar], cl(ar)) + (w.wand ? FIST : '') +
    (w.ribbon ? RIB.map(([x, y, r]) => im(w.ribbon, [x - P.ribbon[2] / 2, y - P.ribbon[3] / 2, P.ribbon[2], P.ribbon[3]], `transform:rotate(${r}deg)`)).join('') : '') +
    (/^hat/.test(w.head || '') ? hatHTML(w.head) : it(w.head));
}
