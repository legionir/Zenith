import {
  createElement,
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type ReactNode,
  type RefAttributes,
} from 'react';
import { ZenReactAdapter, type ReactRuntimeLike } from './adapter';
import { ZEN_TAGS, zenTagToComponentName, type ZenTag } from './tags';

export type ZenEventHandlerProp = ((event: Event) => void) | null;

/**
 * Shared props for every Zenith custom-element wrapper.
 * Primitives become attributes (booleans: `true` → `"true"`, `false` omitted),
 * objects/arrays/functions become element properties, and `on*` callbacks are
 * attached as native DOM listeners (`onZenChange` → `zen-change`).
 */
export interface ZenComponentProps extends Record<string, unknown> {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties | string;
  id?: string;
  title?: string;
  slot?: string;
  part?: string;
  dir?: 'rtl' | 'ltr' | 'auto';
  hidden?: boolean;
  tabIndex?: number;
  role?: string;
  [eventProp: `on${string}`]: ZenEventHandlerProp | undefined;
}

export type ZenComponent<T extends HTMLElement = HTMLElement> = ForwardRefExoticComponent<
  ZenComponentProps & RefAttributes<T>
>;

const reactRuntime = {
  createElement: createElement as unknown as ReactRuntimeLike['createElement'],
  forwardRef: forwardRef as unknown as ReactRuntimeLike['forwardRef'],
  useRef: useRef as unknown as ReactRuntimeLike['useRef'],
  useEffect: useEffect as unknown as ReactRuntimeLike['useEffect'],
  useImperativeHandle: useImperativeHandle as unknown as ReactRuntimeLike['useImperativeHandle'],
};

function createZenComponent(tagName: ZenTag): ZenComponent {
  const name = zenTagToComponentName(tagName);
  const component = ZenReactAdapter.createWrapper(
    tagName,
    reactRuntime
  ) as unknown as ZenComponent;
  (component as { displayName?: string }).displayName = name;
  return component;
}

export const ZenApp = createZenComponent('zen-app');
export const ZenPage = createZenComponent('zen-page');
export const ZenGrid = createZenComponent('zen-grid');
export const ZenRow = createZenComponent('zen-row');
export const ZenCol = createZenComponent('zen-col');
export const ZenStack = createZenComponent('zen-stack');
export const ZenMasonry = createZenComponent('zen-masonry');
export const ZenDivider = createZenComponent('zen-divider');
export const ZenSpacer = createZenComponent('zen-spacer');
export const ZenScrollArea = createZenComponent('zen-scroll-area');
export const ZenButton = createZenComponent('zen-button');
export const ZenCard = createZenComponent('zen-card');
export const ZenStatCard = createZenComponent('zen-stat-card');
export const ZenAvatar = createZenComponent('zen-avatar');
export const ZenBadge = createZenComponent('zen-badge');
export const ZenChip = createZenComponent('zen-chip');
export const ZenTimeline = createZenComponent('zen-timeline');
export const ZenTimelineItem = createZenComponent('zen-timeline-item');
export const ZenAccordion = createZenComponent('zen-accordion');
export const ZenAccordionItem = createZenComponent('zen-accordion-item');
export const ZenJsonViewer = createZenComponent('zen-json-viewer');
export const ZenDiffViewer = createZenComponent('zen-diff-viewer');
export const ZenQrCode = createZenComponent('zen-qr-code');
export const ZenBarcode = createZenComponent('zen-barcode');
export const ZenInput = createZenComponent('zen-input');
export const ZenForm = createZenComponent('zen-form');
export const ZenNavbar = createZenComponent('zen-navbar');
export const ZenBottomNav = createZenComponent('zen-bottom-nav');
export const ZenBottomNavItem = createZenComponent('zen-bottom-nav-item');
export const ZenTabs = createZenComponent('zen-tabs');
export const ZenTab = createZenComponent('zen-tab');
export const ZenTabPanel = createZenComponent('zen-tab-panel');
export const ZenSidebar = createZenComponent('zen-sidebar');
export const ZenBreadcrumbs = createZenComponent('zen-breadcrumbs');
export const ZenBreadcrumbItem = createZenComponent('zen-breadcrumb-item');
export const ZenStepperNav = createZenComponent('zen-stepper-nav');
export const ZenStep = createZenComponent('zen-step');
export const ZenCommandPalette = createZenComponent('zen-command-palette');
export const ZenCommandItem = createZenComponent('zen-command-item');
export const ZenFab = createZenComponent('zen-fab');
export const ZenFabItem = createZenComponent('zen-fab-item');
export const ZenOtpInput = createZenComponent('zen-otp-input');
export const ZenPinInput = createZenComponent('zen-pin-input');
export const ZenCurrencyInput = createZenComponent('zen-currency-input');
export const ZenPhoneInput = createZenComponent('zen-phone-input');
export const ZenIbanInput = createZenComponent('zen-iban-input');
export const ZenSmartSelect = createZenComponent('zen-smart-select');
export const ZenCombobox = createZenComponent('zen-combobox');
export const ZenTagInput = createZenComponent('zen-tag-input');
export const ZenDatePicker = createZenComponent('zen-date-picker');
export const ZenSignaturePad = createZenComponent('zen-signature-pad');
export const ZenImageCrop = createZenComponent('zen-image-crop');
export const ZenVoiceInput = createZenComponent('zen-voice-input');
export const ZenCodeEditor = createZenComponent('zen-code-editor');
export const ZenRichTextEditor = createZenComponent('zen-rich-text-editor');
export const ZenCaptcha = createZenComponent('zen-captcha');
export const ZenList = createZenComponent('zen-list');
export const ZenListItem = createZenComponent('zen-list-item');
export const ZenSwipeout = createZenComponent('zen-swipeout');
export const ZenVirtualList = createZenComponent('zen-virtual-list');
export const ZenInfiniteScroll = createZenComponent('zen-infinite-scroll');
export const ZenDataTable = createZenComponent('zen-data-table');
export const ZenTreeview = createZenComponent('zen-treeview');
export const ZenTreeItem = createZenComponent('zen-tree-item');
export const ZenKanban = createZenComponent('zen-kanban');
export const ZenDialog = createZenComponent('zen-dialog');
export const ZenSheet = createZenComponent('zen-sheet');
export const ZenPopup = createZenComponent('zen-popup');
export const ZenToast = createZenComponent('zen-toast');
export const ZenTooltip = createZenComponent('zen-tooltip');
export const ZenPopover = createZenComponent('zen-popover');
export const ZenNotification = createZenComponent('zen-notification');
export const ZenLazyImg = createZenComponent('zen-lazy-img');
export const ZenSwiper = createZenComponent('zen-swiper');
export const ZenSwiperItem = createZenComponent('zen-swiper-item');
export const ZenImageGallery = createZenComponent('zen-image-gallery');
export const ZenVideoPlayer = createZenComponent('zen-video-player');
export const ZenAudioPlayer = createZenComponent('zen-audio-player');
export const ZenPdfViewer = createZenComponent('zen-pdf-viewer');
export const ZenMapView = createZenComponent('zen-map-view');
export const ZenBarcodeScanner = createZenComponent('zen-barcode-scanner');
export const ZenChart = createZenComponent('zen-chart');
export const ZenSparkline = createZenComponent('zen-sparkline');
export const ZenGauge = createZenComponent('zen-gauge');
export const ZenHeatmap = createZenComponent('zen-heatmap');
export const ZenErrorBoundary = createZenComponent('zen-error-boundary');
export const ZenPageState = createZenComponent('zen-page-state');
export const ZenFormFactory = createZenComponent('zen-form-factory');
export const ZenMention = createZenComponent('zen-mention');
export const ZenNumberInput = createZenComponent('zen-number-input');
export const ZenMarkdownEditor = createZenComponent('zen-markdown-editor');
export const ZenFormulaInput = createZenComponent('zen-formula-input');
export const ZenGantt = createZenComponent('zen-gantt');
export const ZenCalendar = createZenComponent('zen-calendar');
export const ZenPivotTable = createZenComponent('zen-pivot-table');
export const ZenMiniMap = createZenComponent('zen-mini-map');
export const ZenDock = createZenComponent('zen-dock');
export const ZenSpotlight = createZenComponent('zen-spotlight');
export const ZenSpeedDial = createZenComponent('zen-speed-dial');
export const ZenMegaMenu = createZenComponent('zen-mega-menu');
export const ZenAvatarGroup = createZenComponent('zen-avatar-group');
export const ZenPanorama = createZenComponent('zen-panorama');

/** Runtime map of tag name → React wrapper (all 102 `zen-*` custom elements). */
export const ZEN_REACT_COMPONENTS: Readonly<Record<ZenTag, ZenComponent>> = {
  'zen-app': ZenApp,
  'zen-page': ZenPage,
  'zen-grid': ZenGrid,
  'zen-row': ZenRow,
  'zen-col': ZenCol,
  'zen-stack': ZenStack,
  'zen-masonry': ZenMasonry,
  'zen-divider': ZenDivider,
  'zen-spacer': ZenSpacer,
  'zen-scroll-area': ZenScrollArea,
  'zen-button': ZenButton,
  'zen-card': ZenCard,
  'zen-stat-card': ZenStatCard,
  'zen-avatar': ZenAvatar,
  'zen-badge': ZenBadge,
  'zen-chip': ZenChip,
  'zen-timeline': ZenTimeline,
  'zen-timeline-item': ZenTimelineItem,
  'zen-accordion': ZenAccordion,
  'zen-accordion-item': ZenAccordionItem,
  'zen-json-viewer': ZenJsonViewer,
  'zen-diff-viewer': ZenDiffViewer,
  'zen-qr-code': ZenQrCode,
  'zen-barcode': ZenBarcode,
  'zen-input': ZenInput,
  'zen-form': ZenForm,
  'zen-navbar': ZenNavbar,
  'zen-bottom-nav': ZenBottomNav,
  'zen-bottom-nav-item': ZenBottomNavItem,
  'zen-tabs': ZenTabs,
  'zen-tab': ZenTab,
  'zen-tab-panel': ZenTabPanel,
  'zen-sidebar': ZenSidebar,
  'zen-breadcrumbs': ZenBreadcrumbs,
  'zen-breadcrumb-item': ZenBreadcrumbItem,
  'zen-stepper-nav': ZenStepperNav,
  'zen-step': ZenStep,
  'zen-command-palette': ZenCommandPalette,
  'zen-command-item': ZenCommandItem,
  'zen-fab': ZenFab,
  'zen-fab-item': ZenFabItem,
  'zen-otp-input': ZenOtpInput,
  'zen-pin-input': ZenPinInput,
  'zen-currency-input': ZenCurrencyInput,
  'zen-phone-input': ZenPhoneInput,
  'zen-iban-input': ZenIbanInput,
  'zen-smart-select': ZenSmartSelect,
  'zen-combobox': ZenCombobox,
  'zen-tag-input': ZenTagInput,
  'zen-date-picker': ZenDatePicker,
  'zen-signature-pad': ZenSignaturePad,
  'zen-image-crop': ZenImageCrop,
  'zen-voice-input': ZenVoiceInput,
  'zen-code-editor': ZenCodeEditor,
  'zen-rich-text-editor': ZenRichTextEditor,
  'zen-captcha': ZenCaptcha,
  'zen-list': ZenList,
  'zen-list-item': ZenListItem,
  'zen-swipeout': ZenSwipeout,
  'zen-virtual-list': ZenVirtualList,
  'zen-infinite-scroll': ZenInfiniteScroll,
  'zen-data-table': ZenDataTable,
  'zen-treeview': ZenTreeview,
  'zen-tree-item': ZenTreeItem,
  'zen-kanban': ZenKanban,
  'zen-dialog': ZenDialog,
  'zen-sheet': ZenSheet,
  'zen-popup': ZenPopup,
  'zen-toast': ZenToast,
  'zen-tooltip': ZenTooltip,
  'zen-popover': ZenPopover,
  'zen-notification': ZenNotification,
  'zen-lazy-img': ZenLazyImg,
  'zen-swiper': ZenSwiper,
  'zen-swiper-item': ZenSwiperItem,
  'zen-image-gallery': ZenImageGallery,
  'zen-video-player': ZenVideoPlayer,
  'zen-audio-player': ZenAudioPlayer,
  'zen-pdf-viewer': ZenPdfViewer,
  'zen-map-view': ZenMapView,
  'zen-barcode-scanner': ZenBarcodeScanner,
  'zen-chart': ZenChart,
  'zen-sparkline': ZenSparkline,
  'zen-gauge': ZenGauge,
  'zen-heatmap': ZenHeatmap,
  'zen-error-boundary': ZenErrorBoundary,
  'zen-page-state': ZenPageState,
  'zen-form-factory': ZenFormFactory,
  'zen-mention': ZenMention,
  'zen-number-input': ZenNumberInput,
  'zen-markdown-editor': ZenMarkdownEditor,
  'zen-formula-input': ZenFormulaInput,
  'zen-gantt': ZenGantt,
  'zen-calendar': ZenCalendar,
  'zen-pivot-table': ZenPivotTable,
  'zen-mini-map': ZenMiniMap,
  'zen-dock': ZenDock,
  'zen-spotlight': ZenSpotlight,
  'zen-speed-dial': ZenSpeedDial,
  'zen-mega-menu': ZenMegaMenu,
  'zen-avatar-group': ZenAvatarGroup,
  'zen-panorama': ZenPanorama,
};

/** All wrapper components keyed by their PascalCase name (`ZenButton`, ...). */
export const ZEN_COMPONENTS: Readonly<Record<string, ZenComponent>> = Object.fromEntries(
  ZEN_TAGS.map((tag) => [zenTagToComponentName(tag), ZEN_REACT_COMPONENTS[tag]])
);
