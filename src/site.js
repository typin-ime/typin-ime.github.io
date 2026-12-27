// 手機裝不了 Typin：下載按鈕改成把連結傳到電腦。其他內容沒有 JavaScript 也看得到。
const phone = /Android|iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

async function send(button) {
  const url = new URL(document.querySelector('.brand').href).href;
  try {
    if (navigator.share) return await navigator.share({ title: 'Typin', url });
    await navigator.clipboard.writeText(url);
    button.textContent = '已複製連結';
  } catch (e) {
    if (e.name !== 'AbortError') button.textContent = url;
  }
}

const wait = (ms) => new Promise((done) => setTimeout(done, ms));
let paused = false;

async function play(box, still) {
  const spots = [...box.querySelectorAll('[data-press]')].sort((a, b) => a.dataset.press - b.dataset.press);
  const cursor = box.querySelector('.cursor');
  const mouse = spots.some((x) => !('key' in x.dataset));
  if (!spots.length) return;
  let down = false;
  const put = (x, y) => { cursor.style.transform = `translate(${x}px,${y}px)${down ? ' scale(.82)' : ''}`; };
  // 指在右下方，不蓋住按鈕上的字
  const aim = (spot) => {
    const a = spot.getBoundingClientRect(), b = cursor.parentNode.getBoundingClientRect();
    const across = a.width > 120 ? a.width * 0.72 : Math.max(a.width / 2, a.width - 14);
    put(a.left - b.left + across - 5.4, a.top - b.top + a.height * (spot.matches('u') ? 0.95 : 0.8) - 2.7);
  };
  box.classList.toggle('placed', mouse);
  if (still) return mouse && aim(spots.at(-1));

  const at = (n) => {
    box.dataset.at = n;
    for (const x of box.querySelectorAll('[data-from],[data-until]')) x.classList.toggle('gone', n < (x.dataset.from ?? 0) || n >= (x.dataset.until ?? Infinity));
  };
  let seen = false;
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.4 }).observe(box);
  const button = Object.assign(document.createElement('button'), { type: 'button', className: 'pause' });
  button.setAttribute('aria-label', '暫停動畫');
  button.setAttribute('aria-pressed', paused);
  button.innerHTML = '<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M4 3h3v10H4zM9 3h3v10H9z"/><path d="M5 3l8 5-8 5z"/></svg>';
  button.addEventListener('click', () => {
    paused = !paused;
    for (const b of document.querySelectorAll('.pause')) b.setAttribute('aria-pressed', paused);
  });
  box.append(button);
  box.classList.add('playing');
  const ready = async (ms) => { await wait(ms); while (paused || !seen) await wait(200); };

  for (;;) {
    at(0);
    put(cursor.parentNode.clientWidth * 0.62, cursor.parentNode.clientHeight * 0.5);
    await ready(1000);
    for (const [i, spot] of spots.entries()) {
      if (!('key' in spot.dataset)) { aim(spot); await ready(900); spot.classList.add('over'); }
      const press = (on) => { down = on; cursor.classList.toggle('down', on); spot.classList.toggle('pressed', on); if (!('key' in spot.dataset)) aim(spot); };
      press(true);
      await wait(160);
      press(false);
      spot.classList.remove('over');
      at(i + 1);
      await ready(i + 1 < spots.length ? 700 : 2600);
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (phone) {
    for (const a of document.querySelectorAll('.dl')) {
      const b = Object.assign(document.createElement('button'), { type: 'button', className: 'dl', textContent: '把下載連結傳到電腦' });
      b.setAttribute('aria-live', 'polite');
      b.addEventListener('click', () => send(b));
      a.replaceWith(b);
    }
    for (const s of document.querySelectorAll('.need')) s.textContent = '免費的注音輸入法，要在 Windows 11 電腦上安裝';
  }

  // 連到某一題時把它打開
  const open = () => { const d = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (d?.tagName === 'DETAILS') d.open = true; };
  addEventListener('hashchange', open);
  open();

  // 目錄標出現在看到哪一段
  const toc = [...document.querySelectorAll('.toc a')].map((a) => [a, document.getElementById(a.hash.slice(1))]);
  if (toc.length) {
    const mark = () => {
      const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      const now = end ? toc.at(-1) : toc.findLast(([, s]) => s.getBoundingClientRect().top < innerHeight * 0.35) ?? toc[0];
      for (const t of toc) t[0].classList.toggle('on', t === now);
    };
    addEventListener('scroll', mark, { passive: true });
    mark();
  }

  // 安裝說明的示意圖：游標依序按下要按的地方，看得到時才播。不要動畫的人看到最後一格
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const box of document.querySelectorAll('.demo')) play(box, still);

  // 內容本來就看得到，捲到時才逐一彈出，只播一次
  if (still) return;
  for (const [box, items, gap] of [['.ms', '.m', 320], ['.keys', 'i', 45], ['.tri', 'figure', 110], ['.spec', 'dd', 110]]) {
    for (const el of document.querySelectorAll(box)) {
      const seen = new IntersectionObserver((entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        seen.disconnect();
        el.querySelectorAll(items).forEach((x, i) => { x.style.animationDelay = `${i * gap}ms`; x.classList.add('pop'); });
      }, { threshold: 0.05 });
      seen.observe(el);
    }
  }
});
