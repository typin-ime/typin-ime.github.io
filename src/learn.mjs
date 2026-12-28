import { site, page } from './parts.mjs';
import { k, langs, icon } from './pages.mjs';
import { chat, from } from './home.mjs';

// 例子都是 Typin 真的打得出來的結果。Windows 的選項名稱以微軟的說明為準。
const typed = `<figure class="flow"><div><span class="seg cur">我在一</span></div><div><span class="seg cur">我<mark>再</mark>一次</span></div></figure>`;
const pick = (root) => `<figure>${chat('期末報告', '4', from('阿哲', '小夏人勒', '13:02'), `<div class="box"><span class="seg cur">他</span><span class="seg">說</span><span class="seg">會</span><span class="seg">晚點</span><span class="seg">到</span><img class="cand" src="${root}img/again.webp" width="560" height="40" alt="候選窗：他、她、它、牠、祂" loading="lazy" decoding="async"></div>`)}</figure>`;
// 照 Windows 11 26H2 的「設定」畫。hit 是要按的地方。
const ime = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M13 17H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h15a2 2 0 0 1 2 2v2M6 9h.01M9.500 9h.01M13 9h.01M16.500 9h.01M7.500 12.500h.01M11 12.500h.01"/><rect x="16" y="11.500" width="6" height="9" rx="3"/><path d="M19 14v1.500"/></svg>'.replaceAll('500', '5');
const drag = '<svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor"><circle cx="5" cy="3" r="1.2"/><circle cx="11" cy="3" r="1.2"/><circle cx="5" cy="8" r="1.2"/><circle cx="11" cy="8" r="1.2"/><circle cx="5" cy="13" r="1.2"/><circle cx="11" cy="13" r="1.2"/></svg>';
const settings = (alt, path, rows) => `<figure><div class="scene boards" role="img" aria-label="示意圖：${alt}"><div class="os apps"><b>${path.map((p, i) => (i === path.length - 1 ? p : `<span>${p}</span><span>${icon.next}</span>`)).join('')}</b>${rows}</div></div></figure>`;
const row = (lead, name, sub, end) => `<div class="app">${lead}<p>${name}${sub && `<small>${sub}</small>`}</p>${end}</div>`;
const dots = (hit) => `<span class="dot${hit ? ' hit' : ''}">${icon.more}</span>`;
const installed = (hit) => row('', '已安裝的鍵盤', '針對特定語言的鍵盤配置及輸入選項', `<s${hit ? ' class="hit"' : ''}>新增鍵盤</s>`);
const arrow = (d) => `<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const parts = '語言套件， 文字轉換語音， 語音辨識， 手寫， 基本鍵入';
const options = ['語言與地區', '選項'];
const board = {
  language: settings('「語言與地區」，按「繁體中文 (台灣)」右邊的「⋯」，選「語言選項」', ['時間與語言', '語言與地區'], row('', '慣用語言', 'Microsoft Store 應用程式將會以此清單的第一個支援語言顯示', '<s class="go-blue">新增語言</s>') + row(drag, '繁體中文 (台灣)', parts, dots(true)) + row(drag, '英文 (美國)', parts, '') + `<div class="menu2 over"><span class="hit">${icon.more}語言選項</span><span class="off">${arrow('M8 13.5v-11M3.5 7 8 2.5 12.5 7')}上移</span><span>${arrow('M8 2.5v11M3.5 9 8 13.5 12.5 9')}下移</span><span class="off">${icon.bin}移除</span></div>`),
  add: settings('「已安裝的鍵盤」，按「新增鍵盤」', options, installed(true) + row(ime, 'Typin', '輸入法', dots())),
  list: `<figure><div class="scene pick" role="img" aria-label="示意圖：按「新增鍵盤」跳出的清單，選「微軟注音」"><div class="os">${['Microsoft 速成', 'Typin', '中文繁體大易', '中文繁體行列', '微軟注音'].map((n) => `<div${n === 'Typin' ? ' class="off"' : n === '微軟注音' ? ' class="hit"' : ''}>${ime}<p>${n}<small>輸入法</small></p></div>`).join('')}</div></div></figure>`,
  remove: settings('按「微軟注音」右邊的「⋯」，選「移除」', options, installed() + row(ime, 'Typin', '輸入法', dots()) + row(ime, '微軟注音', '輸入法', dots(true)) + `<div class="menu2"><span>${icon.more}鍵盤選項</span><span class="hit">${icon.bin}移除</span></div>`),
  first: settings('「進階鍵盤設定」的「覆寫預設輸入法」', ['時間與語言', '輸入', '進階鍵盤設定'], `<strong>覆寫預設輸入法</strong><p>如果您想要使用的輸入法與語言清單中的第一個輸入法不同，請在這裡選擇</p><s class="drop hit">使用語言清單 (建議)${icon.down}</s>`),
  tray: `<figure><div class="scene tray" role="img" aria-label="示意圖：工作列右邊，時間旁邊寫著「ENG」的地方"><svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10l4-4 4 4"/></svg><span class="hit">ENG</span><svg viewBox="0 0 16 16" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6v4h2.500L8 13V3L4.500 6zM10.500 6a3 3 0 0 1 0 4M12.500 4a6 6 0 0 1 0 8"/></svg><time>上午 10:08<br>2026/12/29</time></div></figure>`.replaceAll('.500', '.5'),
};

const articles = [
  {
    slug: 'wrong-characters',
    title: '注音輸入法一直選錯字怎麼辦',
    heading: '<span class="nb">注音輸入法</span><span class="nb">一直選錯字怎麼辦</span>',
    description: '「我做好了」打成「我坐好了」？注音選錯字通常不用刪掉重打。這篇寫怎麼換字、人名怎麼存，還有連音都不對的時候要檢查哪裡。',
    published: '2026-12-29',
    toc: [['whole', '先把整句打完'], ['pick', '按 ↓ 換字'], ['names', '朋友的名字'], ['layout', '連音都不對'], ['other', '換一套試試']],
    body: (root) => `<p>群組在問報告進度，你想回「我做好了」，送出去卻變成「我坐好了」，下面馬上有人叫你坐著別動。打注音很難完全躲掉這種錯，不過大部分不用刪掉重打，改一下就好。</p>
<h2 id="whole">先把整句打完</h2>
<p>光是 ㄕˋ 這個音，Typin 的詞庫裡就有九十幾個字，是、事、市、試、室都算，所以你只打一個 ㄕˋ 的時候，輸入法也只能猜，要多打幾個字它才比較猜得到。像「我再一次」，在 Typin 裡打到一半還是「我在一」，等最後的「次」打完，「在」才自己換成「再」。</p>
${typed}
<p>所以中間看到錯字可以先不管，打完再看。如果你習慣打兩個字就按一次 ${k('Enter')}，字送出去以後輸入法就不會再動它，前面的錯字也就沒機會自己改回來了。</p>
<h2 id="pick">打完還是錯，按 ↓ 換字</h2>
<p>刪掉重打多半沒用，因為你打的音一樣，它猜的也會一樣。比較快的是用 ${k('←')} 移到錯的那個字，按 ${k('↓')} 從候選字裡挑對的。像「他」和「她」念起來一樣，輸入法又不知道你在講誰，就只能這樣選。</p>
${pick(root)}
<h2 id="names">朋友的名字每次都要重選</h2>
<p>詞庫裡通常沒有你朋友的名字，像「陳宥蓁」，輸入法只能一個字一個字猜，不如自己存成一個詞。用 Typin 的話，先把三個字都選對，再按 ${k('Ctrl')} ${k('3')}，前面三個字就存起來了，兩個字的名字就改按 ${k('2')}，最多可以存到九個字。</p>
<h2 id="layout">打出來連音都不對</h2>
<p>想打「你好」，出來的字念起來根本不是「你好」，那就跟選字沒關係了，先檢查鍵盤配置是不是被改到。用微軟注音的話，到<a href="../windows-11-zhuyin/#add">「已安裝的鍵盤」</a>按它右邊的「⋯」，選「鍵盤選項」›「按鍵指派」，看「鍵盤配置」是不是「標準」。</p>
<h2 id="other">換一套試試</h2>
<p>都試過了還是常常選錯，可以換一套輸入法。我們自己做了一套叫 Typin，選字的時候會看整句和前面的文字，免費，打字也不用連網。現在還是測試版，只能裝在 64 位元的 Windows 11，不過微軟注音不用移除，兩個可以一起裝，用不習慣再切回去。</p>
<p class="go"><a href="${site.download}">下載 Typin</a><a href="${root}guide/">看安裝說明</a></p>`,
  },
  {
    slug: 'windows-11-zhuyin',
    title: 'Windows 11 怎麼新增、切換和刪除注音輸入法',
    heading: '<span class="nb">Windows 11</span> <span class="nb">怎麼新增、切換</span><span class="nb">和刪除注音輸入法</span>',
    description: '新電腦找不到注音、切換時多出用不到的輸入法、開機後不是你要的那一個，都在 Windows 11 的「語言與地區」和「輸入」裡改。',
    published: '2026-12-29',
    toc: [['add', '新增注音'], ['switch', '切換輸入法'], ['remove', '刪掉用不到的'], ['default', '開機先用哪一個']],
    body: (root) => `<p>新電腦打開只能打英文，找不到注音，或是反過來，清單裡多了幾個用不到的，每次切換都要多按好幾下。這兩種情況都是在同一個設定頁裡改。</p>
<h2 id="add">新增注音</h2>
<ol>
<li><p>打開「設定」›「時間與語言」›「語言與地區」，按「繁體中文 (台灣)」右邊的「⋯」，選「語言選項」。清單裡沒有繁體中文的話，先按「新增語言」把它裝起來。</p>${board.language}</li>
<li><p>往下捲到最底下的「鍵盤」，按「新增鍵盤」。</p>${board.add}</li>
<li><p>選「微軟注音」。它排在比較後面，沒看到就往下捲，變成灰色的是已經加過的。</p>${board.list}</li>
</ol>
<p>另外下載的輸入法通常不用自己加，像 Typin 裝好、重新開機以後，就會出現在這個清單裡。</p>
<h2 id="switch">切換輸入法</h2>
<p>按住 ${k('Win')} 不放，再按 ${k('空白鍵')}，每按一下會換到下一個，停在你要的那個放開就好。不想記按鍵的話，用滑鼠按工作列右邊、時間旁邊的輸入法圖示也可以選，像現在是英文的話，那裡會寫「ENG」。</p>
${board.tray}
<p>兩種方式都會跳出這個清單，藍色直線標的是正在用的那個。</p>
<figure><div class="scene">${langs}</div></figure>
<p>如果是注音打到一半突然變成英文，通常只是不小心按到 ${k('Shift')}，再按一次就會變回中文，不用切換輸入法。</p>
<h2 id="remove">刪掉用不到的</h2>
<p>回到剛剛的「已安裝的鍵盤」，按那個輸入法右邊的「⋯」，選「移除」。之後想用，照前面的步驟再加回來就行。如果「移除」是灰色的，代表這個語言只剩它一個，要先新增別的才刪得掉。</p>
${board.remove}
<p>切換時一直出現的英文鍵盤，通常是跟著「英文 (美國)」這個語言來的，所以要回到「語言與地區」，把整個英文移除。Windows 的介面本身就是英文的話，要先換成中文才能移除。</p>
<p>另外下載的輸入法從這裡移除，只是不會再出現在清單裡，程式還留在電腦上。要整個刪掉，得到「設定」›「應用程式」›「已安裝的應用程式」解除安裝。</p>
<h2 id="default">開機先用哪一個</h2>
<p>Windows 平常會先用語言清單裡的第一個輸入法。想換成別的，到「設定」›「時間與語言」›「輸入」›「進階鍵盤設定」，把「使用語言清單 (建議)」改成你平常用的那個。</p>
${board.first}`,
  },
];

const url = (a) => `learn/${a.slug}/`;
const crumbs = (list) => ({ '@type': 'BreadcrumbList', itemListElement: list.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${site.url}/${path}` })) });
const day = (d) => { const [y, m, n] = d.split('-').map(Number); return `<time datetime="${d}">${y} 年 ${m} 月 ${n} 日</time>`; };
const more = (a) => { const b = articles[(articles.indexOf(a) + 1) % articles.length]; return `<a class="next" href="../${b.slug}/"><small>接著看</small>${b.title}</a>`; };

export const learnPages = {
  'learn/': page({
    path: 'learn/',
    title: '注音輸入法教學｜Typin 注音輸入法',
    description: '注音輸入法選錯字怎麼辦，還有其他打注音會遇到的問題。',
    data: [crumbs([['Typin', ''], ['教學', 'learn/']])],
    body: `<div class="w learn"><h1>教學</h1><ul>${articles.map((a) => `<li><a href="${a.slug}/"><h2>${a.title}</h2></a>${day(a.published)}</li>`).join('')}</ul></div>`,
  }),
  ...Object.fromEntries(articles.map((a) => [url(a), page({
    path: url(a),
    title: `${a.title}｜Typin 注音輸入法`,
    description: a.description,
    data: [
      { '@type': 'Article', headline: a.title, description: a.description, inLanguage: 'zh-Hant-TW', datePublished: a.published, dateModified: a.updated ?? a.published, mainEntityOfPage: `${site.url}/${url(a)}`, author: { '@type': 'Organization', name: 'Typin', url: `${site.url}/` } },
      crumbs([['Typin', ''], ['教學', 'learn/'], [a.title, url(a)]]),
    ],
    body: `<article class="w art"><header>${day(a.updated ?? a.published)}<h1>${a.heading}</h1></header><nav class="toc" aria-label="這一頁">${a.toc.map(([id, t]) => `<a href="#${id}">${t}</a>`).join('')}</nav><div class="prose">${a.body('../../')}${more(a)}</div></article>`,
  })])),
};
