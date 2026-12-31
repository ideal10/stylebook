import { x } from '../content/text.js';

/* How the screens are written well. The reasons are in docs/DECISIONS.md. */
const pair = (good, bad) => ({ advice: { good, bad } });

export default {
  kicker: 'Financiero · AMS',
  title: x('Buenas prácticas', 'Best practices'),
  lead: x('Qué hacer y qué evitar en una pantalla, para que todas se usen igual. El porqué de cada decisión está en `docs/DECISIONS.md`.', 'What to do and what to avoid on a screen, so all of them work the same. The reason for each decision is in `docs/DECISIONS.md`.'),
  sections: [
    {
      title: x('Exportar: un solo menú', 'Exporting: a single menu'),
      blocks: [
        { text: x('Varios botones que hacen casi lo mismo llenan la barra y esconden los demás. Con dos o más formatos use un menú; con uno solo, un botón que diga cuál es.', 'Several buttons that do almost the same fill the toolbar and hide the others. With two or more formats use a menu; with only one, a button that says which.') },
        pair(
          [x('Un menú Exportar con PDF, Excel y CSV.', 'An Export menu with PDF, Excel and CSV.'), x('Exportar con los mismos filtros que se ven en pantalla.', 'Export with the same filters shown on screen.'), x('Fuera de la barra, `ui-dropdown` con `items`.', 'Outside the toolbar, `ui-dropdown` with `items`.')],
          [x('Tres botones seguidos: Exportar PDF, Exportar Excel, Exportar CSV.', 'Three buttons in a row: Export PDF, Export Excel, Export CSV.'), x('Un archivo vacío cuando no hay datos: avise antes.', 'An empty file when there is no data: say so first.')],
        ),
        { code: `<ui-toolbar :actions="['new', 'search', { key: 'export', items: ['pdf', 'excel', 'csv'] }]" @action="act"></ui-toolbar>`, check: true },
      ],
    },
    {
      title: x('Botones', 'Buttons'),
      blocks: [
        pair(
          [x('Un solo botón `primary` a la vista: lo que casi todos vienen a hacer.', 'A single `primary` button in sight: what almost everyone comes to do.'), x('El verbo de lo que pasa: Guardar, Anular, Liquidar.', 'The verb of what happens: Save, Void, Settle.'), x('`loading` mientras responde el servidor, para que no se envíe dos veces.', '`loading` while the server answers, so it is not sent twice.')],
          [x('Dos o tres botones verdes compitiendo.', 'Two or three green buttons competing.'), x('Aceptar, OK o Procesar.', 'Accept, OK or Process.'), x('Un botón apagado sin decir por qué. Si la persona no tiene permiso, no lo muestre.', 'A disabled button that does not say why. If the person has no permission, do not show it.')],
        ),
      ],
    },
    {
      title: x('Títulos y datos del documento', 'Titles and the data of the document'),
      blocks: [
        pair(
          [x('El título dice qué hace la pantalla: Crear Solicitud de CDP, Buscar Terceros.', 'The title says what the screen does: Create CDP Request, Find Third Parties.'), x('El número, el estado y lo que identifica el documento, en su tarjeta (`data` de `ui-form-page`).', 'The number, the status and what identifies the document, in its card (`data` of `ui-form-page`).'), x('De tres a seis datos en esa tarjeta.', 'Three to six facts in that card.')],
          [x('Un título suelto como Solicitud, o con la ruta del menú.', 'A bare title such as Request, or one with the path of the menu.'), x('Los datos del documento dentro del título.', 'The data of the document inside the title.'), x('Repetir abajo lo que ya dice la tarjeta.', 'Repeating below what the card already says.')],
        ),
      ],
    },
    {
      title: x('Avisos y sus colores', 'Notices and their colors'),
      blocks: [
        pair(
          [x('Rojo (`danger`): impide seguir. Diga qué corregir.', 'Red (`danger`): it stops one from going on. Say what to correct.'), x('Ámbar (`warning`): hay que mirarlo, pero deja seguir. En Financiero también las notas de cómo funciona la página, con `hint`: van en cursiva.', 'Amber (`warning`): it should be looked at, but lets one go on. In Financiero, also the notes on how the page works, with `hint`: they go in italics.'), x('`toast` para lo que salió bien; `alert` para lo que hay que leer.', '`toast` for what went well; `alert` for what must be read.'), x('El error de un campo, en el campo: `error`.', 'The error of a field, on the field: `error`.')],
          [x('Un `toast` con un error que desaparece antes de leerlo.', 'A `toast` with an error that goes away before it is read.'), x('Tres avisos seguidos arriba de la página.', 'Three notices in a row at the top of the page.'), x('Error 500 o el mensaje de la base de datos.', 'Error 500, or the message of the database.')],
        ),
      ],
    },
    {
      title: x('Fechas y valores', 'Dates and amounts'),
      blocks: [
        pair(
          [x('`quick` solo donde casi siempre es ayer u hoy, como la fecha de un recibo.', '`quick` only where it is almost always yesterday or today, such as the date of a receipt.'), x('`min` y `max` con los límites reales, y `hint` para decirlos.', '`min` and `max` with the real limits, and `hint` to tell them.'), x('`ui-date-range` para desde y hasta: cada fecha limita a la otra.', '`ui-date-range` for from and to: each date limits the other.'), x('`ui-money-input` y `format: \'money\'`: respetan el separador de cada usuario.', '`ui-money-input` and `format: \'money\'`: they respect the separator of each user.')],
          [x('`quick` en una fecha de nacimiento o de vencimiento.', '`quick` on a date of birth or a due date.'), x('Dejar escribir una fecha que el servidor va a rechazar.', 'Letting someone type a date the server will refuse.'), x('Dar formato a los valores a mano.', 'Formatting amounts by hand.')],
        ),
        { code: `<ui-date-input v-model="date" quick label="«Fecha del recibo|Receipt date»" required :min="first" :max="today"></ui-date-input>`, check: true },
      ],
    },
    {
      title: x('Filtros', 'Filters'),
      blocks: [
        pair(
          [x('Primero lo que más se busca, y en una o dos filas.', 'What is searched most goes first, in one or two rows.'), x('Los estados como `ui-segmented`, con cuántos hay en cada uno.', 'The statuses as `ui-segmented`, with how many there are in each.'), x('Conservar los filtros al volver de Ver.', 'Keep the filters on coming back from View.')],
          [x('Diez filtros siempre a la vista: pase los raros a `more-filters`.', 'Ten filters always in sight: move the rare ones to `more-filters`.'), x('Botones Buscar y Limpiar propios: ya vienen.', 'Your own Search and Clear buttons: they are included.')],
        ),
      ],
    },
    {
      title: x('Tablas', 'Tables'),
      blocks: [
        pair(
          [x('Abrir con doble clic (`open`), y Enter.', 'Open with a double click (`open`), and Enter.'), x('Los valores a la derecha con `format`; los códigos y estados, centrados.', 'Amounts on the right with `format`; codes and statuses, centered.'), x('`empty` que diga qué se buscó y no se encontró.', 'An `empty` that says what was searched for and not found.'), x('`dense` solo en listas largas.', '`dense` only on long lists.'), x('Un enlace a otro documento abre otra pestaña.', 'A link to another document opens another tab.')],
          [x('Una columna Acciones con Ver y Editar en cada fila.', 'An Actions column with View and Edit on each row.'), x('Estados como texto suelto: use `ui-status`.', 'Statuses as loose text: use `ui-status`.'), x('Más columnas de las que caben a 1440 px: junte las que se leen juntas.', 'More columns than fit at 1440 px: join the ones that are read together.')],
        ),
      ],
    },
    {
      title: x('Preguntar antes de perder algo', 'Ask before losing something'),
      blocks: [
        pair(
          [x('Preguntar antes de anular, eliminar o quitar una fila que ya tiene valor.', 'Ask before voiding, deleting or taking out a row that already has a value.'), x('Que el botón diga lo que hace: Anular recibo.', 'Make the button say what it does: Void receipt.'), x('`dirty` en la página mientras haya cambios sin guardar, y preguntar al salir.', '`dirty` on the page while there are unsaved changes, and ask on leaving.')],
          [x('Preguntar ¿Está seguro? para guardar o buscar.', 'Asking “Are you sure?” to save or search.'), x('Sí y No como botones.', 'Yes and No as buttons.'), x('El `confirm()` del navegador.', 'The browser’s `confirm()`.')],
        ),
        { code: `const acepta = await confirm({
    title: '«¿Anular el recibo 1204?|Void receipt 1204?»',
    message: '«El valor vuelve al saldo de la cuenta.|The amount goes back to the balance of the account.»',
    tone: 'danger',
    confirmText: '«Anular recibo|Void receipt»',
});` },
      ],
    },
    {
      title: x('Formularios', 'Forms'),
      blocks: [
        pair(
          [x('Por pasos cuando hay más de una pregunta grande; cada pregunta, en su tarjeta (`cards`).', 'In steps when there is more than one big question; each question, in its card (`cards`).'), x('Decir qué falta para seguir (`missing`).', 'Say what is missing to go on (`missing`).'), x('Un `label` en cada campo, siempre a la vista.', 'A `label` on each field, always in sight.'), x('`ui-lookup` para escoger de una lista larga; `ui-select` para menos de quince.', '`ui-lookup` to choose from a long list; `ui-select` for fewer than fifteen.')],
          [x('El `placeholder` en lugar del `label`.', 'The `placeholder` in place of the `label`.'), x('Pedir lo que el sistema ya sabe.', 'Asking for what the system already knows.'), x('Marcar errores antes de que la persona termine de escribir.', 'Showing errors before the person has finished typing.')],
        ),
      ],
    },
    {
      title: x('Al escribir el código', 'When writing the code'),
      blocks: [
        pair(
          [x('Lo que falta va a la librería; lo compartido, a un solo lugar de la aplicación.', 'What is missing goes to the library; what is shared, to a single place of the app.'), x('Los colores y medidas, con las variables `--ui-`.', 'Colors and sizes, with the `--ui-` variables.'), x('`<body class="ui-root">`: la página no necesita ninguna hoja de estilos más.', '`<body class="ui-root">`: the page needs no other style sheet.'), x('Fijar la versión de la librería con su etiqueta.', 'Pin the version of the library by its tag.')],
          [x('Una hoja de estilos de la aplicación, aunque sea de pocas líneas: crece y se aparta de la librería.', 'A style sheet of the app, even of a few lines: it grows and strays from the library.'), x('`style=""` o CSS de una sola pantalla.', '`style=""`, or CSS for a single screen.'), x('Copiar un componente para cambiarle algo.', 'Copying a component to change something in it.'), x('Reglas propias sobre las clases `ui-`: se rompen al actualizar.', 'Your own rules on the `ui-` classes: they break on updating.')],
        ),
      ],
    },
  ],
};
