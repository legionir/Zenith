// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/core/zen-di.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
import { zenDI } from "@portal-docs/zen-shim";
export class ZenDIDoc {
    constructor() {
        this.resolvedValue = signal('آماده برای تست');
        this.apiRows = [
            { name: 'zenDI.provide(token, instance)', kind: 'Method', type: 'void', defaultValue: '—', description: 'ثبت یک نمونه یا سرویس تحت توکن رشته‌ای یا سمبل' },
            { name: 'zenDI.resolve<T>(token)', kind: 'Method', type: 'T', defaultValue: '—', description: 'دریافت نمونه ثبت‌شده با استنتاج نوع ژنریک' },
            { name: 'zenDI.has(token)', kind: 'Method', type: 'boolean', defaultValue: 'false', description: 'بررسی وجود توکن در کانتینر پیش از resolve' },
        ];
        this.snippet = `import { zenDI } from '@zenith/core/zen-di';

class Logger {
  log(msg: string): void {
    console.log(msg);
  }
}

zenDI.provide('LOGGER', new Logger());
const logger = zenDI.resolve<Logger>('LOGGER');
logger.log('Hello Zenith DI!');`;
    }
    testDI() {
        zenDI.provide('DEMO_SERVICE', { status: 'ready', ts: Date.now() });
        const item = zenDI.resolve('DEMO_SERVICE');
        this.resolvedValue.set(`resolved: ${item.status} @ ${item.ts}`);
    }
}

ZenDIDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-6"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","ZenDI — تزریق وابستگی"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","یک سیستم Dependency Injection مینیمال و مستقل برای هسته زنیث"]]]]],["e","div",{"class":"p-4 rounded-xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] flex flex-wrap items-center justify-between gap-3"},[],[],[],[["e","button",{"type":"button","class":"px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium cursor-pointer"},[],[["click","testDI()"]],[],[["t"," آزمایش ثبت و بازیابی سرویس "]]],["e","span",{"class":"text-xs font-mono text-emerald-600 dark:text-emerald-400","dir":"ltr"},[],[],[],[["b",["","resolvedValue()",""]]]]]],["e","zen-doc-api-table",{"title":"جدول API کانتینر ZenDI"},[[0,"rows","apiRows"]],[],[],[]],["e","div",{"class":"space-y-3"},[],[],[],[["e","h3",{"class":"text-lg font-medium text-slate-900 dark:text-slate-200"},[],[],[],[["t","نمونه کد عملیاتی"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","snippet"]],[],[],[]]]],["e","zen-doc-notes",{"ssrNote":"توجه در SSR: کانتینر Singleton است؛ برای داده‌های اختصاصی هر درخواست در سرور از Injector اختصاصی انگولار استفاده کنید.","edgeNote":"واکشی سرویس ثبت‌نشده خطای توصیفی صادر می‌کند؛ از has(token) برای بررسی ایمن پیش از resolve استفاده نمایید."},[],[],[],[]]]]];
ZenDIDoc.__zenStyles = [];
