// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/layout/zen-grid.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenGridDoc {
    constructor() {
        this.splitMode = signal(false);
        this.htmlExample = `<zen-grid container="true">
  <zen-row gap="1rem" align="center" justify="space-between">
    <zen-col span="8">محتوای اصلی</zen-col>
    <zen-col span="4">نوار کناری</zen-col>
  </zen-row>
</zen-grid>`;
        this.apiRows = [
            { name: 'container (zen-grid)', kind: 'Attribute', type: 'boolean attribute', defaultValue: 'false', description: 'محدودسازی عرض حداکثر و وسط‌چین کردن گرید.' },
            { name: 'gap (zen-row)', kind: 'Attribute', type: 'CSS length', defaultValue: "'1rem'", description: 'فاصله افقی و عمودی بین ستون‌ها.' },
            { name: 'align (zen-row)', kind: 'Attribute', type: 'CSS align-items', defaultValue: "'stretch'", description: 'ترازبندی عمودی فرزندان درون ردیف.' },
            { name: 'justify (zen-row)', kind: 'Attribute', type: 'CSS justify-content', defaultValue: "'flex-start'", description: 'ترازبندی افقی ستون‌ها درون ردیف.' },
            { name: 'span (zen-col)', kind: 'Attribute', type: 'number (1-12)', defaultValue: "'12'", description: 'تعداد ستون‌های اشغال‌شده از مجموع ۱۲ ستون.' },
        ];
    }
}

ZenGridDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-grid / zen-row / zen-col"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","سیستم گرید ۱۲ ستونه پاسخگو بر پایه Flexbox"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," سه کامپوننت "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","<zen-grid>"]]],["t","، "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","<zen-row>"]]],["t"," و "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","<zen-col>"]]],["t"," ساختار چیدمان ستونی منعطف را با کنترل شکاف و ترازبندی فراهم می‌کنند. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","div",{"class":"flex flex-wrap items-center justify-between gap-2"},[],[],[],[["e","h2",{"class":"text-base font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","پیش‌نمایش ستون‌بندی"]]],["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg text-xs bg-indigo-600 hover:bg-indigo-700 text-white"},[],[["click","splitMode.set((!splitMode()))"]],[],[["b",[" نسبت ستون‌ها: ","(splitMode() ? \"6 / 6\" : \"8 / 4\")"," "]]]]]],["e","zen-grid",{"container":"true"},[],[],[],[["e","zen-row",{"gap":"0.75rem"},[],[],[],[["e","zen-col",null,[[1,"span","(splitMode() ? \"6\" : \"8\")"]],[],[],[["e","div",{"class":"rounded-lg border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50 dark:bg-indigo-950/30 p-3 text-center text-xs font-medium text-indigo-800 dark:text-indigo-200"},[],[],[],[["b",[" ستون اول (span=","(splitMode() ? 6 : 8)",") "]]]]]],["e","zen-col",null,[[1,"span","(splitMode() ? \"6\" : \"4\")"]],[],[],[["e","div",{"class":"rounded-lg border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181B] p-3 text-center text-xs font-medium text-slate-700 dark:text-slate-300"},[],[],[],[["b",[" ستون دوم (span=","(splitMode() ? 6 : 4)",") "]]]]]]]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال استفاده"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"کامپوننت‌های گرید بر پایه استایل‌های Flexbox استاندارد کار کرده و در SSR بدون پرش چیدمان رندر می‌شوند.","a11yNote":"ترتیب دیداری ستون‌ها باید منطبق بر ترتیب منطقی DOM برای پیمایش صفحه‌خوان و Tab باقی بماند.","edgeNote":"در عرض‌های موبایل برای جلوگیری از فشردگی متن، ترکیب span با کلاس‌های واکنش‌گرا توصیه می‌شود."},[],[],[],[]]]]];
ZenGridDoc.__zenStyles = [];
