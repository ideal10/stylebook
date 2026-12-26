import { x } from './content/text.js';

/** The styles to choose from: the six candidates and, until one is chosen, the looks there are today,
    and two earlier ones to compare with (baselines.css). Only the candidates have a text. */
export const looks = [
  { value: '1', label: x('1. Financiero refinado', '1. Financiero, refined'), text: x('Lo de Financiero con grises más suaves: título en franja verde, tablas de encabezado verde, todo compacto.', 'What Financiero has, with softer grays: title in a green band, green table headings, everything compact.') },
  { value: '2', label: x('2. Punto medio', '2. Middle ground'), text: x('La densidad de Financiero con las tarjetas y el título de AMS.', 'Financiero’s density with the cards and title of AMS.') },
  { value: '3', label: x('3. AMS compacto', '3. AMS, compact'), text: x('Las tarjetas y las tablas grises de AMS, con filas más juntas.', 'The cards and gray tables of AMS, with tighter rows.') },
  { value: '4', label: x('4. Líneas planas', '4. Flat lines'), text: x('Fondo blanco, líneas finas y sin sombras: lo que más datos muestra.', 'White page, thin lines and no shadows: the one that shows the most data.') },
  { value: '5', label: x('5. Panel administrativo', '5. Admin panel'), text: x('El panel de Ideal 10: más aire, títulos grandes, encabezados menta y, si caben, los botones junto al título.', 'The Ideal 10 panel: more room, large titles, mint headings and, when they fit, the buttons beside the title.') },
  { value: '6', label: x('6. Mezcla de 1 y 2', '6. Blend of 1 and 2'), text: x('Los encabezados verdes y las filas juntas de 1 con las tarjetas blancas de 2, y letra condensada. Tiene seis títulos por escoger. Es el recomendado.', 'The green headings and tight rows of 1 with the white cards of 2, and a condensed font. It has six titles to choose from. The recommended one.') },
  { value: 'financiero', label: x('Hoy: Financiero', 'Today: Financiero') },
  { value: 'ams', label: x('Hoy: AMS', 'Today: AMS') },
  { value: 'portal', label: x('Hoy: Portal', 'Today: Portal') },
  { value: 'ams-0.1', label: x('Base: AMS v0.1.x', 'Baseline: AMS v0.1.x') },
  { value: 'financiero-master', label: x('Base: Financiero master', 'Baseline: Financiero master') },
];
export const candidates = looks.filter((look) => look.text);

/** What can still be chosen inside style 6. */
export const titles = [
  { value: 'band', label: x('Franja', 'Band'), text: x('La franja verde de 1, a la izquierda y con la barra de 2.', 'The green band of 1, to the left and with the bar of 2.') },
  { value: 'tab', label: x('Pestaña', 'Tab'), text: x('Una pestaña llena sobre una línea verde. La que más se ve.', 'A solid tab on a green line. The most visible one.') },
  { value: 'line', label: x('Línea', 'Line'), text: x('Letra más grande sobre una línea que empieza en verde. La más sobria.', 'Larger text on a line that starts in green. The plainest one.') },
  { value: 'module', label: x('Módulo en etiqueta', 'Module in a tag'), text: x('El módulo en una etiqueta y después la pantalla. Se nota al tener varias ventanas abiertas.', 'The module in a tag, and then the screen. It helps with several windows open.') },
  { value: 'icon', label: x('Ícono', 'Icon'), text: x('El ícono del módulo en un cuadro. Se reconoce sin leer.', 'The icon of the module in a tile. Known without reading.') },
  { value: 'inline', label: x('En la fila de los botones', 'On the row of the buttons'), text: x('No gasta una fila propia: quedan más datos a la vista. En pantallas angostas pasa a su fila.', 'It takes no row of its own, so more data is in view. On narrow screens it goes to its own row.') },
];
export const fonts = [
  { value: 'both', label: x('Las dos, según quién', 'Both, by who it is for'), text: x('Plex para quien trabaja todo el día en la aplicación; Noto para ciudadanos y uso ocasional.', 'Plex for who works in the app all day; Noto for citizens and occasional use.') },
  { value: 'plex', label: 'IBM Plex Sans Condensed', text: x('En todas partes.', 'Everywhere.') },
  { value: 'noto', label: 'Noto Sans Condensed', text: x('En todas partes.', 'Everywhere.') },
  { value: 'inter', label: x('Inter (la de 2)', 'Inter (the one of 2)'), text: x('Para comparar.', 'To compare.') },
];
