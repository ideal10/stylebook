# Decisions about the look of every screen

What was decided for Financiero, AMS and the portals, and why. A new screen follows this page; if something here has to change, change it here first.

How to apply these decisions when writing a page is in the site, in **Guías › Buenas prácticas**.

Decided on 2026-12-27, after the pilot of Financiero (Presupuesto > Solicitud de CDP), unless it says otherwise.

## Color

- **Two greens and no other,** but for the text of the side menu, the calendar (below) and the value in large of a document: `#00bc7d` with white text, and `#d0fae5`. Only these two were asked for. White on the first reaches 2.5:1, under the 4.5:1 minimum; it was chosen knowing it.
- **There is another scheme on trial** (2026-12-29), `data-ui-colors="proposed"`, that each user can turn on in the pilot of Financiero: `#047857`, on which white reaches 5.5:1, with a page in `#f3f4f6`. The two greens stay as the default until one is chosen.
- An app does not put its own green on top. The pilot had kept `#009966` for the buttons, and that is what made it look different.

## Font

**Inter is the default** (decided on 2026-12-31), at 14 px in the normal density and in `#243247`. Noto Sans Condensed, the one of before, is still offered: `data-ui-font="noto"` on `<html>`. Inter is wider, so less text fits in a line; what that causes is known and is not corrected yet.

## Size of the text

Each user chooses one of five sizes, in the settings of the app: `data-ui-text` on `<html>`.

| Value | Size |
| --- | --- |
| `smaller` | Two pixels under the normal one |
| `small` | One pixel under the normal one |
| `normal` | The one of the style; it is the default |
| `large` | One pixel more |
| `larger` | Two pixels more |

**The sizes are the same with both fonts** (decided on 2027-01-02). The text of the page, in pixels:

| Density | `smaller` | `small` | `normal` | `large` | `larger` |
| --- | --- | --- | --- | --- | --- |
| Normal | 12 | 13 | 14 | 15 | 16 |
| Dense | 11.5 | 12.5 | 13.5 | 14.5 | 15.5 |

Fields, buttons and rows grow with the text. In the pilot of Financiero the choice stays in the browser; that is **only for the pilot**, and later it goes with the settings of the user.

## Density

`normal` is the default, with room between the parts. `dense` fits more rows, for long tables (`data-ui-density`). Both have stripes and lines between the columns.

## What keeps the parts apart

Decided on 2026-12-28, with the screens of Financiero from before the stylebook beside the new ones:

- **The name of a fact goes in small capitals over its value,** which is larger and darker.
- **The title of a card is larger than its text, bold and gray,** so it is told apart from what is in the card.
- **The page is white,** with no gray behind the cards (decided on 2026-12-29): their borders tell them apart.
- **Lines:** a visible border around each card, one between the facts of the document that is open, and a white gap between the columns of a table, whose odd rows are gray.
- **The page leaves 24 px beside the side menu and 12 px on the right** (decided on 2026-12-29): the button that folds the menu needs the room on the left. Without a side menu, 16 px on each side.
- **The action buttons have no line under them,** and 8 px above and below, the same as the foot of the page.
- **A button that folds something is a tab joined to the edge of what it folds:** at the right of the side menu, and under the filters and the data of the document. It has the border and the background of that part, so it looks like a piece of it.
- **A step that is done has its edge and its mark in green;** the current one, a green border.

## Buttons and table headings

Decided on 2026-12-31, on reviewing the style sheet the pilot of Financiero had of its own:

- **The text of a button is medium (500),** not semibold.
- **The heading of a table has 4 px above and below its text,** about 29 px in all, the middle between the 33 it had and the 25 of the pilot. In the dense density it stays at 2 px.

## Windows

- **A button that acts on the whole window goes at the right of its title,** beside the cross (decided on 2026-12-31): the slot `actions` of `UiModal` and `UiDrawer`, the same name as in `UiPanel`. It is not in the title, so it is not part of the name a screen reader says. What ends the task, such as Guardar, stays at the foot.

## Title of the page

- **It looks like the one of Financiero,** as in its Solicitud de CDP (decided on 2026-12-29): a white card with a thick green line on top and a green icon, both `#00bc7d`. The title is in ink, not in the `#009966` of Financiero. It has neither the path of the menu nor the "Crear" pill.
- **It says what the screen does:** "Crear Solicitud de CDP", "Editar Solicitud de CDP", "Buscar Solicitudes de CDP". It is how the titles were written before and how users look for them. A "Crear" pill beside a bare name hides the most important word.
- **No breadcrumb and no module.** The top bar already has them.
- **The free space is for the notice of unsaved changes,** and only while there are some. It is large enough to be seen, does not blink, and says "Cambios sin guardar", not "En creación", so it also serves an edit.

## The document that is open

- **Its data goes under the title, in its own card** (`UiDocumentCard`), which can be folded like the filters (decided on 2026-12-29; for one version they were a single card). The line of the title is always green; the one of the data takes the color of the status: the number between the arrows to the previous and the next, the status and what identifies it. The title is not a place for data, and the bottom of the page is easy to miss.
- What the card or the foot of the steps already shows is not repeated in the page, **except where the document is read whole,** such as the step Revisar: there its value goes first and in large, with where it comes from (`UiTotal`).

## Screens in steps

- **The total and the buttons go at the foot of the step** (`UiStepForm`), always in sight.
- **A step with more than one question has a card for each** (`cards`), titled with the question, as the screens of Financiero before the stylebook. All in one card, the parts ran together and were hard to tell apart. The total and the buttons then have their own card, which stays at the bottom.
- **What is needed and what of it is there goes as a list with marks** (`UiChecklist`), not as data under a name.
- **Both cards have the same width, a multiple of 768 px, halves included:** 768, 1,152, 1,536… the largest that fits. On a 1,440 px screen with the menu open that is 1,152; on a 1,920 px one, 1,536.
- **Opening or folding the menu slides the page** to its new size, without a jump, also when the cards go from one width to another.
- A step that is not complete does not let one go on, and says what is missing.

## One frame for every page

Decided on 2026-12-31, because going from a new screen of Financiero to an old one changed the bar and the menu:

- **On paper the side menu stays beside the page.** A sheet is as narrow as a phone, but nobody can fold the menu there. Whoever does not want it folds it before printing.
- **The bar and the menu are the same on every page, new or old,** and come from one implementation: `UiAppFrame`. An app gives its data and does not put its parts together again.
- **On a page of another style they are drawn in a shadow root** (`dist/stylebook.frame.js`), with their own Vue and styles. In the page itself, its rules reached them: 115 of 155 boxes moved. Writing them again in PHP would have been a second source.
- **They are there in the first paint,** so nothing moves: the script is not deferred and draws at once.
- **On those pages Apariencia changes only the bar and the menu.** It stays in the menu of the user, so that menu is the same everywhere.
- **A closed session says "Sesión cerrada" and has the button Iniciar sesión,** without help, as in the bar Financiero had.
- **The notice of the bar has no box:** only an icon and its text in the color of the tone. Chosen over a tinted box and a solid pill: it takes the least room and does not compete with the rest of the bar, on every page and for weeks. A click opens a window with the details.

## Side menu

- **It is the one of Financiero** (`UiSidebar`): a solid arrow that turns when its menu opens, a line between the menus, and the count of what is pending beside the name.
- **Its text has the size of the text of the page** (decided on 2026-12-31; it copied the sizes of the menu of Financiero, where an option is larger than the menu that holds it, and neither matched the page): every entry, at any level, is `--ui-text-base`, as a field, a button or a row of a table; its number is `--ui-text-sm`, and the count of what is pending and the headings are `--ui-text-xs`. It follows the size each user chooses, the density and the font.
- **The levels are told apart by the weight, the indentation and the color,** never by the size: a menu is semibold, one inside it is medium and an option is regular. The current option is semibold on light green.
- **An entry keeps its room in the dense density,** so it is still easy to press; only its text is smaller.
- **Its text is green, `#009966`,** for what is open, current or hovered. The value in large of a document uses it too; the title of the page does not. Besides the two greens there are only this one and the one of the calendar. It has less contrast than the other texts (3.7:1 on white and 3.2:1 on the light green, under the 4.5:1 minimum), kept because it is the one people know.
- **Each entry inside a menu has its number,** in the order of the process: 1, 2, 2.1… It counts what the user can see, so there are no gaps.
- **Opening a menu closes the ones beside it.**

## Calendar

- **It is the one of Financiero and AMS** (`UiCalendar`): the title, the IDEAL 10 wordmark and a cross at the top, the arrows on light green, the month and the year with their arrow, and the same measures. Today has a green border. **Ayer and Hoy are at the foot, only where `quick` asks for them** (decided on 2026-12-29; they were beside the field, where they took the room of other fields).
- **It has two colors of its own,** `--ui-calendar-text` (`#006045`) and `--ui-calendar-weekend` (`#e0727c`, 3.1:1 on white, under the 4.5:1 minimum), kept because they are the ones people know.

## Lists

- **The filters can always be folded.**
- **A row opens with a double click** or with Enter. There are no pencil buttons. The row says so in its tooltip, and a row that needs attention has a notice above the table that says it too.
- The button that takes a row out is the one of `UiTable` (`removable`), the same everywhere. **It asks first only when the row has a value to lose**; an empty one goes at once.
- **A status is a colored box inside its cell,** with its name centered (`UiStatus`). The box is as large as its text and not as its cell (decided on 2026-12-31; before, it filled the cell). There are no pills with a dot.
- **A status that can be changed in its place,** such as Activo and Inactivo, is a colored box too (`UiStatusToggle`). A border and two arrows tell it from one that is only read. A switch is for what is not a status. **It asks before turning off only what others feel in their work,** such as a concept of a statute (`ask-off`).
- **How critical something is goes in a box like that too.** The other labels in tables stay small, so the colored boxes stand out.
- **Rows per page:** in Financiero, 25, 50, 100, 250, 500, 1000 and all, as before.

- **Every table has stripes.** Its scroll bar goes beside the rows, never over them, and is always in sight while there is something to scroll (decided on 2026-12-31; before, it was hidden until the mouse reached the edge). Nothing that moves may bring up the horizontal bar where the table fits.
- **A catalog that comes whole grows as one scrolls,** without pages, and uses the lower rows (`dense`), as Catálogo de cuentas.

## Home page

- **The publications go in a list that rotates** (`UiRotatingList`, decided on 2026-12-30), as Financiero has them: it goes up by itself in a low frame and stops under the mouse. What must be read or done goes in a still list.

## Paying by years

- **A citizen chooses the years to pay in `UiPaymentYears`** (decided on 2026-12-31): the detail of each year opens, and the total is always in sight, also on a phone.
- **On a phone, the sign-in buttons of the public bar go inside its menu,** not beside it (decided on 2026-12-31).

## Public site

Decided on 2026-12-31:

- **The library has the parts of the public site of Ideal 10** (`UiSite…`), in the same two greens. The footer is dark slate, because there is no dark green. The diagram of the product and its mockup stay in AMS, the only one that uses them.
- **The Admin panel of AMS takes the one look of the library.** It has no variant of its own.

## Exporting

- **Two or more formats go in a single menu, "Exportar"** (decided on 2026-12-29): `{ key: 'export', items: ['pdf', 'excel'] }` in `UiToolbar`. Several buttons that do almost the same fill the bar and hide the rest. With one format, a button that says which.

## Links and keys

- **Links are underlined.** With only two greens, a bold text did not say it could be pressed.
- **A link to another document opens another tab,** so what is being written is not lost.
- **`Alt+N`, `Alt+G`, `Alt+B` and `Alt+R`** stay for now, the same in every app. They are told only in the tooltip of the button, not on it.

## Names

- One document has one name in every screen. The certificate of the procurement plan is **"Certificado PAA"**.

## Notices

Taken from the review of the first screens, so one color always means one thing:

- **Red** is for what prevents saving, **amber** for what should be looked at but lets one go on, and **blue** for how the page works. **In Financiero the notes on how the page works are amber too** (decided on 2026-12-29); the blue alert is still in the library.
- **The amber notice is as slim as the notes Financiero had before the stylebook** (decided on 2026-12-31): 6 px above and below, 1.25 between lines and no icon, with the size of the text of the page. **The note on how the page works goes in italics** (`hint`; the `note` of `UiFormPage` has it by itself) and what should be looked at stays upright.
- **The notices of the agenda look like the messages of `toast()`** (decided on 2026-12-31): the same card, icon and size of text, in `ui-notices`. An event is green, a reminder amber and an invitation blue: here the color says what kind it is. They share the corner with the messages and both are always in sight. The box that comes first on the page does not move.

## How a screen is migrated

- **It is written again from the start** on the library. It does not load the old style sheets or the old button bar, and it does not translate their classes: the pilot did, and mixed the two looks.
- **An app has no style sheet of its own** (decided on 2026-12-31). The library is the only source of the style. Financiero had one with a few lines, and it grew twice in three days. What is missing goes to the library, and `<body class="ui-root">` gives the page its font, its background and no margin.
- **Everything shared is made and imported in one place,** one module for each thing: the frame, the search, the steps, the unsaved changes, the requests. In Financiero that is `assets/js/stylebook/index.js`.
- **DRY, KISS and a single responsibility for each piece.** What a screen lacks and others will need goes to the library.
- Reviews look for breaks of these rules and for anything that strays from the style. What they find outside this page is proposed, not applied.

## AMS

The site has the office screens of AMS reworked (**Propuestas para AMS**): one page with a screen of each type, and eight pages with the rest, by module. They are **proposals, not decided yet**.

## The repository

It is public, and so is its site: only made-up people, entities and numbers.

## Decided before

On 2026-12-24 to 26: each app keeps its menu where it is (AMS on top, Financiero on the side); the currency symbol goes apart from the amount; decimals depend on the context; the thousands separator is a setting of each user; the font was Noto Sans Condensed, until 2026-12-31. The styles that were not chosen are in the [history](HANDOFF.md#history).
