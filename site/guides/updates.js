import { x } from '../content/text.js';

/*
 * What a page that already uses the library needs to go from one version to the next. A release that
 * changes how a page is written adds its section on top. `looks` are the changes that need nothing.
 */
const step = (from, to, summary, blocks) => ({ title: x(`De ${from} a ${to}`, `From ${from} to ${to}`), blocks: [{ text: summary }, ...blocks] });
const search = (command) => ({ label: x('Qué buscar', 'What to search for'), code: command });
const looks = (...list) => ({ label: x('Cambia solo de aspecto, sin tocar la página', 'Only looks different, with no change in the page'), list });
const check = (...list) => ({ label: x('Qué revisar al final', 'What to check at the end'), list });

export default {
  kicker: '0.1 → 0.11',
  title: x('Actualizar de versión', 'Update the version'),
  lead: x('Qué cambiar en las páginas que ya usan la librería. Siga las secciones de abajo hacia arriba, desde la versión que tiene la aplicación: ninguna se salta.', 'What to change in the pages that already use the library. Follow the sections from the bottom up, from the version the app has: none is skipped.'),
  sections: [
    {
      title: x('Cómo se actualiza', 'How to update'),
      blocks: [
        { list: [
          x('Mire qué versión tiene la aplicación en su `package.json`.', 'See which version the app has in its `package.json`.'),
          x('Haga los cambios de cada sección en las páginas, de la más vieja a la más nueva.', 'Make the changes of each section in the pages, from the oldest to the newest.'),
          x('Instale la versión nueva con su etiqueta, nunca `main`:', 'Install the new version by its tag, never `main`:'),
        ] },
        { code: `# AMS
npm install github:ideal10/stylebook#v0.11.1

# Financiero
./sail npm install "@ideal10/stylebook@https://github.com/ideal10/stylebook/archive/refs/tags/v0.11.1.tar.gz"` },
        { text: x('Las búsquedas de esta página son para `rg`, desde la carpeta de las pantallas. Escriben los nombres de las dos formas, `ui-date-input` y `UiDateInput`. Todo lo que cambió, y no solo lo que toca las páginas, está en `CHANGELOG.md`.', 'The searches on this page are for `rg`, from the folder of the screens. They write the names both ways, `ui-date-input` and `UiDateInput`. All that changed, and not only what touches the pages, is in `CHANGELOG.md`.') },
      ],
    },
    step('0.10', '0.11', x('La barra de `ui-app-frame` puede mostrar un aviso. No hay que cambiar las páginas.', 'The bar of `ui-app-frame` can show a notice. The pages need no change.'), [
      { label: x('Para mostrar un aviso en toda la aplicación', 'To show a notice in the whole app'), text: x('Agregue `notice` a los datos del marco. Un clic en él abre una ventana con `details`. Al cerrarlo sale `@close-notice`, o `onCloseNotice` en `StylebookFrame.mount()`, para que la aplicación lo recuerde.', 'Add `notice` to the data of the frame. A click on it opens a window with `details`. Closing it gives `@close-notice`, or `onCloseNotice` in `StylebookFrame.mount()`, for the app to remember it.') },
      { code: "notice: { tone: 'info', message: '…', title: '…', details: '…', dismissible: true }" },
      looks(
        x('Desde 0.11.1, la letra mide lo mismo con Noto Sans que con Inter, en todos los tamaños y densidades. Con Noto Sans baja un píxel; con Inter queda igual.', 'Since 0.11.1, the text has the same size with Noto Sans as with Inter, in every size and density. With Noto Sans it is one pixel smaller; with Inter it stays the same.'),
      ),
    ]),
    step('0.9', '0.10', x('La letra es Inter y el estado en una tabla es del tamaño de su texto. No hay que cambiar las páginas.', 'The font is Inter and a status in a table is as large as its text. The pages need no change.'), [
      { label: x('Para seguir con Noto Sans', 'To stay with Noto Sans'), text: x('Póngala en `<html>`. Si la aplicación tiene Apariencia, cada persona la escoge ahí, y quien ya había escogido una letra la conserva.', 'Put it on `<html>`. If the app has the appearance drawer, each person chooses it there, and who had already chosen a font keeps it.') },
      { code: '<html data-ui-font="noto">' },
      looks(
        x('La letra es Inter, más ancha: cabe menos texto en cada línea.', 'The font is Inter, which is wider: less text fits in each line.'),
        x('El recuadro de `ui-status` y `ui-status-toggle` ya no llena la celda: va centrado en ella.', 'The box of `ui-status` and `ui-status-toggle` no longer fills the cell: it is centered in it.'),
        x('Desde 0.10.1, la barra vertical de una tabla con más filas de las que caben queda siempre a la vista, al lado de las filas.', 'Since 0.10.1, the vertical bar of a table with more rows than fit is always in sight, beside the rows.'),
      ),
    ]),
    step('0.8', '0.9', x('Los avisos ámbar vuelven a ser bajos y sin ícono, como las notas que tenía Financiero.', 'The amber alerts are slim and without an icon again, as the notes Financiero had.'), [
      search(`rg 'tone="warning"'`),
      { label: x('Ponga `hint` en las notas que explican cómo funciona la página', 'Put `hint` on the notes that say how the page works'), text: x('Van en cursiva. Lo que hay que revisar queda sin `hint`. La `note` ámbar de `ui-form-page` ya lo trae.', 'They go in italics. What should be looked at stays without `hint`. The amber `note` of `ui-form-page` has it already.') },
      { compare: {
        before: '<ui-alert tone="warning">«Abra una cuenta con doble clic.|Open an account with a double click.»</ui-alert>',
        after: '<ui-alert tone="warning" hint>«Abra una cuenta con doble clic.|Open an account with a double click.»</ui-alert>',
      } },
      looks(
        x('El aviso ámbar mide unos 33 px en vez de 40, con la misma letra, y no trae ícono. Con `icon="warning"` vuelve.', 'The amber alert is about 33 px high instead of 40, with the same text, and has no icon. `icon="warning"` brings it back.'),
        x('Apariencia tiene un tamaño de letra más: «Muy pequeña».', 'The appearance has one more text size: “Smaller”.'),
      ),
      check(x('Que un error al cargar no salga como nota ámbar: use `note-tone="danger"`.', 'That an error on loading does not show as an amber note: use `note-tone="danger"`.')),
    ]),
    step('0.7', '0.8', x('La aplicación deja de necesitar una hoja de estilos propia: el margen de la página, los avisos que se quedan y los botones del título de una ventana ya están en la librería.', 'The app no longer needs a style sheet of its own: the margin of the page, the notices that stay and the buttons in the title of a window are now in the library.'), [
      search(`rg -- '--ui-nav-fit'
rg 'body *\\{[^}]*margin'
rg '#title|v-slot:title'
rg 'agenda-aviso'
rg 'ui-navbar|UiNavbar|uiFont'`),
      { label: x('Ponga `ui-root` en el `<body>`', 'Put `ui-root` on the `<body>`'), text: x('Quita el margen del navegador y da la letra y el fondo también a lo que se dibuja fuera de Vue. Borre la regla propia que quitaba el margen.', 'It takes away the margin of the browser and gives the font and the background also to what is drawn outside Vue. Delete your own rule that took the margin away.') },
      { code: '<body class="ui-root">' },
      { label: x('Pase los botones del título de una ventana a `actions`', 'Move the buttons in the title of a window to `actions`'), text: x('En `ui-modal` y `ui-drawer`. El título vuelve a ser solo texto, y el lector de pantalla no lee el botón como parte del nombre.', 'In `ui-modal` and `ui-drawer`. The title is only text again, and a screen reader does not read the button as part of the name.') },
      { compare: {
        before: `<ui-modal v-model="isOpen">
    <template #title>
        «Detalle de auditoría|Audit detail»
        <ui-button size="sm">«Ver historial|See history»</ui-button>
    </template>
</ui-modal>`,
        after: `<ui-modal v-model="isOpen" title="«Detalle de auditoría|Audit detail»">
    <template #actions>
        <ui-button size="sm">«Ver historial|See history»</ui-button>
    </template>
</ui-modal>`,
      } },
      { label: x('Dibuje los avisos que se quedan con las clases de la librería', 'Draw the notices that stay with the classes of the library'), text: x('Una caja `class="ui-notices"` y en ella una tarjeta `ui-toast` por aviso, con su tono. El HTML completo está en Clases sin Vue. Borre los estilos propios de esos avisos.', 'A box with `class="ui-notices"` and in it a `ui-toast` card for each notice, with its tone. The whole HTML is in Classes without Vue. Delete your own styles for those notices.') },
      { label: x('Quite `--ui-nav-fit`', 'Remove `--ui-nav-fit`'), text: x('La variable ya no existe. El menú lateral tiene el tamaño de letra de la página y no hay que corregirlo para otra letra.', 'The variable is gone. The side menu has the text size of the page and needs no correction for another font.') },
      { label: x('Si la aplicación arma su propio marco, cámbielo por `ui-app-frame`', 'If the app puts together its own frame, change it for `ui-app-frame`'), text: x('Es la barra, el menú, el menú de la persona, la ayuda y la apariencia, con los datos que da el servidor. No es obligatorio: `ui-app-layout`, `ui-navbar` y `ui-sidebar` siguen igual para quien los usa por su cuenta. Lo que cada persona escogió en Apariencia se conserva, porque los nombres en `localStorage` son los mismos.', 'It is the bar, the menu, the menu of the person, the help and the appearance, from the data the server gives. It is not required: `ui-app-layout`, `ui-navbar` and `ui-sidebar` stay the same for those who use them on their own. What each person chose in Appearance is kept, because the names in `localStorage` are the same.') },
      { compare: {
        before: `<ui-app-layout v-model="isFolded">
    <template #navbar="{ toggle }"><ui-navbar menu-toggle help :module="frame.module.name" :user="frame.user" @toggle-menu="toggle" @help="isHelpOpen = true"></ui-navbar></template>
    <template #sidebar><ui-sidebar :items="frame.menu"></ui-sidebar></template>
    <slot></slot>
    <appearance-drawer v-model="isAppearanceOpen"></appearance-drawer>
    <help-drawer v-model="isHelpOpen"></help-drawer>
</ui-app-layout>`,
        after: `<ui-app-frame :frame="frame" :folded="folded" :read-help="readHelp" @fold="remember">
    <slot></slot>
</ui-app-frame>`,
      } },
      { label: x('Ponga la misma barra y el mismo menú en las páginas de otro estilo', 'Put the same bar and menu on the pages of another style'), text: x('Con `dist/stylebook.frame.js`, sin tocar lo demás de la página. Los pasos están en Usarlo en Financiero. Cámbielas todas en la misma entrega: si no, al pasar de una a otra se ven dos marcos distintos.', 'With `dist/stylebook.frame.js`, without touching the rest of the page. The steps are in Use it in Financiero. Change them all in the same release: otherwise, going from one to another shows two different frames.') },
      looks(
        x('El texto de `ui-sidebar` es del tamaño del de la página, en todos sus niveles, y sigue la densidad. Un campo o un botón puesto en él es tan alto como en la página.', 'The text of `ui-sidebar` has the size of the text of the page, at every level, and follows the density. A field or a button put in it is as tall as in the page.'),
        x('El encabezado de las tablas es 4 px más bajo en la densidad normal: unos 29 px en vez de 33.', 'The heading of the tables is 4 px lower in the normal density: about 29 px instead of 33.'),
        x('Al escoger una opción de `ui-dropdown`, el foco vuelve a su botón, y también al cerrar la ventana que esa opción abrió.', 'On choosing an option of `ui-dropdown`, the focus goes back to its button, and also on closing the window that option opened.'),
        x('Escape cierra el menú de `ui-dropdown` también si se abrió con el mouse. Dentro de una ventana cierra solo el menú, y no la ventana.', 'Escape closes the menu of `ui-dropdown` also when it was opened with the mouse. Inside a window it closes only the menu, and not the window.'),
        x('Muchos avisos de `toast()` a la vez se desplazan en vez de salirse de la ventana.', 'Many messages of `toast()` at once scroll instead of leaving the window.'),
      ),
      check(
        x('Que la página no tenga una franja blanca alrededor ni otra letra en los avisos.', 'That the page has no white strip around it and the notices no other font.'),
        x('Que un aviso de la agenda y uno de `toast()` se vean a la vez, también en el teléfono.', 'That a notice of the agenda and one of `toast()` show at once, also on a phone.'),
      ),
    ]),
    step('0.6', '0.7', x('Llegan las vigencias por pagar y las partes de un sitio público. Ninguna página necesita cambios.', 'The years to pay and the parts of a public site arrive. No page needs changes.'), [
      looks(x('En el teléfono, el botón del menú de `ui-public-navbar` queda al lado del nombre, aunque sea largo.', 'On a phone, the menu button of `ui-public-navbar` stays beside the name, even a long one.')),
      { label: x('Si quiere, use las vigencias por pagar', 'If you want, use the years to pay'), text: x('`ui-payment-years` reemplaza la tabla donde el ciudadano escoge qué vigencias paga, y también los totales y los botones de esa página.', '`ui-payment-years` replaces the table where a citizen chooses which years to pay, and also the totals and the buttons of that page.') },
      { code: '<ui-payment-years v-model="selected" :items="items" :columns="columns"></ui-payment-years>', check: true },
      { label: x('Si la aplicación tiene un sitio público', 'If the app has a public site'), text: x('Use las partes de Sitio público, que empiezan por `ui-site-`. La pantalla de ejemplo está en Pantallas. Funcionan dibujadas en el servidor.', 'Use the parts in Public site, which start with `ui-site-`. The example screen is in Screens. They work when drawn on the server.') },
    ]),
    step('0.5', '0.6', x('Llega la lista que rota. Ninguna página necesita cambios.', 'The rotating list arrives. No page needs changes.'), [
      search(`rg 'marquee|data-ticker|panelTicker'`),
      { label: x('Si quiere, use la lista que rota', 'If you want, use the rotating list'), text: x('`ui-rotating-list` reemplaza las listas del inicio que se mueven solas. Los elementos son los de `ui-list`, que ahora también llevan `date` e `image`.', '`ui-rotating-list` replaces the lists of the home page that move by themselves. Its items are the ones of `ui-list`, which now take `date` and `image` too.') },
      { code: '<ui-rotating-list clickable aria-label="«Publicaciones|Publications»" :items="items" @select="open"></ui-rotating-list>', check: true },
      { text: x('En `ui-home-page`, ponga `rotate: true` en el panel.', 'In `ui-home-page`, put `rotate: true` in the panel.') },
    ]),
    step('0.4', '0.5', x('El título y los datos del documento vuelven a ser dos tarjetas, y Ayer y Hoy pasan al calendario.', 'The title and the data of the document are two cards again, and Yesterday and Today move to the calendar.'), [
      search(`rg 'ui-heading|ui-filters(__handle|__edge|--folded)'
rg '(ui-date-input|UiDateInput)[^>]*\\bquick\\b'
rg "'pdf'.*'excel'|'excel'.*'pdf'"`),
      { label: x('Quite `ui-heading`', 'Remove `ui-heading`'), text: x('La clase ya no existe. Las páginas con `ui-form-page` no la escribían y no cambian.', 'The class is gone. Pages with `ui-form-page` did not write it and do not change.') },
      { compare: {
        before: `<div class="ui-heading">
    <ui-page-title title="«Ver Predio|View Property»"></ui-page-title>
    <ui-document-card :data="data"></ui-document-card>
</div>`,
        after: `<ui-page-title title="«Ver Predio|View Property»"></ui-page-title>
<ui-document-card :data="data"></ui-document-card>`,
      } },
      { label: x('Revise los campos con `quick`', 'Check the fields with `quick`'), text: x('El atributo es el mismo, pero los botones ya no van al lado del campo: están al pie del calendario. Quite el ancho de más que se le había dado al campo para que cupieran. Ahora también lo aceptan `ui-date-range` y `ui-calendar`.', 'The prop is the same, but the buttons are no longer beside the field: they are at the foot of the calendar. Take away the extra width the field was given so they fit. `ui-date-range` and `ui-calendar` take it now too.') },
      { label: x('Junte los botones de exportar', 'Join the export buttons'), text: x('No es obligatorio, pero es la forma recomendada. El evento `action` da la misma `key` de antes, así que el resto de la página no cambia.', 'It is not required, but it is the recommended way. The event `action` gives the same `key` as before, so the rest of the page does not change.') },
      { compare: {
        before: `<ui-toolbar
    :actions="['new', 'pdf', 'excel']"
    @action="act"
></ui-toolbar>`,
        after: `<ui-toolbar
    :actions="[
        'new',
        { key: 'export', items: ['pdf', 'excel'] },
    ]"
    @action="act"
></ui-toolbar>`,
      } },
      { label: x('Si la aplicación tiene CSS o pruebas con clases de la librería', 'If the app has CSS or tests with classes of the library'), table: { head: [x('Antes', 'Before'), x('Ahora', 'Now')], rows: [
        [x('`.ui-filters__handle`', '`.ui-filters__handle`'), x('`.ui-fold-handle`', '`.ui-fold-handle`')],
        [x('`.ui-filters--folded`', '`.ui-filters--folded`'), x('`.ui-fold--folded`', '`.ui-fold--folded`')],
        [x('`.ui-filters__edge`', '`.ui-filters__edge`'), x('No existe', 'Gone')],
      ] } },
      looks(
        x('La tarjeta de los datos del documento se pliega, como los filtros. La línea del título es siempre verde; la del estado va en la tarjeta de los datos.', 'The card with the data of the document folds, as the filters do. The line of the title is always green; the one of the status goes on the card of the data.'),
        x('Los márgenes de la página, la barra de acciones sin línea, y las pestañas de plegar unidas a lo que pliegan.', 'The margins of the page, the toolbar without a line, and the folding tabs joined to what they fold.'),
        x('El buscador del menú es un 20 % más angosto.', 'The menu search is 20% narrower.'),
      ),
      check(
        x('Una pantalla de cada tipo, con el menú abierto y plegado.', 'One screen of each type, with the menu open and folded.'),
        x('Las páginas que ponían su propio margen alrededor de la barra o del contenido: puede sobrar.', 'The pages that had their own margin around the toolbar or the content: it may no longer be needed.'),
      ),
    ]),
    step('0.3', '0.4', x('La página es blanca y el título es una tarjeta con ícono. Casi ninguna página necesita cambios.', 'The page is white and the title is a card with an icon. Almost no page needs changes.'), [
      search(`rg -- '--ui-page|#eeeeee|#eee\\b'
rg 'ui-page-title|UiPageTitle|ui-search-page|UiSearchPage|ui-form-page|UiFormPage'`),
      { label: x('Escoja el ícono del título', 'Choose the icon of the title'), text: x('Todos los títulos traen ahora un recibo. Cámbielo donde otro diga mejor qué es la pantalla, o quítelo con `icon=""`.', 'Every title now has a receipt. Change it where another one says better what the screen is, or remove it with `icon=""`.') },
      { compare: {
        before: '<ui-search-page title="«Buscar Terceros|Find Third Parties»"></ui-search-page>',
        after: '<ui-search-page title="«Buscar Terceros|Find Third Parties»" icon="users"></ui-search-page>',
      } },
      { label: x('Quite los fondos puestos para el gris', 'Remove the backgrounds put there for the gray'), text: x('Una franja o un borde blanco que separaba algo del fondo gris ya no se ve. Si pasa directo a 0.5, no use `ui-heading`.', 'A white strip or border that told something apart from the gray page is no longer seen. If you go straight to 0.5, do not use `ui-heading`.') },
      looks(
        x('El fondo blanco, los bordes de las tarjetas más oscuros, y las pestañas, la leyenda y las páginas sin franja blanca.', 'The white page, darker borders on the cards, and tabs, legend and pages with no white strip.'),
        x('Hay otra letra (`data-ui-font="inter"`) y otros colores en prueba (`data-ui-colors="proposed"`), solo si la aplicación los pide.', 'There is another font (`data-ui-font="inter"`) and other colors on trial (`data-ui-colors="proposed"`), only if the app asks for them.'),
      ),
      check(x('Que ningún texto propio dependa del fondo gris para distinguirse.', 'That no text of your own needs the gray page to stand out.')),
    ]),
    step('0.2', '0.3', x('Las tablas cambian de aspecto. No hay nada obligatorio en las páginas; sirve para 0.3.0, 0.3.1 y 0.3.2.', 'The tables look different. Nothing in the pages is required; it covers 0.3.0, 0.3.1 and 0.3.2.'), [
      search(`rg 'nth-child\\((odd|even)|row-tone|rowTone'
rg '\\.blur\\(\\)'`),
      { label: x('Quite lo que la tabla ya hace', 'Remove what the table now does'), list: [
        x('Las rayas puestas a mano: ahora todas las tablas las traen.', 'Stripes made by hand: every table has them now.'),
        x('El `blur()` antes de cerrar una ventana que tiene `ui-menu-search`: desde 0.3.2 ya no falla.', 'The `blur()` before closing a window that has `ui-menu-search`: since 0.3.2 it no longer fails.'),
        x('En TypeScript, el `?? \'\'` de los campos vacíos: desde 0.3.2 los campos aceptan `null`.', 'In TypeScript, the `?? \'\'` of the empty fields: since 0.3.2 the fields take `null`.'),
      ] },
      { label: x('Si quiere, use la lista que crece', 'If you want, use the list that grows'), text: x('Un catálogo que llega completo puede mostrar más filas al bajar, sin páginas, con el evento `end` y `dense`.', 'A catalog that comes whole can show more rows as one scrolls, without pages, with the event `end` and `dense`.') },
      { code: '<ui-search-page dense title="«Catálogo de Cuentas|Chart of Accounts»" :columns="columns" :rows="shown" @end="showMore"></ui-search-page>', check: true },
      looks(x('Rayas en todas las tablas, y la barra de desplazamiento al lado de las filas, que sale al acercar el mouse.', 'Stripes on every table, and the scroll bar beside the rows, which shows when the mouse comes near.')),
      check(x('Las tablas angostas o dentro de una ventana: la barra ya no va encima del contenido.', 'Narrow tables, or the ones in a window: the bar no longer goes over the content.')),
    ]),
    step('0.1', '0.2', x('Cambian los nombres de las densidades. Es el único paso en que una página puede quedar distinta sin avisar.', 'The names of the densities change. It is the only step in which a page can turn out different with no warning.'), [
      search(`rg 'data-ui-density|uiDensity'
rg 'ui-calendar__(foot|today)'`),
      { label: x('Cambie la densidad', 'Change the density'), table: { head: [x('En 0.1', 'In 0.1'), x('En 0.2', 'In 0.2')], rows: [
        [x('Sin atributo (era la densa)', 'No attribute (it was the dense one)'), x('`data-ui-density="dense"` para conservarla; sin atributo queda la normal, con más espacio', '`data-ui-density="dense"` to keep it; with no attribute it is the normal one, with more room')],
        [x('`compact`', '`compact`'), x('Quite el atributo: ahora se llama `normal` y es la de siempre', 'Remove the attribute: it is now called `normal` and is the default')],
        [x('`comfortable`', '`comfortable`'), x('Quite el atributo: ya no existe y se ve como `normal`', 'Remove the attribute: it is gone and looks like `normal`')],
      ] } },
      { label: x('El calendario ya no tiene botón Hoy', 'The calendar no longer has a Today button'), text: x('Donde haga falta, use `quick`. Las clases de ese pie, `ui-calendar__foot` y `ui-calendar__today`, no existen.', 'Where it is needed, use `quick`. The classes of that foot, `ui-calendar__foot` and `ui-calendar__today`, are gone.') },
      { compare: {
        before: '<ui-date-input v-model="date" label="«Fecha|Date»"></ui-date-input>',
        after: '<ui-date-input v-model="date" quick label="«Fecha|Date»"></ui-date-input>',
      } },
      { label: x('Si quiere, use las piezas nuevas', 'If you want, use the new parts'), text: x('`cards` en `ui-step-form`, `ui-total` y `ui-checklist` reemplazan lo que cada página armaba con paneles y datos sueltos.', '`cards` in `ui-step-form`, `ui-total` and `ui-checklist` replace what each page built with panels and loose data.') },
      looks(
        x('El estado en una tabla es una caja de color dentro de la celda, y ya no pinta la celda entera.', 'A status in a table is a colored box inside the cell, and no longer paints the whole cell.'),
        x('El menú lateral y el calendario, como los de Financiero.', 'The side menu and the calendar, as the ones of Financiero.'),
      ),
      check(x('Las tablas largas: si caben menos filas de las que se necesitan, ponga `dense` en esa tabla y no en toda la página.', 'Long tables: if fewer rows fit than are needed, put `dense` on that table and not on the whole page.')),
    ]),
  ],
};
