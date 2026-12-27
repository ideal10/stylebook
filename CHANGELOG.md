# Changelog

## Unreleased

- **Changed: one style, by default.** Two greens, `#00bc7d` and `#d0fae5`, white cards on a gray page, the title in a band, and Noto Sans Condensed, which the app has to load. **An app changes its look when it updates.**
- **Removed:** `data-ui-theme` with its looks `ams` and `portal`. The attribute does nothing now; citizens' pages keep `data-ui-density="comfortable"`.
- **Changed:** the default density is the new `dense`. The one of before is `data-ui-density="compact"`, with slightly larger sizes.
- New variables: `--ui-on-primary`, the text on the primary color, and `--ui-text-up`, added to every text.
- For the keyboard: `shortcut` in the actions of `UiToolbar`. `module` and `icon` in `UiPageTitle`.
- Whole screens of AMS (office, admin, portal) and Financiero in the site, and a whole page of Financiero in `examples/`.
- New: `UiModuleNav`, `UiPageTitle`, `UiRecordCard`, `UiSummary`; lines under a row in `UiTable` (`details`); groups in `UiSidebar`; `row` in `UiModuleCard`; `tall` in `UiAppLayout`; icons and submenus in `UiPublicNavbar`; `format` and `decimals` in stats, details and document headers.
- Amounts: `configure({ thousands })` sets the comma or the dot, also while typing. `numberLocale` is deprecated.
- **Changed:** amounts carry a space after the sign, `$ 1,234.50`.
- **Fixed:** white text on a hovered main button was hard to read in dark mode.

## 0.1.0 (2026-12-23)

First version: the design tokens, 69 Vue 3 components and page templates, the
Tailwind CSS 4 theme, the classes for pages without Vue, the types, and the
stylebook site in Spanish and English.
