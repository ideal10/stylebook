<template>
  <article class="page">
    <header class="page__head">
      <h1 class="page__title">{{ L('Fundamentos', 'Foundations') }}</h1>
      <p class="page__lead">{{ L('Los valores de donde sale todo. Son variables de CSS: una aplicación, una entidad o una sola sección puede cambiarlas sin tocar los componentes.', 'The values everything comes from. They are CSS variables: an app, an entity or a single section can change them without touching the components.') }}</p>
    </header>

    <h2 class="page__subtitle">{{ L('Colores', 'Colors') }}</h2>
    <p><rich-text :text="L('Hay dos verdes y ningún otro: `--ui-primary`, #00bc7d, llena los botones y dibuja los bordes; `--ui-primary-soft`, #d0fae5, va detrás de los encabezados y de lo escogido. El texto es blanco sobre el primero, aunque su contraste es bajo (2.5:1; el mínimo es 4.5:1), y oscuro sobre el segundo.', 'There are two greens and no other: `--ui-primary`, #00bc7d, fills buttons and draws borders; `--ui-primary-soft`, #d0fae5, goes behind headings and what is chosen. Text is white on the first, although its contrast is low (2.5:1; the minimum is 4.5:1), and dark on the second.')" /></p>
    <section v-for="family in colors" :key="family.title">
      <h3 class="api__title">{{ family.title }}</h3>
      <ul class="swatches"><li v-for="name in family.names" :key="name" class="swatch"><span class="swatch__color" :style="{ background: `var(--ui-${name})` }"></span><code>--ui-{{ name }}</code></li></ul>
    </section>
    <p><rich-text :text="L('El color dice algo: `success`, listo; `warning`, ojo; `danger`, error o no se puede deshacer; `info`, dato. No lo use de adorno.', 'Color says something: `success`, done; `warning`, careful; `danger`, an error or something that cannot be undone; `info`, a fact. Do not use it as decoration.')" /></p>

    <h2 class="page__subtitle">{{ L('Letra', 'Type') }}</h2>
    <ul class="type">
      <li v-for="item in type" :key="item.name"><span :style="{ fontSize: `var(--ui-text-${item.name})` }">{{ item.text }}</span><code class="inline-code">--ui-text-{{ item.name }}</code></li>
    </ul>

    <h3 class="api__title">{{ L('Cinco tamaños, a gusto de cada persona', 'Five sizes, for each person to choose') }}</h3>
    <p><rich-text :text="L('La aplicación guarda el que cada usuario escoge y lo pone en `<html>`. Cada uno es un píxel mayor que el anterior, y mide lo mismo con las dos letras; los campos y botones crecen con él, en cualquier densidad.', 'The app keeps the one each user chooses and puts it on `<html>`. Each is one pixel larger than the one before, and the same with both fonts; fields and buttons grow with it, at any density.')" /></p>
    <div class="looks">
      <section v-for="size in textSizes" :key="size.value" class="looks__item ui-root" :data-ui-density="settings.density" :data-ui-text="size.value">
        <code class="inline-code">data-ui-text="{{ size.value }}"</code>
        <ui-input :label="L('Objeto', 'Purpose')" :model-value="L('Suministro de papelería', 'Office supplies')" />
        <ui-button variant="primary">{{ size.label }}</ui-button>
      </section>
    </div>

    <h2 class="page__subtitle">{{ L('Densidad', 'Density') }}</h2>
    <p>{{ L('Normal por defecto; densa, con más filas a la vista, para quien trabaja todo el día en tablas largas. La barra de arriba es siempre igual, y el menú tiene el tamaño de letra de la página.', 'Normal by default; dense, with more rows in sight, for who works in long tables all day. The top bar is always the same, and the menu has the text size of the page.') }}</p>
    <div class="looks">
      <section v-for="density in ['normal', 'dense']" :key="density" class="looks__item ui-root" :data-ui-density="density">
        <code class="inline-code">data-ui-density="{{ density }}"</code>
        <ui-select :label="L('Banco', 'Bank')" :options="[L('Banco Agrario', 'Banco Agrario')]" :model-value="L('Banco Agrario', 'Banco Agrario')" />
        <ui-button variant="primary">{{ L('Continuar', 'Continue') }}</ui-button>
      </section>
    </div>

    <h2 class="page__subtitle">{{ L('Cambiar el color de una entidad', 'Changing the color for one entity') }}</h2>
    <code-block :code="entity" />

    <h2 id="icons" class="page__subtitle">{{ L('Íconos', 'Icons') }}</h2>
    <p>{{ L('Pulse uno para copiar su nombre. Salen de Material Symbols y van dentro del script: no hay que cargar una fuente.', 'Press one to copy its name. They come from Material Symbols and are inside the script: there is no font to load.') }}</p>
    <ul class="icons"><li v-for="name in iconNames" :key="name"><button type="button" class="icons__item" @click="copy(name)"><ui-icon :name="name" size="lg" /><span>{{ name }}</span></button></li></ul>
    <p><rich-text :text="L('Para agregar uno propio: `registerIcons({ predial: \'M4 20h16…\' })`, con el trazo de un SVG de 24×24.', 'To add your own: `registerIcons({ property: \'M4 20h16…\' })`, with the path of a 24×24 SVG.')" /></p>

    <h2 class="page__subtitle">{{ L('Cómo se escribe', 'How things are written') }}</h2>
    <ul class="page__list">
      <li>{{ L('Valores: $ 1,234,500.00, con el signo aparte. Cada persona escoge si los miles van con coma o con punto. Los decimales dependen de la pantalla: dos en lo contable, ninguno en el predial.', 'Amounts: $ 1,234,500.00, with the sign apart. Each person chooses commas or dots for thousands. Decimals depend on the screen: two in accounting, none in property tax.') }}</li>
      <li>{{ L('Fechas: 23/12/2026 en la pantalla; 2026-12-23 en el código y hacia el servidor.', 'Dates: 23/12/2026 on the screen; 2026-12-23 in the code and to the server.') }}</li>
      <li>{{ L('Los botones llevan un verbo y la cosa: "Anular recibo". Los errores dicen cómo arreglarlo.', 'Buttons carry a verb and the thing: "Void receipt". Errors say how to fix it.') }}</li>
      <li>{{ L('Mayúscula solo al comienzo: "Recibo de caja", no "Recibo De Caja".', 'A capital only at the start: "Cash receipt", not "Cash Receipt".') }}</li>
    </ul>
  </article>
</template>

<script setup>
import { computed } from 'vue';
import { iconNames, toast } from '@ideal10/stylebook';
import CodeBlock from '../CodeBlock.vue';
import RichText from '../RichText.vue';
import { L, settings, textSizes } from '../state.js';

const colors = computed(() => [
  { title: L('Marca', 'Brand'), names: ['primary', 'primary-solid', 'primary-hover', 'primary-text', 'primary-soft', 'primary-tint', 'primary-line'] },
  { title: L('Significado', 'Meaning'), names: ['success', 'success-soft', 'warning', 'warning-soft', 'danger', 'danger-soft', 'info', 'info-soft'] },
  { title: L('Texto y fondos', 'Text and backgrounds'), names: ['ink', 'text', 'muted', 'subtle', 'control-line', 'line', 'line-soft', 'surface', 'sunken', 'neutral-soft', 'page', 'inverse'] },
]);
const type = computed(() => [
  { name: 'xl', text: L('Certificado de disponibilidad', 'Availability certificate') },
  { name: 'lg', text: L('Rubros del certificado', 'Lines of the certificate') },
  { name: 'base', text: L('El texto de los formularios y las tablas', 'The text of forms and tables') },
  { name: 'sm', text: L('Ayudas y datos secundarios', 'Hints and secondary data') },
  { name: 'xs', text: L('Etiquetas muy pequeñas', 'Very small labels') },
]);
const entity = computed(() => `/* ${L('Todos los componentes cambian con estas líneas', 'Every component changes with these lines')} */
:root {
    --ui-primary: #0e7490;
    --ui-primary-solid: #0e7490;
    --ui-primary-hover: #155e75;
    --ui-primary-text: #0e7490;
    --ui-primary-strong: #155e75;
    --ui-primary-soft: #cffafe;
    --ui-primary-tint: #ecfeff;
    --ui-primary-line: #a5f3fc;
}`);
async function copy(name) {
  await navigator.clipboard?.writeText(name).catch(() => {});
  toast(name, { title: L('Copiado', 'Copied') });
}
</script>
