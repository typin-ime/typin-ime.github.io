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

  // 內容本來就看得到，捲到時才逐一彈出，只播一次
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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
