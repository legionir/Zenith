// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/core-directives/zen-lazy.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenLazyDoc {
    constructor() {
        this.htmlSnippet = `<img zen-lazy="/assets/hero.webp" alt="تصویر نمونه" />`;
        this.tsSnippet = `import { ZenLazy } from '@zenith/index';

const dispose = ZenLazy.apply(document.body);
// هنگام خروج از صفحه:
dispose();`;
        this.apiRows = [
            { name: 'zen-lazy', kind: 'Attribute', type: 'string (URL)', defaultValue: '-', description: 'نشانی منبع تصویر یا فریم که هنگام ورود به Viewport روی src قرار می‌گیرد' },
            { name: 'ZenLazy.apply(root)', kind: 'Method', type: '() => void', defaultValue: '-', description: 'فعال‌سازی ناظر بارگذاری تنبل زیرمجموعه root و بازگرداندن تابع cleanup' }
        ];
    }
}
export default ZenLazyDoc;

ZenLazyDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-lazy"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","مدیریت Lazy Loading منابع تصویری و المان‌ها برای بهینه‌سازی کارایی"]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," با دایرکتیو "],["e","code",{"class":"font-mono text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["t","zen-lazy"]]],["t","، تصاویر و آی‌فریم‌ها تنها هنگام ورود به محدوده دید کاربر (Viewport) از طریق "],["e","code",{"dir":"ltr"},[],[],[],[["t","IntersectionObserver"]]],["t"," بارگذاری می‌شوند. "]]],["e","h3",{"class":"text-lg font-medium text-slate-900 dark:text-slate-200 mt-6 mb-3"},[],[],[],[["t","مثال کاربردی"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlSnippet"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsSnippet"]],[],[],[]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"در اجرای SSR مقدار صفت zen-lazy به عنوان متن باقی می‌ماند و مشاهده‌گر تقاطع تنها در مرورگر متصل می‌شود.","edgeNote":"در صورت نبود IntersectionObserver در محیط‌های قدیمی، منبع تصویر بلافاصله به عنوان fallback تنظیم می‌شود."},[],[],[],[]]]]]]];
ZenLazyDoc.__zenStyles = [];
