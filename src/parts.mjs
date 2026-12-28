import { readFileSync } from 'node:fs';
export const site = JSON.parse(readFileSync(new URL('../site.json', import.meta.url), 'utf8'));

export const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
export const plain = (s) => s.replace(/<[^>]+>/g, '');

const logo = '<svg width="28" height="28" viewBox="0 0 256 256" aria-hidden="true"><path fill="#ffc53d" d="M84 0H172C232 0 256 24 256 84V172C256 232 232 256 172 256H84C24 256 0 232 0 172V84C0 24 24 0 84 0Z"/><path fill="none" stroke="#2b2118" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" d="M48 124 80 96M176 96 208 124M98 142 128 170 158 142"/></svg>';
const github = '<svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>';
const arrow = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 2v9M5 7.5l4 4 4-4M2.5 15.5h13"/></svg>';

// 手機裝不了 Typin，改成把連結傳到電腦（site.js 換掉）。沒有 JavaScript 時是一般的下載連結。
export const download = () => `<a class="dl" href="${site.download}">${arrow}<span>下載 Windows 版</span></a>`;

const links = (root) => `<a href="${root}packs/">詞庫市集</a><a href="${root}guide/">使用說明</a><a href="${root}faq/">常見問題</a><a href="${root}changelog/">更新日誌</a><a class="gh" href="${site.repo}">${github}GitHub</a>`;
const current = (html, root, path) => (path ? html.replace(`href="${root}${path}"`, `href="${root}${path}" aria-current="page"`) : html);

export function page({ path, title, description, body, data = [] }) {
  const root = '../'.repeat(path.split('/').length - 1) || './';
  const url = `${site.url}/${path}`;
  const nav = current(links(root), root, path);
  return `<!doctype html>
<html lang="zh-Hant-TW">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${path === '' ? '<meta name="google-site-verification" content="C_6y8_zddnkN85qV6FTo2tE5HDEA5w1xEkkWpEANtjs">\n' : ''}<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:locale" content="zh_TW">
<meta property="og:site_name" content="Typin">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.url}/img/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Typin：打字，不該這麼累。">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffffff">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; script-src 'self'; base-uri 'none'; form-action 'none'">
<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
<link rel="alternate" type="text/plain" href="${root}llms.txt" title="給 AI 助理的說明">
<link rel="preload" href="${root}fonts/noto-sans-tc.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}style.css">
<script src="${root}site.js"></script>
${data.map((d) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...d }).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body>
<a class="skip" href="#main">跳到內容</a>
<header class="w top"><a class="brand" href="${root}">${logo}Typin</a><nav class="wide" aria-label="主要選單">${nav}</nav><button class="menu" type="button" popovertarget="menu" aria-label="選單"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M2 5h16M2 10h16M2 15h16"/></svg></button><nav id="menu" popover aria-label="選單">${nav}</nav></header>
<main id="main">
${body}
</main>
<footer class="w foot"><span>Typin</span><a href="${root}learn/">教學</a><a href="${site.repo}">原始碼</a><a href="${root}changelog/">更新日誌</a><a href="${site.repo}/blob/main/PRIVACY.zh-TW.md">隱私說明</a><a href="${site.repo}/issues">回報問題</a></footer>
</body>
</html>
`;
}

export const details = (items, open = -1) => `<div class="faq">${items.map((x, i) => `<details${i === open ? ' open' : ''} id="${x.id}"><summary>${x.q}</summary><p>${x.a}</p></details>`).join('\n')}</div>`;
