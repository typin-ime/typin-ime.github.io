# Typin website

The website of [Typin](https://github.com/typin-ime/typin), a Zhuyin input method for Windows. Plain HTML, CSS and a little JavaScript: no framework, no packages, no trackers, and nothing loaded from other sites.

## Build

Needs Node.js 22 or later.

```sh
node build.mjs
```

The site is written to `dist/`, which can be served by any static host. Links between pages are relative; the public address in `site.json` is used for canonical links, the sitemap and structured data.

## Publishing

`.github/workflows/site.yml` builds every pull request. Each merge to `main` is published to <https://typin-ime.github.io> with GitHub Pages. To publish again without a change, run the workflow by hand from the Actions tab.

The address needs three things:

- The repository is named `typin-ime.github.io`.
- The repository is public. While it is private, the workflow does nothing.
- Settings → Pages → Source is set to "GitHub Actions".

## Where things are

| Path | Content |
|---|---|
| `site.json` | Public address, version, download link, date of the last change |
| `src/home.mjs` | Home page |
| `src/pages.mjs` | Pack page, guide, FAQ, changelog, 404 and `llms.txt` |
| `src/packs.json`, `public/packs/` | Pack page: copied from [typin-data](https://github.com/typin-ime/typin-data), never edited here |
| `src/accuracy.mjs` | Accuracy page. All its scores come from one run; replace them together |
| `src/faq.mjs` | Questions and answers, used by the pages, the structured data and `llms.txt` |
| `src/changelog.mjs` | Release notes in Chinese |
| `src/parts.mjs` | Header, footer and page metadata |
| `src/style.css`, `src/site.js` | Style and behaviour |
| `public/` | Files copied as they are |

See [CONTRIBUTING.md](CONTRIBUTING.md) for how to change text, pictures and the font.

## Licence

MIT, see [LICENSE](LICENSE). The font in `public/fonts/` is Noto Sans TC under the [SIL Open Font License](public/fonts/OFL.txt).
