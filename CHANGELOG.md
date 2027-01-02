# Changelog

What to change in the pages already written is in the site, in **Guías › Actualizar de versión**.

## 0.11.1 (2027-01-02)

- **Changed:** the text has the same size with Noto Sans as with Inter, in every `data-ui-text` and density. With Noto Sans all of it is one pixel smaller than before: the text of the page goes from 15 to 14 px in the normal density, and "Muy pequeña" from 13 to 12 px. Inter stays as it was.
- **Fixed:** with Inter, a block with its own `data-ui-text` and `data-ui-density` had its text one pixel too large.

## 0.11.0 (2026-12-31)

- New: `notice` in the data of `UiAppFrame` (`UiFrame`), a notice of one line in the top bar, before the help: `{tone, message, title, details, dismissible}`. A click opens a window with `details`. It is the first to be cut when the bar has no room, and on a narrow window only its icon is left. Without it the bar stays as it was.
- New: the event `close-notice` of `UiAppFrame`, and `onCloseNotice` in the options of `StylebookFrame.mount()`. The frame hides the notice; the app remembers that it was closed.

## 0.10.1 (2026-12-31)

- **Changed:** with a mouse, the vertical scroll bar of a table is always in sight while there are rows to scroll, beside them and never over them. It no longer hides nor slides in. Where Firefox or the system hides the bars by itself, it still does.
- **Fixed:** the horizontal bar of a table flashed when the vertical one slid in, though the table fit.

## 0.10.0 (2026-12-31)

- **Changed:** Inter is the default font, at 14 px in the normal density and in `#243247`. Noto Sans Condensed is still offered: `data-ui-font="noto"` on `<html>`, or Apariencia. Who had chosen a font keeps it. Inter is wider, so less text fits in a line.
- **Changed:** the box of `UiStatus` and `UiStatusToggle` is as large as its text in a table too, centered in its cell, which it no longer fills. A row of one line with a status is 2 px lower.

## 0.9.0 (2026-12-31)

- **Changed:** the amber `UiAlert` is as slim as the notes Financiero had before the stylebook: one line is about 33 px high instead of 40, with the same size of text. It has no icon of its own; `icon="warning"` brings it back. The other tones stay as they were.
- New: `hint` in `UiAlert`, for the note that says how the page works: it goes in italics. The amber `note` of `UiFormPage` has it by itself.
- New: `data-ui-text="smaller"`, two pixels under the normal size, and "Muy pequeña" in Apariencia.

## 0.8.0 (2026-12-31)

- New: the slot `actions` in `UiModal` and `UiDrawer`, for the buttons that act on the whole window: at the right of the title, beside the cross, and not part of the name of the window. Under the title when both do not fit. The focus does not start on them.
- New: `UiAppFrame`, the bar and the menu of Financiero ready made from the data of its server: the menu of the user, the help, the appearance, the closed session and a page with only the bar. It gives `menu` and `setBadge()` to a `ref`.
- New: `dist/stylebook.frame.js`, the same frame for a page of another style, such as the ones of Financiero with Vue 2. One call, `StylebookFrame.mount(host, options)`, draws it at once in a shadow root, with its own Vue and styles, so neither side changes the other. 167 kB, 55 with gzip.
- New: Apariencia is in the library, inside `UiAppFrame`. It keeps the names Financiero had in `localStorage` (`uiFont`, `uiColors`, `uiText`, `uiDensity`), so nobody loses their choices.
- New: `detached` in `UiAppLayout` (the bar and the menu, without the page), `login` in `UiNavbar` (the closed session), `title` in its `entity` (the whole name of the tooltip) and `badgeTitle` in the items of `UiSidebar`.
- New: windows, menus and radio groups work inside a shadow root. The app says where `UiPortal` puts its content with `provide('ui-portal-target', element)`.
- **Fixed:** on choosing an option of `UiDropdown` with no address, the focus was lost. It goes back to the button that opened the menu, also after closing a window the option opened.
- **Fixed:** Escape closes the menu of `UiDropdown` also when it was opened with the mouse, and only the menu: inside a window, it closed the window.
- **Fixed:** printing a page in portrait with the side menu open left only the bar and the menu on the paper, over the page. The menu goes beside the page, as on a wide screen.
- **Changed:** on a narrow window (900 px or less), Escape closes the side menu of `UiAppLayout` and gives the focus back to the button that opened it. When a window gets narrow with the menu open, the menu folds, and it comes back as it was when there is room; with `v-model` in `UiAppLayout`, the app decides that.
- New: `ui-notices`, classes for the notices that stay until they are closed, such as the ones of the agenda of Financiero, which are drawn outside Vue. They look like the messages of `toast()` and share the corner with them, with neither over the other. The variable `--ui-z-notice` is their level.
- New: `<body class="ui-root">` has no margin, so an app needs no style sheet of its own.
- **Changed:** the heading of the tables has 4 px above and below its text, and no longer 6: about 29 px high instead of 33, in the normal density. The dense one stays as it was.
- **Changed:** when there are more messages than fit in the window, they scroll, with the last one in sight, instead of leaving it.
- **Fixed:** a `UiModal` without a title drew an empty heading.
- **Changed:** the text of `UiSidebar` has the size of the text of the page, and no longer the ones of the menu of Financiero. Every entry is as large as a field or a button, and the weight tells the levels apart. With Noto Sans, in the normal density, a menu goes from 12.2 to 15 px, an option from 14.9 to 15, its number from 11.9 to 14 and the count of what is pending from 10.4 to 13. It also follows `data-ui-density` now, and a field or a button put in the menu is as tall as in the page: 31 px, and no longer 40.
- **Removed:** the variable `--ui-nav-fit`. An app that sets it can take it away: the menu follows `--ui-text-*`, as the page does.

## 0.7.1 (2026-12-31)

- **Fixed:** in `UiTable`, a column with `fit` broke a long value into one word per line. It stays on one line now, and the column is as wide as its longest value.

## 0.7.0 (2026-12-31)

- New: `UiPaymentYears`, the years someone chooses to pay: a checkbox for each and for all, what each one is made of when it opens, and the total and the buttons always in sight. With room it is a table; on a phone, a line for each year.
- New: the parts of a public site, which can be drawn on the server: `UiSiteHero`, `UiSiteSection`, `UiSiteFigures`, `UiSiteCard`, `UiSiteLogos` (still, or passing by themselves), `UiSiteContact`, `UiSiteFooter` and `UiSiteFloat`. Sections appear as one gets to them, but not for users who ask for less motion.
- New: the icon `chat`.
- **Fixed:** `UiPublicNavbar` uses the font of the library also outside `UiPortalPage`.
- **Fixed:** in `UiPublicNavbar`, on a phone, a long name sent the menu button to a second row. The name takes the lines it needs and the button stays beside it.

## 0.6.0 (2026-12-30)

- New: `UiRotatingList`, a list in a low frame that goes up by itself and starts again, as Publicaciones in the home page of Financiero. It moves only when it does not fit, stops under the mouse, and with the keyboard goes back to its start. For users who ask for less motion it stays still and scrolls by hand.
- New: `rotate` in the panels of `UiHomePage`.
- New: `date` and `image` in the items of `UiList`, and `clickable`, with the event `select`.

## 0.5.1 (2026-12-29)

- **Fixed:** the text of `UiSidebar` was larger than the one of the menu of Financiero. It has its sizes now, corrected for the font in use so it looks the same: with Noto Sans, a menu went from 16.5 to 12.2 px and an option from 16.5 to 14.9 px. It still follows the text size of each user.
- New: the variable `--ui-nav-fit`, that correction. An app that puts another font in `--ui-font` sets it to 0.5 divided by the height of its lowercase letters.

## 0.5.0 (2026-12-29)

- **Changed:** in `UiFormPage`, the title and the data of the document are two cards again. The line of the title is always green; the one of the data has the color of the status.
- **Removed:** the class `ui-heading`, which joined them. Take its `<div>` away.
- **Changed:** `quick`, in `UiDateInput`, puts Ayer and Hoy at the foot of the calendar and no longer beside the field. It is still off by default.
- New: `quick` in `UiDateRange` and `UiCalendar`.
- New: the card of the document (`UiDocumentCard`) folds like the filters, with `v-model` to do it from the page.
- New: an action of `UiToolbar` can be a menu: `{ key: 'export', items: ['pdf', 'excel'] }`. The event `action` gives the one chosen.
- **Changed:** the buttons that fold the side menu, the filters and the data are tabs joined to the edge of what they fold. `.ui-filters__handle` is now `.ui-fold-handle`, `.ui-filters--folded` is `.ui-fold--folded`, and `.ui-filters__edge` is gone.
- **Changed:** beside the side menu, the page leaves 24 px on the left, for its button, and 12 px on the right. The action buttons have no line under them, and 8 px above and below.
- **Changed:** the search of the menu is 20% narrower.
- New in the site: three guides, to migrate a screen, to update the version and with the best practices.

## 0.4.0 (2026-12-29)

- **Changed:** the page is white. `--ui-page` was `#eeeeee`; the borders of the cards tell them apart, and the tabs, the legend and the pages no longer have a white bar.
- **Changed:** the title of a page looks like the one of Financiero: a white card with a thick green line on top and an icon. It was a green band.
- **Changed:** in `UiFormPage`, the title and the data of the document are one card, whose line has the color of the status. To have it with `UiPageTitle` and `UiDocumentCard` on their own, put both in a `<div class="ui-heading">`.
- New: `icon` in `UiPageTitle`, `UiFormPage` and `UiSearchPage`; `receipt` by default, and `''` for none.
- New: `data-ui-font="inter"` on `<html>`, for Inter at 14 px in `#243247`. Its file is `dist/fonts/inter.woff2`, read only when it is used.
- New: `data-ui-colors="proposed"` on `<html>`, a second scheme on trial: `#047857` on a page in `#f3f4f6`.
- New: the variable `--ui-on-warning`, the text over the solid amber.

## 0.3.2 (2026-12-28)

- **Fixed:** `UiMenuSearch` no longer fails when it is taken away with its input focused, as in a dialog closed with Escape.
- **Fixed:** the types of the fields of a form take `null`, as the fields already did: `UiInput`, `UiTextarea`, `UiSelect`, `UiDateInput` (also its `min` and `max`), `UiDateRange`, `UiCheckbox` and `UiSwitch`.

## 0.3.1 (2026-12-28)

- **Changed:** with a mouse, the scroll bar of a table is hidden until the mouse reaches the edge where it goes; then its strip opens beside the table.

## 0.3.0 (2026-12-28)

- New: the event `end` in `UiTable` and `UiSearchPage`, for a list that grows as one scrolls, and `dense` in `UiSearchPage`.
- **Changed:** every table has stripes, also one with `details`, where a row and its lines share the color.
- **Changed:** the scroll bar of a table goes beside it, never over its content; its headings and the chosen button of `UiSegmented` are bold.
- **Changed:** in a `dense` table, a status leaves less room around it, so the rows are lower.

## 0.2.0 (2026-12-28)

- **Changed:** in a table, `UiStatus` and `UiStatusToggle` are a colored box inside the cell, with a constant gap to its edges, and no longer color the whole cell.
- **Removed:** `data-ui-density="comfortable"`. A page that still asks for it gets `normal`.
- **Changed:** the density `compact` is now `normal`, and it is the default. For the rows of before, `data-ui-density="dense"`.
- **Fixed:** `UiSidebar` opens the branch of the page when `active` changes, also if the user had opened another.
- **Changed:** `UiSidebar` looks and works like the menu of Financiero: a solid arrow, green for what is open, current or hovered, lines between the menus, and a number before each entry inside them (1, 2, 2.1…). Opening a menu closes the ones beside it.
- New: the variable `--ui-nav`, the green of the text of the side menu, and the icon `caret-down`.
- **Changed:** `UiCalendar`, also the one `UiDateInput` opens, looks like the calendar of Financiero and AMS: a title with the IDEAL 10 wordmark, their colors and spacing, and one arrow at each side to go through the years. **The Hoy button at its foot is gone**; `quick` in `UiDateInput` still gives Ayer and Hoy.
- New: `cards` in `UiStepForm`, for steps with a card for each question; `UiTotal`, the value of a document in large with where it comes from; and `UiChecklist`, what something needs and what of it is there.
- **Fixed:** a `UiMoneyInput` in an amount column of `UiTable` pushed the other columns out on a narrow page.
- **Changed:** closer to the screens of Financiero from before the stylebook: the names in `UiDetails` in small capitals, larger gray titles in `UiPanel`, lines between the facts of `UiDocumentCard` and between the columns of `UiTable`, stripes on the odd rows, with the new variable `--ui-stripe`, and the edge of the done steps of `UiSteps` in green.
- New: `closable` and the event `close` in `UiCalendar`, and the variables `--ui-calendar-text` and `--ui-calendar-weekend`.

## 0.1.0 (2026-12-28)

The first version with a tag, `v0.1.0`. What changed since the one of 2026-12-23, which had none:

- **Changed: one style, by default.** Two greens, `#00bc7d` and `#d0fae5`, white cards on a gray page, the title in a band, and Noto Sans Condensed, which comes with the library. **An app changes its look when it updates.**
- **Removed:** `data-ui-theme` with its looks `ams` and `portal`. The attribute does nothing now; citizens' pages keep `data-ui-density="comfortable"`.
- **Changed:** the default density is the new `dense`. The one of before is `data-ui-density="compact"`, with slightly larger sizes.
- New variables: `--ui-on-primary`, the text on the primary color, and `--ui-text-up`, added to every text.
- For the keyboard: `shortcut` in the actions of `UiToolbar`, told in the tooltip of the button.
- Whole screens of AMS (office, admin, portal) and Financiero in the site, and a whole page of Financiero in `examples/`.
- New: `UiModuleNav`, `UiPageTitle`, `UiRecordCard`, `UiSummary`; lines under a row in `UiTable` (`details`); groups in `UiSidebar`; `row` in `UiModuleCard`; `tall` in `UiAppLayout`; icons and submenus in `UiPublicNavbar`; `format` and `decimals` in stats and details.
- **New: four text sizes,** `data-ui-text` on `<html>`: `small`, `normal`, `large` and `larger`.
- **New:** `UiDocumentCard`, the card of the open document with its arrows; it replaces **`UiDocumentHeader`, which is removed**. `UiStepForm`, a form in steps with its total and buttons at the foot.
- **Changed:** `UiPageTitle` has only `title`, `text` and `dirty`. `UiFormStatus` only says that there are unsaved changes, and does not blink. `UiFormPage` takes the data of the document (`label`, `number`, `status`, `data`…) and `dirty`; its `section`, `icon`, `action` and `mode` are gone.
- **Changed:** `UiFilters` always folds, without `foldable`. Rows of `UiTable` open with a double click or Enter: `openable` and the event `open`, **instead of `row-dblclick`**.
- **Changed:** `UiSearchPage` emits `open` with a double click, not one. Its `section`, `icon`, `foldable` and `clickable` are gone; `openable` turns the opening off.
- **Changed:** in `UiSteps` the card of each step is now `.ui-steps__box`, inside `.ui-steps__item`: HTML written by hand needs it.
- New: steps that can be clicked (`UiSteps`), Ayer and Hoy in `UiDateInput` (`quick`), `previous` and `next` in `UiStepper`, `removable` in `UiTable`, `rowDisabled` in `UiTable` and `UiLookup`, `rowKey` and `rowTone` in `UiLookup`, tones in `UiDetails`.
- **Changed:** links are underlined. The cards of `UiStepForm` also take halves of 768px, and `--ui-step-unit` is gone.
- **Changed:** `UiStatus` has no dot nor round ends: it is centered text on its color, and in a table it colors the whole cell. `UiRecordCard` shows its status like this too.
- **New:** `UiStatusToggle`, a status of two values that a click changes, such as Activo and Inactivo. With `askOff` it asks before turning off.
- **Fixed:** a `UiModuleNav` inside the page, over the buttons, floated apart from the edges.
- Opening or folding the menu of `UiAppLayout` slides the page to its new size.
- New: `perPageOptions` in `UiSearchPage`; the size 0 is all the rows, here and in `UiPagination`.
- The site has 130 proposals for the screens of AMS, each settings page included, and `npm run build:example` makes the page of `examples/` again.
- **Fixed:** a list, a radio, a switch or a checkbox goes back to its value when the page does not take the change.
- Amounts: `configure({ thousands })` sets the comma or the dot, also while typing. `numberLocale` is deprecated.
- **Changed:** amounts carry a space after the sign, `$ 1,234.50`.
- **Fixed:** white text on a hovered main button was hard to read in dark mode.

## Before the tag (2026-12-23)

First version: the design tokens, 69 Vue 3 components and page templates, the
Tailwind CSS 4 theme, the classes for pages without Vue, the types, and the
stylebook site in Spanish and English.
