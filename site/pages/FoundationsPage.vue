<template>
  <article class="page">
    <header class="page__head">
      <h1 class="page__title">{{ L('Fundamentos', 'Foundations') }}</h1>
      <p class="page__lead">{{ L('Los valores de donde sale todo. Son variables de CSS: una aplicación, una entidad o una sola sección puede cambiarlas sin tocar los componentes.', 'The values everything comes from. They are CSS variables: an app, an entity or a single section can change them without touching the components.') }}</p>
    </header>

    <h2 class="page__subtitle">{{ L('Los seis estilos por escoger', 'The six styles to choose from') }}</h2>
    <p><rich-text :text="L('Uno de ellos será el único estilo de AMS y Financiero. Se prueban con `data-ui-style`, de 1 a 6, en `<html>`; arriba, el selector de estilo los pone en todo el sitio.', 'One of them will be the only style of AMS and Financiero. Try them with `data-ui-style`, 1 to 6, on `<html>`; the style selector above sets them on the whole site.')" /></p>
    <div class="candidates">
      <section v-for="look in candidates" :key="look.value" class="candidates__item">
        <h3>{{ L(look.label) }}</h3>
        <p class="ui-field__hint">{{ L(look.text) }}</p>
        <div class="compare__box"><iframe :src="frame(look.value)" :title="L(look.label)" loading="lazy"></iframe></div>
      </section>
    </div>

    <h2 class="page__subtitle">{{ L('Los aspectos de hoy', 'The looks of today') }}</h2>
    <div class="looks">
      <section v-for="look in looks" :key="look.title" class="looks__item ui-root" :data-ui-theme="look.theme" :data-ui-density="look.density">
        <strong>{{ look.title }}</strong>
        <p class="ui-field__hint">{{ look.text }}</p>
        <ui-input :label="L('Tercero', 'Party')" model-value="Ana María Rojas" />
        <div class="ui-btn-group"><ui-button variant="primary">{{ L('Guardar', 'Save') }}</ui-button><ui-button>{{ L('Cancelar', 'Cancel') }}</ui-button></div>
        <ui-badge tone="success" :label="L('Activo', 'Active')" />
        <code class="inline-code">{{ look.code }}</code>
      </section>
    </div>

    <h2 class="page__subtitle">{{ L('Colores', 'Colors') }}</h2>
    <p><rich-text :text="L('Los botones llenos usan `--ui-primary-solid`, un verde más oscuro que el de la marca: sobre #00bc7d el texto blanco no se alcanza a leer bien (2.5:1; el mínimo es 4.5:1).', 'Solid buttons use `--ui-primary-solid`, a darker green than the brand’s: on #00bc7d white text is hard to read (2.5:1; the minimum is 4.5:1).')" /></p>
    <section v-for="family in colors" :key="family.title">
      <h3 class="api__title">{{ family.title }}</h3>
      <ul class="swatches"><li v-for="name in family.names" :key="name" class="swatch"><span class="swatch__color" :style="{ background: `var(--ui-${name})` }"></span><code>--ui-{{ name }}</code></li></ul>
    </section>
    <p><rich-text :text="L('El color dice algo: `success`, listo; `warning`, ojo; `danger`, error o no se puede deshacer; `info`, dato. No lo use de adorno.', 'Color says something: `success`, done; `warning`, careful; `danger`, an error or something that cannot be undone; `info`, a fact. Do not use it as decoration.')" /></p>

    <h2 class="page__subtitle">{{ L('Letra', 'Type') }}</h2>
    <ul class="type">
      <li v-for="item in type" :key="item.name"><span :style="{ fontSize: `var(--ui-text-${item.name})` }">{{ item.text }}</span><code class="inline-code">--ui-text-{{ item.name }}</code></li>
    </ul>

    <h2 class="page__subtitle">{{ L('Densidad', 'Density') }}</h2>
    <p>{{ L('Densa para usuarios expertos, con los atajos escritos en los botones; compacta para la oficina; cómoda para ciudadanos y pantallas táctiles.', 'Dense for power users, with the shortcuts written on the buttons; compact for the office; comfortable for citizens and touch screens.') }}</p>
    <div class="looks">
      <section v-for="density in ['dense', 'compact', 'comfortable']" :key="density" class="looks__item ui-root" :data-ui-density="density">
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
import { candidates } from '../looks.js';
import { L, query } from '../state.js';

const frame = (value) => {
  const settings = new URLSearchParams(query.value);
  settings.set('look', value);
  return `#/frame/ScreenAms/invoice?${settings}`;
};
const looks = computed(() => [
  { title: 'Financiero', theme: 'financiero', density: 'compact', text: L('El de siempre. No hay que poner nada.', 'The usual one. Nothing to set.'), code: L('(por defecto)', '(default)') },
  { title: 'AMS', theme: 'ams', density: 'compact', text: L('Office y Admin.', 'Office and Admin.'), code: 'data-ui-theme="ams"' },
  { title: L('Portal', 'Portal'), theme: 'portal', density: 'comfortable', text: L('Ciudadanos, sitio e ingreso.', 'Citizens, site and sign-in.'), code: 'data-ui-theme="portal"' },
]);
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
