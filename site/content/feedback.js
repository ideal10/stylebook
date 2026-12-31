import { x } from './text.js';

export default [
  {
    component: 'UiAlert',
    title: x('Aviso', 'Alert'),
    summary: x('Una nota en la página: qué se puede hacer aquí, por qué algo no se puede, cómo salió.', 'A note on the page: what can be done here, why something cannot be, how it went.'),
    use: [x('Diga qué pasó y qué hacer ahora, en ese orden.', 'Say what happened and what to do now, in that order.')],
    avoid: [x('Avisar que algo se guardó: para eso está el aviso que se va solo.', 'Saying that something was saved: use the toast that goes away by itself.')],
    examples: [
      {
        id: 'tones', title: x('Tonos', 'Tones'),
        template: `<div style="display: grid; gap: .5rem">
  <ui-alert tone="info" message="«Los valores se muestran sin centavos.|Amounts are shown without cents.»"></ui-alert>
  <ui-alert tone="success" title="«Certificado listo|Certificate ready»" message="«Ya se puede descargar.|It can be downloaded now.»"></ui-alert>
  <ui-alert tone="warning" message="«La vigencia 2025 está cerrada: este documento solo se puede consultar.|Year 2025 is closed: this document can only be viewed.»"></ui-alert>
  <ui-alert tone="danger" title="«No se guardó|Not saved»" message="«El rubro no tiene saldo. Escoja otro o baje el valor.|The budget line has no balance. Choose another or lower the amount.»"></ui-alert>
</div>`,
      },
      {
        id: 'hint', title: x('Cómo funciona la página', 'How the page works'), note: x('Con `hint`, en cursiva. Sin él, el aviso ámbar es algo que hay que revisar.', 'With `hint`, in italics. Without it, the amber alert is something to look at.'),
        template: `<div style="display: grid; gap: .5rem">
  <ui-alert tone="warning" hint message="«Abra una cuenta con doble clic.|Open an account with a double click.»"></ui-alert>
  <ui-alert tone="warning"><strong>«Revise:|Check:»</strong> «la cuenta no tiene saldo.|the account has no balance.»</ui-alert>
</div>`,
      },
      {
        id: 'actions', title: x('Con acciones y que se cierra', 'With actions, and one that closes'),
        template: `<div style="display: grid; gap: .5rem">
  <ui-alert tone="warning" message="«Hay 3 recibos sin contabilizar.|3 receipts are not posted yet.»"><template #actions><ui-button size="sm">«Contabilizar|Post them»</ui-button></template></ui-alert>
  <ui-alert dismissible message="«El sistema se actualiza el domingo a las 6:00 a. m.|The system is updated on Sunday at 6:00 AM.»"></ui-alert>
</div>`,
      },
    ],
  },
  {
    component: 'toast', kind: 'function',
    title: x('Aviso que se va solo', 'Toast'),
    summary: x('Se llama desde el código: `toast("Guardado")`. Se va a los 5 segundos; un error se queda hasta que lo cierren.', 'Called from code: `toast("Saved")`. It goes away after 5 seconds; an error stays until it is closed.'),
    use: [x('Lo que salió bien y no pide nada más.', 'What went well and asks for nothing else.')],
    avoid: [x('Un error de un campo: va al lado del campo.', 'An error about a field: it goes next to the field.')],
    examples: [
      {
        id: 'toast', title: x('Los cuatro', 'All four'),
        template: `<div class="ui-btn-group">
  <ui-button @click="saved">«Guardado|Saved»</ui-button>
  <ui-button @click="failed">«Error|Error»</ui-button>
  <ui-button @click="linked">«Con enlace|With a link»</ui-button>
  <ui-button @click="warned">«Atención|Warning»</ui-button>
</div>`,
        methods: {
          saved() { this.$ui.toast.success(L('Recibo 1204 guardado.', 'Receipt 1204 saved.')); },
          failed() { this.$ui.toast.error(L('No hay conexión con el banco. Inténtelo en unos minutos.', 'The bank is not answering. Try again in a few minutes.'), { title: L('No se pagó', 'Not paid') }); },
          linked() { this.$ui.toast({ message: L('El informe está listo.', 'The report is ready.'), action: { label: L('Abrirlo', 'Open it'), href: '#/c/toast' } }); },
          warned() { this.$ui.toast.warning(L('El recibo quedó sin correo del tercero.', 'The receipt has no email for the party.')); },
        },
      },
      {
        id: 'notices', title: x('Junto a los avisos de la agenda', 'Beside the notices of the agenda'),
        note: x('Los avisos que se quedan hasta que alguien los cierra (`ui-notices`) comparten la esquina con los que se van solos, y nunca se tapan. Son solo HTML y clases, para dibujarlos también fuera de Vue: el HTML está en Clases sin Vue.', 'The notices that stay until someone closes them (`ui-notices`) share the corner with the ones that go away by themselves, and never cover each other. They are only HTML and classes, so they can be drawn outside Vue too: the HTML is in Classes without Vue.'),
        template: `<div class="ui-btn-group">
  <ui-button @click="remind">«Avisos de la agenda|Notices of the agenda»</ui-button>
  <ui-button @click="save">«Guardar|Save»</ui-button>
</div>
<ui-portal>
  <div class="ui-notices" role="status">
    <div v-for="item in notices" :key="item.title" class="ui-toast" :class="'ui-tone-' + item.tone">
      <a class="ui-toast__content ui-toast__link" href="#/c/toast"><strong class="ui-toast__title">{{ item.title }}</strong><span class="ui-toast__text">{{ item.detail }}</span></a>
      <button type="button" class="ui-close" aria-label="«Cerrar el aviso|Close the notice»" @click="notices = notices.filter((other) => other !== item)">×</button>
    </div>
  </div>
</ui-portal>`,
        data: () => ({ notices: [] }),
        methods: {
          remind() {
            this.notices = [
              { tone: 'primary', title: L('Comité de contratación', 'Contracts committee'), detail: L('En 15 minutos · Sala de juntas', 'In 15 minutes · Meeting room') },
              { tone: 'warning', title: L('Enviar el informe trimestral', 'Send the quarterly report'), detail: L('Recordatorio para el 15/01/2027', 'Reminder for 15/01/2027') },
              { tone: 'info', title: L('Capacitación de tesorería', 'Treasury training'), detail: L('Ana Ejemplo lo invita: Mañana a las 9:00 a. m.', 'Ana Ejemplo invites you: Tomorrow at 9:00 AM') },
            ];
          },
          save() { this.$ui.toast.success(L('Recibo 1204 guardado.', 'Receipt 1204 saved.')); },
        },
      },
    ],
  },
  {
    component: 'confirm', kind: 'function',
    title: x('Pregunta desde el código', 'Confirm and alert'),
    summary: x('`await confirm(…)` pregunta y responde sí o no. `await alert(…)` dice algo y espera a que lo lean. Reemplazan a SweetAlert2.', '`await confirm(…)` asks and answers yes or no. `await alert(…)` says something and waits until it is read. They replace SweetAlert2.'),
    use: [x('El botón repite el verbo: "Anular", no "Sí".', 'The button repeats the verb: "Void", not "Yes".')],
    examples: [
      {
        id: 'confirm', title: x('Preguntar y seguir', 'Ask and go on'),
        template: `<div class="ui-btn-group">
  <ui-button variant="danger" @click="voidIt">«Anular|Void»</ui-button>
  <ui-button @click="explain">«Avisar|Tell»</ui-button>
  <ui-badge v-if="answer" :label="answer"></ui-badge>
</div>`,
        data: () => ({ answer: '' }),
        methods: {
          async voidIt() {
            const isSure = await this.$ui.confirm({ title: L('¿Anular el recibo 1204?', 'Void receipt 1204?'), message: L('No se puede deshacer.', 'This cannot be undone.'), tone: 'danger', confirmText: L('Anular', 'Void') });
            this.answer = isSure ? L('Anulado', 'Voided') : L('Sigue activo', 'Still active');
          },
          async explain() { await this.$ui.alert({ title: L('La caja ya está cerrada', 'The till is already closed'), message: L('Los recibos de hoy se hacen mañana.', 'Today’s receipts are made tomorrow.') }); },
        },
      },
    ],
  },
  {
    component: 'UiConfirm',
    title: x('Ventana de pregunta', 'Confirm window'),
    summary: x('La misma pregunta, dibujada en la página, para cuando lleva un campo o espera al servidor.', 'The same question drawn in the page, for when it holds a field or waits for the server.'),
    examples: [
      {
        id: 'reason', title: x('Con motivo y espera', 'With a reason and a wait'),
        template: `<ui-button variant="danger" @click="isOpen = true">«Anular con motivo|Void with a reason»</ui-button>
<ui-confirm :model-value="isOpen" tone="danger" title="«¿Anular el recibo 1204?|Void receipt 1204?»" confirm-text="«Anular|Void»" :loading="saving" @confirm="send" @cancel="isOpen = false">
  <ui-textarea v-model="reason" label="«Motivo|Reason»" required style="width: 100%; text-align: left"></ui-textarea>
</ui-confirm>`,
        data: () => ({ isOpen: false, saving: false, reason: '' }),
        methods: { send() { this.saving = true; setTimeout(() => { this.saving = false; this.isOpen = false; }, 1200); } },
      },
    ],
  },
  {
    component: 'UiModal',
    title: x('Ventana', 'Modal'),
    summary: x('Algo corto que se hace sin salir de la pantalla. Se cierra con Escape o con un clic afuera.', 'Something short that is done without leaving the screen. Escape or a click outside closes it.'),
    use: [x('Una tarea que se termina ahí: crear un tercero, escoger una cuenta.', 'A task that ends there: create a third party, pick an account.')],
    avoid: [x('Una ventana sobre otra, o un formulario largo: merece su propia pantalla.', 'A window over another one, or a long form: it deserves its own screen.')],
    examples: [
      {
        id: 'form', title: x('Con un formulario', 'With a form'),
        note: x('El foco entra a la ventana, no se sale con Tab y vuelve al botón al cerrar.', 'Focus moves into the window, Tab does not leave it, and it goes back to the button on closing.'),
        template: `<ui-button variant="primary" @click="isOpen = true">«Crear tercero|New third party»</ui-button>
<ui-modal v-model="isOpen" title="«Crear tercero|New third party»" description="«Queda disponible en todos los módulos.|It becomes available in every module.»">
  <ui-form-grid :columns="2">
    <ui-input v-model="code" label="«Documento|Document»" required></ui-input>
    <ui-input v-model="name" label="«Nombre|Name»" required></ui-input>
  </ui-form-grid>
  <template #footer="{ close }">
    <ui-button @click="close">«Cancelar|Cancel»</ui-button>
    <ui-button variant="primary" icon="save" @click="close">«Guardar|Save»</ui-button>
  </template>
</ui-modal>`,
        data: () => ({ isOpen: false, code: '', name: '' }),
      },
      {
        id: 'actions', title: x('Con un botón al lado del título', 'With a button beside the title'),
        note: x('En `actions` va lo que actúa sobre toda la ventana. Lo que la termina, como Guardar, va en `footer`. No ponga botones en la ranura `title`: un lector de pantalla los leería como parte del nombre.', 'What acts on the whole window goes in `actions`. What ends it, such as Save, goes in `footer`. Do not put buttons in the slot `title`: a screen reader would read them as part of the name.'),
        template: `<ui-button @click="isOpen = true">«Ver el detalle|See the detail»</ui-button>
<ui-modal v-model="isOpen" size="lg" title="«Detalle de auditoría|Audit detail»">
  <template #actions><ui-button size="sm" icon-end="history" @click="isHistory = !isHistory">{{ isHistory ? '«Volver al detalle|Back to the detail»' : '«Ver historial|See history»' }}</ui-button></template>
  <ui-details v-if="!isHistory" :items="[{ label: '«Usuario|User»', value: 'Ana Ejemplo' }, { label: '«Módulo|Module»', value: '«Tesorería|Treasury»' }, { label: '«Acción|Action»', value: '«Editar|Edit»' }]"></ui-details>
  <ui-list v-else :items="[{ label: '«Editó el valor|Changed the amount»' }, { label: '«Creó el recibo|Created the receipt»' }]"></ui-list>
</ui-modal>`,
        data: () => ({ isOpen: false, isHistory: false }),
      },
      {
        id: 'sizes', title: x('Tamaños', 'Sizes'),
        template: `<div class="ui-btn-group"><ui-button v-for="name in ['sm', 'md', 'lg', 'xl', 'full']" :key="name" @click="open(name)">{{ name }}</ui-button></div>
<ui-modal v-model="isOpen" :size="size" :title="'size: ' + size">«El contenido se desplaza si no cabe; el título y los botones se quedan.|The content scrolls when it does not fit; the title and the buttons stay.»</ui-modal>`,
        data: () => ({ isOpen: false, size: 'md' }),
        methods: { open(size) { this.size = size; this.isOpen = true; } },
      },
    ],
  },
  {
    component: 'UiDrawer',
    title: x('Panel lateral', 'Drawer'),
    summary: x('Un panel desde un lado, para ver un detalle o filtrar sin perder la página de vista.', 'A panel from the side, to see a detail or filter while the page stays in sight.'),
    examples: [
      {
        id: 'detail', title: x('Desde la derecha y desde la izquierda', 'From the right and from the left'),
        template: `<div class="ui-btn-group">
  <ui-button @click="right = true">«Ver el tercero|See the party»</ui-button>
  <ui-button @click="left = true">«Filtros|Filters»</ui-button>
</div>
<ui-drawer v-model="right" title="«Ferretería El Tornillo|El Tornillo Hardware»">
  <ui-details :items="[{ label: '«Documento|Document»', value: '900.000.001-0' }, { label: '«Ciudad|City»', value: 'Ejemplo' }]"></ui-details>
</ui-drawer>
<ui-drawer v-model="left" side="left" size="sm" title="«Filtros|Filters»">
  <ui-date-range v-model="range" label="«Fechas|Dates»"></ui-date-range>
  <template #footer="{ close }"><ui-button variant="primary" @click="close">«Aplicar|Apply»</ui-button></template>
</ui-drawer>`,
        data: () => ({ right: false, left: false, range: { from: '', to: '' } }),
      },
      {
        id: 'actions', title: x('Con un botón al lado del título', 'With a button beside the title'),
        template: `<ui-button @click="isOpen = true">«Ver el tercero|See the party»</ui-button>
<ui-drawer v-model="isOpen" title="«Ferretería El Tornillo|El Tornillo Hardware»">
  <template #actions="{ close }"><ui-button size="sm" icon="edit" @click="close">«Editar|Edit»</ui-button></template>
  <ui-details :items="[{ label: '«Documento|Document»', value: '900.000.001-0' }, { label: '«Ciudad|City»', value: 'Ejemplo' }]"></ui-details>
</ui-drawer>`,
        data: () => ({ isOpen: false }),
      },
    ],
  },
  {
    component: 'UiTooltip',
    title: x('Ayuda al pasar', 'Tooltip'),
    summary: x('Unas palabras al pasar el cursor o al llegar con el teclado.', 'A few words on hover or on keyboard focus.'),
    avoid: [x('Algo que haga falta leer: en un teléfono no hay cursor.', 'Something people need to read: a phone has no cursor.')],
    examples: [
      {
        id: 'tooltip', title: x('Arriba y abajo', 'Above and below'),
        template: `<div class="ui-btn-group">
  <ui-tooltip text="«Sin situación de fondos|Without fund transfer»"><ui-button>SSF</ui-button></ui-tooltip>
  <ui-tooltip side="bottom" text="«Con situación de fondos|With fund transfer»"><ui-button>CSF</ui-button></ui-tooltip>
</div>`,
      },
    ],
  },
  {
    component: 'UiLoading',
    title: x('Cargando', 'Loading'),
    summary: x('El "IDEAL 10" que se llena mientras el servidor responde: sobre toda la página o sobre una caja.', 'The "IDEAL 10" that fills in while the server answers: over the whole page or over a box.'),
    examples: [
      {
        id: 'inline', title: x('Sobre una caja y sobre la página', 'Over a box and over the page'),
        template: `<div style="position: relative; height: 8rem; margin-bottom: .5rem"><ui-loading inline></ui-loading></div>
<ui-button @click="wait">«Verlo dos segundos en toda la página|See it over the page for two seconds»</ui-button>
<ui-loading :active="isLoading"></ui-loading>`,
        data: () => ({ isLoading: false }),
        methods: { wait() { this.isLoading = true; setTimeout(() => { this.isLoading = false; }, 2000); } },
      },
    ],
  },
  {
    component: 'UiSpinner',
    title: x('Giro de espera', 'Spinner'),
    summary: x('Espera en un espacio pequeño.', 'A wait in a small space.'),
    examples: [
      { id: 'spinner', title: x('Tamaños', 'Sizes'), template: `<div class="ui-btn-group"><ui-spinner></ui-spinner> <ui-spinner size="lg"></ui-spinner></div>` },
    ],
  },
  {
    component: 'UiSkeleton',
    title: x('Silueta', 'Skeleton'),
    summary: x('El lugar de lo que va a llegar, para que la página no salte.', 'The place of what is coming, so the page does not jump.'),
    examples: [
      {
        id: 'skeleton', title: x('Un renglón y un bloque', 'A line and a block'),
        template: `<div style="display: grid; gap: .5rem; max-width: 20rem">
  <ui-skeleton width="60%"></ui-skeleton>
  <ui-skeleton></ui-skeleton>
  <ui-skeleton height="5rem"></ui-skeleton>
</div>`,
      },
    ],
  },
  {
    component: 'UiProgress',
    title: x('Avance', 'Progress'),
    summary: x('Cuánto va de algo que tiene un total.', 'How far along something with a total is.'),
    examples: [
      {
        id: 'progress', title: x('Con texto y valor', 'With a label and a value'),
        template: `<div style="display: grid; gap: .75rem; max-width: 26rem">
  <ui-progress label="«Ejecución del presupuesto|Budget spent»" :value="830" :max="1250" show-value></ui-progress>
  <ui-progress label="«Carga del archivo|File upload»" :value="35" show-value tone="info"></ui-progress>
  <ui-progress label="«Cupo usado|Quota used»" :value="96" show-value tone="danger"></ui-progress>
</div>`,
      },
    ],
  },
  {
    component: 'UiEmpty',
    title: x('Nada por aquí', 'Empty state'),
    summary: x('Todavía no hay nada, y qué hacer para que lo haya.', 'There is nothing yet, and what to do about it.'),
    examples: [
      {
        id: 'empty', title: x('Con una acción', 'With an action'),
        template: `<ui-empty icon="document" title="«Aún no hay contratos este año|No contracts this year yet»" text="«Cuando registre el primero, sale en esta lista.|The first one you add shows in this list.»">
  <template #actions><ui-button variant="primary" icon="add">«Registrar un contrato|Add a contract»</ui-button></template>
</ui-empty>`,
      },
    ],
  },
  {
    component: 'UiToaster',
    title: x('Lugar de los avisos', 'Toaster'),
    summary: x('Dónde salen los avisos que se van solos. `toast()` lo pone por su cuenta: solo hace falta para moverlo.', 'Where toasts show. `toast()` places it by itself: it is only needed to move it.'),
    examples: [
      { id: 'toaster', title: x('Puesto a mano', 'Placed by hand'), template: `<p class="ui-field__hint">«Una sola vez, en la plantilla general de la aplicación.|Once, in the layout of the app.»</p>\n<ui-toaster></ui-toaster>` },
    ],
  },
  {
    component: 'UiPortal',
    title: x('Fuera de la caja', 'Portal'),
    summary: x('Muestra su contenido al final de la página, con el mismo aspecto de donde se puso. Lo usan las ventanas y los menús.', 'Shows its content at the end of the page with the look of the place it was put in. Windows and menus use it.'),
    examples: [
      {
        id: 'portal', title: x('Una barra al pie de la pantalla', 'A bar at the bottom of the screen'),
        template: `<ui-button @click="isShown = !isShown">«Mostrar u ocultar|Show or hide»</ui-button>
<ui-portal v-if="isShown"><div class="ui-panel" style="position: fixed; right: 1rem; bottom: 1rem; z-index: 600">«Fuera de la tarjeta del ejemplo.|Outside the card of this example.»</div></ui-portal>`,
        data: () => ({ isShown: false }),
      },
    ],
  },
];
