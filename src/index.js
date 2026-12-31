/*
 * @ideal10/stylebook: the Ideal 10 components for Vue 3. The same build works
 * in .vue files and in pages that load Vue from a script.
 */
import UiAlert from './components/UiAlert.vue';
import UiAvatar from './components/UiAvatar.vue';
import UiBadge from './components/UiBadge.vue';
import UiBreadcrumb from './components/UiBreadcrumb.vue';
import UiButton from './components/UiButton.vue';
import UiButtonGroup from './components/UiButtonGroup.vue';
import UiCalendar from './components/UiCalendar.vue';
import UiCheckbox from './components/UiCheckbox.vue';
import UiChecklist from './components/UiChecklist.vue';
import UiCombobox from './components/UiCombobox.vue';
import UiConfirm from './components/UiConfirm.vue';
import UiConfirmButton from './components/UiConfirmButton.vue';
import UiDateInput from './components/UiDateInput.vue';
import UiDateRange from './components/UiDateRange.vue';
import UiDetails from './components/UiDetails.vue';
import UiDocumentCard from './components/UiDocumentCard.vue';
import UiDrawer from './components/UiDrawer.vue';
import UiDropdown from './components/UiDropdown.vue';
import UiEmpty from './components/UiEmpty.vue';
import UiField from './components/UiField.vue';
import UiFileInput from './components/UiFileInput.vue';
import UiFilters from './components/UiFilters.vue';
import UiFooter from './components/UiFooter.vue';
import UiFormGrid from './components/UiFormGrid.vue';
import UiFormRow from './components/UiFormRow.vue';
import UiFormStatus from './components/UiFormStatus.vue';
import UiIcon from './components/UiIcon.vue';
import UiInput from './components/UiInput.vue';
import UiLegend from './components/UiLegend.vue';
import UiList from './components/UiList.vue';
import UiLoading from './components/UiLoading.vue';
import UiLookup from './components/UiLookup.vue';
import UiMenuSearch from './components/UiMenuSearch.vue';
import UiModal from './components/UiModal.vue';
import UiModuleCard from './components/UiModuleCard.vue';
import UiModuleNav from './components/UiModuleNav.vue';
import UiMoneyInput from './components/UiMoneyInput.vue';
import UiNavbar from './components/UiNavbar.vue';
import UiOptionCards from './components/UiOptionCards.vue';
import UiPageTitle from './components/UiPageTitle.vue';
import UiPagination from './components/UiPagination.vue';
import UiPanel from './components/UiPanel.vue';
import UiPanels from './components/UiPanels.vue';
import UiPaymentYears from './components/UiPaymentYears.vue';
import UiPortal from './components/UiPortal.vue';
import UiProgress from './components/UiProgress.vue';
import UiPublicNavbar from './components/UiPublicNavbar.vue';
import UiRadioGroup from './components/UiRadioGroup.vue';
import UiRecordCard from './components/UiRecordCard.vue';
import UiRotatingList from './components/UiRotatingList.vue';
import UiSegmented from './components/UiSegmented.vue';
import UiSelect from './components/UiSelect.vue';
import UiSidebar from './components/UiSidebar.vue';
import UiSiteCard from './components/UiSiteCard.vue';
import UiSiteContact from './components/UiSiteContact.vue';
import UiSiteFigures from './components/UiSiteFigures.vue';
import UiSiteFloat from './components/UiSiteFloat.vue';
import UiSiteFooter from './components/UiSiteFooter.vue';
import UiSiteHero from './components/UiSiteHero.vue';
import UiSiteLogos from './components/UiSiteLogos.vue';
import UiSiteSection from './components/UiSiteSection.vue';
import UiSkeleton from './components/UiSkeleton.vue';
import UiSpinner from './components/UiSpinner.vue';
import UiStat from './components/UiStat.vue';
import UiStatus from './components/UiStatus.vue';
import UiStatusToggle from './components/UiStatusToggle.vue';
import UiStepForm from './components/UiStepForm.vue';
import UiStepTitle from './components/UiStepTitle.vue';
import UiStepper from './components/UiStepper.vue';
import UiSteps from './components/UiSteps.vue';
import UiSummary from './components/UiSummary.vue';
import UiSwitch from './components/UiSwitch.vue';
import UiTable from './components/UiTable.vue';
import UiTabs from './components/UiTabs.vue';
import UiTextarea from './components/UiTextarea.vue';
import UiToaster from './components/UiToaster.vue';
import UiTotal from './components/UiTotal.vue';
import UiToolbar from './components/UiToolbar.vue';
import UiTooltip from './components/UiTooltip.vue';
import UiTree from './components/UiTree.vue';
import UiAppFrame from './templates/UiAppFrame.vue';
import UiAppLayout from './templates/UiAppLayout.vue';
import UiAuthPage from './templates/UiAuthPage.vue';
import UiFormPage from './templates/UiFormPage.vue';
import UiHomePage from './templates/UiHomePage.vue';
import UiMessagePage from './templates/UiMessagePage.vue';
import UiPortalPage from './templates/UiPortalPage.vue';
import UiSearchPage from './templates/UiSearchPage.vue';
import { configure } from './lib/locale.js';
import { watchScrollbars } from './lib/scrollbar.js';
import { separateIds } from './lib/instance.js';
import { formatDate, formatMoney, formatNumber } from './lib/format.js';
import { alert, confirm, toast } from './lib/services.js';

export {
  UiAlert,
  UiAvatar,
  UiBadge,
  UiBreadcrumb,
  UiButton,
  UiButtonGroup,
  UiCalendar,
  UiCheckbox,
  UiChecklist,
  UiCombobox,
  UiConfirm,
  UiConfirmButton,
  UiDateInput,
  UiDateRange,
  UiDetails,
  UiDocumentCard,
  UiDrawer,
  UiDropdown,
  UiEmpty,
  UiField,
  UiFileInput,
  UiFilters,
  UiFooter,
  UiFormGrid,
  UiFormRow,
  UiFormStatus,
  UiIcon,
  UiInput,
  UiLegend,
  UiList,
  UiLoading,
  UiLookup,
  UiMenuSearch,
  UiModal,
  UiModuleCard,
  UiModuleNav,
  UiMoneyInput,
  UiNavbar,
  UiOptionCards,
  UiPageTitle,
  UiPagination,
  UiPanel,
  UiPanels,
  UiPaymentYears,
  UiPortal,
  UiProgress,
  UiPublicNavbar,
  UiRadioGroup,
  UiRecordCard,
  UiRotatingList,
  UiSegmented,
  UiSelect,
  UiSidebar,
  UiSiteCard,
  UiSiteContact,
  UiSiteFigures,
  UiSiteFloat,
  UiSiteFooter,
  UiSiteHero,
  UiSiteLogos,
  UiSiteSection,
  UiSkeleton,
  UiSpinner,
  UiStat,
  UiStatus,
  UiStatusToggle,
  UiStepForm,
  UiStepTitle,
  UiStepper,
  UiSteps,
  UiSummary,
  UiSwitch,
  UiTable,
  UiTabs,
  UiTextarea,
  UiToaster,
  UiTotal,
  UiToolbar,
  UiTooltip,
  UiTree,
  UiAppFrame,
  UiAppLayout,
  UiAuthPage,
  UiFormPage,
  UiHomePage,
  UiMessagePage,
  UiPortalPage,
  UiSearchPage,
};
export { configure, en, es, t } from './lib/locale.js';
export { formatBytes, formatDate, formatMoney, formatNumber, matchesWords, normalize, parseNumber, parseTyped, readPasted, toDateInput, typeMoney } from './lib/format.js';
export { alert, confirm, toast } from './lib/services.js';
export { iconNames, icons, registerIcons } from './icons/index.js';
export { tones } from './lib/tones.js';

export const components = {
  UiAlert,
  UiAvatar,
  UiBadge,
  UiBreadcrumb,
  UiButton,
  UiButtonGroup,
  UiCalendar,
  UiCheckbox,
  UiChecklist,
  UiCombobox,
  UiConfirm,
  UiConfirmButton,
  UiDateInput,
  UiDateRange,
  UiDetails,
  UiDocumentCard,
  UiDrawer,
  UiDropdown,
  UiEmpty,
  UiField,
  UiFileInput,
  UiFilters,
  UiFooter,
  UiFormGrid,
  UiFormRow,
  UiFormStatus,
  UiIcon,
  UiInput,
  UiLegend,
  UiList,
  UiLoading,
  UiLookup,
  UiMenuSearch,
  UiModal,
  UiModuleCard,
  UiModuleNav,
  UiMoneyInput,
  UiNavbar,
  UiOptionCards,
  UiPageTitle,
  UiPagination,
  UiPanel,
  UiPanels,
  UiPaymentYears,
  UiPortal,
  UiProgress,
  UiPublicNavbar,
  UiRadioGroup,
  UiRecordCard,
  UiRotatingList,
  UiSegmented,
  UiSelect,
  UiSidebar,
  UiSiteCard,
  UiSiteContact,
  UiSiteFigures,
  UiSiteFloat,
  UiSiteFooter,
  UiSiteHero,
  UiSiteLogos,
  UiSiteSection,
  UiSkeleton,
  UiSpinner,
  UiStat,
  UiStatus,
  UiStatusToggle,
  UiStepForm,
  UiStepTitle,
  UiStepper,
  UiSteps,
  UiSummary,
  UiSwitch,
  UiTable,
  UiTabs,
  UiTextarea,
  UiToaster,
  UiTotal,
  UiToolbar,
  UiTooltip,
  UiTree,
  UiAppFrame,
  UiAppLayout,
  UiAuthPage,
  UiFormPage,
  UiHomePage,
  UiMessagePage,
  UiPortalPage,
  UiSearchPage,
};

/**
 * Registers every component and leaves `$ui.toast`, `$ui.confirm` and
 * `$ui.alert` in the templates:
 *
 *   createApp(Page).use(Stylebook, { locale: 'es' }).mount('#app');
 *
 * @param options the ones of configure()
 */
export const Stylebook = {
  install(app, options = {}) {
    configure(options);
    watchScrollbars();
    separateIds(app);
    Object.entries(components).forEach(([name, component]) => app.component(name, component));
    app.config.globalProperties.$ui = { toast, confirm, alert, formatMoney, formatNumber, formatDate };
  },
};

/** So the global `Stylebook` of the script build is the plugin too: app.use(Stylebook). */
export const { install } = Stylebook;

export default Stylebook;
