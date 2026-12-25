// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/layout/zen-stack.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenStackDoc {
    constructor() {
        this.direction = signal('row');
        this.htmlExample = `<zen-stack direction="column" gap="1.5rem" align="center" justify="space-between">
  <div>آیتم ۱</div>
  <div>آیتم ۲</div>
</zen-stack>`;
        this.apiRows = [
            { name: 'direction', kind: 'Attribute', type: "'column' | 'row' | 'column-reverse' | 'row-reverse'", defaultValue: "'column'", description: 'جهت چیدمان فرزندان.' },
            { name: 'gap', kind: 'Attribute', type: 'CSS length', defaultValue: "'1rem'", description: 'فاصله یکنواخت بین آیتم‌های درون استک.' },
            { name: 'align', kind: 'Attribute', type: 'CSS align-items', defaultValue: "'stretch'", description: 'ترازبندی فرزندان در محور عمود بر محور اصلی.' },
            { name: 'justify', kind: 'Attribute', type: 'CSS justify-content', defaultValue: "'flex-start'", description: 'نحوه توزیع فضا در محور اصلی.' },
        ];
    }
}

ZenStackDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-stack"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","چیدمان عمودی یا افقی فرزندان با کنترل فاصله و ترازبندی"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," کامپوننت "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","<zen-stack>"]]],["t"," چیدمان انعطاف‌پذیر ("],["e","code",{"class":"font-mono","dir":"ltr"},[],[],[],[["t","column"]]],["t"," یا "],["e","code",{"class":"font-mono","dir":"ltr"},[],[],[],[["t","row"]]],["t",") را با صفات ساده فراهم می‌کند. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","div",{"class":"flex flex-wrap items-center justify-between gap-2"},[],[],[],[["e","h2",{"class":"text-base font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","پیش‌نمایش جهت چیدمان"]]],["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg text-xs bg-indigo-600 hover:bg-indigo-700 text-white"},[],[["click","direction.set(((direction() === \"column\") ? \"row\" : \"column\"))"]],[],[["b",[" direction: ","direction()"," "]]]]]],["e","zen-stack",{"gap":"0.75rem","align":"stretch","class":"flex"},[[1,"direction","direction()"]],[],[],[["e","div",{"class":"px-4 py-2 rounded-lg border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181B] text-xs text-slate-700 dark:text-slate-300"},[],[],[],[["t","آیتم اول"]]],["e","div",{"class":"px-4 py-2 rounded-lg border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181B] text-xs text-slate-700 dark:text-slate-300"},[],[],[],[["t","آیتم دوم"]]],["e","div",{"class":"px-4 py-2 rounded-lg border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181B] text-xs text-slate-700 dark:text-slate-300"},[],[],[],[["t","آیتم سوم"]]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال استفاده"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"خواص Flexbox بدون نیاز به محاسبه اندازه پنجره اعمال می‌شوند و در رندر سمت سرور ثبات دارند.","a11yNote":"از تغییر جهت بصری row-reverse برای معکوس‌سازی ترتیب منطقی فرم‌ها خودداری کنید.","edgeNote":"برای جلوگیری از بیرون‌زدگی افقی در موبایل (375px)، برای ردیف‌های شلوغ کلاس flex-wrap اضافه کنید."},[],[],[],[]]]]];
ZenStackDoc.__zenStyles = [];
