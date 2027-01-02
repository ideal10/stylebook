# Ideal 10 Stylebook

The styles and screen parts of Ideal 10: one set of components for Financiero, AMS and the citizen portals.

- **88 components and page templates** for Vue 3: buttons, forms, tables, windows, navbars, menus and full pages.
- **Two ways to use them, one build:** `.vue` files with `<script setup>` (AMS), and pages with Vue from a script, the Options API and the template in the page (Financiero).
- **A Tailwind CSS 4 theme** with the same colors and sizes, for apps that use Tailwind.
- **One style** for AMS, Financiero and the portals, shown on whole screens of the apps.
- **Two densities**, light and dark.
- **A stylebook site** in Spanish and English: every variant, live, with the code to copy for each app.

[En español](README.es.md)

## See it

Open `dist/site/index.html` in a browser. It is a single file and needs no server.

It is also published on GitHub Pages after each push to `main` (`.github/workflows/pages.yml`), once Pages is on in the repository's settings. The repository and that address are public, so the examples use only made-up people, entities and numbers. Keep it that way.

Three guides in the site, under **Guías**, help to write the screens:

| Guide | In the site | Source |
| --- | --- | --- |
| Migrate a screen from the old styles | `dist/site/index.html#/guide/migration` | [migration.js](site/guides/migration.js) |
| Update the pages to a new version | `dist/site/index.html#/guide/updates` | [updates.js](site/guides/updates.js) |
| Best practices | `dist/site/index.html#/guide/practices` | [practices.js](site/guides/practices.js) |

To work on it, with changes showing as you save: `npm install`, then `npm run dev`.

## The style

It is the default: there is no attribute to set. It has two greens and no other shade: `#00bc7d`, the primary, and `#d0fae5`, the secondary. Text is white on the first, by choice although its contrast is low (2.5:1; the minimum is 4.5:1), and dark on the second.

- **Font.** Inter, in `dist/fonts` (OFL license). Both style sheets load it, so the app does nothing. An app that lets its users choose can offer Noto Sans Condensed too, with `data-ui-font="noto"` on `<html>`, and other colors, with `data-ui-colors="proposed"`.
- **Density.** `normal` by default. The keyboard shortcuts of `UiToolbar` (`{ key: 'save', shortcut: 'Alt+G' }`) are told only in the tooltip of the button. `data-ui-density="dense"` fits more, with striped rows of about 22 px, for long tables. It goes on `<html>` or on any block, so each user can have their own.
- **Text size.** `data-ui-text` on `<html>`, one for each user: `smaller`, `small`, `normal` (the default), `large` or `larger`. Fields and rows grow with it.
- **Dark.** The class `dark`, or `data-ui-mode="dark"`, on `<html>` or on any block.

The values are in `src/css/tokens.css` and the shapes in `src/css/components/look.css`. What every screen follows, and why, is in [docs/DECISIONS.md](docs/DECISIONS.md). The styles it was chosen from are in the history of [docs/HANDOFF.md](docs/HANDOFF.md). `examples/obligaciones-crear.html` is a whole page of Financiero with made-up data, in one file.

## Use it

```bash
npm install github:ideal10/stylebook#v0.11.1
```

This repository is public: installing it needs no permission, on build servers either.

### AMS: `.vue` files

```css
/* The app's .css file, after Tailwind. With or without the tw: prefix. */
@import "@ideal10/stylebook/tailwind.css";
```

Where Bootstrap is on the page (Office), import the whole sheet from the entry script instead, after Bootstrap:

```js
import '@ideal10/stylebook/stylebook.css';
```

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { toast, UiButton, UiMoneyInput } from '@ideal10/stylebook';

const value = ref<number | null>(null);
</script>

<template>
    <UiMoneyInput v-model="value" label="Valor" required />
    <UiButton variant="primary" icon="save" @click="toast('Guardado')">Guardar</UiButton>
</template>
```

Once per app: `configure({ locale: 'es', linkComponent: Link })`, so links move with Inertia.

### Financiero: PHP and JS pages

```html
<link rel="stylesheet" href="node_modules/@ideal10/stylebook/dist/stylebook.min.css">

<body class="ui-root"> <!-- the font, the background and no margin: the app needs no other style sheet -->
<div id="myapp" v-cloak>
    <ui-money-input v-model="valor" label="Valor" required></ui-money-input>
    <ui-button variant="primary" icon="save" @click="guardar">Guardar</ui-button>
</div>

<script src="node_modules/vue3/dist/vue.global.js"></script>
<script src="node_modules/@ideal10/stylebook/dist/stylebook.global.js"></script>
<script>
Vue.createApp({
    data() {
        return { valor: null };
    },
    methods: {
        guardar() {
            this.$ui.toast.success('Guardado');
        },
    },
}).use(Stylebook).mount('#myapp');
</script>
```

In a template written in the page, write names with hyphens and always close the tag.

Pages that still run Vue 2 cannot run the components, but can have [the same bar and menu](#the-bar-and-the-menu-on-a-page-of-another-style), and can use the classes (`ui-btn`, `ui-control`, `ui-table`…). See "Classes without Vue" in the stylebook.

### The bar and the menu on a page of another style

`dist/stylebook.frame.js` draws the bar and the menu of `UiAppFrame` on any page, with its own Vue and styles inside a shadow root: neither the page nor the frame reaches the other. It needs no other file but the fonts beside it.

```html
<script src="node_modules/@ideal10/stylebook/dist/stylebook.frame.js"></script>
<div style="display: flex; height: 100vh; padding-top: 3.375rem; box-sizing: border-box">
    <ui-frame></ui-frame>
    <script>
        StylebookFrame.mount(document.currentScript.previousElementSibling, { frame, folded, onFold, onCloseNotice, readHelp });
    </script>
    <main>…</main>
</div>
```

The script is not deferred and the call goes right after the element, so the first paint already has them. The steps are in **Guías › Usarlo en Financiero** and the data in `UiFrame`, in `dist/index.d.ts`.

### What to know

- Every class starts with `ui-` and every variable with `--ui-`. jQuery UI uses `ui-` too, so do not load its style sheet on the same page.
- To change a color, change the variable: `:root { --ui-primary-solid: #0e7490; }`. In `stylebook.css` the rules weigh two classes, so that Financiero's own do not win over them.
- Amounts are written `$ 1,234.50` and dates dd/mm/yyyy. `configure({ thousands: '.' })` shows and types them as `$ 1.234,50`; pass the choice of each user, and what is on screen follows. What the server sends always has a decimal point. `numberLocale` still works and will be removed.
- Decimals depend on the screen: `decimals` on a table column, a money field, a stat, or an item of a summary or a details list. Two by default.

## Work on it

| Folder | What is there |
| --- | --- |
| `src/css` | The tokens (`tokens.css`), the Tailwind theme (`theme.css`) and the classes |
| `src/components`, `src/templates` | The components and the full pages |
| `src/lib` | What they share: texts, formats, focus, dates |
| `site/content` | The examples, the advice and what each prop does, in both languages |
| `site/guides` | The guides, in both languages |
| `src/frame` | `dist/stylebook.frame.js`: the bar and the menu for a page of another style |
| `dist` | What the apps use. It is committed, since Financiero has no build step |

```bash
npm run build       # everything in dist/
npm test            # every example in both setups, behaviour and server rendering
npm run test:types  # the types, on a page written as in AMS (after a build)
```

**To add a component:** write it in `src/components`, export it in `src/index.js`, add its examples in `site/content` and what its props do in `site/content/api.js`. Write each example once: the build writes the code of both setups, and the tests run the two and check that they draw the same. A test fails if a component, prop, event or slot has no text in both languages.

**Before you commit,** run `npm run build` so `dist` matches the source. Commits follow Conventional Commits, in English.

**To release a version:**

1. Put the version in `package.json` and `package-lock.json`, in both READMEs and in `docs/HANDOFF.md`, and its lines in `CHANGELOG.md`.
2. **If the release changes how a page is written, add its section to `site/guides/updates.js`**: what to look for, before and after. Without it, whoever updates does not know what to change.
3. Run `npm run build`, `npm test` and `npm run test:types`, and commit `dist/` and `examples/`.
4. Make an annotated tag and push both together: `git push --atomic origin HEAD:main vX.Y.Z`. The push publishes the site.
