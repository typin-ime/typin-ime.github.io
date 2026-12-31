#!/usr/bin/env node
// Build the site into dist/. No dependencies: node build.mjs
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { site } from './src/parts.mjs';
import { home } from './src/home.mjs';
import { packsPage, guide, faqPage, changelog, notFound, llms } from './src/pages.mjs';
import { learnPages } from './src/learn.mjs';
import { accuracy } from './src/accuracy.mjs';

const here = import.meta.dirname;
const out = join(here, 'dist');
const pages = { '': home, 'packs/': packsPage, 'guide/': guide, 'faq/': faqPage, 'accuracy/': accuracy, ...learnPages, 'changelog/': changelog };
const files = {
  ...Object.fromEntries(Object.entries(pages).map(([p, html]) => [`${p}index.html`, html])),
  '404.html': notFound,
  'llms.txt': llms,
  'robots.txt': `# Search engines and AI assistants are welcome.\nUser-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`,
  'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(pages).map((p) => `<url><loc>${site.url}/${p}</loc><lastmod>${site.updated}</lastmod></url>`).join('\n')}\n</urlset>\n`,
};
cpSync(join(here, 'public'), out, { recursive: true });
for (const f of ['style.css', 'site.js']) cpSync(join(here, 'src', f), join(out, f));
for (const [name, text] of Object.entries(files)) {
  mkdirSync(dirname(join(out, name)), { recursive: true });
  writeFileSync(join(out, name), text);
}

// Every character on the pages must be in the font subset (tools/subset-font.py).
const used = new Set(Object.values(files).join('') + readFileSync(join(here, 'src/site.js'), 'utf8'));
let have = '';
try { have = readFileSync(join(here, 'public/fonts/charset.txt'), 'utf8'); } catch {}
const missing = [...used].filter((c) => c > ' ' && !have.includes(c));
if (process.argv.includes('--charset')) {
  writeFileSync(join(here, 'public/fonts/charset.txt'), [...used].filter((c) => c > ' ').sort().join(''));
} else if (missing.length) {
  console.error(`Not in the font subset: ${missing.join('')}\nRun tools/subset-font.py.`);
  process.exitCode = 1;
}
