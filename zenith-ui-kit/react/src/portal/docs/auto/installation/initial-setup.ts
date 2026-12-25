// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/installation/initial-setup.ts by react/scripts/generate-docs.mjs — do not edit.
export class InitialSetup {
    constructor() {
        this.cssSnippet = `/* src/styles.css */
@import "@zenith/ui-elements/styles.css";
@import url('https://fonts.googleapis.com/icon?family=Material+Icons');`;
        this.tsSnippet = `import { Zen, registerZenithElements } from '@zenith/index';

Zen.config({ theme: 'dark', rtl: true, locale: 'fa' });
registerZenithElements();`;
        this.apiRows = [
            { name: 'ui-tokens.css', kind: 'CSS Token', type: 'stylesheet', defaultValue: '-', description: 'تعریف متغیرهای پایه رنگ، تایپوگرافی، فاصله و سایه‌ها' },
            { name: 'Zen.config(config)', kind: 'Method', type: 'void', defaultValue: '-', description: 'تنظیم اولیه لوکال، جهت صفحه و تم پیش‌فرض' },
            { name: 'registerZenithElements()', kind: 'Method', type: 'void', defaultValue: '-', description: 'ثبت یکپارچه تمام وب‌کامپوننت‌های زنیث' }
        ];
    }
}
export default InitialSetup;

InitialSetup.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","راه‌اندازی اولیه"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","انجام تنظیمات پایه‌ای برای شروع کار با زنیث"]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," پس از نصب، توکن‌های رنگ و استایل پایه را در فایل استایل سراسری پروژه اضافه کرده و کامپوننت‌های زنیث را در نقطه شروع برنامه ثبت کنید. "]]],["e","zen-code-block",{"language":"css"},[[0,"code","cssSnippet"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsSnippet"]],[],[],[]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"فراخوانی registerZenithElements به طور ایمن وجود customElements را بررسی می‌کند تا در SSR خطایی رخ ندهد.","edgeNote":"اطمینان حاصل کنید که فایل ui-tokens.css پیش از کامپوننت‌های سفارشی لود شده باشد."},[],[],[],[]]]]]]];
InitialSetup.__zenStyles = [];
