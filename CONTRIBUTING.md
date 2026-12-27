# Contributing

Pages are in Traditional Chinese as used in Taiwan. Commits, pull requests and these documents are in English. Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/), for example `docs(faq): explain the SmartScreen warning`.

## Text

- Say what a feature does with an example. One short sentence is enough.
- Every example must be something Typin really types. The wrong words 不糾 and 別片 in the first chat are on purpose.
- Give measured numbers with their conditions. Do not claim to be the best, and do not run down other input methods.
- Set `updated` in `site.json` when a page changes.

## Phrase packs

The pack page shows what is in typin-data. After a list is merged there, copy it and build again:

```sh
node tools/update-packs.mjs path/to/typin-data
node build.mjs
```

The tool stops when a list breaks the [format](https://github.com/typin-ime/typin-data/blob/main/community/README.md). A new name can need new characters in the [font](#font).

## Pictures

Candidate windows, settings and installer pictures come from the real program, never drawings. Save them as lossless WebP with a text alternative that says what can be read in them.

`public/img/og.png` is the preview shown when the site is shared. After changing `tools/og.html`, take it again with Chrome:

```sh
chrome --headless --window-size=1200,630 --screenshot=public/img/og.png tools/og.html
```

## Font

The font file holds only the characters the site uses. When the build says a character is missing:

```sh
node build.mjs --charset
python tools/subset-font.py path/to/NotoSansTC-VF.ttf
node build.mjs
```

This needs Python with fontTools and the variable Noto Sans TC font. Emoji are left to the reader's system.

## Before a pull request

- `node build.mjs` finishes without errors.
- Look at the changed page at 1240 and 390 pixels wide, with the keyboard only, and with reduced motion on.
