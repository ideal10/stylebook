import actions from './actions.js';
import data from './data.js';
import feedback from './feedback.js';
import forms from './forms.js';
import navigation from './navigation.js';
import proposals from './screens-ams-proposals.js';
import amsSettings from './screens-ams-settings.js';
import amsOtherSettings from './screens-ams-other-settings.js';
import { documents as amsDocuments, processes as amsProcesses } from './screens-ams-treasury.js';
import amsIca from './screens-ams-ica.js';
import amsArchive from './screens-ams-archive.js';
import amsAudits from './screens-ams-audits.js';
import amsGeneral from './screens-ams-general.js';
import publicSite from './public-site.js';
import screens from './screens.js';
import templates from './templates.js';
import { x } from './text.js';

/* The order of the menu. */
export const groups = [
  { id: 'screens', title: x('Pantallas', 'Screens'), icon: 'window', items: screens },
  { id: 'ams-proposals', title: x('Propuestas para AMS', 'Proposals for AMS'), icon: 'building', items: [...proposals, amsSettings, amsOtherSettings, amsDocuments, amsProcesses, amsIca, amsArchive, amsAudits, amsGeneral] },
  { id: 'actions', title: x('Acciones', 'Actions'), icon: 'add', items: actions },
  { id: 'forms', title: x('Formularios', 'Forms'), icon: 'edit', items: forms },
  { id: 'data', title: x('Datos', 'Data'), icon: 'chart', items: data },
  { id: 'feedback', title: x('Avisos y ventanas', 'Messages and windows'), icon: 'bell', items: feedback },
  { id: 'navigation', title: x('Navegación y estructura', 'Navigation and structure'), icon: 'menu', items: navigation },
  { id: 'public-site', title: x('Sitio público', 'Public site'), icon: 'globe', items: publicSite },
  { id: 'templates', title: x('Plantillas de página', 'Page templates'), icon: 'document', items: templates },
];

export const entries = groups.flatMap((group) => group.items);
