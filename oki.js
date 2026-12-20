// さいしょに 出る「おうちの人へ」：ホーム画面に 置く 案内（ひらがなゲームと ケーキやさんで 同じものを つかう）
// Safari は、しばらく 開かない ページの きろくを 消すことがある。ホーム画面の アイコンから 開く形は、その 決まりから 外れる。
// iPhone・iPad では、Safari と アイコンの きろくは べつべつ。だから、うつす ボタンも 出す（ゲームの window.KIROKU を つかう）
(() => {
const K = window.KIROKU, UA = navigator.userAgent; if (!K || self !== top) return;
const IOS = /iP(hone|ad|od)/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1), AND = /Android/.test(UA);
const LINE = /\bLine\//.test(UA), INAPP = LINE || /Instagram|FBA[NV]|Barcelona/.test(UA);
const ICON = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
if (!IOS && !AND) return; // パソコンでは 出さない
const w = t => t.split('|').map(x => `<span class="w">${x}</span>`).join(''); // ｜の ところだけで 改行する
const key = t => `<span class="ky">${t}</span>`, li = (n, t, s) => `<li><i>${n}</i><div>${t}${s ? `<small>${s}</small>` : ''}</div></li>`;
const SH = '<svg viewBox="0 0 24 28" width="17" height="20"><path d="M12 18V3M7 7.5 12 2.5l5 5M8 11H4v14h16V11h-4" fill="none" stroke="#1971c2" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const PL = '<svg viewBox="0 0 24 24" width="19" height="19"><g fill="none" stroke="#5d3a2e" stroke-width="2.4" stroke-linecap="round"><rect x="2.5" y="2.5" width="19" height="19" rx="4.5"/><path d="M12 7.5v9M7.5 12h9"/></g></svg>';
const css = document.createElement('style'); css.textContent = `
#oki{position:fixed;inset:0;z-index:9999;overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y;display:flex;padding:14px;box-sizing:border-box;background:rgba(93,58,46,.55);font:700 17px/1.6 'Zen Maru Gothic','Hiragino Maru Gothic ProN',sans-serif;color:#5d3a2e}
#oki *{box-sizing:border-box}#oki .win{margin:auto;width:100%;max-width:520px;background:#fffaf6;border-radius:26px;padding:20px 20px 16px;box-shadow:0 8px 0 rgba(93,58,46,.25)}
#oki .w{display:inline-block}#oki .oya{display:table;margin:0 auto 8px;background:#ffe3ec;color:#c2255c;border-radius:20px;padding:2px 18px;font-size:16px}
#oki h2{margin:0;text-align:center;font-size:24px;line-height:1.4}#oki p{margin:8px 0 0;text-align:center}#oki .owr{color:#c92a2a;font-size:18px}#oki .sub,#oki small{font-size:15px;color:#7a5a4c}#oki small{display:block;line-height:1.5}
#oki ol{list-style:none;margin:12px 0 0;padding:0}#oki li{display:flex;gap:12px;align-items:center;padding:10px 0;border-top:2px solid #ffd6e2}#oki li>div{flex:1;min-width:0}#oki li i{flex:none;width:32px;height:32px;border-radius:50%;background:#ff5c93;color:#fff;font-style:normal;text-align:center;line-height:32px}
#oki .ky{display:inline-flex;align-items:center;gap:4px;background:#fff;border:2px solid #e3c7cf;border-radius:10px;padding:0 9px;line-height:1.65;white-space:nowrap}
#oki .go,#oki .sb{display:block;width:100%;border:0;border-radius:26px;font:inherit;font-size:18px;min-height:52px;line-height:52px;padding:0;text-align:center;text-decoration:none;cursor:pointer}#oki .go{background:#ff5c93;color:#fff;margin-top:8px}#oki .sb{background:#eceff6;color:#4a5878;margin-top:14px}
#oki textarea{display:block;width:100%;height:76px;margin-top:10px;border:3px solid #ffb3cc;border-radius:14px;padding:8px 12px;font:16px sans-serif;background:#fff;color:#5d3a2e;resize:none;-webkit-user-select:text;user-select:text;-webkit-touch-callout:default}
@media(min-width:700px) and (min-height:700px){#oki{font-size:20px}#oki .win{max-width:640px;padding:28px 34px 24px}#oki h2{font-size:31px}#oki .owr{font-size:22px}#oki .sub,#oki small{font-size:17px}#oki .oya{font-size:18px}#oki .go,#oki .sb{font-size:21px;min-height:60px;line-height:60px}}
#okib{position:absolute;right:26px;top:24px;height:66px;border-radius:33px;background:#fff;box-shadow:0 5px 0 #ffb3cc;color:#9c7a6c;font-size:30px;line-height:64px;padding:0 28px;cursor:pointer}`;
document.head.append(css);
let box;
const close = () => { box?.remove(); box = null; };
function open(auto) {
  close(); const has = K.has(), T = K.thing;
  const head = (t, r) => `<div class="oya">おうちの人へ</div><h2>${w(t)}</h2>${r ? `<p class="owr">${w(r)}</p>` : ''}`;
  const copy = '<button class="go" data-h="copy">記録をコピーする</button><p class="sub" id="okm" role="status" hidden></p>';
  const share = `${key('…')} → ${key(SH + '共有')} を押す`, no = w('「…」がないときは、|共有のマークを押す'), add = key(PL + 'ホーム画面に追加'), app = w('「Webアプリとして開く」が|出たら、オンのまま');
  const stay = `<button class="sb" data-h="x">${auto ? 'このまま遊ぶ' : 'とじる'}</button>`;
  let h;
  if (ICON) h = head(has ? '前の記録を|入れますか？' : '前に遊んだ|記録はありますか？') + `<p>${w('Safariなどで|「記録をコピーする」を|押してから、|下のボタンを|押してください。')}</p><textarea id="okt" aria-label="前の記録の文字" placeholder="ここに貼りつけてもOK"></textarea><p class="sub" id="okm" role="status" hidden></p><button class="go" data-h="in">前の記録を入れる</button><button class="sb" data-h="x">${auto ? 'はじめて遊ぶ' : 'とじる'}</button>`;
  else if (INAPP) h = head(`${LINE ? 'LINE' : 'アプリ'}の中で|開いています`, `ここで集めた${T}は、|消えることがあります`)
    + (has ? `<p>${w('開きなおすと、|ここの記録はうつりません。|先にコピーしてください。')}</p>${copy}` : '') + `<p>${w('SafariやChromeで|開きなおしてから、|ホーム画面に|置いてください。')}</p>`
    + (LINE ? `<a class="go" href="${location.pathname}?openExternalBrowser=1">SafariやChromeで開く</a>` : '') + `<p class="sub">${w(`${LINE ? '開かないときは、|' : ''}画面のはしの|メニュー（… や ︙）から、|「ブラウザで開く」を|選んでください。`)}</p>${stay}`;
  else if (IOS && has) h = head('記録もいっしょに、|ホーム画面へ|うつしましょう', `このままだと、|集めた${T}が|消えることがあります`)
    + `<ol>${li(1, w('今の記録を|コピーする') + copy)}${li(2, `${share}<br>${add} を押す`, `${no}<br>${app}`)}${li(3, w('できたアイコンから開いて、|「前の記録を入れる」を|押す'))}</ol><p class="sub">${w('アイコンを置くだけだと、|記録はうつりません。')}<br>${w('もう置いた人は、|アイコンから|開いてください。')}</p>${stay}`;
  else h = head('はじめる前に、|ホーム画面に|置いてください', `このままだと、|集めた${T}が|消えることがあります`)
    + (IOS ? `<ol>${li(1, share, no)}${li(2, `${add} を押す`, `${w('下のほうにあります。')}<br>${app}`)}${li(3, `${key('追加')} を押して、${w('できたアイコンから開く')}`)}</ol>`
      : `<ol>${li(1, `右上の ${key('︙')} を押す`)}${li(2, w('「ホーム画面に追加」か|「インストール…」を|押す'))}${li(3, w('できたアイコンから|開く'))}</ol>`)
    + `<p class="sub">${w('次からは、|いつもアイコンから|開いてください。')}${IOS ? `<br>${w('アイコンを消すと、|記録も消えます。')}` : ''}</p>${stay}`;
  box = document.createElement('div'); box.id = 'oki'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.innerHTML = `<div class="win">${h}</div>`;
  ['contextmenu', 'pointerdown', 'pointerup', 'touchstart', 'touchmove'].forEach(t => box.addEventListener(t, e => e.stopPropagation()));
  box.addEventListener('click', act); document.body.append(box);
}
const msg = t => { const m = box.querySelector('#okm'); m.hidden = false; m.innerHTML = w(t); return m; };
async function act(e) {
  const b = e.target.closest('[data-h]')?.dataset.h; if (!b) return;
  if (b === 'x') close();
  if (b === 'copy') {
    const t = K.out(); try { await navigator.clipboard.writeText(t); msg('コピーできました。|次へ進んでください。'); }
    catch { const a = document.createElement('textarea'); a.readOnly = true; a.value = t; msg('下の文字を長く押して、|全部コピーしてください。').append(a); a.select(); }
  }
  if (b === 'in') {
    let t = box.querySelector('#okt').value.trim(); if (!t) try { t = (await navigator.clipboard.readText()).trim(); } catch { }
    if (!box) return;
    if (!t) return msg('上のわくを長く押して、|「ペースト」してから、|もう一度押してください。');
    if (!K.in(t)) return msg('この記録は読めませんでした。|同じゲームで、|「記録をコピーする」を|もう一度押してください。');
    close();
  }
}
// ケーキやさんには「きろくを うつす」画面が ないので、はじめの画面に 小さい ボタンを おく
if (K.button && !(AND && ICON)) { const b = document.createElement('div'); b.id = 'okib'; b.textContent = 'おうちの人へ'; b.addEventListener('click', () => open(false)); document.querySelector('#start').append(b); }
if (!ICON || (IOS && !K.has())) open(true);
})();
