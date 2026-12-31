import { x } from '../content/text.js';

/* Taking a screen from the old style to the stylebook. The blocks are the ones of GuidePage.vue. */
export default {
  kicker: 'Financiero · AMS',
  title: x('Migrar una pantalla', 'Migrate a screen'),
  lead: x('Cómo pasar a la librería una pantalla hecha con los estilos de antes. Si la pantalla ya usa la librería y solo cambia de versión, vea Actualizar de versión.', 'How to move a screen made with the old styles to the library. If the screen already uses the library and only its version changes, see Update the version.'),
  sections: [
    {
      title: x('Antes de empezar', 'Before you start'),
      blocks: [
        { text: x('La pantalla se escribe de nuevo desde cero. No se traducen sus clases una por una ni se carga la hoja de estilos vieja al lado: así se mezclan los dos estilos.', 'The screen is written again from the start. Its classes are not translated one by one, nor is the old style sheet loaded beside it: that mixes the two styles.') },
        { list: [
          x('Anote lo que la pantalla hace hoy: campos, orden, permisos, atajos, mensajes, y qué se imprime o se exporta. Esa lista es la prueba del final.', 'Write down what the screen does today: fields, order, permissions, shortcuts, messages, and what is printed or exported. That list is the test at the end.'),
          x('Tome una captura de cada estado: vacía, con datos, con un error y anulada.', 'Take a capture of each state: empty, with data, with an error and voided.'),
          x('Deje igual las rutas, los permisos y lo que responde el servidor. Si algo de eso debe cambiar, va en otro cambio.', 'Leave the routes, the permissions and what the server answers as they are. If any of that has to change, it goes in another change.'),
          x('Lo que le falte a la librería se agrega en la librería, no en la pantalla.', 'What the library lacks is added to the library, not to the screen.'),
        ] },
      ],
    },
    {
      title: x('La página en Financiero', 'The page in Financiero'),
      blocks: [
        { text: x('El controlador entrega datos y no HTML. `Templates/stylebook` reemplaza `headerAdmin()` y `footerAdmin()`, y `Toolbar` arma los botones y deja fuera los que la persona no puede usar.', 'The controller gives data and no HTML. `Templates/stylebook` replaces `headerAdmin()` and `footerAdmin()`, and `Toolbar` makes the buttons and leaves out the ones the person cannot use.') },
        { code: `$this->view->getView($this, 'Templates/stylebook', [
    'titulo_pagina' => 'Buscar Recibos de Caja',
    'js' => 'Tesoreria/Recaudo/recibos_buscar.js',
    'acciones' => (new Toolbar(URL.self::BASE_URL))
        ->link('new', 'crear', $this->can('w'))
        ->menu('export', ['pdf', 'excel'])
        ->toArray(),
    'pantalla' => ['vigencia' => $vigencia],
], true);` },
        { text: x('El script importa todo lo compartido de un solo archivo, y la pantalla va dentro de `app-frame`, que ya trae la barra superior, el menú y las acciones:', 'The script imports everything shared from a single file, and the screen goes inside `app-frame`, which already brings the top bar, the menu and the actions:') },
        { code: `import { mountScreen, server } from "../../stylebook/index.js";

mountScreen({
    methods: { hacer(accion) { /* "pdf", "excel"… */ } },
    template: \`
        <app-frame @action="hacer">
            <ui-search-page title="«Buscar Recibos de Caja|Find Cash Receipts»"></ui-search-page>
        </app-frame>\`,
});` },
      ],
    },
    {
      title: x('La página en AMS', 'The page in AMS'),
      blocks: [
        { list: [
          x('El marco va en el layout, no en cada página: `UiAppLayout` con `UiModuleNav` o `UiNavbar`, y las acciones en `UiToolbar`.', 'The frame goes in the layout, not in each page: `UiAppLayout` with `UiModuleNav` or `UiNavbar`, and the actions in `UiToolbar`.'),
          x('Quite de la página las clases de Bootstrap, los `data-bs-*` y su `scss`.', 'Take the Bootstrap classes, the `data-bs-*` and its `scss` out of the page.'),
          x('`form.errors.x` va directo en `:error`, y `form.isDirty` en `:dirty`.', '`form.errors.x` goes straight into `:error`, and `form.isDirty` into `:dirty`.'),
          x('Para el margen o la rejilla de un caso raro use las utilidades de Tailwind del tema, nunca un color escrito a mano.', 'For the margin or the grid of an odd case use the Tailwind utilities of the theme, never a color written by hand.'),
        ] },
      ],
    },
    {
      title: x('Qué reemplaza a qué', 'What replaces what'),
      blocks: [
        { table: { head: [x('Antes', 'Before'), x('Ahora', 'Now')], rows: [
          [x('`headerAdmin()`, `navButtons.php`', '`headerAdmin()`, `navButtons.php`'), x('`Templates/stylebook` y `Toolbar`; en AMS, el layout con `ui-toolbar`', '`Templates/stylebook` and `Toolbar`; in AMS, the layout with `ui-toolbar`')],
          [x('El título con su migaja, `identidad.php`', 'The title with its breadcrumb, `identidad.php`'), x('`ui-form-page`: `title`, `number`, `status` y `data`', '`ui-form-page`: `title`, `number`, `status` and `data`')],
          [x('`form-control`, `form-label` y el `*` rojo', '`form-control`, `form-label` and the red `*`'), x('`ui-input`, `ui-select`, `ui-textarea` con `label` y `required`', '`ui-input`, `ui-select`, `ui-textarea` with `label` and `required`')],
          [x('Un `input` con formato de dinero, AutoNumeric', 'An `input` with a money format, AutoNumeric'), x('`ui-money-input`: el modelo es un número', '`ui-money-input`: the model is a number')],
          [x('`input type="date"`, el calendario de jQuery', '`input type="date"`, the jQuery calendar'), x('`ui-date-input` o `ui-date-range`: el modelo es `AAAA-MM-DD`', '`ui-date-input` or `ui-date-range`: the model is `YYYY-MM-DD`')],
          [x('`table`, `table-hover`, filas con `v-for`', '`table`, `table-hover`, rows with `v-for`'), x('`ui-table` con `columns` y `rows`', '`ui-table` with `columns` and `rows`')],
          [x('Botones Ver y Editar en cada fila', 'View and Edit buttons on each row'), x('Doble clic: el evento `open` de `ui-table` y `ui-search-page`', 'A double click: the event `open` of `ui-table` and `ui-search-page`')],
          [x('`badge badge-success`', '`badge badge-success`'), x('`ui-status`; si se cambia ahí mismo, `ui-status-toggle`', '`ui-status`; when it is changed in place, `ui-status-toggle`')],
          [x('`nota-ayuda`, `alert`', '`nota-ayuda`, `alert`'), x('`ui-alert` con `tone`; la nota de ayuda, `tone="warning" hint`', '`ui-alert` with `tone`; the help note, `tone="warning" hint`')],
          [x('Un modal para buscar un tercero, un rubro o una cuenta', 'A modal to find a third party, a budget line or an account'), x('`ui-lookup`', '`ui-lookup`')],
          [x('Otros modales', 'Other modals'), x('`ui-modal`, o `ui-drawer` para ayuda y opciones', '`ui-modal`, or `ui-drawer` for help and options')],
          [x('`Swal.fire`, `alert()` y `confirm()` del navegador', '`Swal.fire`, and the browser’s `alert()` and `confirm()`'), x('`toast`, `alert` y `confirm` de la librería', '`toast`, `alert` and `confirm` of the library')],
          [x('`opciones-tarjeta`', '`opciones-tarjeta`'), x('`ui-option-cards`', '`ui-option-cards`')],
          [x('`paneles-formulario`, `panel-formulario`', '`paneles-formulario`, `panel-formulario`'), x('`ui-panels` y `ui-panel`; por pasos, `ui-step-form`', '`ui-panels` and `ui-panel`; in steps, `ui-step-form`')],
        ] } },
      ],
    },
    {
      title: x('Receta: Buscar', 'Recipe: Search'),
      blocks: [
        { text: x('`ui-search-page` trae el título, los filtros que se pliegan, la tabla y las páginas. La pantalla pone los datos y responde a los eventos.', '`ui-search-page` brings the title, the filters that fold, the table and the pages. The screen gives the data and answers the events.') },
        { code: `<ui-search-page
    title="«Buscar Recibos de Caja|Find Cash Receipts»"
    :loading="loading" :columns="columns" :rows="rows" :total="total"
    :page="page" :pages="pages" :per-page="perPage"
    @search="search" @clear="clear" @open="open" @page="search" @per-page="resize"
>
    <template #filters>
        <ui-input v-model="filters.number" label="«Número|Number»" type="search"></ui-input>
        <ui-date-range v-model="filters.dates" class="ui-span-2" label="«Fechas|Dates»"></ui-date-range>
    </template>
    <template #cell-status="{ row }"><ui-status :tone="row.tone" :label="row.status"></ui-status></template>
</ui-search-page>`, check: true },
        { text: x('En Financiero, `useSearch` ya lleva los filtros, las páginas, los estados y los mensajes de la búsqueda.', 'In Financiero, `useSearch` already keeps the filters, the pages, the statuses and the messages of the search.') },
      ],
    },
    {
      title: x('Receta: Crear y Editar', 'Recipe: Create and Edit'),
      blocks: [
        { text: x('`ui-form-page` pone el título en una tarjeta y, si el documento ya existe, sus datos en otra que se pliega. Un formulario de una sola pregunta va en paneles; uno largo, en pasos.', '`ui-form-page` puts the title in a card and, when the document already exists, its data in another one that folds. A form with a single question goes in panels; a long one, in steps.') },
        { code: `<ui-form-page title="«Editar Recibo de Caja|Edit Cash Receipt»" :dirty="isDirty" label="«Recibo|Receipt»" :number="number" :status="status" :data="data" @go="goTo">
    <ui-step-form cards :steps="steps" :current="current" :missing="missing" :saving="saving" @go="openStep" @save="save">
        <ui-panel title="«¿Quién paga?|Who pays?»">
            <ui-form-grid :columns="2">
                <ui-date-input v-model="date" quick label="«Fecha|Date»" required></ui-date-input>
                <ui-money-input v-model="value" label="«Valor|Amount»" required :error="errors.value"></ui-money-input>
            </ui-form-grid>
        </ui-panel>
    </ui-step-form>
</ui-form-page>`, check: true },
      ],
    },
    {
      title: x('Receta: Ver', 'Recipe: View'),
      blocks: [
        { text: x('Es la misma `ui-form-page`, sin campos. Lo que identifica el documento va en `data` y no se repite abajo; la nota dice qué se puede hacer.', 'It is the same `ui-form-page`, with no fields. What identifies the document goes in `data` and is not repeated below; the note says what can be done.') },
        { code: `<ui-form-page title="«Ver Recibo de Caja|View Cash Receipt»" label="«Recibo|Receipt»" :number="1204" :previous="1203" :next="null" :status="{ label: '«Anulado|Voided»', tone: 'danger' }" :data="data" note="«Está anulado: no se puede cambiar.|It is voided: it cannot be changed.»" @go="goTo">
    <ui-panel title="«Detalle|Detail»"><ui-table :columns="columns" :rows="lines" :openable="false"></ui-table></ui-panel>
</ui-form-page>`, check: true },
      ],
    },
    {
      title: x('Receta: Informe', 'Recipe: Report'),
      blocks: [
        { text: x('Los filtros arriba, los totales en `ui-summary` y la tabla. Exportar va en la barra de acciones, en un solo menú.', 'The filters on top, the totals in `ui-summary` and the table. Exporting goes in the toolbar, in a single menu.') },
        { code: `<ui-toolbar :actions="[{ key: 'export', items: ['pdf', 'excel'] }]" @action="exportAs"></ui-toolbar>

<div class="ui-page">
    <ui-page-title title="«Recaudo por Fuente|Revenue by Source»"></ui-page-title>
    <ui-filters @search="run" @clear="clear">
        <ui-date-range v-model="dates" class="ui-span-2" label="«Fechas|Dates»"></ui-date-range>
    </ui-filters>
    <div class="ui-page__results"><h2 class="ui-page__title">«Fuentes|Sources»</h2><ui-summary :items="totals"></ui-summary></div>
    <ui-table fill :columns="columns" :rows="rows" :loading="loading" :openable="false"></ui-table>
</div>`, check: true },
      ],
    },
    {
      title: x('Antes de darla por terminada', 'Before calling it done'),
      blocks: [
        { list: [
          x('Todo lo de la lista del comienzo sigue ahí, en el mismo orden.', 'Everything on the list from the start is still there, in the same order.'),
          x('No queda `style=""`, ni una clase que no empiece por `ui-`, ni SweetAlert, ni la hoja de estilos vieja.', 'There is no `style=""` left, nor a class that does not start with `ui-`, nor SweetAlert, nor the old style sheet.'),
          x('Se recorre solo con el teclado: Tab, Enter, Escape y los atajos.', 'It can be used with the keyboard alone: Tab, Enter, Escape and the shortcuts.'),
          x('Se ve bien a 1440, 1920 y 390 px, con el menú abierto y plegado, y con la letra más grande.', 'It looks right at 1440, 1920 and 390 px, with the menu open and folded, and with the largest text.'),
          x('Probada con sesión iniciada y datos de prueba: guardar, anular, exportar y un error del servidor.', 'Tried signed in and with test data: saving, voiding, exporting and an error of the server.'),
          x('Con un usuario sin permisos no salen los botones que no puede usar.', 'With a user without permissions, the buttons they cannot use do not show.'),
          x('Se borraron la vista, el script y los estilos que ya nadie usa.', 'The view, the script and the styles nobody uses any more were deleted.'),
        ] },
      ],
    },
  ],
};
