# Single Style, Phase 1 (Compare) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Let the owner compare five candidate styles in the stylebook, on every component and on 13 screens that match the real apps.

**Architecture:** Each candidate is a block of `--ui-*` values plus a few shape rules under `data-ui-style="1"` to `"5"`, on one set of components. The parts AMS needs are new components. The screens are ordinary examples in `site/content`, so both setups and the tests cover them.

**Tech Stack:** Vue 3.5, Tailwind CSS 4, Vite 7, Vitest.

**Spec:** `docs/superpowers/specs/2026-12-24-single-style-design.md`

Phase 2 (settle on one) gets its own plan after the owner chooses.

## Global Constraints

- The three current looks keep working. Nothing that installs the library breaks.
- AMS and Financiero repositories are read only.
- People, entities, ids and numbers in the examples are made up.
- White text on a solid button and all body text reach 4.5:1 in light and dark.
- Symbol apart from the amount: `$ 1,234.50`, `-$ 1,234.50`, with U+00A0.
- Thousands separator `,` (default) or `.`; the decimal separator is the other.
- Every prop, event, slot and text exists in Spanish and English.
- Scripts and commits carry no AI attribution. Commit only when the owner asks.

## Review Focus

- A server string such as `"1200.50"` with the dot setting gives 1200.5, never 120050 (Task 1).
- Changing the separator while a money field holds a value rewrites the text and keeps the number (Task 1).
- Pasting `$ 1.234,50` with the dot setting gives 1234.5 (Task 1).
- A module with more entries than fit puts the rest under "Más", and none disappears (Task 3).
- `data-ui-style` reaches windows and lists drawn at the end of `<body>` (Task 2).

---

### Task 1: Amounts

**Files:** Modify `src/lib/locale.js`, `src/lib/format.js`, `src/components/UiMoneyInput.vue`, `src/components/UiTable.vue`, `src/types.d.ts`. Test: `tests/amounts.test.js`.

**Interfaces — produces:**
- `configure({ thousands: ',' | '.' })`; `numberLocale` still accepted: `es-CO` means `.`, `en-US` means `,`.
- `separators(): { thousands: string, decimal: string }` (from `locale.js`)
- `formatNumber(value, decimals = 2)`, `formatMoney(value, decimals = 2)`: a string value is a server value.
- `parseNumber(value): number` for server values; commas are tolerated as thousands.
- `parseTyped(text): number` for text typed with the user's separators.
- `typeMoney(raw, caret, { decimals, negative })` writes with the user's separators.
- A `UiTable` column accepts `decimals`: 2 by default for `money`, 0 for `number`.

- [ ] Write the tests: both separators for `formatMoney(1234.5)`, `formatMoney(-3)`, `formatMoney('1200.50')`, `formatMoney(1234.5, 0)`; `parseTyped`; `typeMoney` text and caret; a mounted field typed into, pasted into and switched while filled; the number pad's decimal key; a table column with `decimals: 0`.
- [ ] Run `npx vitest run tests/amounts.test.js`. Expected: FAIL.
- [ ] Implement. The number pad key is caught on `keydown` with `event.code === 'NumpadDecimal'`.
- [ ] Run it again, then `npm test`. Update the old expectations without the space. Expected: PASS.

### Task 2: The five candidates

**Files:** Create `src/css/styles.css`, `site/font.css`. Modify `src/css/standalone.css`, `src/css/tailwind.css`, `src/css/components-only.css`, `src/components/UiPortal.vue`, `src/templates/UiPortalPage.vue`, `src/templates/UiAuthPage.vue`, `site/state.js`, `site/App.vue`. Test: `tests/styles.test.js`.

**Interfaces — produces:** `data-ui-style="1".."5"` on `<html>` or any block. Site setting `look` takes `1`..`5`, `financiero`, `ams`, `portal`; `thousands` takes `comma`, `dot`.

- [ ] Write the contrast test. For each candidate, light and dark, it resolves the variables and checks 4.5:1 for: white on `primary-solid` and `primary-hover`; `text`, `muted` and `subtle` on `surface`; `head-text` on `head-bg`; `primary-strong` on `primary-soft`; `primary-text` on `surface`; and each tone's text on its soft color.
- [ ] Run it. Expected: FAIL, no such file.
- [ ] Write `styles.css` with the values of the spec's table for fonts, sizes, corners, cards and table headings, and shape rules for title, button bar and active menu item.
- [ ] Add `data-ui-style` to the attributes `UiPortal` copies. Inside a candidate, the portal and sign-in templates keep their comfortable density and take the candidate's colors.
- [ ] Bundle Inter in the site only. It enters the library in phase 2 if the choice uses it.
- [ ] Run the tests. Expected: PASS.

### Task 3: The parts AMS has and the stylebook lacks

**Files:** Create `src/components/UiModuleNav.vue`, `UiPageTitle.vue`, `UiRecordCard.vue`, `UiSummary.vue`. Modify `UiTable.vue` (detail lines), `UiSidebarList.vue` (group labels), `UiModuleCard.vue` (row form), `src/index.js`, `src/types.d.ts` as needed, the CSS files, `site/content/*`. Test: `tests/ams-parts.test.js`.

**Interfaces — produces:**
- `UiModuleNav`: props `product`, `mark`, `homeHref`, `modules [{key,label,icon,href}]`, `module` (key), `items [{key,label,href,children}]`, `active` (href), `user`, `compact`, `searchable`; events `navigate(item, event)`, `search`, `logout`.
- `UiPageTitle`: props `title`, `kicker`, `text`; slot `actions`.
- `UiRecordCard`: props `code`, `title`, `icon`, `lines [{icon,text}]`, `foot {icon,text}`, `status {label,tone}`, `href`; event `open`.
- `UiSummary`: prop `items [{label, value, strong}]`.
- `UiTable`: prop `details (row) => rows[]`, drawn small under their row with the same columns.
- `UiSidebar` item `{ group: true, label }` draws a label.
- `UiModuleCard`: prop `row`.

- [ ] Write tests: overflow into "Más" with a stubbed width, Ctrl+K emits `search`, `compact` hides brand, user and modules, `details` rows are not selectable, a group label is not a link.
- [ ] Run them. Expected: FAIL.
- [ ] Implement each part with its examples and API texts in both languages.
- [ ] Run `npm test`. Expected: PASS.

### Task 4: The realistic screens

**Files:** Create `site/content/screens.js`. Modify `site/content/index.js`, `site/pages/ComponentPage.vue`, `tests/examples.test.js`.

**Interfaces — produces:** a group `screens` whose entries have `component: 'ScreenAms' | 'ScreenAmsInside' | 'ScreenAdmin' | 'ScreenPortal' | 'ScreenFinanciero'` and `screen: true`, which the coverage test skips. Examples: `home`, `properties`, `property`, `invoice`; `invoice`; `home`, `clients`; `home`, `property`; `home`, `search`, `form`, `voucher`.

- [ ] Write the 13 screens from the sources the spec names.
- [ ] Run `npm test`. Expected: PASS in both setups and on the server.
- [ ] Capture the screens and compare each with its source for structure, order, labels, icons and spacing. Fix what differs.

### Task 5: Compare, document, build

**Files:** Create `site/pages/ComparePage.vue`. Modify `site/App.vue`, `site/pages/FoundationsPage.vue`, `README.md`, `README.es.md`, `CHANGELOG.md`, `dist/`.

- [ ] `#/compare/<component>/<example>?a=1&b=2` shows one screen in two candidates.
- [ ] Foundations shows the five candidates; the readmes and changelog describe them and the amounts setting.
- [ ] Run `npm run build && npm test && npm run test:types`. Expected: all pass.
- [ ] Capture every screen in every candidate and look at each.
