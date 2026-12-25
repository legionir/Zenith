// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/core-directives/zen-memo.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenMemoDoc {
    constructor() {
        this.htmlSnippet = `<section zen-memo>
  <h2>عنوان ثابت</h2>
  <p>محتوای ایستا بدون تغییر واکنشی.</p>
</section>`;
        this.tsSnippet = `import { ZenMemo } from '@zenith/index';

ZenMemo.apply(document.body);`;
        this.apiRows = [
            { name: 'zen-memo', kind: 'Attribute', type: 'boolean', defaultValue: 'false', description: 'نشانه‌گذاری زیردرخت DOM به عنوان ایستا برای پرش از به‌روزرسانی‌های مکرر' },
            { name: 'ZenMemo.apply(root)', kind: 'Method', type: 'void', defaultValue: '-', description: 'اعمال نشانه‌گذاری روی المان‌های دارای zen-memo در زیرمجموعه root' }
        ];
    }
}
export default ZenMemoDoc;

ZenMemoDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-memo"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","بهینه‌سازی درخت رندر و ایزوله‌سازی بخش‌های ایستا از پردازش مجدد"]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," با قرار دادن صفت "],["e","code",{"class":"font-mono text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["t","zen-memo"]]],["t"," روی شاخه‌های ثابت DOM، از بررسی و بایندینگ تکراری آن‌ها در چرخه‌های به‌روزرسانی جلوگیری می‌شود. "]]],["e","h3",{"class":"text-lg font-medium text-slate-900 dark:text-slate-200 mt-6 mb-3"},[],[],[],[["t","مثال کاربردی"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlSnippet"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsSnippet"]],[],[],[]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"فریز کردن شاخه‌های ایستا با SSR تداخلی ندارد و المان‌ها مستقیماً از HTML سرور حفظ می‌شوند.","edgeNote":"برای بخش‌هایی که به تغییر اتم‌ها نیاز دارند از zen-memo استفاده نکنید."},[],[],[],[]]]]]]];
ZenMemoDoc.__zenStyles = [];
