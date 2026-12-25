// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/security/zen-screenshot-protect.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenScreenshotProtectDoc {
    constructor() {
        this.htmlSnippet = `<div zen-screenshot-protect>اطلاعات محرمانه حساب</div>`;
        this.tsSnippet = `import { ZenScreenshotProtect } from '@zenith/index';

const dispose = ZenScreenshotProtect.apply(document.body);
// dispose();`;
        this.apiRows = [
            { name: 'zen-screenshot-protect', kind: 'Attribute', type: 'boolean', defaultValue: 'false', description: 'اعمال افکت محوشدگی هنگام از دست رفتن فوکوس و چاپ' },
            { name: 'ZenScreenshotProtect.apply(root)', kind: 'Method', type: '() => void', defaultValue: '-', description: 'اتصال شنونده‌های فوکوس و بازگرداندن تابع cleanup' }
        ];
    }
}
export default ZenScreenshotProtectDoc;

ZenScreenshotProtectDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-screenshot-protect"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","محافظت نمایشی در برابر خروج فوکوس و چاپ صفحه"]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," این دایرکتیو هنگام خروج فوکوس از صفحه یا اجرای دستور چاپ، محتوای حساس را به صورت خودکار تار یا مخفی می‌سازد. "]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlSnippet"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsSnippet"]],[],[],[]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"رویدادهای blur و visibilitychange تنها در مرورگر متصل می‌شوند.","edgeNote":"تارشدگی محتوا مانع بازداری در سطح UI است و امکان جلوگیری مطلق از عکسبرداری سخت‌افزاری یا سیستم‌عامل را ندارد."},[],[],[],[]]]]]]];
ZenScreenshotProtectDoc.__zenStyles = [];
