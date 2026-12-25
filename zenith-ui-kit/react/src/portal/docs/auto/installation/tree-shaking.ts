// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/installation/tree-shaking.ts by react/scripts/generate-docs.mjs — do not edit.
export class TreeShaking {
    constructor() {
        this.treeShakeSnippet = `import { ZenButton, zenRipple, atom } from '@zenith/index';

if (typeof customElements !== 'undefined' && !customElements.get('zen-button')) {
  customElements.define('zen-button', ZenButton);
}

const counterAtom = atom(0);
console.log(zenRipple, counterAtom.get());`;
        this.apiRows = [
            { name: '@zenith/index', kind: 'API', type: 'Tree-shakable ESM', defaultValue: '-', description: 'صادرات بدون سایدافکت برای حذف خودکار ماژول‌های استفاده‌نشده' },
            { name: 'ZenButton / zenRipple / atom', kind: 'API', type: 'Named Exports', defaultValue: '-', description: 'ایمپورت مستقیم کامپوننت، دایرکتیو یا اتم وضعیت به صورت مجزا' }
        ];
    }
}
export default TreeShaking;

TreeShaking.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","نصب انتخابی (Tree-Shaking)"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","وارد کردن اختصاصی ماژول‌ها برای کاهش حجم باندل نهایی"]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," به جای وارد کردن تمامی ابزارهای زنیث، می‌توانید تنها ماژول‌ها و کامپوننت‌های مورد نیاز خود را ایمپورت کنید تا باندلر کدهای استفاده‌نشده را حذف کند. "]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","treeShakeSnippet"]],[],[],[]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"ایمپورت انتخابی کامپوننت‌ها حجم باندل سرور و کلاینت را به حداقل می‌رساند و زمان بوت SSR را کاهش می‌دهد.","edgeNote":"در ساختار ES Modules، فقط فایل‌هایی که در برنامه ارجاع داده شوند در خروجی نهایی esbuild/Vite باقی می‌مانند."},[],[],[],[]]]]]]];
TreeShaking.__zenStyles = [];
