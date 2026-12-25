// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/animations/zen-zoom.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenZoomDoc {
    constructor() {
        this.zoomed = signal(false);
        this.factor = signal(1.08);
        this.htmlExample = `<img src="banner.webp" alt="بنر محصول" zen-zoom="1.1" />

<script type="module">
  import { ZenZoom } from '@zenith/ui-elements/directives/zen-zoom';
  ZenZoom.apply(document.body);
</script>`;
        this.apiRows = [
            { name: 'zen-zoom', kind: 'Attribute', type: 'number (string)', defaultValue: "'1.1'", description: 'ضریب بزرگنمایی المان هنگام قرار گرفتن ماوس روی آن.' },
            { name: 'ZenZoom.apply(root)', kind: 'Method', type: '(root: HTMLElement) => void', defaultValue: '-', description: 'اتصال transition و رویدادهای بزرگنمایی به تمام المان‌های [zen-zoom].' },
        ];
    }
}

ZenZoomDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-zoom"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","بزرگنمایی نرم المان‌ها هنگام عبور نشانگر (Hover)"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," دایرکتیو "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","zen-zoom"]]],["t"," بدون نیاز به تعریف کلاس‌های اضافی، انیمیشن "],["e","code",{"class":"font-mono","dir":"ltr"},[],[],[],[["t","transform: scale(...)"]]],["t"," را هنگام ورود و خروج ماوس تنظیم می‌کند. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","div",{"class":"flex flex-wrap items-center justify-between gap-2"},[],[],[],[["e","h2",{"class":"text-base font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","پیش‌نمایش ضریب بزرگنمایی"]]],["e","span",{"class":"text-xs font-mono text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["b",["scale(","(zoomed() ? factor() : 1)",")"]]]]]],["e","div",{"class":"flex flex-wrap items-center gap-3"},[],[],[],[["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-700 text-white"},[],[["click","zoomed.set((!zoomed()))"]],[],[["b",[" ","(zoomed() ? \"بازگشت به اندازه اصلی\" : \"اعمال بزرگنمایی\")"," "]]]],["e","div",{"class":"px-5 py-3 rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181B] text-xs font-medium text-slate-800 dark:text-slate-200 transition-transform duration-300"},[[3,"transform","(zoomed() ? ((\"scale(\" + factor()) + \")\") : \"scale(1)\")"]],[],[],[["t"," کارت قابل بزرگنمایی "]]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال استفاده"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"شنونده‌های mouseenter و mouseleave تنها در محیط مرورگر و پس از اجرای apply اضافه می‌شوند.","a11yNote":"پیشنهاد می‌شود برای تعامل کیبورد روی لینک‌ها یا دکمه‌ها، افکت فوکوس مشابه (:focus-visible) را همراه کنید.","edgeNote":"از overflow-hidden روی کانتینر والد استفاده کنید تا بزرگنمایی از کادر کارت بیرون نزند."},[],[],[],[]]]]];
ZenZoomDoc.__zenStyles = [];
