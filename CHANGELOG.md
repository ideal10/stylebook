# Changelog

## Unreleased

- Six candidate styles for the one style of AMS and Financiero: `data-ui-style="1"` to `"6"`. The looks of today do not change.
- Style 6 blends 1 and 2, with six page titles (`data-ui-title`) and a choice of condensed fonts (`data-ui-font`).
- For power users: `data-ui-density="dense"` over any style, and `shortcut` in the actions of `UiToolbar`. `module` and `icon` in `UiPageTitle`.
- Whole screens of AMS (office, admin, portal) and Financiero in the site, and a page to compare two styles. Two baselines to compare with, only in the site: AMS v0.1.x and Financiero `master`.
- New: `UiModuleNav`, `UiPageTitle`, `UiRecordCard`, `UiSummary`; lines under a row in `UiTable` (`details`); groups in `UiSidebar`; `row` in `UiModuleCard`; `tall` in `UiAppLayout`; icons and submenus in `UiPublicNavbar`; `format` and `decimals` in stats, details and document headers.
- Amounts: `configure({ thousands })` sets the comma or the dot, also while typing. `numberLocale` is deprecated.
- **Changed:** amounts carry a space after the sign, `$ 1,234.50`.
- **Fixed:** white text on a hovered main button was hard to read in dark mode.

## 0.1.0 (2026-12-23)

First version: the design tokens, 69 Vue 3 components and page templates, the
Tailwind CSS 4 theme, the classes for pages without Vue, the types, and the
stylebook site in Spanish and English.
