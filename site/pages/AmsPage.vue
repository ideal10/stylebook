<template>
  <article class="page">
    <header class="page__head">
      <p class="page__kicker">Vue 3 · Composition API · Tailwind 4</p>
      <h1 class="page__title">{{ L('Usarlo en AMS', 'Use it in AMS') }}</h1>
      <p class="page__lead">{{ L('Se instala desde GitHub, como cualquier paquete, y se importa componente por componente.', 'It installs from GitHub, like any package, and is imported one component at a time.') }}</p>
    </header>

    <h2 class="page__subtitle">1. {{ L('Instalar', 'Install') }}</h2>
    <code-block code="npm install github:ideal10/stylebook" />
    <p>{{ L('El repositorio es privado: quien instala (también el servidor que compila) necesita acceso a él en GitHub.', 'The repository is private: whoever installs it, the build server included, needs access to it on GitHub.') }}</p>

    <h2 class="page__subtitle">2. {{ L('Los estilos', 'The styles') }}</h2>
    <p>{{ L('Cuál se importa depende de lo que ya tenga la página:', 'Which one to import depends on what the page already has:') }}</p>
    <ul class="page__list">
      <li><strong>{{ L('Con Bootstrap (Office, y main hoy):', 'With Bootstrap (Office, and main today):') }}</strong> <rich-text :text="L('`stylebook.css`, sin capas, para que las reglas de Bootstrap no le ganen.', '`stylebook.css`, with no cascade layers, so Bootstrap’s rules do not win over it.')" /></li>
      <li><strong>{{ L('Solo con Tailwind (Site, Admin, Counter nuevo):', 'With Tailwind only (Site, Admin, the new Counter):') }}</strong> <rich-text :text="L('`tailwind.css`, después de Tailwind. Funciona igual con el prefijo `tw:` o sin él.', '`tailwind.css`, after Tailwind. It works the same with the `tw:` prefix or without it.')" /></li>
    </ul>
    <code-block :code="styles" />
    <p>{{ L('Y la densidad, en la etiqueta html de la vista Blade:', 'And the density, on the html tag of the Blade view:') }}</p>
    <code-block :code="html" />

    <h2 class="page__subtitle">3. {{ L('Una vez por aplicación', 'Once per app') }}</h2>
    <p><rich-text :text="L('Con `linkComponent`, los enlaces de los menús, botones y rutas navegan con Inertia sin recargar.', 'With `linkComponent`, the links in menus, buttons and breadcrumbs move with Inertia, with no reload.')" /></p>
    <code-block :code="setup" />

    <h2 class="page__subtitle">4. {{ L('En una página', 'On a page') }}</h2>
    <code-block :code="page" />
    <ul class="page__list">
      <li><rich-text :text="L('`form.errors.x` de Inertia va directo en `:error`.', 'Inertia’s `form.errors.x` goes straight into `:error`.')" /></li>
      <li><rich-text :text="L('Los tipos vienen incluidos: `vue-tsc` revisa los atributos y los eventos.', 'The types are included: `vue-tsc` checks the props and the events.')" /></li>
      <li><rich-text :text="L('Funciona con el dibujo en el servidor del Site.', 'It works with the server rendering of the Site.')" /></li>
    </ul>

    <h2 class="page__subtitle">5. {{ L('Los colores y medidas como utilidades', 'The colors and sizes as utilities') }}</h2>
    <p>{{ L('Con tailwind.css, el tema agrega utilidades con los mismos valores que usan los componentes, y cambian con la densidad y el modo oscuro:', 'With tailwind.css, the theme adds utilities with the values the components use, and they change with the density and dark mode:') }}</p>
    <code-block :code="utilities" />
  </article>
</template>

<script setup>
import { computed } from 'vue';
import CodeBlock from '../CodeBlock.vue';
import RichText from '../RichText.vue';
import { L } from '../state.js';

const styles = computed(() => `/* ${L('Site, Admin o Counter: en su archivo .css, después de Tailwind', 'Site, Admin or Counter: in their .css file, after Tailwind')} */
@import "tailwindcss" source(none);
@import "@ideal10/stylebook/tailwind.css";

/* ${L('Office: en su archivo .js o .ts, después de Bootstrap', 'Office: in its .js or .ts file, after Bootstrap')} */
import '@ideal10/stylebook/stylebook.css';`);
const html = computed(() => `<!-- ${L('Office y Admin: nada, es lo normal', 'Office and Admin: nothing, it is the default')} -->
<html lang="es">

<!-- Counter, Site ${L('e ingreso', 'and sign-in')} -->
<html lang="es" data-ui-density="comfortable">`);
const setup = computed(() => `import { Link } from '@inertiajs/vue3';
import { configure } from '@ideal10/stylebook';

configure({ locale: 'es', linkComponent: Link });`);
const page = computed(() => `<script setup lang="ts">
import { useForm } from '@inertiajs/vue3';
import { toast, UiButton, UiFormGrid, UiInput, UiMoneyInput } from '@ideal10/stylebook';

const form = useForm({ name: '', value: null as number | null });

function save() {
    form.post('/concepts', { onSuccess: () => toast.success('${L('Concepto guardado.', 'Concept saved.')}') });
}
<\/script>

<template>
    <form @submit.prevent="save">
        <UiFormGrid :columns="2">
            <UiInput v-model="form.name" label="${L('Nombre', 'Name')}" required :error="form.errors.name" />
            <UiMoneyInput v-model="form.value" label="${L('Valor', 'Amount')}" :error="form.errors.value" />
        </UiFormGrid>
        <UiButton type="submit" variant="primary" icon="save" :loading="form.processing">${L('Guardar', 'Save')}</UiButton>
    </form>
</template>`);
const utilities = `<div class="tw:bg-surface tw:border tw:border-line tw:rounded-panel tw:p-pad">
    <p class="tw:text-body tw:text-muted">…</p>
    <strong class="tw:text-primary-text">$&nbsp;1,250,000.00</strong>
</div>`;
</script>
