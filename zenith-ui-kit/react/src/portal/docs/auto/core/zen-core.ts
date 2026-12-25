// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/core/zen-core.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenCoreDoc {
    constructor() {
        this.coreSnippet = `import { zenCore, ZenButton } from '@zenith/index';

zenCore.setConfig({
  theme: 'dark',
  rtl: true
});

zenCore.registerElement('zen-button', ZenButton);`;
        this.apiRows = [
            { name: 'zenCore.setConfig(config)', kind: 'Method', type: 'void', defaultValue: '-', description: 'تنظیم تم، جهت RTL و پیکربندی سراسری در ریشه' },
            { name: 'zenCore.getConfig()', kind: 'Method', type: 'ZenConfig', defaultValue: '-', description: 'دریافت پیکربندی فعلی سیستم' },
            { name: 'zenCore.registerElement(tag, ctor)', kind: 'Method', type: 'void', defaultValue: '-', description: 'ثبت امن Custom Element بدون خطای ثبت تکراری' },
            { name: 'ZenCore.getInstance()', kind: 'Method', type: 'ZenCore', defaultValue: '-', description: 'دریافت نمونه یگانه (Singleton) هسته زنیث' }
        ];
    }
}
export default ZenCoreDoc;

ZenCoreDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","ZenCore"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","مرکز فرماندهی، تنظیمات سراسری و ثبت لایف‌سایکل‌های سیستم"]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," کلاس "],["e","code",{"class":"font-mono text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["t","ZenCore"]]],["t"," به صورت Singleton طراحی شده و وظیفه مدیریت پیکربندی عمومی (تم، جهت RTL، لوکال) و ثبت ایمن کاستوم‌المنت‌ها را بر عهده دارد. "]]],["e","h3",{"class":"text-lg font-medium text-slate-900 dark:text-slate-200 mt-6 mb-3"},[],[],[],[["t","نمونه کد عملیاتی"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","coreSnippet"]],[],[],[]],["e","div",{"class":"bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 rounded-xl p-4 text-sm text-indigo-800 dark:text-indigo-300 mt-6"},[],[],[],[["e","strong",{"class":"font-medium text-indigo-900 dark:text-indigo-200"},[],[],[],[["t","نکته معماری:"]]],["t"," لایه هسته بدون وابستگی به فریم‌ورک ساخته شده و در Angular، وب استاندارد و محیط‌های SSR به صورت یکسان رفتار می‌کند. "]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"در محیط Node SSR، متد registerElement وجود customElements را بررسی می‌کند و در صورت نبود آن به صورت امن عبور می‌کند.","edgeNote":"تنظیمات theme و rtl از طریق setConfig مستقیماً روی سند HTML و متغیرهای CSS اعمال می‌شوند."},[],[],[],[]]]]]]];
ZenCoreDoc.__zenStyles = [];
