import { site, page } from './parts.mjs';

// 0.1.1 的分數，題目在 typin 的 comparison/questions.tsv。換版本時整份重跑，不能只改其中一個數字。
// 例子都是這次真的打錯的句子。
const wrong = ['誠摯邀請您蒞臨<mark>要</mark>畫廊', '<mark>在</mark>走入街區', '<mark>他</mark>說很久沒看到你了'];

const body = `<p class="answer">737 句不選字直接打，整句都對的有 657 句，89.1%。</p>
<table class="nums"><thead><tr><th scope="col">打什麼</th><th scope="col">句數</th><th scope="col">整句都對</th><th scope="col">比例</th></tr></thead><tbody>
<tr><th scope="row">健康新聞</th><td>321</td><td>303</td><td>94.4%</td></tr>
<tr><th scope="row">藝文活動介紹</th><td>416</td><td>354</td><td>85.1%</td></tr>
<tr class="sum"><th scope="row">合計</th><td>737</td><td>657</td><td>89.1%</td></tr>
<tr><th scope="row">聊天（自己出的題目，不算進合計）</th><td>110</td><td>108</td><td>98.2%</td></tr>
</tbody></table>
<p>有一個字錯，整句就算錯。</p>
<h2 id="wrong">哪些字會錯</h2>
<p>錯最多的是人名和店名，詞庫裡沒有「曜畫廊」，打出來就變成「要畫廊」。「再」和「在」、「她」和「他」也會錯，兩個字同音，放進句子裡都通，Typin 只能猜一個。</p>
<figure class="flow">${wrong.map((x) => `<div><span class="seg">${x}</span></div>`).join('')}</figure>
<p>選錯了就<a href="../learn/wrong-characters/">按 ↓ 換掉</a>，常打的名字可以存成自訂詞。</p>
<h2 id="how">題目和測法</h2>
<p>題目是國民健康署的新聞和文化部的藝文活動介紹，只挑 2026 年 12 月以後的文章。測的是剛裝好的 Typin 0.1.1，主題詞庫全開，沒有學習紀錄。聊天那 110 句是我們自己寫的，所以分開算。</p>
<p>12 月 27 日用舊版測過同一份題目，那次是 87.0%。之後詞庫補了一批詞，「健康幣」也在裡面，而題目有 19 句用到這個詞，扣掉這 19 句，新版是 89.0%。</p>
<p>每家輸入法測的題目不同，這個分數不能拿去跟別家公布的數字比。<a href="${site.repo}/tree/main/comparison">題目和計分規則</a>放在 GitHub，想自己測可以直接拿去用。</p>
<p>這次是 2026 年 12 月 31 日測的，95% 信賴區間是 86.7% 到 91.2%。</p>
<h2 id="speed">速度和記憶體</h2>
<table class="nums"><tbody>
<tr><th scope="row">選字模型的大小</th><td>21 MB</td></tr>
<tr><th scope="row">記憶體最多用到</th><td>約 90 MB</td></tr>
<tr><th scope="row">99% 的按鍵算完的時間</th><td>3 毫秒內</td></tr>
<tr><th scope="row">啟動</th><td>約 0.08 秒</td></tr>
</tbody></table>
<p>12 月 28 日在 Intel Core i5-13600KF 上量的，用的是開發中的版本，主題詞庫全開，沒有用到顯示卡。別台電腦量出來會不一樣。</p>`;

export const accuracy = page({
  path: 'accuracy/',
  title: 'Typin 選字準不準？｜Typin 注音輸入法',
  description: '737 句新聞和藝文活動介紹，不選字直接打，整句都對的有 657 句。哪些字會錯、題目和測法、速度和記憶體都在這裡。',
  body: `<article class="w art"><header><h1><span class="nb">Typin 選字</span><span class="nb">準不準？</span></h1></header><nav class="toc" aria-label="這一頁"><a href="#wrong">哪些字會錯</a><a href="#how">題目和測法</a><a href="#speed">速度和記憶體</a></nav><div class="prose">${body}</div></article>`,
});
export const accuracyFact = `Accuracy of ${site.version}, tested 2026-12-31 on 737 sentences from Taiwanese health news and arts event listings, typed with all tones and no manual selection: 657 sentences (89.1%, 95% CI 86.7% to 91.2%) had every character right. This is not a comparison with other input methods. Method and limits: ${site.url}/accuracy/`;
