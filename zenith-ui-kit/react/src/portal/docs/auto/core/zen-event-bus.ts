// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/core/zen-event-bus.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
import { zenEventBus } from "@portal-docs/zen-shim";
export class ZenEventBusDoc {
    constructor() {
        this.lastEvent = signal('در انتظار رویداد...');
        this.unsub = zenEventBus.on('DOC_PING', (payload) => {
            this.lastEvent.set(`DOC_PING: ${JSON.stringify(payload)}`);
        });
        this.apiRows = [
            { name: 'zenEventBus.on(event, listener)', kind: 'Method', type: '() => void', defaultValue: '—', description: 'اشتراک در یک کانال رویداد (یا "*" برای همه رویدادها)' },
            { name: 'zenEventBus.emit(event, payload?)', kind: 'Method', type: 'void', defaultValue: '—', description: 'انتشار همزمان رویداد برای تمامی مشترکان فعال' },
            { name: 'zenEventBus.off(event, listener)', kind: 'Method', type: 'void', defaultValue: '—', description: 'حذف دستی یک شنونده از کانال رویداد' },
        ];
        this.snippet = `import { zenEventBus } from '@zenith/core/zen-event-bus';

const unsubscribe = zenEventBus.on('USER_LOGIN', (userData) => {
  console.log('User logged in!', userData);
});

zenEventBus.emit('USER_LOGIN', { id: 1, name: 'Reza' });
unsubscribe();`;
    }
    emitSample() {
        zenEventBus.emit('DOC_PING', { seq: Math.floor(Math.random() * 100) });
    }
    ngOnDestroy() {
        this.unsub();
    }
}

ZenEventBusDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-6"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","ZenEventBus — اتوبوس رویداد"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","سیستم انتشار/اشتراک (Pub/Sub) سراسری و بی‌نیاز از چارچوب"]]]]],["e","div",{"class":"p-4 rounded-xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] flex flex-wrap items-center justify-between gap-3"},[],[],[],[["e","button",{"type":"button","class":"px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium cursor-pointer"},[],[["click","emitSample()"]],[],[["t"," انتشار رویداد آزمایشی "]]],["e","span",{"class":"text-xs font-mono text-emerald-600 dark:text-emerald-400","dir":"ltr"},[],[],[],[["b",["","lastEvent()",""]]]]]],["e","zen-doc-api-table",{"title":"جدول API کلاس ZenEventBus"},[[0,"rows","apiRows"]],[],[],[]],["e","div",{"class":"space-y-3"},[],[],[],[["e","h3",{"class":"text-lg font-medium text-slate-900 dark:text-slate-200"},[],[],[],[["t","نمونه کد عملیاتی"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","snippet"]],[],[],[]]]],["e","zen-doc-notes",{"ssrNote":"zenEventBus بدون وابستگی به مرورگر عمل می‌کند؛ از آن در SSR فقط در محدوده یک عملیات استفاده کنید.","edgeNote":"برای جلوگیری از نشت حافظه، تابع unsubscribe بازگشتی از متد on() را حتماً در ngOnDestroy فراخوانی کنید."},[],[],[],[]]]]];
ZenEventBusDoc.__zenStyles = [];
