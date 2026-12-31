# Handoff: one style for AMS and Financiero

Date: 2026-12-31. Branch: `main`, at `v0.8.0`. Changes go straight to `main`, each release with its version, its lines in `CHANGELOG.md` and an annotated tag.

## Where it stands

What was decided, and why, is in [DECISIONS.md](DECISIONS.md).

There is one style, and it is the default: an app sets nothing to get it. The other candidates, the three looks of before (`data-ui-theme`), the baselines and the pages that compared them are gone from the code. What they were, and where to find them, is in [History](#history).

Four features of Financiero are rewritten on it, in the branch `feature/stylebook-pilot` of that repository: Solicitud de CDP, Catálogo de cuentas, Códigos de notas bancarias and POAI. That branch is adapted to `v0.5.1`; `docs/handoff-stylebook.md`, there, says how to go on with it.

## The style

- **Two greens and no other:** `#00bc7d`, the primary, and `#d0fae5`, the secondary. Text on the primary is white, chosen knowing that it only reaches 2.5:1 (the minimum is 4.5:1). On the secondary it is ink.
- **Page:** white, like its cards, which are 12 px apart, 24 px from the side menu and 12 px from the right edge (16 px on both sides without a side menu), and are told apart by their border.
- **Title:** the card that opens the screens of Financiero: a thick green line on top and an icon, with the title in ink. It says what the screen does, and beside it only the notice of unsaved changes. The data of the document that is open is in its own card, which folds like the filters and whose line takes the color of its status.
- **Font:** Noto Sans Condensed, every text 1.5 px larger than its density says (`--ui-text-up`), and four sizes for the user (`data-ui-text`). It comes with the library, and so does Inter (`data-ui-font="inter"`), at 14 px and in `#243247`, for an app that lets each user choose.
- **Colors:** the two greens. There is a second scheme on trial, `data-ui-colors="proposed"`: `#047857`, on a page in `#f3f4f6`.
- **Density:** `normal` by default; `dense` with `data-ui-density`. The top bar is the same in both; the side menu keeps its room and has the text size of the page. The action buttons are 4 px taller than the rest.
- **Menu button and logo:** as in the top bar of Financiero.
- **Dark:** the same greens on slate, with `.dark` or `data-ui-mode="dark"`.

Also decided: each app keeps its menu where it is (AMS on top, Financiero on the side); the currency symbol goes apart from the amount; decimals depend on the context; the thousands separator is a setting of each user.

## See it

`npm install`, `npm run build` and open `dist/site/index.html`. **Pantallas** has 14 whole screens of the apps, and **Propuestas para AMS** has 130 examples: the office screens, each settings page included, and one of the portal.

`examples/obligaciones-crear.html` is a whole page of Financiero (Tesorería > Pago > Obligaciones > Crear) in one file, with its four steps and made-up data. It needs no server. Its parts are in `examples/src/`, and `npm run build:example`, which is part of `npm run build`, joins them with the library again.

**Guías** also has how to migrate a screen, how to update the pages from one version to the next, and the best practices. A release that changes how a page is written adds its section to `site/guides/updates.js`.

## Where things are

| What | Where |
| --- | --- |
| The guides | `site/guides/`, drawn by `site/pages/GuidePage.vue` |
| What folds, and its button | `src/lib/fold.js`, `src/components/UiFoldHandle.vue` |
| Values: colors, sizes, densities, dark mode | `src/css/tokens.css` |
| Shapes: title, button bar, menus, cards | `src/css/components/look.css` |
| Shapes of the dense density | `src/css/components/dense.css` |
| Messages and notices, and how they share the corner | `src/css/components/feedback.css` |
| Keyboard shortcuts of the toolbar | `src/lib/shortcut.js`, `src/components/UiToolbar.vue` |
| The 13 screens of the apps | `site/content/screens.js` |
| The proposals for AMS | `site/content/screens-ams-*.js`; what they share (menu, search, catalog, record) is in `site/content/ams-frame.js` |
| What those screens share | `site/content/screens-shared.js` |
| The bar and the menu from the data of the server | `src/templates/UiAppFrame.vue`; its appearance drawer, `src/components/UiAppearance.vue` |
| The same, for a page of another style | `src/frame/index.js`, `src/css/frame.css`, `scripts/build-frame.mjs`; its tests, `tests/frame.test.js` |
| Font | `src/css/font.css`; `scripts/build-css.mjs` copies its file to `dist/fonts` |

## The frame of Financiero

Since `v0.8.0` the bar and the menu of every page of Financiero, new or of the old style, come from `UiAppFrame` and `dist/stylebook.frame.js`. Its side is `appFrame.php`, `Frame.php` and `frame_state.js`, and it no longer has a `css/stylebook.css`. In its branch `feature/auditoria-usuarios-perfiles`, the button Ver historial goes from the title of the window to `actions`.

How `stylebook.frame.js` is built, for whoever touches it:

- `:root` becomes `.ui-frame`, an element inside the shadow root that repeats the `data-ui-*` of `<html>`. It has the same weight, so the rules win in the same order as on a page.
- A shadow root ignores `@property`, so the first values go on every element; without them there are no borders or shadows.
- Only the classes and the icons named in the script are kept. One that only an app names is not there.
- Inside a shadow root `document.activeElement` and `event.target` are the host. Use `focusedNear()` (`src/lib/overlay.js`) and `event.composedPath()`.

## What is left

1. Fold `look.css` into the file of each component. It is apart, with `:root` before each rule, to keep the exact weight the rules had while there were several styles.
2. Remove `numberLocale`, which `thousands` replaced.
3. Update AMS to `v0.8.0`, with the guide; Financiero goes to `v0.8.0` with the frame. An app that has `data-ui-theme` can drop it; the attribute does nothing now. An app changes its look when it updates.
4. Later, in each app: store each user's text size, density and thousands separator.
5. Decide which proposals for AMS are built.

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
- A push of a tag and of `main` together: `git push --atomic origin HEAD:main vX.Y.Z`.

## Checks

On 2026-12-31, at `v0.8.0`: `npm run build`, `npm test` (1007 tests) and `npm run test:types` pass.

On 2026-12-26, removing the other styles did not change the chosen one: its variables are the same in the three densities, light and dark, and 31 captures of the 13 screens match those of before, except for the few pixels in which two captures of the same build also differ. Phone was only looked at in part.
