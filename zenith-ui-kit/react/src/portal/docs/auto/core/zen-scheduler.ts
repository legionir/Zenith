// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/core/zen-scheduler.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
import { zenScheduler } from "@portal-docs/zen-shim";
export class ZenSchedulerDoc {
    constructor() {
        this.batchLog = signal('در انتظار زمان‌بندی...');
        this.apiRows = [
            { name: 'zenScheduler.read(task)', kind: 'Method', type: 'void', defaultValue: '—', description: 'افزودن وظیفه خواندن اندازه‌های DOM به صف فاز اول' },
            { name: 'zenScheduler.write(task)', kind: 'Method', type: 'void', defaultValue: '—', description: 'افزودن وظیفه اعمال تغییرات DOM به صف فاز دوم' },
        ];
        this.snippet = `import { zenScheduler } from '@zenith/core/zen-scheduler';

zenScheduler.read(() => {
  const width = element.offsetWidth;
  zenScheduler.write(() => {
    element.style.width = width * 2 + 'px';
  });
});`;
    }
    runBatch() {
        const order = [];
        zenScheduler.read(() => {
            order.push('read');
            zenScheduler.write(() => {
                order.push('write');
                this.batchLog.set(`executed: ${order.join(' -> ')}`);
            });
        });
    }
}

ZenSchedulerDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-6"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","ZenScheduler — زمان‌بند به‌روزرسانی DOM"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","ابزاری قدرتمند برای دسته‌بندی تغییرات DOM و جلوگیری از Layout Thrashing"]]]]],["e","div",{"class":"p-4 rounded-xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] flex flex-wrap items-center justify-between gap-3"},[],[],[],[["e","button",{"type":"button","class":"px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium cursor-pointer"},[],[["click","runBatch()"]],[],[["t"," اجرای دسته‌ای Read → Write "]]],["e","span",{"class":"text-xs font-mono text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["b",["","batchLog()",""]]]]]],["e","zen-doc-api-table",{"title":"جدول API کلاس ZenScheduler"},[[0,"rows","apiRows"]],[],[],[]],["e","div",{"class":"space-y-3"},[],[],[],[["e","h3",{"class":"text-lg font-medium text-slate-900 dark:text-slate-200"},[],[],[],[["t","نمونه کد عملیاتی"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","snippet"]],[],[],[]]]],["e","zen-doc-notes",{"ssrNote":"در نبود requestAnimationFrame در Node/SSR از fallback ایمن setTimeout/صف‌بندی بدون خطا استفاده می‌شود.","edgeNote":"تمامی وظایف read پیش از وظایف write در فریم بعد اجرا می‌شوند تا محاسبه چیدمان (reflow) به حداقل برسد."},[],[],[],[]]]]];
ZenSchedulerDoc.__zenStyles = [];
