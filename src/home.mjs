import { site, page, download, details } from './parts.mjs';
import { faq } from './faq.mjs';

const caps = '<svg class="caps" width="104" height="10" viewBox="0 0 104 10" fill="none" stroke="currentColor" aria-hidden="true"><path d="M0 5.5h10M47.500.5h9v9h-9zM94 0l10 10M104 0 94 10"/></svg>'.replace('47.500.5', '47.5 .5');
const faces = { 阿哲: ['#527387', '哲'], 小夏: ['#a45c44', '夏'], 阿明: ['#6a754a', '明'] };
export const from = (name, text, time = '') => `<div class="m"><span class="av" style="background:${faces[name][0]}" aria-hidden="true">${faces[name][1]}</span><div><div class="n">${name}</div><span class="b">${text}</span></div>${time && `<time>${time}</time>`}</div>`;
const mine = (text, time = '') => `<div class="m me"><span class="b">${text}</span>${time && `<time>已讀 3<br>${time}</time>`}</div>`;
export const chat = (title, count, body, box = '') => `<div class="win chat"><div class="hd">${title}${count ? `<span>${count}</span>` : ''}${caps}</div><div class="ms">${body}</div>${box}</div>`;
const app = (title, body) => `<div class="win"><div class="bar">${title}${caps}</div>${body}</div>`;
const shot = (name, w, h, alt) => `<img class="cand" src="./img/${name}.webp" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async">`;
// 開場對話裡的「不糾」「別片」是故意選錯的字。
const keys = (...syllables) => `<div class="keys" aria-hidden="true">${syllables.map((s) => `<span>${s.map((k) => (k.length > 1 ? `<i class="bad" data-w="${k.slice(1)}">${k[0]}</i>` : `<i>${k}</i>`)).join('')}</span>`).join('')}</div>`;

const also = [
  ['模糊音', 'ㄣㄥ、ㄓㄗ不分也能打'],
  ['聲調漏打了', '少按也幫你猜'],
  ['讀音查詢', '不會念的字，直接看注音'],
  ['數字與日期', '1234 變壹仟貳佰參拾肆'],
  ['臺還是台', '選一次就統一'],
  ['自訂詞', '綽號、店名，加一次就好'],
  ['舊的詞帶過來', '從其他注音輸入法匯入'],
  ['標點照你的習慣', '半形、全形都可以'],
  ['快捷鍵可以改', '撞到就換一組'],
];

const body = `
<section class="w hero"><div><h1>打字，<br>不該這麼累。</h1><div class="get">${download()}<small class="need">免費的注音輸入法，<span class="nb">適用 Windows 11</span></small></div><p class="ver">${site.version}<a href="./changelog/">更新日誌</a></p></div>
${chat('週末要幹嘛', '4', from('阿哲', '昨天去吃燒肉 超爽', '22:14') + mine('不糾', '22:14') + from('阿哲', '糾什麼', '22:15') + mine('不揪！！', '22:15') + from('小夏', '我也有去欸', '22:16') + mine('別片', '22:16') + from('小夏', '有片啊 要看嗎', '22:16'))}</section>

<section class="w sec"><h2>主題詞庫，要哪包開哪包</h2><p class="sub">裝好就能用，也能匯入自己的。</p><div class="tri">
<figure>${chat('今晚不睡', '', from('阿明', '<mark>芙莉蓮</mark>跟<mark>炭治郎</mark>打誰會贏') + mine('你先把作業交了'))}<figcaption>動漫與遊戲</figcaption></figure>
<figure>${app('環島行程', '<div class="memo">第一天　<mark>鹿港</mark>老街<br>第二天　<mark>七股</mark>鹽山<br>第三天　<mark>太麻里</mark>看日出<br>第四天　<mark>太魯閣</mark></div>')}<figcaption>台灣地名與路名</figcaption></figure>
<figure>${app('飲料店打工筆記', '<div class="memo"><mark>四季春珍波椰</mark>　半糖少冰<br><mark>翡翠檸檬</mark>　去冰<br><mark>芋泥波波鮮奶</mark>　微糖少冰<br>店長要喝的　正常冰</div>')}<figcaption>你自己匯入的</figcaption></figure>
</div></section>

<section class="w sec split flip"><div class="text"><h2>打字打到一半，<br>換成表情</h2><p>選字時按 <kbd>\`</kbd>。</p></div>
${chat('週末要幹嘛', '4', from('小夏', '他把報告寄給教授的時候', '22:31') + from('小夏', '附件放成迷因圖', '22:31'), `<div class="box"><span class="seg cur">笑死</span>${shot('emoji', 468, 78, 'Typin 的候選窗：「笑死」的表情，有 😂 🤣 😄 和顏文字')}</div>`)}</section>

<section class="w sec split"><div class="text"><h2>快速片語，<br>一長串只打兩個字</h2><p>地址、信箱、統編都可以。</p></div>
${app('新郵件', `<div class="txt">您好，包裹請寄到<br><span class="seg cur">地址</span>${shot('phrase', 726, 40, 'Typin 的候選窗：打「地址」，第二個候選是臺北市信義區市府路 1 號')}<span>有問題請寫信到 hello@example.com</span></div>`)}</section>

<section class="w sec split flip"><div class="text"><h2>學習紀錄，<br>由你決定留不留</h2><p>每一筆都看得到、刪得掉。</p></div>
<picture><source media="(max-width:640px)" srcset="./img/learned-phone.webp" width="400" height="620"><img class="panel" src="./img/learned.webp" width="560" height="575" alt="Typin 的學習紀錄：列出外燴、佳穎、職涯三個詞的注音、強度與刪除按鈕，最下面可以忘記全部" loading="lazy" decoding="async"></picture></section>

<section class="w sec split"><div class="text"><h2>鄰鍵容錯，<br>按歪了幫你猜</h2><p>不用刪掉重來。</p></div>
<div class="win slip" role="img" aria-label="ㄙ按成隔壁的ㄖ，還是打出「笑死別騙」；ㄔ按成隔壁的ㄕ，還是打出「他又暈船了」">${keys(['ㄒ', 'ㄧ', 'ㄠ', 'ˋ'], ['ㄖ本來要按ㄙ', 'ˇ'], ['ㄅ', 'ㄧ', 'ㄝ', 'ˊ'], ['ㄆ', 'ㄧ', 'ㄢ', 'ˋ'])}<div class="type"><span class="seg">笑死別騙</span></div>${keys(['ㄊ', 'ㄚ'], ['ㄧ', 'ㄡ', 'ˋ'], ['ㄩ', 'ㄣ'], ['ㄕ本來要按ㄔ', 'ㄨ', 'ㄢ', 'ˊ'], ['ㄌ', 'ㄜ', '˙'])}<div class="type"><span class="seg">他又暈船了</span></div></div></section>

<section class="w sec two">
<div><div class="shot"><div class="pane"><span class="sel">他</span>說會晚點到${shot('again', 560, 40, 'Typin 的候選窗：他、她、它、牠、祂')}</div></div><h2>重新選字</h2><p>選起來，按 <kbd>Win</kbd> <kbd>/</kbd>。</p></div>
<div><div class="shot"><div class="pane"><span class="seg">這個 bug 我明天再修</span><br><span class="seg">記得帶 switch 來</span><br><span class="seg">今晚 deadline 救命</span></div></div><h2>中英混打</h2><p>不用一直按 <kbd>Shift</kbd>。</p></div>
</section>

<section class="w sec"><h2>整句選字的模型，<span class="nb">只有 21 MB</span></h2><dl class="spec"><div><dt>選字模型</dt><dd>21 MB</dd></div><div><dt>記憶體</dt><dd>約 90 MB</dd></div><div><dt>按一個鍵</dt><dd>3 毫秒內</dd></div><div><dt>啟動</dt><dd>0.08 秒</dd></div></dl><p class="note">不同 CPU 可能有不同結果。<a href="./faq/#speed">怎麼量的</a></p></section>

<section class="w sec"><h2>還有這些</h2><div class="also">${also.map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></section>

<section class="w sec"><h2>你打的字，只屬於你</h2><p class="sub">打字不連網，也不用帳號。</p></section>

<section class="w sec"><h2>大家會問的</h2>${details(faq.flatMap((g) => g.items).filter((x) => x.home).sort((a, b) => (b.id === 'smartscreen') - (a.id === 'smartscreen')), 0)}<p class="more"><a href="./faq/">看全部問題</a></p></section>

<section class="w end"><h2>下次，記得揪。</h2>${download()}</section>`;

export const home = page({
  path: '',
  title: 'Typin｜免費、離線的 Windows 11 注音輸入法',
  description: '免費、開放原始碼的 Windows 11 注音輸入法，看整句話選字，打字不連網。內建動漫、台灣地名與流行語詞庫，還有表情符號、快速片語、鄰鍵容錯與中英混打。',
  data: [{
    '@type': 'SoftwareApplication',
    name: 'Typin',
    alternateName: 'Typin 注音輸入法',
    description: '免費、開放原始碼、離線運作的 Windows 11 注音輸入法，為台灣的繁體中文設計。',
    url: `${site.url}/`,
    image: `${site.url}/img/og.png`,
    applicationCategory: 'UtilitiesApplication',
    applicationSubCategory: 'Input method editor (Zhuyin / Bopomofo)',
    operatingSystem: 'Windows 11 (x64)',
    softwareVersion: site.softwareVersion,
    inLanguage: 'zh-Hant-TW',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'TWD' },
    downloadUrl: site.download,
    releaseNotes: `${site.url}/changelog/`,
    license: `${site.repo}/blob/main/LICENSE-MIT`,
    sameAs: [site.repo],
    featureList: ['整句選字', '離線運作', '主題詞庫（動漫與遊戲、台灣地名與路名、流行語）', '表情符號與顏文字', '快速片語', '可檢視與刪除的學習紀錄', '鄰鍵容錯', '重新選字', ...also.slice(0, 1).map((x) => x[0]), '中英混打', '匯入其他注音輸入法的使用者詞庫'],
  }, { '@type': 'WebSite', name: 'Typin', alternateName: 'Typin 注音輸入法', url: `${site.url}/`, inLanguage: 'zh-Hant-TW' }],
  body,
});
