# Handoff: one style for AMS and Financiero

Date: 2026-12-26. Branch: `main`; the work was done in `feature/single-style`, merged and deleted.

## Where it stands

There is one style, and it is the default: an app sets nothing to get it. The other candidates, the three looks of before (`data-ui-theme`), the baselines and the pages that compared them are gone from the code. What they were, and where to find them, is in [History](#history).

Nothing of this has been tried inside the real apps, and no version has been released with it.

## The style

- **Two greens and no other:** `#00bc7d`, the primary, and `#d0fae5`, the secondary. Text on the primary is white, chosen knowing that it only reaches 2.5:1 (the minimum is 4.5:1). On the secondary it is ink.
- **Page:** `#eeeeee`, with white cards 16 px from its edges and 12 px apart. Pages, tabs and legends that would be straight on it have a white bar.
- **Title:** a green band with a bar on its left. The module and the icon of `UiPageTitle` are not shown, because the bar above already says where one is.
- **Font:** Noto Sans Condensed, every text 1.5 px larger than its density says (`--ui-text-up`). The app has to load it.
- **Density:** `dense` by default; `compact` and `comfortable` with `data-ui-density`. The top bar and the side menu are always comfortable. The action buttons are 4 px taller than the rest.
- **Menu button and logo:** as in the top bar of Financiero.
- **Dark:** the same greens on slate, with `.dark` or `data-ui-mode="dark"`.

Also decided: each app keeps its menu where it is (AMS on top, Financiero on the side); the currency symbol goes apart from the amount; decimals depend on the context; the thousands separator is a setting of each user.

## See it

`npm install`, `npm run build` and open `dist/site/index.html`. **Pantallas** has 13 whole screens of the apps.

`examples/obligaciones-crear.html` is a whole page of Financiero (Tesorería > Pago > Obligaciones > Crear) in one file, with its four steps and made-up data. It needs no server.

## Where things are

| What | Where |
| --- | --- |
| Values: colors, sizes, densities, dark mode | `src/css/tokens.css` |
| Shapes: title, button bar, menus, cards | `src/css/components/look.css` |
| Shapes of the dense density | `src/css/components/dense.css` |
| Keyboard shortcuts of the toolbar | `src/lib/shortcut.js`, `src/components/UiToolbar.vue` |
| The 13 screens of the apps | `site/content/screens.js` |
| Font file, only in the site | `site/font.css` |

## What is left

1. Bundle Noto Sans Condensed with the library. Today each app has to load it.
2. Fold `look.css` into the file of each component. It is apart, with `:root` before each rule, to keep the exact weight the rules had while there were several styles.
3. Decide whether `module` and `icon` stay in `UiPageTitle`, now that nothing shows them.
4. Remove `numberLocale`, which `thousands` replaced.
5. Release a version. An app that has `data-ui-theme` can drop it; the attribute does nothing now. AMS and Financiero will change their look when they update.
6. Later, in each app: store each user's density and thousands separator, and agree on the shortcut keys. `Alt+N`, `Alt+G`, `Alt+B` and `Alt+R` are only a proposal.

## History

Everything below is in commit `fa52e0d`. To see it: `git worktree add ../stylebook-styles fa52e0d` and open `dist/site/index.html` there. `#/compare` puts two styles side by side and `#/blend` shows the options of style 6.

| Style | What it was |
| --- | --- |
| 1. Financiero, refined | What Financiero had, with softer grays: title in a green band, green table headings, everything compact |
| 2. Middle ground | The density of Financiero with the cards and title of AMS |
| 3. AMS, compact | The cards and gray tables of AMS, with tighter rows |
| 4. Flat lines | White page, thin lines and no shadows |
| 5. Admin panel | The Ideal 10 panel: more room, large titles, mint headings, the buttons beside the title |
| 6. Blend of 1 and 2 | The green headings and tight rows of 1 with the white cards of 2 and a condensed font |
| 7. The chosen blend | Style 6, dense, with the `band` title, Noto and two greens. It is the style of today. It was never committed as a separate style |

- **Options of style 6.** Titles: `band`, `tab`, `line`, `module`, `icon`, `inline`. Fonts: `both`, `plex` (IBM Plex Sans Condensed), `noto`, `inter`.
- **Looks before the candidates:** `data-ui-theme` with `financiero` (the default), `ams` and `portal`. They are also in commit `cd80447`, before the candidates.
- **Baselines, only in the site:** AMS `v0.1.17` and Financiero `master` at `33b215bd9`, drawn from reading their code. Financiero's `master` is blue with its menu on top; the candidates started from its newer green redesign.
- **Rows that fit in the Financiero search at 1440 × 900**, measured then: style 2, 11; style 6, 14; style 1, 15; style 6 dense, 27.
- **Files they lived in:** `src/css/styles.css`, `src/css/modes.css`, `src/css/components/styles.css`, `site/looks.js`, `site/baselines.css`, `site/pages/ComparePage.vue`, `site/pages/BlendPage.vue`.
- **Design and plan:** [2026-12-24-single-style-design.md](superpowers/specs/2026-12-24-single-style-design.md) and [2026-12-24-single-style-compare.md](superpowers/plans/2026-12-24-single-style-compare.md). Both were written before style 6 and describe a choice that is now made.

## Good to know

- **A push to `main` publishes the site**, if Pages is on, at a public address. Use only made-up people, entities and numbers in the examples.
- `dist/` is committed. Run `npm run build` before each commit that changes `src/` or `site/`.
- `local/` is ignored by git: it is for copies of real screens, which carry real data.
- The AMS and Financiero repositories were only read, never changed.

## Checks

On 2026-12-26: `npm run build`, `npm test` (413 tests) and `npm run test:types` pass. Removing the other styles did not change the chosen one: its variables are the same in the three densities, light and dark, and 31 captures of the 13 screens match those of before, except for the few pixels in which two captures of the same build also differ. Phone was only looked at in part.
