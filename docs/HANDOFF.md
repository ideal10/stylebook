# Handoff: one style for AMS and Financiero

Date: 2026-12-26. Branch: `feature/single-style`.

## Where it stands

Phase 1, comparing, is finished. Phase 2, settling on one style, has not started: it waits for the owner to choose.

- Design: [2026-12-24-single-style-design.md](superpowers/specs/2026-12-24-single-style-design.md). Its last section holds what was added on request.
- Plan of phase 1: [2026-12-24-single-style-compare.md](superpowers/plans/2026-12-24-single-style-compare.md). All of it is done, although its boxes are not ticked. It was written before style 6, the dense density and the baselines.

## What the owner has to choose

| Choice | Options | Recommended |
| --- | --- | --- |
| Style | `1` to `6` | `6`, the blend of 1 and 2 |
| Title, in style 6 | `band`, `tab`, `line`, `module`, `icon`, `inline` | `band`; `inline` if space matters most |
| Font, in style 6 | `both`, `plex`, `noto`, `inter` | `both`: Plex for the office, Noto for citizens |
| Density | `dense`, `compact`, `comfortable` | `compact` by default, `dense` as an option of each user |

The owner asked for the blend, for new titles, for the two condensed fonts and for styles that also suit power users. The recommendations are not decisions yet.

Already decided: each app keeps its menu where it is (AMS on top, Financiero on the side); the currency symbol goes apart from the amount; decimals depend on the context; the thousands separator is a setting of each user.

## See it

`npm install`, `npm run build` and open `dist/site/index.html`:

- `#/blend`: the titles, densities and fonts of style 6, side by side.
- `#/compare/ScreenFinanciero/search?a=6&at=band&af=both&b=2`: two styles on one screen. `at` and `af` are the title and font of the first side; `bt` and `bf`, of the second.

Rows that fit in the Financiero search at 1440 × 900: style 2, 11; style 6, 14; style 1, 15; style 6 dense, 27.

## Where things are

| What | Where |
| --- | --- |
| Values of the candidates, fonts of style 6 | `src/css/styles.css` |
| Shapes of the candidates, titles of style 6 | `src/css/components/styles.css` |
| Densities and dark mode: values, shapes | `src/css/modes.css`, `src/css/components/modes.css` |
| Keyboard shortcuts of the toolbar | `src/lib/shortcut.js`, `src/components/UiToolbar.vue` |
| Names and texts of styles, titles and fonts | `site/looks.js` |
| The 13 screens of the apps | `site/content/screens.js` |
| Baselines, only in the site | `site/baselines.css` |
| Font files, only in the site | `site/font.css` |

## Phase 2, once there is a choice

1. Write its plan.
2. Make the chosen style the default, with its title and font, and remove `data-ui-style`, `data-ui-title` and `data-ui-font`.
3. Remove the other candidates, the three old looks with `data-ui-theme`, `numberLocale`, and the baselines if nobody needs them.
4. Bundle the chosen fonts with the library. Today each app would have to load them.
5. Update the guides and the changelog with how to move, and release a version.
6. Later, in each app: store each user's density and thousands separator, and agree on the shortcut keys. `Alt+N`, `Alt+G`, `Alt+B` and `Alt+R` are only a proposal.

## Good to know

- **A push to `main` publishes the site**, if Pages is on, at a public address. Use only made-up people, entities and numbers in the examples.
- `dist/` is committed. Run `npm run build` before each commit that changes `src/` or `site/`.
- The AMS and Financiero repositories were only read, never changed.
- The baselines come from reading code (AMS `v0.1.17`, Financiero `master` at `33b215bd9`), not from running the apps. They show today's content, and mostly keep their own sizes in dense.
- Financiero's `master` is blue with its menu on top. The candidates start from its newer green redesign.
- In AMS the `module` title shows only a green bar, because its titles do not name the module.
- One candidate inside another is not supported.

## Checks

On 2026-12-26: `npm run build`, `npm test` (425 tests) and `npm run test:types` pass. The main screens were looked at on desktop; phone and dark mode only in part. Nothing was tried inside the real apps.
