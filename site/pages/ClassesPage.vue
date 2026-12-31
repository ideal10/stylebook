<template>
  <article class="page">
    <header class="page__head">
      <h1 class="page__title">{{ L('Clases sin Vue', 'Classes without Vue') }}</h1>
      <p class="page__lead">{{ L('Para las páginas viejas con Vue 2, PHP puro o Blade. Es el mismo aspecto con solo HTML y la hoja de estilos; lo que se mueve (menús, ventanas, calendario) sí necesita los componentes.', 'For the old pages with Vue 2, plain PHP or Blade. It is the same look with only HTML and the style sheet; what moves (menus, windows, the calendar) does need the components.') }}</p>
    </header>
    <section v-for="item in items" :key="item.title" class="example">
      <header class="example__head"><h2 class="example__title">{{ item.title }}</h2></header>
      <p v-if="item.note" class="example__note"><rich-text :text="item.note" /></p>
      <div class="example__stage" :class="item.stage" v-html="item.html"></div>
      <code-block :code="item.html" />
    </section>
  </article>
</template>

<script setup>
import { computed } from 'vue';
import CodeBlock from '../CodeBlock.vue';
import RichText from '../RichText.vue';
import { L } from '../state.js';
import { icons } from '../../src/icons/index.js';

const toastIcon = (name) => `<svg class="ui-icon ui-toast__icon" viewBox="0 -960 960 960" aria-hidden="true"><path d="${icons[name]}"/></svg>`;

const items = computed(() => [
  { title: L('Botones', 'Buttons'), html: `<div class="ui-btn-group">
    <button type="button" class="ui-btn ui-btn--primary">${L('Guardar', 'Save')}</button>
    <button type="button" class="ui-btn ui-btn--outline">${L('Buscar', 'Search')}</button>
    <button type="button" class="ui-btn ui-btn--danger-outline ui-btn--sm">${L('Anular', 'Void')}</button>
</div>` },
  { title: L('Campos', 'Fields'), html: `<div class="ui-form-grid">
    <div class="ui-field">
        <label class="ui-field__label" for="nombre">${L('Nombre', 'Name')}</label>
        <input id="nombre" name="nombre" class="ui-control">
    </div>
    <div class="ui-field">
        <label class="ui-field__label" for="banco">${L('Banco', 'Bank')}</label>
        <select id="banco" name="banco" class="ui-control"><option>Banco Agrario</option></select>
    </div>
    <div class="ui-field">
        <label class="ui-field__label" for="valor">${L('Valor', 'Amount')}</label>
        <input id="valor" name="valor" class="ui-control ui-control--number ui-control--invalid" value="1,500,000.00" aria-describedby="valor-error">
        <p id="valor-error" class="ui-field__error">${L('Supera el saldo.', 'It is over the balance.')}</p>
    </div>
</div>` },
  { title: L('Panel y tabla', 'Panel and table'), html: `<section class="ui-panel">
    <header class="ui-panel__header"><h2 class="ui-panel__title">${L('Recibos', 'Receipts')}</h2></header>
    <div class="ui-table-wrap">
        <table class="ui-table ui-table--striped">
            <thead class="ui-table__head">
                <tr><th class="ui-table__th">${L('Recibo', 'Receipt')}</th><th class="ui-table__th ui-table__cell--right">${L('Valor', 'Amount')}</th><th class="ui-table__th">${L('Estado', 'Status')}</th></tr>
            </thead>
            <tbody class="ui-table__body">
                <tr class="ui-table__row"><td class="ui-table__td">1204</td><td class="ui-table__td ui-table__cell--right ui-table__cell--money">$&nbsp;1,254,300.00</td><td class="ui-table__td"><span class="ui-badge ui-tone-success">${L('Activo', 'Active')}</span></td></tr>
                <tr class="ui-table__row"><td class="ui-table__td">1203</td><td class="ui-table__td ui-table__cell--right ui-table__cell--money">$&nbsp;8,420,000.00</td><td class="ui-table__td"><span class="ui-badge ui-tone-danger">${L('Anulado', 'Voided')}</span></td></tr>
            </tbody>
        </table>
    </div>
</section>` },
  { title: L('Aviso', 'Alert'), html: `<div class="ui-alert ui-tone-warning" role="status">
    <div class="ui-alert__content"><strong class="ui-alert__title">${L('Vigencia cerrada', 'Year closed')}</strong>${L('Este documento solo se puede consultar.', 'This document can only be viewed.')}</div>
</div>` },
  { title: L('La página', 'The page'), note: L('Con `ui-root` en el `<body>`, la página tiene la letra y el fondo de la librería y ningún margen. La aplicación no necesita una hoja de estilos propia.', 'With `ui-root` on the `<body>`, the page has the font and the background of the library and no margin. The app needs no style sheet of its own.'), html: `<body class="ui-root">
    …
</body>` },
  { title: L('Avisos que se quedan', 'Notices that stay'), stage: 'stage-notices', note: L('Salen en la esquina de abajo a la derecha hasta que alguien los cierra, y no tapan los de `toast()` ni ellos los tapan. Toda la tarjeta es el enlace. El color dice qué es: `ui-tone-primary` un evento, `ui-tone-warning` un recordatorio, `ui-tone-info` una invitación. El ícono es el que `toast()` da a ese color: `info`, o `warning` en el recordatorio. Con el script de la librería está en `Stylebook.icons`. Ponga el más nuevo primero: los que no caben se ven al desplazarse. No le ponga la clase `ui-toaster` a la caja, porque `toast()` dejaría de mostrar los suyos.', 'They show in the bottom right corner until someone closes them, and neither cover the ones of `toast()` nor are covered by them. The whole card is the link. The color says what it is: `ui-tone-primary` an event, `ui-tone-warning` a reminder, `ui-tone-info` an invitation. The icon is the one `toast()` gives that color: `info`, or `warning` for the reminder. With the script of the library it is in `Stylebook.icons`. Put the newest first: the ones that do not fit show on scrolling. Do not give the box the class `ui-toaster`, because `toast()` would stop showing its own.'), html: `<div class="ui-notices" role="status">
    <div class="ui-toast ui-tone-primary">
        ${toastIcon('info')}
        <a class="ui-toast__content ui-toast__link" href="#/guide/classes"><strong class="ui-toast__title">${L('Comité de contratación', 'Contracts committee')}</strong><span class="ui-toast__text">${L('En 15 minutos · Sala de juntas', 'In 15 minutes · Meeting room')}</span></a>
        <button type="button" class="ui-close" title="${L('Cerrar el aviso', 'Close the notice')}" aria-label="${L('Cerrar el aviso', 'Close the notice')}">×</button>
    </div>
    <div class="ui-toast ui-tone-warning">
        ${toastIcon('warning')}
        <a class="ui-toast__content ui-toast__link" href="#/guide/classes"><strong class="ui-toast__title">${L('Enviar el informe trimestral', 'Send the quarterly report')}</strong><span class="ui-toast__text">${L('Recordatorio para el 15/01/2027', 'Reminder for 15/01/2027')}</span></a>
        <button type="button" class="ui-close" title="${L('Cerrar el aviso', 'Close the notice')}" aria-label="${L('Cerrar el aviso', 'Close the notice')}">×</button>
    </div>
</div>` },
]);
</script>
