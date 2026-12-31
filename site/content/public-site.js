import { x } from './text.js';

/* The parts of a public site, such as the one of Ideal 10. Every entity, number and address is made up. */
export const services = (L) => [
  { icon: 'money', title: L('Presupuesto', 'Budget'), text: L('Certificados, compromisos y pagos, con su trazabilidad.', 'Certificates, commitments and payments, with their trail.') },
  { icon: 'calculator', title: L('Contabilidad', 'Accounting'), text: L('Los informes que piden los entes de control.', 'The reports the oversight bodies ask for.') },
  { icon: 'receipt', title: L('Impuestos', 'Taxes'), text: L('Predial e industria y comercio, con pago en línea.', 'Property and business tax, with online payment.') },
];
export const clients = (L, count = 6) => ['Uno', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho', 'Nueve', 'Diez', 'Once', 'Doce'].slice(0, count).map((name, index) => ({ id: index + 1, name: L(`Municipio de Ejemplo ${name}`, `Example Municipality ${index + 1}`) }));
const ways = `[{ label: '«Soporte|Support»', value: '300 000 0000', icon: 'phone', href: 'tel:+573000000000' }, { label: '«Correo|Email»', value: 'contacto@example.com', icon: 'mail', href: 'mailto:contacto@example.com' }, { label: '«Ubicación|Location»', value: '«Ciudad de Ejemplo|Example City»', icon: 'pin' }]`;
const figures = `<ui-site-figures :items="[{ value: '40+', label: '«Entidades atendidas|Entities served»' }, { value: 14, label: '«Módulos|Modules»' }, { prefix: '«Desde|Since»', value: 2012, label: '«Con entidades públicas|With public entities»' }]"></ui-site-figures>`;
const hero = `<ui-site-hero kicker="«Software para entidades públicas|Software for public entities»" text="«Presupuesto, contabilidad, tesorería e impuestos en un solo lugar, con acompañamiento cercano.|Budget, accounting, treasury and taxes in one place, with close support.»" :points="['«Sin instalaciones|Nothing to install»', '«Soporte cercano|Close support»', '«Cumple las normas|Meets the rules»']">
  <template #title>«La gestión <em>administrativa y financiera</em> de su entidad|The <em>administrative and financial</em> work of your entity»</template>
  <template #actions><ui-button size="lg" variant="primary" href="#more">«Conocer más|Learn more»</ui-button><ui-button size="lg" href="#contact">«Escribirnos|Write to us»</ui-button></template>
  <ui-panel title="«Ejecución del presupuesto|Budget execution»" icon="chart"><ui-progress :value="68" label="«Comprometido|Committed»"></ui-progress><ui-progress :value="41" label="«Pagado|Paid»"></ui-progress></ui-panel>
</ui-site-hero>`;
const serviceBand = `<ui-site-section kicker="«Servicios|Services»" title="«Lo que hacemos|What we do»" text="«Software, soporte y conocimiento de los procesos públicos.|Software, support and knowledge of public processes.»" :columns="3">
  <ui-site-card v-for="item in services" :key="item.title" :icon="item.icon" :title="item.title" :text="item.text"></ui-site-card>
</ui-site-section>`;
const contact = `<ui-site-contact title="«Hable con nosotros|Talk to us»" text="«Atendemos soporte, capacitación y acompañamiento.|We help with support, training and guidance.»" :items="${ways}">
  <template #actions><ui-button size="lg" variant="primary" icon="mail" href="#form">«Ir al formulario|Go to the form»</ui-button></template>
</ui-site-contact>`;
const footer = `<ui-site-footer name="IDEAL 10" text="«Soluciones para entidades públicas.|Solutions for public entities.»" :columns="[{ title: '«Ubicación|Location»', icon: 'pin', items: [{ label: '«Ciudad de Ejemplo|Example City»' }] }, { title: '«Teléfonos|Phones»', icon: 'phone', items: [{ label: '300 000 0000', href: 'tel:+573000000000' }] }]" legal="«© 2026 Ideal 10. Todos los derechos reservados.|© 2026 Ideal 10. All rights reserved.»" :links="[{ label: '«Tratamiento de datos|Data policy»', href: '#policy' }]"></ui-site-footer>`;
const float = `<ui-site-float href="https://example.com/chat" label="«Escríbanos|Write to us»"></ui-site-float>`;

export const publicSitePage = `<div>
<ui-public-navbar name="IDEAL 10" :links="[{ label: '«Inicio|Home»', href: '#home', active: true }, { label: '«Quiénes somos|About us»', href: '#about' }, { label: '«Contacto|Contact»', href: '#contact' }]"><ui-button variant="primary" href="#login">«Acceso al sistema|Sign in»</ui-button></ui-public-navbar>
<main>
${hero}
${figures}
${serviceBand}
<ui-site-section soft split kicker="«Clientes|Clients»" title="«Entidades que confían en nosotros|Entities that trust us»" text="«Municipios que necesitan continuidad y soporte.|Municipalities that need continuity and support.»"><ui-site-logos :items="clients"></ui-site-logos></ui-site-section>
${contact}
</main>
${footer}
${float}
</div>`;

const example = (component, title, summary, id, name, template, data, more = {}) => ({ component, title, summary, ...more, examples: [{ id, title: name, template, ...(data ? { data } : {}) }] });

export default [
  example('UiSiteHero', x('Apertura', 'Hero'), x('Lo primero de una página pública: de qué trata y qué hacer. Lleva el `h1`.', 'What a public page opens with: what it is about and what to do. It has the `h1`.'), 'hero', x('Con algo al lado', 'With something beside it'), hero, null, { use: [x('Una por página, arriba. Marque con `<em>` lo que resalta en el título.', 'One for each page, at the top. Mark with `<em>` what stands out in the title.')], avoid: [x('En las pantallas de las aplicaciones: use `UiPageTitle`.', 'In the screens of the apps: use `UiPageTitle`.')] }),
  example('UiSiteSection', x('Sección', 'Section'), x('Una franja de la página, con su encabezado. Aparece al llegar a ella.', 'A band of the page, with its heading. It appears when one gets to it.'), 'services', x('Con tarjetas', 'With cards'), serviceBand, (L) => ({ services: services(L) })),
  example('UiSiteFigures', x('Cifras', 'Figures'), x('Tres o cuatro cifras que dicen quién es la entidad.', 'Three or four figures that say who the entity is.'), 'figures', x('Tres cifras', 'Three figures'), figures),
  example('UiSiteCard', x('Tarjeta del sitio', 'Site card'), x('Un servicio, un módulo o un valor. Con `href`, toda la tarjeta es el enlace.', 'A service, a module or a value. With `href`, the whole card is the link.'), 'card', x('Un enlace', 'A link'), `<div style="max-width: 20rem"><ui-site-card icon="money" title="«Presupuesto|Budget»" text="«Certificados, compromisos y pagos.|Certificates, commitments and payments.»" href="#/c/UiSiteCard"></ui-site-card></div>`),
  { component: 'UiSiteLogos', title: x('Logos de clientes', 'Client logos'), summary: x('Las entidades atendidas, con su escudo. Con `moving` pasan solas si no caben.', 'The entities served, with their shield. With `moving` they pass by themselves when they do not fit.'), examples: [
    { id: 'moving', title: x('En movimiento', 'Moving'), template: '<ui-site-logos moving aria-label="«Clientes|Clients»" :items="items"></ui-site-logos>', data: (L) => ({ items: clients(L, 12) }) },
    { id: 'still', title: x('Quietos', 'Still'), template: '<ui-site-logos :items="items"></ui-site-logos>', data: (L) => ({ items: clients(L) }) },
  ] },
  example('UiSiteContact', x('Contacto', 'Contact'), x('Cómo comunicarse, cerca del final de la página.', 'How to reach the entity, near the end of the page.'), 'contact', x('Teléfono, correo y lugar', 'Phone, email and place'), contact),
  example('UiSiteFooter', x('Pie del sitio', 'Site footer'), x('El cierre de un sitio, con columnas. En los portales, use `UiFooter`.', 'The end of a site, with columns. In the portals, use `UiFooter`.'), 'site-footer', x('Con dos columnas', 'With two columns'), footer),
  example('UiSiteFloat', x('Botón flotante', 'Floating button'), x('Un chat siempre a la mano, abajo a la derecha. El logo del servicio va dentro.', 'A chat always at hand, at the bottom right. The logo of the service goes inside.'), 'float', x('Chat', 'Chat'), `<div style="min-height: 6rem">${float}</div>`),
];
