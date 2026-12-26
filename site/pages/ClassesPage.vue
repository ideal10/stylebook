<template>
  <article class="page">
    <header class="page__head">
      <h1 class="page__title">{{ L('Clases sin Vue', 'Classes without Vue') }}</h1>
      <p class="page__lead">{{ L('Para las páginas viejas con Vue 2, PHP puro o Blade. Es el mismo aspecto con solo HTML y la hoja de estilos; lo que se mueve (menús, ventanas, calendario) sí necesita los componentes.', 'For the old pages with Vue 2, plain PHP or Blade. It is the same look with only HTML and the style sheet; what moves (menus, windows, the calendar) does need the components.') }}</p>
    </header>
    <section v-for="item in items" :key="item.title" class="example">
      <header class="example__head"><h2 class="example__title">{{ item.title }}</h2></header>
      <div class="example__stage" v-html="item.html"></div>
      <code-block :code="item.html" />
    </section>
  </article>
</template>

<script setup>
import { computed } from 'vue';
import CodeBlock from '../CodeBlock.vue';
import { L } from '../state.js';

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
]);
</script>
