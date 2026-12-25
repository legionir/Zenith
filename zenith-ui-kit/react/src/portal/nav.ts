// Generated from angular/src/app/app.html (sidebar structure) — do not edit by hand lightly.
export interface PortalNavLink { readonly path: string; readonly label: string }
export interface PortalNavSection { readonly title: string; readonly highlight?: boolean; readonly links: readonly PortalNavLink[] }

export const PORTAL_NAV: readonly PortalNavSection[] = [
  {
    "title": "دموهای زنده زنیث",
    "links": [
      {
        "path": "demos/basic",
        "label": "پیش‌نمایش تعاملی پایه‌ای"
      }
    ],
    "highlight": true
  },
  {
    "title": "۱. معرفی و فلسفه طراحی",
    "links": [
      {
        "path": "introduction/core-principles",
        "label": "اصول بنیادین"
      },
      {
        "path": "introduction/architecture",
        "label": "معماری کلی"
      }
    ],
    "highlight": false
  },
  {
    "title": "۲. نصب و راه‌اندازی",
    "links": [
      {
        "path": "installation/npm-install",
        "label": "نصب از npm"
      },
      {
        "path": "installation/tree-shaking",
        "label": "نصب انتخابی (Tree-Shaking)"
      },
      {
        "path": "installation/initial-setup",
        "label": "راه‌اندازی اولیه"
      },
      {
        "path": "installation/angular-setup",
        "label": "راه‌اندازی در Angular"
      },
      {
        "path": "installation/html-theme",
        "label": "پیکربندی تم اولیه در HTML"
      }
    ],
    "highlight": false
  },
  {
    "title": "۳. هسته اصلی — Core",
    "links": [
      {
        "path": "core/zen-core",
        "label": "ZenCore"
      },
      {
        "path": "core/zen-di",
        "label": "ZenDI — تزریق وابستگی"
      },
      {
        "path": "core/zen-event-bus",
        "label": "ZenEventBus — اتوبوس رویداد"
      },
      {
        "path": "core/zen-scheduler",
        "label": "ZenScheduler — زمان‌بند به‌روزرسانی DOM"
      },
      {
        "path": "core/zen-lifecycle",
        "label": "ZenLifecycle — چرخه حیات"
      },
      {
        "path": "core/zen-error-boundary",
        "label": "ZenErrorBoundary — محدودکننده خطا"
      },
      {
        "path": "core/zen-context",
        "label": "ZenContext — کانتکست واکنش‌پذیر"
      },
      {
        "path": "core/zen-hydration",
        "label": "ZenHydration — هیدراسیون تدریجی"
      },
      {
        "path": "core/zen-memo",
        "label": "ZenMemo — کش LRU/TTL"
      }
    ],
    "highlight": false
  },
  {
    "title": "۴. مدیریت State",
    "links": [
      {
        "path": "state/zen-atom",
        "label": "ZenAtom — کوچکترین واحد State"
      },
      {
        "path": "state/zen-selector",
        "label": "ZenSelector — مشتق‌گیری از Atom"
      },
      {
        "path": "state/zen-effect",
        "label": "ZenEffect — اثرات جانبی"
      },
      {
        "path": "state/zen-store",
        "label": "ZenStore — استور پیشرفته"
      }
    ],
    "highlight": false
  },
  {
    "title": "۵. سیستم Routing",
    "links": [
      {
        "path": "routing/zen-router",
        "label": "تعریف مسیرها"
      },
      {
        "path": "routing/zen-navigation",
        "label": "ناوبری برنامه‌ای"
      }
    ],
    "highlight": false
  },
  {
    "title": "۶. بایندینگ و واکنش‌پذیری",
    "links": [
      {
        "path": "bindings/zen-bind",
        "label": "ZenBind — بایندینگ اعلانی"
      },
      {
        "path": "bindings/zen-reactive",
        "label": "ZenReactive — مدل واکنشی فرم"
      },
      {
        "path": "bindings/zen-wire",
        "label": "ZenWire — فرمان‌دهی اعلانی"
      }
    ],
    "highlight": false
  },
  {
    "title": "۷. دایرکتیوهای هسته",
    "links": [
      {
        "path": "core-directives/zen-model",
        "label": "zen-model"
      },
      {
        "path": "core-directives/zen-persist",
        "label": "zen-persist"
      },
      {
        "path": "core-directives/zen-rules",
        "label": "zen-rules"
      },
      {
        "path": "core-directives/zen-lazy",
        "label": "zen-lazy"
      },
      {
        "path": "core-directives/zen-memo",
        "label": "zen-memo"
      }
    ],
    "highlight": false
  },
  {
    "title": "۸. دایرکتیوهای تعاملی",
    "links": [
      {
        "path": "interactive/zen-ripple",
        "label": "zen-ripple"
      },
      {
        "path": "interactive/zen-long-press",
        "label": "zen-long-press"
      },
      {
        "path": "interactive/zen-swipe",
        "label": "zen-swipe"
      },
      {
        "path": "interactive/zen-drag",
        "label": "zen-drag"
      },
      {
        "path": "interactive/zen-drop",
        "label": "zen-drop"
      },
      {
        "path": "interactive/zen-sortable",
        "label": "zen-sortable"
      },
      {
        "path": "interactive/zen-resizable",
        "label": "zen-resizable"
      },
      {
        "path": "interactive/zen-scroll-spy",
        "label": "zen-scroll-spy"
      },
      {
        "path": "interactive/zen-sticky",
        "label": "zen-sticky"
      },
      {
        "path": "interactive/zen-context-menu",
        "label": "zen-context-menu"
      }
    ],
    "highlight": false
  },
  {
    "title": "۹. دایرکتیوهای انیمیشن و جلوه",
    "links": [
      {
        "path": "animations/zen-appear",
        "label": "zen-appear"
      },
      {
        "path": "animations/zen-parallax",
        "label": "zen-parallax"
      },
      {
        "path": "animations/zen-count-up",
        "label": "zen-count-up"
      },
      {
        "path": "animations/zen-typewriter",
        "label": "zen-typewriter"
      },
      {
        "path": "animations/zen-marquee",
        "label": "zen-marquee"
      },
      {
        "path": "animations/zen-truncate",
        "label": "zen-truncate"
      },
      {
        "path": "animations/zen-highlight",
        "label": "zen-highlight"
      },
      {
        "path": "animations/zen-zoom",
        "label": "zen-zoom"
      },
      {
        "path": "animations/zen-watermark",
        "label": "zen-watermark"
      }
    ],
    "highlight": false
  },
  {
    "title": "۱۰. دایرکتیوهای امنیتی",
    "links": [
      {
        "path": "security/zen-copy-protect",
        "label": "zen-copy-protect"
      },
      {
        "path": "security/zen-idle-lock",
        "label": "zen-idle-lock"
      },
      {
        "path": "security/zen-secure-field",
        "label": "zen-secure-field"
      },
      {
        "path": "security/zen-screenshot-protect",
        "label": "zen-screenshot-protect"
      }
    ],
    "highlight": false
  },
  {
    "title": "۱۱. چیدمان و ساختار (Layout)",
    "links": [
      {
        "path": "layout/zen-app",
        "label": "zen-app"
      },
      {
        "path": "layout/zen-page",
        "label": "zen-page"
      },
      {
        "path": "layout/zen-grid",
        "label": "zen-grid"
      },
      {
        "path": "layout/zen-stack",
        "label": "zen-stack"
      },
      {
        "path": "layout/zen-masonry",
        "label": "zen-masonry"
      },
      {
        "path": "layout/zen-divider",
        "label": "zen-divider"
      },
      {
        "path": "layout/zen-spacer",
        "label": "zen-spacer"
      },
      {
        "path": "layout/zen-scroll-area",
        "label": "zen-scroll-area"
      }
    ],
    "highlight": false
  },
  {
    "title": "۱۲. ناوبری — Navigation",
    "links": [
      {
        "path": "navigation/zen-navbar",
        "label": ""
      },
      {
        "path": "navigation/zen-bottom-nav",
        "label": ""
      },
      {
        "path": "navigation/zen-tabs",
        "label": ""
      },
      {
        "path": "navigation/zen-sidebar",
        "label": ""
      },
      {
        "path": "navigation/zen-breadcrumbs",
        "label": ""
      },
      {
        "path": "navigation/zen-stepper-nav",
        "label": ""
      },
      {
        "path": "navigation/zen-command-palette",
        "label": ""
      },
      {
        "path": "navigation/zen-fab",
        "label": ""
      },
      {
        "path": "navigation/zen-mini-map",
        "label": ""
      },
      {
        "path": "navigation/zen-dock",
        "label": ""
      },
      {
        "path": "navigation/zen-spotlight",
        "label": ""
      },
      {
        "path": "navigation/zen-speed-dial",
        "label": ""
      },
      {
        "path": "navigation/zen-mega-menu",
        "label": ""
      }
    ],
    "highlight": false
  },
  {
    "title": "۱۳. فرم و ورودی — Form & Input",
    "links": [
      {
        "path": "form/zen-form",
        "label": ""
      },
      {
        "path": "form/zen-input",
        "label": ""
      },
      {
        "path": "form/zen-otp-input",
        "label": ""
      },
      {
        "path": "form/zen-pin-input",
        "label": ""
      },
      {
        "path": "form/zen-currency-input",
        "label": ""
      },
      {
        "path": "form/zen-phone-input",
        "label": ""
      },
      {
        "path": "form/zen-iban-input",
        "label": ""
      },
      {
        "path": "form/zen-smart-select",
        "label": ""
      },
      {
        "path": "form/zen-combobox",
        "label": ""
      },
      {
        "path": "form/zen-tag-input",
        "label": ""
      },
      {
        "path": "form/zen-date-picker",
        "label": ""
      },
      {
        "path": "form/zen-signature-pad",
        "label": ""
      },
      {
        "path": "form/zen-image-crop",
        "label": ""
      },
      {
        "path": "form/zen-voice-input",
        "label": ""
      },
      {
        "path": "form/zen-code-editor",
        "label": ""
      },
      {
        "path": "form/zen-rich-text-editor",
        "label": ""
      },
      {
        "path": "form/zen-captcha",
        "label": ""
      },
      {
        "path": "form/zen-mention",
        "label": ""
      },
      {
        "path": "form/zen-number-input",
        "label": ""
      },
      {
        "path": "form/zen-markdown-editor",
        "label": ""
      },
      {
        "path": "form/zen-formula-input",
        "label": ""
      }
    ],
    "highlight": false
  },
  {
    "title": "۱۴. نمایش داده — Data Display",
    "links": [
      {
        "path": "display/zen-card",
        "label": ""
      },
      {
        "path": "display/zen-stat-card",
        "label": ""
      },
      {
        "path": "display/zen-avatar",
        "label": ""
      },
      {
        "path": "display/zen-badge",
        "label": ""
      },
      {
        "path": "display/zen-chip",
        "label": ""
      },
      {
        "path": "display/zen-timeline",
        "label": ""
      },
      {
        "path": "display/zen-accordion",
        "label": ""
      },
      {
        "path": "display/zen-json-viewer",
        "label": ""
      },
      {
        "path": "display/zen-diff-viewer",
        "label": ""
      },
      {
        "path": "display/zen-qr-code",
        "label": ""
      },
      {
        "path": "display/zen-barcode",
        "label": ""
      },
      {
        "path": "display/zen-gantt",
        "label": ""
      },
      {
        "path": "display/zen-calendar",
        "label": ""
      },
      {
        "path": "display/zen-pivot-table",
        "label": ""
      }
    ],
    "highlight": false
  },
  {
    "title": "۱۵. لیست و جدول — List & Table",
    "links": [
      {
        "path": "list/zen-list",
        "label": ","
      },
      {
        "path": "list/zen-swipeout",
        "label": ""
      },
      {
        "path": "list/zen-virtual-list",
        "label": ""
      },
      {
        "path": "list/zen-infinite-scroll",
        "label": ""
      },
      {
        "path": "list/zen-data-table",
        "label": ""
      },
      {
        "path": "list/zen-treeview",
        "label": ""
      },
      {
        "path": "list/zen-kanban",
        "label": ""
      }
    ],
    "highlight": false
  },
  {
    "title": "۱۶. پوشش و لایه — Overlay & Modal",
    "links": [
      {
        "path": "overlay/zen-dialog",
        "label": ""
      },
      {
        "path": "overlay/zen-sheet",
        "label": ""
      },
      {
        "path": "overlay/zen-popup",
        "label": ""
      },
      {
        "path": "overlay/zen-toast",
        "label": ""
      },
      {
        "path": "overlay/zen-tooltip",
        "label": ""
      },
      {
        "path": "overlay/zen-popover",
        "label": ""
      },
      {
        "path": "overlay/zen-notification",
        "label": ""
      }
    ],
    "highlight": false
  },
  {
    "title": "۱۷. رسانه — Media",
    "links": [
      {
        "path": "media/zen-lazy-img",
        "label": ""
      },
      {
        "path": "media/zen-swiper",
        "label": ""
      },
      {
        "path": "media/zen-image-gallery",
        "label": ""
      },
      {
        "path": "media/zen-video-player",
        "label": ""
      },
      {
        "path": "media/zen-audio-player",
        "label": ""
      },
      {
        "path": "media/zen-pdf-viewer",
        "label": ""
      },
      {
        "path": "media/zen-map-view",
        "label": ""
      },
      {
        "path": "media/zen-barcode-scanner",
        "label": ""
      },
      {
        "path": "media/zen-avatar-group",
        "label": ""
      },
      {
        "path": "media/zen-panorama",
        "label": ""
      }
    ],
    "highlight": false
  },
  {
    "title": "۱۸. نمودار — Chart",
    "links": [
      {
        "path": "chart/zen-chart",
        "label": ""
      },
      {
        "path": "chart/zen-sparkline",
        "label": ""
      },
      {
        "path": "chart/zen-gauge",
        "label": ""
      },
      {
        "path": "chart/zen-heatmap",
        "label": ""
      }
    ],
    "highlight": false
  },
  {
    "title": "۱۹. سرویس‌های بومی — Native APIs",
    "links": [
      {
        "path": "native/zen-auth",
        "label": "ZenAuth"
      },
      {
        "path": "native/zen-haptics",
        "label": "ZenHaptics"
      },
      {
        "path": "native/zen-media",
        "label": "ZenMedia"
      },
      {
        "path": "native/zen-device",
        "label": "ZenDevice"
      },
      {
        "path": "native/zen-nfc",
        "label": "ZenNFC"
      },
      {
        "path": "native/zen-bluetooth",
        "label": "ZenBluetooth"
      }
    ],
    "highlight": false
  },
  {
    "title": "۲۰. PWA و آفلاین",
    "links": [
      {
        "path": "pwa/zen-pwa",
        "label": "ZenPWA"
      },
      {
        "path": "pwa/zen-offline-queue",
        "label": "ZenOfflineQueue"
      },
      {
        "path": "pwa/zen-cache-strategy",
        "label": "ZenCacheStrategy"
      },
      {
        "path": "pwa/zen-worker",
        "label": "ZenWorker"
      }
    ],
    "highlight": false
  },
  {
    "title": "۲۱. بین‌المللی‌سازی — I18n",
    "links": [
      {
        "path": "i18n/zen-i18n",
        "label": "ZenI18n"
      },
      {
        "path": "i18n/zen-persian-calendar",
        "label": "ZenPersianCalendar"
      },
      {
        "path": "i18n/zen-number-format",
        "label": "ZenNumberFormat"
      }
    ],
    "highlight": false
  },
  {
    "title": "۲۲. DevTools و تست",
    "links": [
      {
        "path": "dev-testing/zen-dev-panel",
        "label": "ZenDevPanel"
      },
      {
        "path": "dev-testing/zen-test-utils",
        "label": "ZenTestUtils"
      },
      {
        "path": "dev-testing/zen-a11y-checker",
        "label": "ZenA11yChecker"
      }
    ],
    "highlight": false
  },
  {
    "title": "۲۳. یکپارچه‌سازی با Angular",
    "links": [
      {
        "path": "angular/install-config",
        "label": "نصب و پیکربندی"
      },
      {
        "path": "angular/component-usage",
        "label": "استفاده در کامپوننت"
      },
      {
        "path": "angular/services-directives",
        "label": "سرویس‌ها و دایرکتیوها"
      }
    ],
    "highlight": false
  },
  {
    "title": "۲۵. موبایل بومی (Mobile-Native)",
    "links": [
      {
        "path": "mobile/zen-keyboard",
        "label": "ZenKeyboard"
      },
      {
        "path": "mobile/zen-safe-area",
        "label": "ZenSafeArea"
      },
      {
        "path": "mobile/zen-pull-guard",
        "label": "ZenPullGuard"
      },
      {
        "path": "mobile/zen-back-handler",
        "label": "ZenBackHandler"
      },
      {
        "path": "mobile/zen-orientation-manager",
        "label": "ZenOrientationManager"
      }
    ],
    "highlight": false
  },
  {
    "title": "۲۶. تجربه توسعه (DX)",
    "links": [
      {
        "path": "dx/zen-page-state",
        "label": ""
      },
      {
        "path": "dx/overview",
        "label": "ابزارهای DX"
      },
      {
        "path": "ecosystem/zen-ecosystem",
        "label": "اکوسیستم، پلاگین‌ها و بهینه‌سازی"
      }
    ],
    "highlight": false
  },
  {
    "title": "۲۴. توکن‌های طراحی",
    "links": [
      {
        "path": "tokens/colors",
        "label": "رنگ‌ها"
      },
      {
        "path": "tokens/typography",
        "label": "تایپوگرافی"
      },
      {
        "path": "tokens/spacing",
        "label": "فاصله‌گذاری"
      },
      {
        "path": "tokens/radius",
        "label": "شعاع گوشه"
      },
      {
        "path": "tokens/shadows",
        "label": "سایه‌ها"
      },
      {
        "path": "tokens/animations",
        "label": "انیمیشن"
      },
      {
        "path": "tokens/theme",
        "label": "سفارشی‌سازی تم"
      }
    ],
    "highlight": false
  }
];
