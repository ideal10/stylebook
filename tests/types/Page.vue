<script setup lang="ts">
import { computed, ref } from 'vue';
import { confirm, formatMoney, toast, UiAppFrame, UiButton, UiCheckbox, UiCombobox, UiDateInput, UiDateRange, UiDrawer, UiInput, UiModal, UiMoneyInput, UiSelect, UiStepper, UiSwitch, UiTable, UiTabs, UiTextarea, UiToolbar } from '@ideal10/stylebook';
import type { StylebookFrame, UiColumn, UiFrame, UiSort } from '@ideal10/stylebook';

/* A page as AMS writes them. `npm run test:types` checks it. */
const name = ref('');
const value = ref<number | null>(null);
const date = ref('');
/* What the form of a record gives, with nothing yet. */
const form = ref<{ note: string | null; count: number | null; from: string | null; until: string | null; isPaid: boolean | null }>({ note: null, count: null, from: null, until: null, isPaid: null });
const sort = ref<UiSort>({ key: 'id', direction: 'asc' });
const rows = [{ id: 1, name: 'Ana', value: 10 }];
const columns: UiColumn[] = [{ key: 'id', label: 'Id', sortable: true }, { key: 'value', format: 'money' }];
const total = computed(() => formatMoney(value.value));

const frame: UiFrame = { logo: '', home: '/', module: { id: 3, name: 'Presupuesto' }, menu: [{ label: 'Tareas', href: '/tareas', badge: '3', badgeTitle: '3 pendientes' }], entity: { name: 'Alcaldía' }, user: null, login: { href: '/login' }, links: { profile: '', logout: '', help: '' } };
const shell = ref<InstanceType<typeof UiAppFrame> | null>(null);
/* On a page of another style. */
const attach = (library: StylebookFrame, host: HTMLElement) => library.mount(host, { frame, folded: true, onFold: (isFolded) => !isFolded, onCloseNotice: () => {} }).menu?.scrollTop;
const count = () => shell.value?.setBadge('/tareas', 2, '2 pendientes');

async function remove(row: { id: number }) {
    if (await confirm({ title: `¿Eliminar ${row.id}?`, tone: 'danger' })) {
        toast.success('Eliminado');
    }
}
</script>

<template>
    <form @submit.prevent>
        <UiInput v-model="name" label="Nombre" required autocomplete="name" :error="['Uno', 'Dos']" />
        <UiMoneyInput v-model="value" label="Valor" />
        <UiDateInput v-model="date" min="2026-01-01" />
        <UiInput v-model="form.note" />
        <UiInput v-model="form.count" type="number" />
        <UiTextarea v-model="form.note" />
        <UiSelect v-model="form.count" :options="[1, 2]" />
        <UiCombobox v-model="form.count" :options="[1, 2]" />
        <UiDateInput v-model="form.until" :min="form.from" />
        <UiDateRange :model-value="{ from: form.from, to: form.until }" />
        <UiCheckbox v-model="form.isPaid" label="Pagado" />
        <UiSwitch v-model="form.isPaid" label="Pagado" />
        <UiCombobox v-model="name" :options="['a', { value: 'b', label: 'B' }]" @search="(term) => term.trim()" />
        <UiTable :columns :rows :sort row-key="id" @sort="sort = $event" @row-click="remove">
            <template #cell-name="{ row }">{{ row.name }}</template>
        </UiTable>
        <UiTabs :tabs="[{ key: 'one', label: 'Uno' }]"><template #panel-one>{{ total }}</template></UiTabs>
        <UiButton type="submit" variant="primary" icon="save">Guardar</UiButton>
        <UiAppFrame ref="shell" :frame :read-help="async () => ({ status: true, articles: [] })" @fold="(isFolded) => !isFolded && count()" @close-notice="count()"><template #toolbar>…</template></UiAppFrame>
        <!-- @vue-expect-error the frame needs its data -->
        <UiAppFrame />
        <UiStepper :model-value="3" :previous="2" :next="null" />
        <UiToolbar :actions="[{ key: 'save', shortcut: 'Alt+G' }]" />
        <UiModal :model-value="true" title="Detalle"><template #actions="{ close }"><UiButton size="sm" @click="close">Ver historial</UiButton></template></UiModal>
        <UiDrawer :model-value="true" title="Detalle"><template #actions><UiButton size="sm">Editar</UiButton></template></UiDrawer>
        <!-- @vue-expect-error there is no such variant -->
        <UiButton variant="huge">Guardar</UiButton>
        <!-- @vue-expect-error the columns are required -->
        <UiTable :rows />
        <!-- @vue-expect-error a number is not a label -->
        <UiInput v-model="name" :label="3" />
    </form>
</template>
