<template>
  <div class="ui-form-grid" :style="{ '--ui-cols': columns }"><slot /></div>
</template>

<script>
/** Fields in columns. A field takes more of them with class="ui-span-2" … "ui-span-full"; on a phone each takes the row. */
export default {
  name: 'UiFormGrid',
  props: { columns: { type: [Number, String], default: 3 } },
};
</script>
