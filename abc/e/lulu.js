// 新しいルルちゃん（2026-12-19。絵は lu_〇〇.webp、切り抜きは ../ルルちゃんの絵/切り抜き_ルルちゃん.py）
// luluNew(o) は、前の lulu(o)（art.js）と同じ 400×660 の わくに 入るように ならべた絵を かえす
//   o.pose：stand・talk・wave・walk1・walk2・jump　o.blink：まばたき　o.sing：口を あける
//   動画用（2026-12-22）：basket（スーパーの かご）・pen（えんぴつ）・cap（車掌さんの ぼうし）。もとの絵②・③ から。f は 絵の 名前、s は 大きさの 合わせ（足の 高さを そろえる）
const LU_BASE = document.currentScript.src.replace(/[^/]*$/, '');
// 絵の場所 [x, y, はば, 高さ]、体の まん中、頭の 上、目 [左, 右, 高さ]、口 [x, y]（もとの絵.png の 中の 数字）
const LU = {
  stand: { b: [114, 22, 337, 471], c: 285, t: 25, e: [245, 325, 169], m: [285, 206] },
  talk: { b: [604, 22, 334, 472], c: 772, t: 25, e: [733, 812, 169] },
  wave: { b: [1084, 22, 334, 472], c: 1251, t: 25, e: [1211, 1293, 169] },
  walk1: { b: [99, 523, 350, 477], c: 285, t: 526, e: [246, 326, 670], m: [289, 708] },
  walk2: { b: [604, 523, 333, 477], c: 773, t: 526, e: [734, 813, 670], m: [773, 708] },
  jump: { b: [1063, 521, 378, 450], c: 1251, t: 524 },
  basket: { f: 'basket_b', b: [855, 65, 535, 857], c: 1121, t: 41, s: 0.57, e: [1057, 1185, 292] },
  pen: { b: [542, 221, 432, 597], c: 775, t: 208, s: 0.767, e: [729, 822, 394] },
  cap: { b: [1047, 185, 450, 577], c: 1273, t: 174, s: 0.76 }
};
function luluNew(o) {
  o = o || {}; let p = LU[o.pose] ? o.pose : 'stand'; if (p === 'stand' && o.sing) p = 'talk';
  const u = LU[p], [x, y, w, h] = u.b, K = '#5f2f14', SK = '#fee3cb';
  // まばたき：目を はだ色で かくして、とじた目を かく
  const k = 1 / (u.s || 1), eye = (X, d) => `<g transform="translate(${X} ${u.e[2]}) scale(${k}) translate(${-X} ${-u.e[2]})"><ellipse class="n" cx="${X + d * 2}" cy="${u.e[2] - 2}" rx="26" ry="27" fill="${SK}"/><circle class="n" cx="${X + d * 21}" cy="${u.e[2] - 20}" r="10" fill="${SK}"/><path d="M${X - 17} ${u.e[2] + 3} Q${X} ${u.e[2] + 17} ${X + 17} ${u.e[2] + 3}" fill="none" style="stroke:${K};stroke-width:5"/></g>`;
  const mouth = o.sing && u.m ? `<path d="M${u.m[0] - 18} ${u.m[1] - 7} Q${u.m[0]} ${u.m[1] - 2} ${u.m[0] + 18} ${u.m[1] - 7} Q${u.m[0] + 17} ${u.m[1] + 21} ${u.m[0]} ${u.m[1] + 21} Q${u.m[0] - 17} ${u.m[1] + 21} ${u.m[0] - 18} ${u.m[1] - 7}Z" fill="#f4726f" style="stroke:${K};stroke-width:4"/>` : '';
  return `<g transform="translate(200 76) scale(${1.1875 * (u.s || 1)}) translate(${-u.c} ${-u.t})"><image href="${LU_BASE}lu_${u.f || p}.webp" x="${x}" y="${y}" width="${w}" height="${h}"/>${mouth}${o.blink && u.e ? eye(u.e[0], -1) + eye(u.e[1], 1) : ''}</g>`;
}
