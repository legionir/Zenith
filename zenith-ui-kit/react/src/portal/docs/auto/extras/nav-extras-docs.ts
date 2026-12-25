// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/extras/nav-extras-docs.ts by react/scripts/generate-docs.mjs — do not edit.
import { inject, PLATFORM_ID, signal, viewChild, } from "@portal-docs/runtime";
import { isPlatformBrowser } from "@portal-docs/runtime";
export class ZenMiniMapDoc {
    constructor() {
        this.platformId = inject(PLATFORM_ID);
        this.mapRef = viewChild('mapEl');
        this.apiRows = [
            { name: 'target', kind: 'Attribute', type: 'string', defaultValue: "''", description: 'سلکتور CSS کانتینر قابل اسکرول هدف' },
            { name: 'sections', kind: 'Property', type: 'ZenMiniMapSection[]', defaultValue: '[]', description: 'آرایه بخش‌ها شامل id، label و ratio' },
            { name: 'zen-minimap-seek', kind: 'Event', type: 'CustomEvent<{ ratio: number }>', defaultValue: '—', description: 'هنگام جابه‌جایی موقعیت در نقشه کوچک صادر می‌شود' },
        ];
        this.snippet = `<zen-mini-map target="#content-area"></zen-mini-map>`;
    }
    ngAfterViewInit() {
        if (!isPlatformBrowser(this.platformId))
            return;
        const el = this.mapRef()?.nativeElement;
        if (el) {
            el.sections = [
                { id: 'intro', label: 'مقدمه', ratio: 1 },
                { id: 'arch', label: 'معماری', ratio: 1.2 },
                { id: 'end', label: 'پایان', ratio: 1 },
            ];
        }
    }
}
export class ZenDockDoc {
    constructor() {
        this.platformId = inject(PLATFORM_ID);
        this.dockRef = viewChild('dockEl');
        this.activeLabel = signal('خانه');
        this.apiRows = [
            { name: 'position', kind: 'Attribute', type: "'bottom' | 'top' | 'left' | 'right'", defaultValue: "'bottom'", description: 'موقعیت چسبندگی نوار ابزار' },
            { name: 'items', kind: 'Property', type: 'ZenDockItem[]', defaultValue: '[]', description: 'آرایه دکمه‌ها شامل id، label، icon و active' },
            { name: 'zen-dock-select', kind: 'Event', type: 'CustomEvent<{ item: ZenDockItem }>', defaultValue: '—', description: 'هنگام انتخاب یک آیتم از داک صادر می‌شود' },
        ];
        this.snippet = `<zen-dock position="bottom"></zen-dock>`;
    }
    ngAfterViewInit() {
        if (!isPlatformBrowser(this.platformId))
            return;
        const el = this.dockRef()?.nativeElement;
        if (el) {
            el.items = [
                { id: 'home', label: 'خانه', icon: 'home', active: true },
                { id: 'search', label: 'جستجو', icon: 'search' },
                { id: 'mail', label: 'پیام‌ها', icon: 'mail' },
                { id: 'settings', label: 'تنظیمات', icon: 'settings' },
            ];
        }
    }
    onSelect(event) {
        const item = event.detail?.item;
        if (item)
            this.activeLabel.set(item.label);
    }
}
export class ZenSpotlightDoc {
    constructor() {
        this.platformId = inject(PLATFORM_ID);
        this.spotRef = viewChild('spotEl');
        this.picked = signal('—');
        this.apiRows = [
            { name: 'items', kind: 'Property', type: 'ZenSpotlightItem[]', defaultValue: '[]', description: 'آرایه آیتم‌های قابل جستجو و دسته‌بندی' },
            { name: 'open() / close() / toggle()', kind: 'Method', type: '() => void', defaultValue: '—', description: 'کنترل برنامه‌نویسی باز/بسته شدن جستجوی سراسری' },
            { name: 'zen-spotlight-select', kind: 'Event', type: 'CustomEvent<{ item: ZenSpotlightItem }>', defaultValue: '—', description: 'انتشار هنگام انتخاب نتیجه' },
            { name: 'zen-close', kind: 'Event', type: 'CustomEvent<void>', defaultValue: '—', description: 'انتشار هنگام بسته شدن دیالوگ جستجو' },
        ];
        this.snippet = `<zen-spotlight></zen-spotlight>\n<!-- shortcut: Ctrl/Cmd + Shift + K -->`;
    }
    ngAfterViewInit() {
        if (!isPlatformBrowser(this.platformId))
            return;
        const el = this.spotRef()?.nativeElement;
        if (el) {
            el.items = [
                { id: '1', title: 'داشبورد اصلی', category: 'صفحات', subtitle: 'نمای کلی', icon: 'dashboard' },
                { id: '2', title: 'مدیریت کاربران', category: 'صفحات', icon: 'group' },
                { id: '3', title: 'تغییر تم روشن/تاریک', category: 'دستورات', icon: 'contrast' },
            ];
        }
    }
    openSpotlight() {
        this.spotRef()?.nativeElement.open();
    }
    onPick(event) {
        const item = event.detail?.item;
        if (item)
            this.picked.set(item.title);
    }
}
export class ZenSpeedDialDoc {
    constructor() {
        this.platformId = inject(PLATFORM_ID);
        this.dialRef = viewChild('dialEl');
        this.lastAction = signal('—');
        this.apiRows = [
            { name: 'layout', kind: 'Attribute', type: "'linear' | 'radial'", defaultValue: "'linear'", description: 'نحوه چیدمان دکمه‌های فرعی' },
            { name: 'icon', kind: 'Attribute', type: 'string', defaultValue: "'add'", description: 'آیکون متریال دکمه اصلی' },
            { name: 'actions', kind: 'Property', type: 'ZenSpeedDialAction[]', defaultValue: '[]', description: 'لیست اقدامات سریع' },
            { name: 'zen-action', kind: 'Event', type: 'CustomEvent<{ action: ZenSpeedDialAction }>', defaultValue: '—', description: 'هنگام کلیک روی هر اقدام صادر می‌شود' },
        ];
        this.snippet = `<zen-speed-dial layout="radial" icon="add"></zen-speed-dial>`;
    }
    ngAfterViewInit() {
        if (!isPlatformBrowser(this.platformId))
            return;
        const el = this.dialRef()?.nativeElement;
        if (el) {
            el.actions = [
                { id: 'note', label: 'یادداشت جدید', icon: 'edit' },
                { id: 'upload', label: 'بارگذاری فایل', icon: 'upload' },
                { id: 'share', label: 'اشتراک‌گذاری', icon: 'share' },
            ];
        }
    }
    onAction(event) {
        const action = event.detail?.action;
        if (action)
            this.lastAction.set(action.label);
    }
}
export class ZenMegaMenuDoc {
    constructor() {
        this.platformId = inject(PLATFORM_ID);
        this.menuRef = viewChild('menuEl');
        this.selectedLink = signal('—');
        this.apiRows = [
            { name: 'sections', kind: 'Property', type: 'ZenMegaMenuSection[]', defaultValue: '[]', description: 'درخت دسته‌ها، گروه‌ها و لینک‌های ناوبری' },
            { name: 'zen-menu-select', kind: 'Event', type: 'CustomEvent<{ link: ZenMegaMenuLink }>', defaultValue: '—', description: 'هنگام کلیک روی هر لینک زیرمجموعه صادر می‌شود' },
        ];
        this.snippet = `<zen-mega-menu></zen-mega-menu>`;
    }
    ngAfterViewInit() {
        if (!isPlatformBrowser(this.platformId))
            return;
        const el = this.menuRef()?.nativeElement;
        if (el) {
            el.sections = [
                {
                    id: 'products',
                    label: 'محصولات',
                    groups: [
                        {
                            title: 'زیرساخت',
                            links: [
                                { label: 'هسته زنیث', description: 'مدیریت وضعیت و تزریق وابستگی' },
                                { label: 'مسیریاب تودرتو', description: 'کنترل لایه‌ها و گاردها' },
                            ],
                        },
                        {
                            title: 'رابط کاربری',
                            links: [
                                { label: 'کامپوننت‌های فرم', description: 'ورودی‌های تخصصی فارسی' },
                                { label: 'نمایش داده', description: 'گانت، تقویم و پیوت' },
                            ],
                        },
                    ],
                },
                {
                    id: 'resources',
                    label: 'منابع',
                    groups: [
                        {
                            title: 'مستندات',
                            links: [{ label: 'راهنمای مهاجرت', description: 'گام‌های ارتقا' }],
                        },
                    ],
                },
            ];
        }
    }
    onSelect(event) {
        const link = event.detail?.link;
        if (link)
            this.selectedLink.set(link.label);
    }
}

ZenMiniMapDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","<zen-mini-map> — نقشه کوچک صفحه"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","نمای فشرده و قابل درگ برای جابه‌جایی سریع در بخش‌های محتوای طولانی."]]]]],["e","div",{"class":"grid grid-cols-1 sm:grid-cols-[1fr_140px] gap-4"},[],[],[],[["e","div",{"id":"mini-map-demo-scroll","class":"h-44 overflow-y-auto rounded-xl border border-slate-200 dark:border-[#27272A] p-4 space-y-6 text-sm text-slate-600 dark:text-slate-300"},[],[],[],[["e","section",{"class":"min-h-24"},[],[],[],[["e","strong",null,[],[],[],[["t","مقدمه:"]]],["t"," این ناحیه برای آزمایش همگام‌سازی اسکرول است."]]],["e","section",{"class":"min-h-24"},[],[],[],[["e","strong",null,[],[],[],[["t","معماری:"]]],["t"," ریل سمت چپ موقعیت فعلی را نشان می‌دهد."]]],["e","section",{"class":"min-h-24"},[],[],[],[["e","strong",null,[],[],[],[["t","پایان:"]]],["t"," با کلیک یا کشیدن روی نقشه، اسکرول جابه‌جا می‌شود."]]]]],["e","zen-mini-map",{"target":"#mini-map-demo-scroll"},[],[],["mapEl"],[]]]],["e","zen-doc-api-table",{"title":"جدول API کامپوننت zen-mini-map"},[[0,"rows","apiRows"]],[],[],[]],["e","zen-code-block",{"language":"html"},[[0,"code","snippet"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"شنونده اسکرول هدف تنها در مرورگر متصل شده و هنگام حذف المان پاکسازی می‌شود.","a11yNote":"بخش‌های نقشه برچسب متنی مشخص داشته و با کلیک یا درگ قابل پیمایش هستند.","edgeNote":"اگر سلکتور target پیدا نشود کامپوننت بدون خطا حالت ایستاده رندر می‌کند."},[],[],[],[]]]]];
ZenMiniMapDoc.__zenStyles = [];
ZenDockDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","<zen-dock> — نوار ابزار داک"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","نوار ابزار تعاملی با افکت بزرگ‌نمایی هنگام حرکت نشانگر و پشتیبانی کامل کیبورد."]]]]],["e","div",{"class":"p-6 rounded-xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] flex flex-col items-center gap-3"},[],[],[],[["e","zen-dock",{"position":"bottom"},[],[["zen-dock-select","onSelect($event)"]],["dockEl"],[]],["e","p",{"class":"text-xs text-slate-500 dark:text-slate-400"},[],[],[],[["b",["آیتم انتخاب‌شده: ","activeLabel()",""]]]]]],["e","zen-doc-api-table",{"title":"جدول API کامپوننت zen-dock"},[[0,"rows","apiRows"]],[],[],[]],["e","zen-code-block",{"language":"html"},[[0,"code","snippet"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"آیتم‌های داک پس از اتصال کلاینت مقداردهی می‌شوند تا SSR بدون خطا اجرا شود.","a11yNote":"هر دکمه داک دارای title و aria-label بوده و با Tab قابل پیمایش است.","edgeNote":"در صفحات موبایل عرض نوار داک درون کانتینر مهار شده و سرریز افقی ایجاد نمی‌کند."},[],[],[],[]]]]];
ZenDockDoc.__zenStyles = [];
ZenSpotlightDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","<zen-spotlight> — جستجوی سراسری"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","جستجوی دسته‌بندی‌شده با میانبر "],["e","code",{"dir":"ltr"},[],[],[],[["t","Ctrl/Cmd + Shift + K"]]],["t"," و بستن با Escape یا دکمه بازگشت."]]]]],["e","div",{"class":"flex flex-wrap items-center gap-3"},[],[],[],[["e","button",{"type":"button","class":"px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors cursor-pointer"},[],[["click","openSpotlight()"]],[],[["t"," باز کردن Spotlight "]]],["e","span",{"class":"text-xs text-slate-500 dark:text-slate-400"},[],[],[],[["b",["انتخاب اخیر: ","picked()",""]]]]]],["e","zen-spotlight",null,[],[["zen-spotlight-select","onPick($event)"]],["spotEl"],[]],["e","zen-doc-api-table",{"title":"جدول API کامپوننت zen-spotlight"},[[0,"rows","apiRows"]],[],[],[]],["e","zen-code-block",{"language":"html"},[[0,"code","snippet"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"شنونده‌های سراسری کلید Ctrl/Cmd+Shift+K و Escape در disconnectedCallback کاملاً حذف می‌شوند.","a11yNote":"بستن مودال با کلید Escape فوکوس را به المان مبدا برمی‌گرداند و با ZenBackHandler در موبایل هماهنگ است.","edgeNote":"نتایج جستجو پیش از درج در DOM با escapeHtml ایمن‌سازی می‌شوند."},[],[],[],[]]]]];
ZenSpotlightDoc.__zenStyles = [];
ZenSpeedDialDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","<zen-speed-dial> — دکمه اقدام سریع"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","دکمه شناور بازشونده با چیدمان خطی یا شعاعی و بستن خودکار با Escape."]]]]],["e","div",{"class":"h-52 rounded-xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-6 flex items-end justify-between"},[],[],[],[["e","span",{"class":"text-xs text-slate-500 dark:text-slate-400"},[],[],[],[["b",["آخرین اقدام: ","lastAction()",""]]]],["e","zen-speed-dial",{"layout":"linear"},[],[["zen-action","onAction($event)"]],["dialEl"],[]]]],["e","zen-doc-api-table",{"title":"جدول API کامپوننت zen-speed-dial"},[[0,"rows","apiRows"]],[],[],[]],["e","zen-code-block",{"language":"html"},[[0,"code","snippet"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"شنونده‌های Escape و کلیک خارج از محدوده فقط در مرورگر ثبت شده و در disconnectedCallback حذف می‌شوند.","a11yNote":"دکمه اصلی دارای aria-expanded بوده و هر اقدام زیرمجموعه برچسب خوانا دارد.","edgeNote":"حالت radial مختصات دکمه‌ها را به صورت ایمن درون زاویه ربع محاسبه می‌کند تا از لبه صفحه خارج نشود."},[],[],[],[]]]]];
ZenSpeedDialDoc.__zenStyles = [];
ZenMegaMenuDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","<zen-mega-menu> — مگامنو چندستونه"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","منوی ناوبری دسته‌بندی‌شده با چیدمان چندستونه واکنش‌گرا و پشتیبانی Escape."]]]]],["e","zen-mega-menu",null,[],[["zen-menu-select","onSelect($event)"]],["menuEl"],[]],["e","p",{"class":"text-xs text-slate-500 dark:text-slate-400"},[],[],[],[["b",["لینک انتخاب‌شده: ","selectedLink()",""]]]],["e","zen-doc-api-table",{"title":"جدول API کامپوننت zen-mega-menu"},[[0,"rows","apiRows"]],[],[],[]],["e","zen-code-block",{"language":"html"},[[0,"code","snippet"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"پنل منو در SSR بدون وابستگی به رویدادهای document رندر شده و در کلاینت تعاملی می‌شود.","a11yNote":"دکمه‌های دسته‌ها از aria-expanded پشتیبانی می‌کنند و با کلید Escape منوی باز بسته می‌شود.","edgeNote":"در نمایشگرهای موبایل چیدمان چندستونه به شبکه تک‌ستونه یا دوستونه پاسخگو تبدیل می‌شود."},[],[],[],[]]]]];
ZenMegaMenuDoc.__zenStyles = [];
