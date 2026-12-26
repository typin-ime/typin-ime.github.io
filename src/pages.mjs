import { site, page, download, details, plain } from './parts.mjs';
import { faq } from './faq.mjs';
import { releases } from './changelog.mjs';

const step = (n, title, text, extra = '') => `<li id="step-${n}"><div><h3>${title}</h3><p>${text}</p></div>${extra}</li>`;
const pic = (n, alt) => `<img src="../img/install-${n}.webp" width="780" height="500" alt="${alt}" loading="lazy" decoding="async">`;
const table = (rows) => `<table><thead><tr><th scope="col">按鍵</th><th scope="col">作用</th></tr></thead><tbody>${rows.map(([k, d]) => `<tr><td>${k}</td><td>${d}</td></tr>`).join('')}</tbody></table>`;
const k = (...a) => a.map((x) => `<kbd>${x}</kbd>`).join(' ');

export const guide = page({
  path: 'guide/',
  title: '安裝與使用說明｜Typin 注音輸入法',
  description: '怎麼在 Windows 11 安裝 Typin 注音輸入法：SmartScreen 警告怎麼處理、怎麼切換輸入法、常用按鍵、更新與移除。',
  body: `<div class="w doc"><h1>使用說明</h1>
<nav class="toc" aria-label="這一頁"><a href="#install">安裝</a><a href="#keys">按鍵</a><a href="#settings">設定</a><a href="#update">更新</a><a href="#remove">移除</a></nav>
<section id="install"><h2>安裝</h2><p>需要 64 位元的 Windows 11。</p><div class="get">${download()}<small class="need">免費，適用 Windows 11</small></div>
<ol class="steps">
${step(1, '下載並打開', '瀏覽器說這個檔案不常下載時，選「保留」。')}
${step(2, '出現「Windows 已保護您的電腦」', '按「其他資訊」，再按「仍要執行」。Beta 還沒有程式碼簽章，所以 Windows 認不出是誰做的；這不代表找到病毒。')}
${step(3, '選功能和主題詞庫', '不確定就直接按下一步，之後都能改。', pic(3, '安裝畫面：選擇主題詞庫，有動漫與遊戲、台灣地名與路名、流行語'))}
${step(4, 'Windows 問要不要允許變更，按「是」', '發行者會顯示「不明」。輸入法要裝給整台電腦，所以需要系統管理員權限。')}
${step(5, '試打看看', `按 ${k('Win', '空白鍵')} 切到「Typin 注音」。`, pic(5, '安裝完成的畫面，可以直接試打'))}
</ol>
<h3>沒有「仍要執行」可以按</h3><p>你的電腦開著「智慧型應用程式控制」，它會擋下所有沒有簽章的程式。請等有簽章的版本，我們不建議為了 Typin 關掉它。</p>
<h3>想確認檔案沒被改過</h3><p>GitHub 的每個版本都列出安裝檔的 SHA-256。在下載的資料夾開啟 PowerShell，算出來的要一樣：</p><pre tabindex="0"><code>Get-FileHash .\\TypinSetup-*.exe</code></pre></section>
<section id="keys"><h2>按鍵</h2>${table([
    [k('Enter'), '送出整句'],
    [k('←', '→'), '移到想改的詞'],
    [k('↓'), `打開候選窗，用 ${k('1')} 到 ${k('0')} 選字`],
    [k('Tab'), '整句換另一種選字'],
    [k('Shift'), '切換中英文'],
    [k('`'), '符號表；候選窗開著時是表情'],
    [k('Win', '/'), '重選已經送出的字'],
    [`${k('Ctrl', '2')} 到 ${k('9')}`, '把前面 2 到 9 個字存成自訂詞'],
    [k('Shift', 'Delete'), '別再優先選這個候選'],
  ])}</section>
<section id="settings"><h2>設定</h2><p>在開始功能表找「Typin 設定」。中英混打、模糊音、自動補聲調與讀音查詢都在這裡打開，主題詞庫也在這裡開關和匯入。</p></section>
<section id="update"><h2>更新</h2><p>下載新的安裝檔再裝一次，你的詞和設定都會留著。已經開著的程式要關掉重開，才會用到新版。</p></section>
<section id="remove"><h2>移除</h2><p>到「設定」›「應用程式」›「已安裝的應用程式」，找到「Typin 注音」，按「解除安裝」。你的詞和設定會留在 <code>%APPDATA%\\Typin</code>，不要了就把那個資料夾刪掉。</p></section>
</div>`,
});

export const faqPage = page({
  path: 'faq/',
  title: '常見問題：選字不準、隱私、安裝警告｜Typin 注音輸入法',
  description: '注音輸入法一直選錯字怎麼辦？打的字會不會被傳出去？Windows 11 安裝時跳出警告正常嗎？Typin 注音的常見問題與目前的限制。',
  data: [{ '@type': 'FAQPage', inLanguage: 'zh-Hant-TW', mainEntity: faq.flatMap((g) => g.items).map((x) => ({ '@type': 'Question', name: x.q, url: `${site.url}/faq/#${x.id}`, acceptedAnswer: { '@type': 'Answer', text: plain(x.a) } })) }],
  body: `<div class="w doc"><h1>常見問題</h1>${faq.map((g) => `<section><h2>${g.group}</h2>${details(g.items)}</section>`).join('\n')}</div>`,
});

const day = (d) => { const [y, m, n] = d.split('-').map(Number); return `${y} 年 ${m} 月 ${n} 日`; };
export const changelog = page({
  path: 'changelog/',
  title: '更新日誌｜Typin 注音輸入法',
  description: 'Typin 注音輸入法每個版本新增、改善與修正的內容。',
  body: `<div class="w log"><h1>更新日誌</h1>${releases.map((r) => `<section class="rel"><div><h2>${r.version}</h2>${r.date ? `<time datetime="${r.date}">${day(r.date)}</time>` : '<p class="soon">即將推出</p>'}${r.url ? `<a href="${r.url}">到 GitHub 下載</a>` : ''}</div><div>${r.groups.map(([t, items]) => `<h3>${t}</h3><ul>${items.map((x) => `<li>${x}</li>`).join('')}</ul>`).join('')}</div></section>`).join('')}</div>`,
});

export const notFound = page({ path: '404.html', title: '找不到這一頁｜Typin 注音', description: '這個網址沒有內容。', body: `<div class="w doc"><h1>找不到這一頁</h1><p><a href="${site.url}/">回首頁</a></p></div>` }).replaceAll('="../', `="${site.url}/`).replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex">');

export const llms = `# Typin 注音 (Typin Zhuyin)

> Free, open-source Zhuyin (Bopomofo, 注音) input method for Windows 11, made for Traditional Chinese as used in Taiwan. It chooses characters from the whole sentence with a small model that runs on the user's computer. Typing never uses the network.

## Facts

- Price: free. No paid version, ads, account or telemetry.
- Platform: Windows 11, 64-bit (x64). Not available for macOS, Linux, Android or iOS.
- Keyboard layout: Daqian (大千) only. No Cangjie or Pinyin input.
- Status: ${site.version}. The installer is not code-signed yet, so Windows SmartScreen shows a warning, and it cannot be installed while Smart App Control is on.
- Licence: MIT or Apache-2.0 for the code. Dictionaries and phrase packs have their own licences.
- Features: phrase packs (anime and games, Taiwanese places and roads, slang), emoji and kaomoji from a Chinese word, quick phrases, a learning record that can be read and deleted, correction of slips onto a neighbouring key, choosing again for text already sent, mixed Chinese and English, similar sounds, reading lookup, numerals and dates.
- Import: word lists (text or CSV) and user dictionaries from 新酷音, 小麥注音, 威注音 and Microsoft Bopomofo.
- Measured on an Intel Core i5-13600KF with every phrase pack on (development build, 2026-12-27): model 21 MB, peak memory about 107 MB, 99% of keys within 3 ms, start in about 0.13 s.

## When it fits

- Good fit: people in Taiwan who type Zhuyin on Windows 11 and want whole-sentence character choice, offline typing, or built-in words for anime, games, places and slang.
- Not a fit: 32-bit programs, keyboard layouts other than Daqian, computers that need signed software, or systems other than Windows 11.

## Pages

- [首頁](${site.url}/): features with examples
- [使用說明](${site.url}/guide/): install, keys, update, remove
- [常見問題](${site.url}/faq/): character choice, privacy, warnings, limits
- [更新日誌](${site.url}/changelog/): changes in each version
- [Source code](${site.repo})
- [Download](${site.download})

## 常見問題

${faq.flatMap((g) => g.items).map((x) => `### ${x.q}\n\n${plain(x.a)}`).join('\n\n')}
`;
