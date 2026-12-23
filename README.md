# Ideal 10 Stylebook

The styles and screen parts of Ideal 10: one set of components for Financiero, AMS and the citizen portals.

- **69 components and page templates** for Vue 3: buttons, forms, tables, windows, navbars, menus and full pages.
- **Two ways to use them, one build:** `.vue` files with `<script setup>` (AMS), and pages with Vue from a script, the Options API and the template in the page (Financiero).
- **A Tailwind CSS 4 theme** with the same colors and sizes, for apps that use Tailwind.
- **Three looks** (Financiero, AMS, portal), two densities, light and dark.
- **A stylebook site** in Spanish and English: every variant, live, with the code to copy for each app.

[En español](README.es.md)

## See it

Open `dist/site/index.html` in a browser. It is a single file and needs no server.

It is also published on GitHub Pages after each push to `main` (`.github/workflows/pages.yml`), once Pages is on in the repository's settings. That address is public even though the repository is private, so the examples use only made-up people, entities and numbers. Keep it that way.

To work on it, with changes showing as you save: `npm install`, then `npm run dev`.

## Use it

```bash
npm install github:ideal10/stylebook
```

This repository is private: whoever installs it, build servers included, needs access to it.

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

Once per app: `configure({ locale: 'es', linkComponent: Link })`, so links move with Inertia. The look goes on the `<html>` tag: `data-ui-theme="ams"` or `data-ui-theme="portal"`.

### Financiero: PHP and JS pages

```html
<link rel="stylesheet" href="node_modules/@ideal10/stylebook/dist/stylebook.min.css">

<div id="myapp" class="ui-root" v-cloak>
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

Pages that still run Vue 2 cannot run the components, but can use the classes (`ui-btn`, `ui-control`, `ui-table`…). See "Classes without Vue" in the stylebook.

### What to know

- Every class starts with `ui-` and every variable with `--ui-`. jQuery UI uses `ui-` too, so do not load its style sheet on the same page.
- To change a color, change the variable: `:root { --ui-primary-solid: #0e7490; }`. In `stylebook.css` the rules weigh two classes, so that Financiero's own do not win over them.
- Amounts are written 1,234.50 and dates dd/mm/yyyy. `configure({ numberLocale: 'es-CO' })` writes 1.234,50 where amounts are only shown.

## Work on it

| Folder | What is there |
| --- | --- |
| `src/css` | The tokens (`tokens.css`), the Tailwind theme (`theme.css`) and the classes |
| `src/components`, `src/templates` | The components and the full pages |
| `src/lib` | What they share: texts, formats, focus, dates |
| `site/content` | The examples, the advice and what each prop does, in both languages |
| `dist` | What the apps use. It is committed, since Financiero has no build step |

```bash
npm run build       # everything in dist/
npm test            # every example in both setups, behaviour and server rendering
npm run test:types  # the types, on a page written as in AMS (after a build)
```

**To add a component:** write it in `src/components`, export it in `src/index.js`, add its examples in `site/content` and what its props do in `site/content/api.js`. Write each example once: the build writes the code of both setups, and the tests run the two and check that they draw the same. A test fails if a component, prop, event or slot has no text in both languages.

**Before you commit,** run `npm run build` so `dist` matches the source. Commits follow Conventional Commits, in English.
