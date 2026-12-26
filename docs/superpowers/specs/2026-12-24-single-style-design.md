# One style for AMS and Financiero

Status: waiting for approval. Date: 2026-12-24.

## Why

Staff move between AMS and Financiero, and AMS screens also open inside Financiero. Today the stylebook keeps three looks (`financiero`, `ams`, `portal`) that differ by colors and sizes only. Its AMS examples are Financiero's layout in AMS colors, so they do not resemble the real app.

## Goal

The stylebook defines one style, a middle ground between both apps. The owner chooses it from five candidates, seen on examples that match the real screens.

**Not part of this:** changing the AMS or Financiero repositories, the public website, PDFs, or moving either app's menu.

**It fails if** a candidate looks like neither app, or if the AMS examples still look like Financiero.

## Decided by the owner

| Topic | Decision |
| --- | --- |
| Menu | Each app keeps its position: AMS on top, Financiero on the side. Both are drawn in the same style. |
| Scope | AMS office, AMS admin panel, citizen portal and Financiero. |
| Comparison | All five candidates are selectable inside the current stylebook, on every component. |
| Currency symbol | Always apart from the amount. |
| Decimals | They depend on the context. |
| Thousands separator | Comma or dot, from the user's settings. |

## Two phases

1. **Compare.** Add the five candidates, the missing AMS parts and the realistic screens. The current three looks stay available, so nothing that installs the library breaks. It ends when the owner chooses, mixing parts if they want.
2. **Settle.** The choice becomes the default style. The other candidates, the three old looks and `data-ui-theme` are removed, and the guides and changelog explain how to move. The portal keeps the comfortable density.

## The five candidates

All share the green brand color, white surfaces on a gray page, the light and dark modes, the two densities, and visible focus. White text on a solid button always reaches a 4.5:1 contrast. The values below are for the compact density.

| | 1. Financiero, refined | 2. Middle ground | 3. AMS, compact | 4. Flat lines | 5. Admin panel |
| --- | --- | --- | --- | --- | --- |
| Character | Financiero with softer grays | Financiero's density, AMS's cards | AMS with tighter rows | Most data per screen | The Ideal 10 panel |
| Font | System | Inter | Inter | System | Inter |
| Body text | 13px | 13.5px | 14px | 13px | 14px |
| Control height | 30px | 32px | 34px | 28px | 36px |
| Corners: control / card | 6 / 8px | 8 / 10px | 8 / 12px | 4 / 4px | 8 / 12px |
| Card | Border | Border, light shadow | Border, light shadow, shaded header | Border only | Border, light shadow |
| Table heading | Green, normal case | Pale mint, normal case | Gray, small capitals | White, strong lower line | Mint, small green capitals |
| Table row height | 26px | 30px | 34px | 24px | 40px |
| Page title | Green band, centered | Small green bar, left | Small green bar, left | Plain, line below | Plain, large |
| Button bar | Floating white card | Full-width white strip | Full-width white strip | Full-width, no fill | In line with the title |
| Active menu item | Green fill | Pale fill, green text | Pale fill, green text | Green line | Pale fill, green edge |
| Main button | Solid green | Solid green | Solid green | Solid green | Solid green, light shadow |

Recommendation: candidate 2.

## Approaches

- **Variables only.** The least code, but it cannot change the title, the button bar or the active menu item, so the candidates would look too similar.
- **Variables plus a few shape rules, on one set of components (chosen).** Each candidate is one block of `--ui-*` values and a short list of rules under `data-ui-style="1"` to `"5"`. Removing four later means deleting blocks.
- **One full style sheet per candidate.** The most freedom, but five copies drift apart and cost the most to remove.

The owner chose where the comparison lives. This approach is proposed here and is approved with this document.

## Parts to add or extend

Names are the builder's choice where not given. Each new part gets both setups, texts in both languages, types and tests, as the repository requires.

- **Top module menu**, as in AMS office: brand mark, module switcher, menu entries with drop-downs, a "Más" entry for what does not fit, search with Ctrl+K, user and sign-out. It has the shorter version used inside Financiero, without brand, user or module switcher.
- **App layout** that accepts the top menu with no side menu.
- **Page title** with the forms in the table above.
- **Record card**, for AMS's property results: code, name, address, owner and status.
- **Summary strip**, for the totals above an invoice.
- **Table rows with detail lines**, for a year with its rates, and a checkbox per year.
- **Side menu with group labels**, for the admin panel.

## Realistic screens

A new "Screens" section shows each screen in every candidate, at desktop and phone width. All people, entities and numbers are made up, because the site is public.

| App | Screens |
| --- | --- |
| AMS office | Home, property list, property detail, generate invoice, the same invoice inside Financiero |
| AMS admin panel | Home, client list |
| Citizen portal | Home, property detail with payment |
| Financiero | Home, search with filters, form in panels, voucher with its detail table |

**Sources.** AMS: the saved screenshots in `tests/Visual/__screenshots__` and the code on `feature/ica-tax`, which holds the newest office, admin and portal work. Financiero: `Vistas/`, `css/style.css` and the reference screens its `CLAUDE.md` names.

**Fidelity check.** Each screen is compared side by side with its source for structure, order, labels, icons and spacing. Colors, corners and type are what the candidates change. Financiero has no saved screenshots, so its reference is its own markup drawn with its own style sheet, outside the repository.

## Amounts

- **Setting:** `configure({ thousands: ',' })` or `'.'`. The decimal separator is the other one. It can change while the page is open, and everything on screen follows. The default is the comma, as today.
- **Whose job:** the library applies the setting. Each app stores the user's choice and passes it; that screen is outside this work.
- **`numberLocale`** is replaced. In phase 1 it still works, `es-CO` meaning the dot. It is removed in phase 2.
- **Symbol:** `$ 1,234.50`, with a space that does not break across lines. Negatives are `-$ 1,234.50`. A money field keeps the symbol in its own box.
- **Decimals:** two by default. A table column, a summary figure and a money field each accept `decimals`. The examples use two for accounting and budget, and none for property tax and headline figures.
- **Typing:** the money field formats and reads with the user's separator. The decimal key of the number pad always writes the decimal separator.
- **Values from the server** are always read as plain numbers with a decimal point, whatever the setting. `"1200.50"` must never become 120050. Typed text and server values are therefore read by two separate functions.
- Amounts written by hand in the examples go through the formatter, so they follow the switch.

## The stylebook site

- The look switch lists the five candidates and, during phase 1, the three current looks.
- A switch for the thousands separator joins density, mode and language.
- Every choice goes in the address, so a link opens the same candidate and screen.
- A comparison view shows one screen in two candidates side by side.

## Checks

- The existing tests pass, and every new example runs in both setups.
- New tests cover amounts with both separators: showing, typing, caret position, negatives, pasting, and server values.
- A test checks text contrast for every candidate in light and dark.
- Each screen is captured in each candidate and looked at before it is shown to the owner.
- `npm run build` leaves `dist` matching the source.

## Left to the builder

Exact dark values, the small-screen behavior of the new parts, and names. Inter is bundled with the library instead of loaded from Google, so both apps get it the same way; if the chosen candidate uses the system font, it is removed in phase 2.

## Added on request: style 6 and power users

- **Style 6** blends 1 and 2. From 1: green table headings, filled active menu item, tight rows. From 2: white cards on the page, the button strip, underlined tabs. It becomes the recommendation.
- **Titles:** six forms to choose from: band, tab, line, module in a tag, icon, and on the row of the buttons.
- **Fonts:** IBM Plex Sans Condensed for office staff; Noto Sans Condensed for citizens and the comfortable density. Each can also be used everywhere.
- **Power users:** a third density, `dense`, over any candidate. It cuts space, not text size (13px), and shows the keyboard shortcuts on the buttons. Each app stores the density of each user, as with the thousands separator.
