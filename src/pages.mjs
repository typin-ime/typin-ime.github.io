import { readFileSync } from 'node:fs';
import { site, page, download, details, plain, esc } from './parts.mjs';
import { faq } from './faq.mjs';
import { releases } from './changelog.mjs';
import { accuracyFact } from './accuracy.mjs';

export const k = (...a) => a.map((x) => `<kbd>${x}</kbd>`).join(' ');
const shell = (title, toc, body) => `<div class="w doc"><h1>${title}</h1><nav class="toc" aria-label="這一頁">${toc.map(([id, t]) => `<a href="#${id}">${t}</a>`).join('')}</nav><div class="body">${body}</div></div>`;
export const step = (id, title, text, picture) => `<li id="${id}"><div class="say"><h3>${title}</h3><p>${text}</p></div>${picture}</li>`;
const img = (name, w, h, alt, cls = '') => `<img class="${cls}" src="../img/${name}.webp" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async">`;
const rows = (list) => `<dl class="hot">${list.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
const group = (title, list, picture) => `<div class="group"><div><h3>${title}</h3>${rows(list)}</div><div class="stage">${picture}</div></div>`;

// Windows 與 Edge 自己的視窗拍不進來，照真的樣子和文字畫。site.js 讓游標依序按下 data-press 的地方；
// data-from 是第幾下之後才出現，data-until 是第幾下之後就消失。沒有 JavaScript 時停在最後一格。
const demo = (alt, html) => `<div class="stage demo"><div class="scene" role="img" aria-label="示意圖：${alt}">${html}<svg class="cursor" viewBox="0 0 24 24" width="26" height="26"><path d="M5 2.5v17l4.4-4.2 2.8 6.3 3-1.3-2.8-6.2h5.3z" fill="#fff" stroke="#111" stroke-width="1.2" stroke-linejoin="round"/></svg></div></div>`;
const version = site.softwareVersion.split('-')[0];
const setup = `TypinSetup-${version}.exe`;
const face = (size) => `<svg viewBox="0 0 256 256" width="${size}" height="${size}"><rect width="256" height="256" rx="64" fill="#ffc53d"/><path fill="none" stroke="#2b2118" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" d="M48 124 80 96M176 96 208 124M98 142 128 170 158 142"/></svg>`;
const line = (d, size = 15) => `<svg viewBox="0 0 16 16" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
export const icon = {
  x: line('M3.5 3.5l9 9M12.5 3.5l-9 9'),
  more: '<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor"><circle cx="3" cy="8" r="1.1"/><circle cx="8" cy="8" r="1.1"/><circle cx="13" cy="8" r="1.1"/></svg>',
  folder: line('M2 4.5a1 1 0 0 1 1-1h3.2l1.5 1.7H13a1 1 0 0 1 1 1v5.3a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z'),
  search: line('M7 11.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM10.3 10.3 14 14'),
  shield: line('M8 1.8c1.6 1.2 3.4 1.7 5.2 1.8v4.2c0 3-2.1 5.2-5.2 6.4-3.1-1.2-5.2-3.4-5.2-6.4V3.6C4.6 3.5 6.4 3 8 1.8zM8 5v3.8M8 11v.1', 16),
  bin: line('M2.5 4h11M6.5 4V2.5h3V4M4 4l.7 9.5h6.6L12 4M6.7 6.5v4.5M9.3 6.5v4.5'),
  down: line('M4 6.5l4 4 4-4', 11),
  next: line('M6 3.5 10.5 8 6 12.5', 13),
};
const shot = (name, alt, press = '') => demo(alt, `<div class="photo"><img src="../img/${name}.webp" width="780" height="500" alt="" loading="lazy" decoding="async">${press && `<i data-press="1" style="left:${press[0]}%;top:${press[1]}%"></i>`}</div>`);
const warning = 'Microsoft Defender SmartScreen';
export const langs = `<div class="os langs"><header>鍵盤配置<span data-press="1" data-key><kbd>Win</kbd>+<kbd>空格鍵</kbd></span></header><div><i>ㄅ</i><p>繁體中文 (台灣)<small>微軟注音</small></p></div><div><i>${face(22)}</i><p>繁體中文 (台灣)<small>Typin</small></p></div><footer>更多鍵盤設定</footer></div>`;
const pictures = {
  keep: demo('Edge 的下載清單，按「⋯」選「保留」，再按「刪除」旁的箭頭選「仍要保留」', `<div class="os edge"><div data-until="2"><header><b>下載</b>${icon.folder}${icon.search}${icon.more}</header><div class="row"><span>${icon.shield}</span><p>${setup} 不常下載。開啟前，請確定您信任 ${setup}。</p>${icon.bin}<div class="dots"><i data-press="1">${icon.more}</i><div class="list" data-from="1"><span>${icon.bin}刪除</span><span data-press="2"><i></i>保留</span></div></div></div></div>
<div class="ask" data-from="2"><i class="x">${icon.x}</i><b>開啟之前，請確定您信任 ${setup}</b><p>${warning} 無法驗證此檔案是否安全，因為它不是常用下載項目。</p><em><s>取消</s><s class="del">刪除<i data-press="3">${icon.down}</i></s></em><div class="list" data-from="3"><span data-press="4">仍要保留</span></div></div></div>`),
  smart: demo('「Windows 已保護您的電腦」，先按「其他資訊」，再按「仍要執行」', `<div class="os blue"><i class="x">${icon.x}</i><b>Windows 已保護您的電腦</b><p>${warning} 已防止某個無法辨識的應用程式啟動。執行此應用程式可能會讓您的電腦暴露在風險中。</p><div><u data-press="1" data-until="1">其他資訊</u><p data-from="1">應用程式: ${setup}<br>發行者: 不明的發行者</p></div><em><s data-press="2" data-from="1">仍要執行</s><s>不要執行</s></em></div>`),
  packs: shot('install-packs', '安裝畫面：選擇主題詞庫，按「安裝」', [94.6, 93.6]),
  uac: demo('使用者帳戶控制，按「是」', `<div class="os uac"><i class="x">${icon.x}</i><header>使用者帳戶控制<b>您是否要允許這個來自未知發行者的 App 變更您的裝置?</b></header><div><strong>${setup}</strong><p>發行者: 未知<br>檔案來源: 此電腦上的硬碟</p></div><em><s data-press="1">是</s><s class="no">否</s></em></div>`),
  done: shot('install-done', '安裝畫面：裝好了，按「重新啟動」', [79.2, 62.4]),
  pick: demo('按 Win 和空白鍵，切到「Typin」', langs),
  apps: demo('已安裝的應用程式，按「Typin」右邊的「⋯」，選「解除安裝」', `<div class="os apps"><b><span>應用程式</span><span>${icon.next}</span>已安裝的應用程式</b><div class="find">搜尋應用程式${icon.search}</div><div class="app">${face(30)}<p>Typin<small>${version}<i>|</i>The Typin contributors</small></p><div class="dots"><i data-press="1">${icon.more}</i><div class="list" data-from="1"><span class="off">修改</span><span data-press="2">解除安裝</span></div></div></div></div>`),
  remove: shot('remove', '移除畫面：留著我的詞和設定，或刪除我的詞和設定'),
};

// 詞庫的內容來自 typin-data，用 tools/update-packs.mjs 更新。
const packs = JSON.parse(readFileSync(new URL('./packs.json', import.meta.url), 'utf8'));
const pack = (p) => `<li><div><h3>${esc(p.name)}</h3><small>${p.words.toLocaleString('en-US')} 個詞${p.parts > 1 ? `，${p.parts} 個小詞庫` : ''}</small></div><ul class="words" aria-label="裡面的詞">${p.shown.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>${p.file ? `<a class="btn" href="${p.file}" download="${esc(p.name)}.txt" aria-label="下載${esc(p.name)}">下載</a>` : ''}</li>`;
export const packsPage = page({
  path: 'packs/',
  title: '詞庫市集：免費注音詞庫下載｜Typin 注音輸入法',
  description: `免費下載大家做的注音詞庫：${packs.community.map((p) => p.name).join('、')}。也可以分享自己的詞庫，或許願想要的主題。`,
  body: `<div class="w market"><h1>詞庫市集</h1>
<section><h2>內建</h2><ul class="packs">${packs.official.map(pack).join('\n')}</ul></section>
<section><h2>大家做的</h2><p>下載後，到「Typin」›「詞庫」按「選擇檔案」。</p><ul class="packs">${packs.community.map(pack).join('\n')}</ul></section>
<div class="join"><section><h2>分享你的詞庫</h2><a class="btn" href="${site.data}/tree/main/community#readme">看怎麼做</a></section><section><h2>找不到想要的？</h2><a class="btn" href="${site.data}/issues/new?template=3-wish.yml">去許願</a></section></div></div>`,
});

export const guide = page({
  path: 'guide/',
  title: '安裝與使用說明｜Typin 注音輸入法',
  description: '怎麼在 Windows 11 安裝 Typin 注音輸入法：SmartScreen 警告怎麼處理、怎麼切換輸入法、常用按鍵、更新與移除。',
  body: shell('使用說明', [['install', '安裝'], ['keys', '按鍵'], ['settings', '設定'], ['update', '更新'], ['remove', '移除']], `
<section id="install"><h2>安裝</h2><div class="get">${download()}<small class="need">免費，適用 Windows 11（64 位元）</small></div>
<ol class="steps">
${step('step-1', '下載並打開', 'Edge 說這個檔案不常下載時，按「⋯」選「保留」，再按「刪除」旁的箭頭，選「仍要保留」。', pictures.keep)}
${step('step-2', 'Windows 跳出警告', '按「其他資訊」，再按「仍要執行」。Beta 還沒有程式碼簽章，所以 Windows 認不出是誰做的；這不代表找到病毒。', pictures.smart)}
${step('step-3', '選功能和主題詞庫', '不確定就直接按下一步，之後都能改。', pictures.packs)}
${step('step-4', '允許變更，按「是」', '輸入法要裝給整台電腦，所以需要系統管理員權限。', pictures.uac)}
${step('step-5', '重新啟動電腦', '先存好手邊的東西，再按「重新啟動」。', pictures.done)}
${step('step-6', '切到 Typin，開始打字', `按 ${k('Win', '空白鍵')} 切換輸入法。<a href="../learn/windows-11-zhuyin/#switch">看切換和刪除的教學</a>`, pictures.pick)}
</ol>
<div class="faq"><details id="no-run"><summary>沒有「仍要執行」可以按</summary><p>你的電腦開著「智慧型應用程式控制」，它會擋下所有沒有簽章的程式。請等有簽章的版本，我們不建議為了 Typin 關掉它。</p></details>
<details id="checksum"><summary>想確認檔案沒被改過</summary><p>GitHub 的每個版本都列出安裝檔的 SHA-256。在下載的資料夾開啟 PowerShell，算出來的要一樣：</p><pre tabindex="0"><code>Get-FileHash .\\TypinSetup-*.exe</code></pre></details></div></section>
<section id="keys"><h2>按鍵</h2>
${group('打字時', [
    [k('Enter'), '送出整句'],
    [k('←', '→'), '移到想改的詞'],
    [k('↓'), '打開候選窗'],
    [k('Tab'), '整句換另一種選字'],
    [k('Shift'), '切換中英文'],
    [k('`'), '符號表'],
    [`${k('Ctrl', '2')}～${k('9')}`, '把前面 2 到 9 個字存成自訂詞'],
  ], '<div class="line talk"><div class="ms"><div class="m"><span class="av" style="background:#a45c44" aria-hidden="true">夏</span><span class="b">今天超好玩</span></div><div class="m me"><span class="b">真的</span></div></div><div class="box"><span class="seg">我們</span><span class="seg cur">下次</span><span class="seg">再約</span></div></div>')}
${group('候選窗開著時', [
    [`${k('1')}～${k('0')}`, '選字'],
    [k('`'), '換成表情'],
    [k('Shift', 'Delete'), '別再優先選這個候選'],
  ], `<div class="line"><span class="seg cur">笑死</span>${img('emoji', 468, 78, '候選窗：「笑死」的表情', 'cand')}</div>`)}
${group('送出以後', [[k('Win', '/'), '選起來，重新選字']], `<div class="line"><span class="sel">他</span>說會晚點到${img('again', 560, 40, '候選窗：他、她、它、牠、祂', 'cand')}</div>`)}
</section>
<section id="settings"><h2>設定</h2><p>在開始功能表找「Typin」。</p><picture><source media="(max-width:640px)" srcset="../img/settings-phone.webp" width="400" height="600">${img('settings', 1000, 640, 'Typin 的「輸入」頁', 'full')}</picture></section>
<section id="update"><h2>更新</h2><p>下載新的安裝檔再裝一次，你的詞和設定都會留著。裝完重新啟動電腦，就會換成新版。</p></section>
<section id="remove"><h2>移除</h2><ol class="steps">
${step('remove-1', '按「解除安裝」', '在 Windows「設定」›「應用程式」›「已安裝的應用程式」找到「Typin」。', pictures.apps)}
${step('remove-2', '選要不要留下你的詞和設定', '留著的話，重新安裝就能接著用。刪掉就救不回來。', pictures.remove)}
</ol></section>`),
});

export const faqPage = page({
  path: 'faq/',
  title: '常見問題：選字不準、隱私、安裝警告｜Typin 注音輸入法',
  description: '注音輸入法一直選錯字怎麼辦？打的字會不會被傳出去？Windows 11 安裝時跳出警告正常嗎？Typin 的常見問題與目前的限制。',
  data: [{ '@type': 'FAQPage', inLanguage: 'zh-Hant-TW', mainEntity: faq.flatMap((g) => g.items).map((x) => ({ '@type': 'Question', name: x.q, url: `${site.url}/faq/#${x.id}`, acceptedAnswer: { '@type': 'Answer', text: plain(x.a) } })) }],
  body: shell('常見問題', faq.map((g) => [g.id, g.group]), faq.map((g) => `<section id="${g.id}"><h2>${g.group}</h2>${details(g.items)}</section>`).join('\n')),
});

const day = (d) => { const [y, m, n] = d.split('-').map(Number); return `${y} 年 ${m} 月 ${n} 日`; };
export const changelog = page({
  path: 'changelog/',
  title: '更新日誌｜Typin 注音輸入法',
  description: 'Typin 注音輸入法每個版本新增、改善與修正的內容。',
  body: `<div class="w log"><h1>更新日誌</h1>${releases.map((r) => `<section class="rel"><div><h2>${r.version}</h2>${r.date ? `<time datetime="${r.date}">${day(r.date)}</time>` : '<p class="soon">即將推出</p>'}${r.url ? `<a href="${r.url}">到 GitHub 下載</a>` : ''}</div><div>${r.groups.map(([t, items]) => `<h3>${t}</h3><ul>${items.map((x) => `<li>${x}</li>`).join('')}</ul>`).join('')}</div></section>`).join('')}</div>`,
});

export const notFound = page({ path: '404.html', title: '找不到這一頁｜Typin', description: '這個網址沒有內容。', body: `<div class="w doc"><h1>找不到這一頁</h1><p><a href="${site.url}/">回首頁</a></p></div>` }).replaceAll('="./', `="${site.url}/`).replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex">');

export const llms = `# Typin

> Free, open-source Zhuyin (Bopomofo, 注音) input method for Windows 11, made for Traditional Chinese as used in Taiwan. It chooses characters from the whole sentence with a small model that runs on the user's computer. Typing never uses the network.

## Facts

- Price: free. No paid version, ads, account or telemetry.
- Platform: Windows 11, 64-bit (x64). Not available for macOS, Linux, Android or iOS.
- Keyboard layout: Daqian (大千) only. No Cangjie or Pinyin input.
- Status: ${site.version}. The installer is not code-signed yet, so Windows SmartScreen shows a warning, and it cannot be installed while Smart App Control is on.
- Licence: MIT or Apache-2.0 for the code. Dictionaries and phrase packs have their own licences.
- Features: phrase packs (anime and games, Taiwanese places and roads, slang), emoji and kaomoji from a Chinese word, quick phrases, a learning record that can be read and deleted, correction of slips onto a neighbouring key, choosing again for text already sent, mixed Chinese and English, similar sounds, reading lookup, numerals and dates.
- Import: word lists (text or CSV) and user dictionaries from 新酷音, 小麥注音, 威注音 and Microsoft Bopomofo.
- Measured on an Intel Core i5-13600KF with every phrase pack on (development build, 2026-12-28): model 21 MB, peak memory about 90 MB, 99% of keys within 3 ms, start in about 0.08 s.
- ${accuracyFact}

## When it fits

- Good fit: people in Taiwan who type Zhuyin on Windows 11 and want whole-sentence character choice, offline typing, or built-in words for anime, games, places and slang.
- Not a fit: 32-bit programs, keyboard layouts other than Daqian, computers that need signed software, or systems other than Windows 11.

## Pages

- [首頁](${site.url}/): features with examples
- [詞庫市集](${site.url}/packs/): built-in phrase packs, and lists made by users to download
- [使用說明](${site.url}/guide/): install, keys, update, remove
- [教學](${site.url}/learn/): what to do when a Zhuyin input method picks wrong characters, and how to add, switch and remove Zhuyin input methods in Windows 11
- [常見問題](${site.url}/faq/): character choice, privacy, warnings, limits
- [選字準不準？](${site.url}/accuracy/): accuracy, typical mistakes, how it was tested, limits, speed and memory
- [更新日誌](${site.url}/changelog/): changes in each version
- [Source code](${site.repo})
- [Download](${site.download})

## 常見問題

${faq.flatMap((g) => g.items).map((x) => `### ${x.q}\n\n${plain(x.a)}`).join('\n\n')}
`;
