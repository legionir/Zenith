// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/introduction/architecture.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class Architecture {
    constructor() {
        this.selectedLayer = signal('core');
        this.layers = [
            {
                id: 'core',
                name: '@zenith/core',
                entry: 'shared/src/core/index.ts',
                role: 'EventBus، تزریق وابستگی سبک (ZenDI)، خطایاب مرزی، تایمر زمان‌بند و مدیریت کانتکست.',
            },
            {
                id: 'state',
                name: '@zenith/state',
                entry: 'shared/src/state/index.ts',
                role: 'اتم‌ها، سلکتورهای مشتق‌شده، افکت‌های واکنشی و استور ساختارمند بدون نیاز به Zone.js.',
            },
            {
                id: 'ui',
                name: '@zenith/components',
                entry: 'shared/src/components/index.ts',
                role: 'بیش از ۱۰۰ تگ سفارشی HTML مبتنی بر ZenBaseElement برای فرم، نمودار، لیست، ناوبری و مدال.',
            },
            {
                id: 'angular',
                name: '@zenith/angular',
                entry: 'angular/src/angular/index.ts',
                role: 'پرووایدر standalone، سرویس‌های Signal-based کیبورد/اعلان و ControlValueAccessor برای فرم‌ها.',
            },
        ];
        this.apiRows = [
            { name: '@zenith/core', kind: 'API', type: 'Module', defaultValue: '—', description: 'زیرساخت رویداد، زمان‌بندی و DI' },
            { name: '@zenith/state', kind: 'API', type: 'Module', defaultValue: '—', description: 'atom, selector, effect, createStore' },
            { name: '@zenith/components', kind: 'API', type: 'Module', defaultValue: '—', description: 'وب‌کامپوننت‌های رابط کاربری' },
            { name: '@zenith/angular', kind: 'API', type: 'Module', defaultValue: '—', description: 'provideZenith و آداپتور فرم‌های Angular' },
            { name: '@zenith/mobile', kind: 'API', type: 'Module', defaultValue: '—', description: 'SafeArea, Keyboard, BackHandler, PullGuard' },
        ];
        this.configSnippet = `import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { provideZenith } from '@zenith/angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideZenith(),
  ],
};`;
        this.usageSnippet = `<zen-app theme="dark">
  <zen-navbar title="داشبورد"></zen-navbar>
  <zen-page scroll>
    <zen-stack gap="16"><zen-card title="آماده"></zen-card></zen-stack>
  </zen-page>
</zen-app>`;
    }
}

Architecture.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-6"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","معماری کلی"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","نمای سطح بالای سیستم، لایه‌بندی ماژول‌ها و ارتباط بین هسته زنیث و Angular 21 SSR"]]]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","div",{"class":"flex flex-wrap items-center justify-between gap-2"},[],[],[],[["e","h2",{"class":"text-sm font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","بازرس لایه‌های معماری (Interactive Layer Inspector)"]]],["e","div",{"class":"flex flex-wrap gap-2"},[],[],[],[["for","layer","layers","layer.id",[["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer","dir":"ltr"},[[4,"class","((selectedLayer() === layer.id) ? \"bg-indigo-600 text-white\" : \"bg-slate-100 dark:bg-[#18181B] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#27272A]\")"]],[["click","selectedLayer.set(layer.id)"]],[],[["b",[" ","layer.name"," "]]]]],null]]]]],["for","layer","layers","layer.id",[["if",[["(selectedLayer() === layer.id)",null,[["e","div",{"class":"p-4 rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#09090B] space-y-2"},[],[],[],[["e","div",{"class":"text-sm font-semibold text-indigo-600 dark:text-indigo-400 font-mono","dir":"ltr"},[],[],[],[["b",["","layer.entry",""]]]],["e","p",{"class":"text-xs text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["b",["","layer.role",""]]]]]]]]]]],null]]],["e","div",{"class":"bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#27272A] rounded-xl p-6 space-y-4"},[],[],[],[["e","h3",{"class":"text-slate-900 dark:text-slate-200 font-medium"},[],[],[],[["t","لایه‌های اصلی سیستم"]]],["e","ul",{"class":"space-y-2.5 text-sm text-slate-600 dark:text-slate-400 list-disc list-inside"},[],[],[],[["e","li",null,[],[],[],[["e","strong",null,[],[],[],[["t","مدیریت رویداد و State:"]]],["t"," با استفاده از "],["e","code",{"dir":"ltr"},[],[],[],[["t","ZenAtom"]]],["t","، "],["e","code",{"dir":"ltr"},[],[],[],[["t","ZenStore"]]],["t"," و Signals."]]],["e","li",null,[],[],[],[["e","strong",null,[],[],[],[["t","هسته بصری:"]]],["t"," کامپوننت‌های نیتیو (Custom Elements) مبتنی بر "],["e","code",{"dir":"ltr"},[],[],[],[["t","ZenBaseElement"]]],["t","."]]],["e","li",null,[],[],[],[["e","strong",null,[],[],[],[["t","یکپارچگی انگولار:"]]],["e","code",{"dir":"ltr"},[],[],[],[["t","provideZenith()"]]],["t","، دایرکتیو CVA برای فرم‌ها و سرویس‌های واکنشی."]]],["e","li",null,[],[],[],[["e","strong",null,[],[],[],[["t","لایه موبایل و سخت‌افزار:"]]],["t"," پوشش استاندارد VisualViewport، BackHandler، NFC و USB با بررسی پشتیبانی واقعی."]]]]],["e","div",{"class":"p-5 bg-slate-900 dark:bg-[#1A1A1D] rounded-xl border border-slate-800 dark:border-[#27272A] font-mono text-xs text-slate-200 leading-relaxed","dir":"ltr"},[],[],[],[["e","span",{"class":"text-indigo-400 block mb-2"},[],[],[],[["t","// Architecture Topology:"]]],["t"," [Angular 21 App / SSR Shell]"],["e","br",null,[],[],[],[]],["t","   |-- provideZenith() & ZenFormBridge"],["e","br",null,[],[],[],[]],["t","   |-- [Zenith Directives] (zen-bind, zen-wire, zen-ripple)"],["e","br",null,[],[],[],[]],["t","   |-- [Zenith Web Components] (102 <zen-*> custom tags)"],["e","br",null,[],[],[],[]],["t","   +-- [Zenith Core / State / Mobile / i18n / PWA] "]]]]],["e","zen-doc-api-table",{"title":"ساختار پکیج‌ها و نقاط ورود معماری"},[[0,"rows","apiRows"]],[],[],[]],["e","div",{"class":"space-y-4"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","نمونه راه‌اندازی معماری"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","configSnippet"]],[],[],[]],["e","zen-code-block",{"language":"html"},[[0,"code","usageSnippet"]],[],[],[]]]],["e","zen-doc-notes",{"ssrNote":"فراخوانی provideZenith() و ثبت تگ‌ها فقط در محیط مرورگر فعال می‌شود تا Node SSR با خطای DOM مواجه نشود.","a11yNote":"جریان فوکوس بین کامپوننت‌های وب و لایه روتینگ Angular با ZenBackHandler و مدیریت ARIA هماهنگ است.","edgeNote":"واردکردن جزئی از مسیرهای فرعی مانند @zenith/state یا @zenith/i18n امکان Tree-Shaking حداکثری را فراهم می‌کند."},[],[],[],[]]]]];
Architecture.__zenStyles = [];
