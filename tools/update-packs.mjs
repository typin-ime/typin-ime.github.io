#!/usr/bin/env node
// Copy the lists in typin-data to the site, and note what the pack page shows:
//   node tools/update-packs.mjs <typin-data checkout>
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const data = process.argv[2];
if (!data) throw new Error('usage: node tools/update-packs.mjs <typin-data checkout>');
const root = join(import.meta.dirname, '..');
const read = (path) => readFileSync(path, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
const header = (lines, field) => lines.find((l) => l.startsWith(`# ${field}：`))?.slice(field.length + 3).trim();
// A line is one word with its Zhuyin, or several words.
const words = (line) => {
  const parts = line.split(/[\s,，、]+/).filter(Boolean);
  return /^[˙ㄅ-ㄩ]/.test(parts[1] ?? '') ? parts.slice(0, 1) : parts;
};
const wordsOf = (lines) => lines.filter((l) => l && !l.startsWith('#')).flatMap(words);

const official = [
  ['anime-games', ['阿姆羅', '皮卡丘', '芙莉蓮', '炭治郎', '五條悟']],
  ['taiwan-places'],
  ['slang'],
].map(([id, picked]) => {
  const dir = join(data, 'packs', id);
  const packs = readdirSync(dir).filter((f) => f.startsWith(id) && /^[a-z0-9-]+\.txt$/.test(f)).map((f) => read(join(dir, f)).split('\n'));
  const all = new Set(packs.flatMap(wordsOf));
  const shown = picked ?? header(packs[0], '代表詞').split(' ');
  for (const w of shown) if (!all.has(w)) throw new Error(`${id}: ${w} is not in the pack`);
  return { name: header(packs[0], '群組'), words: all.size, parts: packs.length, shown };
});

const community = readdirSync(join(data, 'community')).filter((f) => f.endsWith('.txt')).sort().map((file) => {
  const fail = (why) => { throw new Error(`community/${file}: ${why}`); };
  if (!/^[a-z0-9]+(-[a-z0-9]+)*\.txt$/.test(file)) fail('the file name must be lower case with hyphens');
  const text = read(join(data, 'community', file));
  const [top, ...sections] = text.split(/^## /m).map((s) => s.split('\n').map((l) => l.trim()));
  const name = header(top, '名稱');
  if (!name || name.length > 12 || /[\\/:*?"<>|]/.test(name)) fail('needs a name of at most 12 characters that can be a file name');
  const parts = [top, ...sections.map((s) => s.slice(1))].map((lines) => {
    const all = wordsOf(lines);
    for (const w of all) if (!/^\p{Script=Han}{2,10}$/u.test(w)) fail(`${w} is not a word of 2 to 10 Han characters`);
    const picked = header(lines, '代表詞')?.split(/\s+/) ?? all;
    for (const w of picked) if (!all.includes(w)) fail(`${w} is not in its small pack`);
    return { all, picked };
  }).filter((p) => p.all.length);
  if (!parts.length) fail('has no words');
  // One word from each small pack in turn, so that the examples cover the list.
  const shown = [...new Set([0, 1, 2, 3].flatMap((i) => parts.map((p) => p.picked[i])).filter(Boolean))].slice(0, 4);
  // Every list is CC0 (typin-data/community/README.md). Say so in the file people keep.
  const license = header(top, '授權');
  if (license && license !== 'CC0 1.0') fail('lists are released under CC0 1.0');
  const licensed = license ? text : text.replace(/^# 名稱：.*$/m, '$&\n# 來源：typin-data\n# 授權：CC0 1.0');
  return { file, licensed, entry: { file, name, words: new Set(parts.flatMap((p) => p.all)).size, parts: parts.length, shown } };
});

const out = join(root, 'public', 'packs');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const c of community) writeFileSync(join(out, c.file), c.licensed);
writeFileSync(join(root, 'src', 'packs.json'), `${JSON.stringify({ official, community: community.map((c) => c.entry) }, null, 2)}\n`);
console.log(`${official.length} official packs, ${community.length} community lists`);