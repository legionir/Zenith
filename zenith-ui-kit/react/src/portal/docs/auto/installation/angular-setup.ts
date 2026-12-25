// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/installation/angular-setup.ts by react/scripts/generate-docs.mjs — do not edit.
export class AngularSetup {
    constructor() {
        this.setupSnippet = `import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { registerZenithElements } from '@zenith/index';

registerZenithElements();

@Component({
  selector: 'app-root',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: '<zen-button variant="primary">ذخیره</zen-button>'
})
export class AppComponent {}`;
        this.apiRows = [
            { name: 'CUSTOM_ELEMENTS_SCHEMA', kind: 'API', type: 'SchemaMetadata', defaultValue: '-', description: 'اجازه استفاده از تگ‌های Custom Element در قالب Angular' },
            { name: 'registerZenithElements()', kind: 'Method', type: 'void', defaultValue: '-', description: 'ثبت کامل تگ‌های زنیث در customElements.define مرورگر' },
            { name: 'Zen.config(options)', kind: 'Method', type: 'void', defaultValue: '-', description: 'پیکربندی تم، جهت RTL و تنظیمات سراسری کیت' }
        ];
    }
}
export default AngularSetup;

AngularSetup.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","راه‌اندازی در Angular"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","نحوه پیوند و ثبت کامپوننت‌های زنیث در فریم‌ورک Angular"]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," از آنجا که کامپوننت‌های زنیث بر پایه استاندارد Web Components ساخته شده‌اند، افزودن "],["e","code",{"class":"px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 font-mono text-xs","dir":"ltr"},[],[],[],[["t","CUSTOM_ELEMENTS_SCHEMA"]]],["t"," در کامپوننت‌های میزبان به Angular اجازه می‌دهد تگ‌های سفارشی "],["e","code",{"class":"px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 font-mono text-xs","dir":"ltr"},[],[],[],[["t","<zen-*>"]]],["t"," را بدون خطای کامپایل بپذیرد. "]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","setupSnippet"]],[],[],[]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"فراخوانی registerZenithElements را با محافظ محیط مرورگر یا در app.config.ts انجام دهید تا رندر سمت سرور با خطا مواجه نشود.","edgeNote":"برای بایندینگ ویژگی‌های غیررشته‌ای (آرایه‌ها و آبجکت‌ها) در Angular از [prop] و برای رویدادهای سفارشی از (event) استفاده کنید."},[],[],[],[]]]]]]];
AngularSetup.__zenStyles = [];
