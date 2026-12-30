import { x } from './text.js';

export default [
  {
    component: 'UiButton',
    title: x('Botón', 'Button'),
    summary: x('Una acción de la pantalla. Con `href` es un enlace con la misma forma.', 'An action on the screen. With `href` it is a link that looks the same.'),
    use: [
      x('Un solo botón `primary` por pantalla o ventana: lo que casi siempre se viene a hacer.', 'One `primary` button per screen or window: what people almost always came to do.'),
      x('El texto dice qué pasa: "Anular recibo", no "Aceptar".', 'The text says what happens: "Void receipt", not "OK".'),
    ],
    avoid: [
      x('Botones desactivados sin explicar por qué: quítelos o diga qué falta.', 'Disabled buttons with no reason given: remove them or say what is missing.'),
      x('`danger` para algo que se puede deshacer.', '`danger` for something that can be undone.'),
    ],
    examples: [
      {
        id: 'variants', title: x('Variantes', 'Variants'),
        template: `<div class="ui-btn-group">
  <ui-button variant="primary">«Guardar|Save»</ui-button>
  <ui-button>«Buscar|Search»</ui-button>
  <ui-button variant="soft">«Agregar línea|Add line»</ui-button>
  <ui-button variant="secondary">«Reflejar|Mirror»</ui-button>
  <ui-button variant="danger">«Anular|Void»</ui-button>
  <ui-button variant="danger-outline">«Eliminar|Delete»</ui-button>
  <ui-button variant="warning">«Reversar|Reverse»</ui-button>
  <ui-button variant="info">«Consultar|Look up»</ui-button>
  <ui-button variant="ghost">«Cancelar|Cancel»</ui-button>
  <ui-button variant="link">«Ver detalle|See details»</ui-button>
</div>`,
      },
      {
        id: 'sizes', title: x('Tamaños', 'Sizes'),
        note: x('`sm` dentro de tablas, `lg` en páginas para ciudadanos.', '`sm` inside tables, `lg` on pages for citizens.'),
        template: `<div class="ui-btn-group">
  <ui-button variant="primary" size="sm">«Pequeño|Small»</ui-button>
  <ui-button variant="primary">«Normal|Regular»</ui-button>
  <ui-button variant="primary" size="lg">«Grande|Large»</ui-button>
</div>`,
      },
      {
        id: 'icons', title: x('Con ícono', 'With an icon'),
        note: x('Un botón de solo ícono lleva siempre `label`: es lo que lee un lector de pantalla y lo que sale al pasar el cursor.', 'An icon-only button always carries `label`: screen readers say it and it shows on hover.'),
        template: `<div class="ui-btn-group">
  <ui-button icon="add" variant="primary">«Nuevo|New»</ui-button>
  <ui-button icon-end="save">«Guardar|Save»</ui-button>
  <ui-button icon="excel">«Exportar|Export»</ui-button>
  <ui-button icon="edit" icon-only label="«Editar|Edit»"></ui-button>
  <ui-button icon="trash" icon-only variant="danger-outline" label="«Eliminar|Delete»"></ui-button>
</div>`,
      },
      {
        id: 'states', title: x('Estados', 'States'),
        note: x('Pulse "Guardar": mientras guarda no se puede pulsar otra vez.', 'Press "Save": while it saves it cannot be pressed again.'),
        template: `<div class="ui-btn-group">
  <ui-button variant="primary" :loading="saving" @click="save">«Guardar|Save»</ui-button>
  <ui-button disabled>«Sin permiso|No permission»</ui-button>
  <ui-button variant="primary" disabled>«Guardar|Save»</ui-button>
</div>`,
        data: () => ({ saving: false }),
        methods: { save() { this.saving = true; setTimeout(() => { this.saving = false; }, 1500); } },
      },
      {
        id: 'link', title: x('Enlace y ancho completo', 'Link and full width'),
        template: `<div style="max-width: 20rem; display: grid; gap: .5rem">
  <ui-button href="#/c/UiButton" icon="external">«Abrir el predio|Open the property»</ui-button>
  <ui-button variant="primary" block size="lg">«Pagar en línea|Pay online»</ui-button>
</div>`,
      },
    ],
  },
  {
    component: 'UiButtonGroup',
    title: x('Grupo de botones', 'Button group'),
    summary: x('Botones que van juntos, separados o pegados.', 'Buttons that belong together, apart or attached.'),
    examples: [
      {
        id: 'group', title: x('Separados y pegados', 'Apart and attached'),
        template: `<div style="display: grid; gap: .75rem; justify-items: start">
  <ui-button-group label="«Acciones|Actions»">
    <ui-button variant="primary">«Guardar|Save»</ui-button>
    <ui-button>«Cancelar|Cancel»</ui-button>
  </ui-button-group>
  <ui-button-group attached label="«Mover|Move»">
    <ui-button icon="chevron-left" icon-only label="«Anterior|Previous»"></ui-button>
    <ui-button>«Hoy|Today»</ui-button>
    <ui-button icon="chevron-right" icon-only label="«Siguiente|Next»"></ui-button>
  </ui-button-group>
</div>`,
      },
    ],
  },
  {
    component: 'UiConfirmButton',
    title: x('Botón que pregunta', 'Confirm button'),
    summary: x('Pregunta antes de actuar: avisa solo después del sí.', 'Asks before it acts: it reports only after the yes.'),
    use: [x('Anular, eliminar, reversar: lo que otra persona tendría que volver a hacer.', 'Void, delete, reverse: what someone else would have to do again.')],
    avoid: [x('Guardar o buscar. Una pregunta de más enseña a responder sin leer.', 'Saving or searching. One question too many teaches people to answer without reading.')],
    examples: [
      {
        id: 'void', title: x('Anular un documento', 'Void a document'),
        template: `<div class="ui-btn-group">
  <ui-confirm-button icon="ban" label="«Anular|Void»" title="«¿Anular el recibo 1204?|Void receipt 1204?»" message="«El recaudo deja de contar en tesorería y en contabilidad. No se puede deshacer.|The payment stops counting in treasury and accounting. This cannot be undone.»" @confirm="voided = true"></ui-confirm-button>
  <ui-badge v-if="voided" tone="danger">«Anulado|Voided»</ui-badge>
</div>`,
        data: () => ({ voided: false }),
      },
    ],
  },
  {
    component: 'UiDropdown',
    title: x('Menú desplegable', 'Dropdown'),
    summary: x('Acciones que no caben o no se usan tanto, detrás de un botón.', 'Actions that do not fit or are used less, behind one button.'),
    use: [x('De tres a ocho acciones de la misma cosa.', 'Three to eight actions on the same thing.')],
    avoid: [x('Escoger un valor: para eso están la lista y el buscador en lista.', 'Picking a value: that is what the select and the combobox are for.')],
    examples: [
      {
        id: 'menu', title: x('Menú con íconos', 'Menu with icons'),
        note: x('Con el teclado: flecha abajo abre y recorre, Escape cierra.', 'With the keyboard: the down arrow opens and moves, Escape closes.'),
        template: `<div class="ui-btn-group">
  <ui-dropdown label="«Exportar|Export»" icon="download" :items="exports" @select="last = $event.label"></ui-dropdown>
  <ui-dropdown icon="more" icon-only label="«Más acciones|More actions»" variant="ghost" :items="more" @select="last = $event.label"></ui-dropdown>
  <span class="ui-field__hint" v-if="last">{{ last }}</span>
</div>`,
        data: (L) => ({
          last: '',
          exports: [{ label: 'PDF', icon: 'pdf' }, { label: 'Excel', icon: 'excel' }, { label: 'CSV', icon: 'csv' }],
          more: [
            { label: L('Duplicar', 'Duplicate'), icon: 'copy' },
            { label: L('Imprimir', 'Print'), icon: 'print' },
            { label: L('Reversar (sin permiso)', 'Reverse (no permission)'), icon: 'undo', disabled: true },
            { divider: true },
            { label: L('Anular', 'Void'), icon: 'ban', danger: true },
          ],
        }),
      },
    ],
  },
  {
    component: 'UiToolbar',
    title: x('Barra de acciones', 'Toolbar'),
    summary: x('Las acciones de la pantalla, siempre en el mismo lugar y con el mismo ícono.', 'The actions of the screen, always in the same place and with the same icon.'),
    use: [
      x('Con los nombres conocidos (`new`, `save`, `pdf`…) el texto y el ícono vienen solos.', 'With the known names (`new`, `save`, `pdf`…) the text and icon come by themselves.'),
      x('Deje fuera las acciones que la persona no puede usar.', 'Leave out the actions the person cannot use.'),
      x('Con dos o más formatos para exportar, un solo menú Exportar.', 'With two or more formats to export, a single Export menu.'),
    ],
    examples: [
      {
        id: 'known', title: x('Acciones conocidas', 'Known actions'),
        template: `<ui-toolbar :actions="['new', 'save', 'search', 'window', 'duplicate', 'pdf', 'back']" @action="last = $event"></ui-toolbar>
<p class="ui-field__hint" style="padding: .5rem">action: {{ last || '—' }}</p>`,
        data: () => ({ last: '' }),
      },
      {
        id: 'menu', title: x('Un menú para exportar', 'A menu to export'),
        note: x('Una acción con `items` es un menú, y `action` da la `key` de lo escogido.', 'An action with `items` is a menu, and `action` gives the `key` of what was chosen.'),
        template: `<ui-toolbar :actions="['new', 'search', { key: 'export', items: ['pdf', 'excel', 'csv'] }]" @action="last = $event"></ui-toolbar>
<p class="ui-field__hint" style="padding: .5rem">action: {{ last || '—' }}</p>`,
        data: () => ({ last: '' }),
      },
      {
        id: 'shortcuts', title: x('Con atajos de teclado', 'With keyboard shortcuts'),
        note: x('Funcionan siempre y salen al pasar el cursor. Con la densidad densa se leen en el botón. Evite los del navegador, como Ctrl+N o Ctrl+W.', 'They always work and show on hover. In the dense density they are written on the button. Avoid the ones of the browser, such as Ctrl+N or Ctrl+W.'),
        template: `<ui-toolbar :actions="[{ key: 'new', shortcut: 'Alt+N' }, { key: 'save', shortcut: 'Alt+G' }, { key: 'search', shortcut: 'Alt+B' }]" @action="last = $event"></ui-toolbar>
<p class="ui-field__hint" style="padding: .5rem">action: {{ last || '—' }}</p>`,
        data: () => ({ last: '' }),
      },
      {
        id: 'own', title: x('Con acciones propias y el buscador del menú', 'With its own actions and the menu search'),
        template: `<ui-toolbar :actions="actions">
  <template #end><ui-menu-search :items="menu" starred :favorites="favorites" @favorite="toggle"></ui-menu-search></template>
</ui-toolbar>`,
        data: (L) => ({
          favorites: ['#cdp'],
          actions: ['save', { key: 'void', disabled: true }, { key: 'settle', label: L('Liquidar', 'Settle'), icon: 'calculator', variant: 'primary' }, 'back'],
          menu: [
            { label: L('Certificado de disponibilidad', 'Availability certificate'), module: L('Presupuesto', 'Budget'), href: '#cdp' },
            { label: L('Recibo de caja', 'Cash receipt'), module: L('Tesorería', 'Treasury'), href: '#receipt' },
            { label: L('Impuesto predial', 'Property tax'), module: L('Tesorería', 'Treasury'), href: '#property' },
          ],
        }),
        methods: {
          toggle(item) { this.favorites = this.favorites.includes(item.href) ? this.favorites.filter((href) => href !== item.href) : [...this.favorites, item.href]; },
        },
      },
    ],
  },
  {
    component: 'UiIcon',
    title: x('Ícono', 'Icon'),
    summary: x('Un ícono por su nombre. La lista completa está en Fundamentos › Íconos.', 'An icon by name. The full list is in Foundations › Icons.'),
    examples: [
      {
        id: 'sizes', title: x('Tamaños y color', 'Sizes and color'),
        note: x('Toma el tamaño y el color del texto que lo rodea.', 'It takes the size and color of the text around it.'),
        template: `<p style="display: flex; gap: 1rem; align-items: center; margin: 0">
  <ui-icon name="receipt" size="sm"></ui-icon>
  <ui-icon name="receipt"></ui-icon>
  <ui-icon name="receipt" size="lg"></ui-icon>
  <span style="color: var(--ui-danger); font-size: 2rem"><ui-icon name="warning" title="«Atención|Warning»"></ui-icon></span>
</p>`,
      },
    ],
  },
];
