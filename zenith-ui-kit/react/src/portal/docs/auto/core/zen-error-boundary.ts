// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/core/zen-error-boundary.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
import { zenErrorBoundary } from "@portal-docs/zen-shim";
export class ZenErrorBoundaryDoc {
    constructor() {
        this.safeOutput = signal('آماده برای آزمایش');
        this.apiRows = [
            { name: 'zenErrorBoundary.catch(cb)', kind: 'Method', type: '() => void', defaultValue: '—', description: 'ثبت هندلر سراسری برای خطاهای ثبت‌شده و بازگرداندن unsubscribe' },
            { name: 'zenErrorBoundary.executeSafely(fn, fallback)', kind: 'Method', type: 'T', defaultValue: 'fallback', description: 'اجرای تابع در بلوک ایمن و بازگرداندن مقدار جایگزین هنگام بروز خطا' },
        ];
        this.snippet = `import { zenErrorBoundary } from '@zenith/core/zen-error-boundary';

const unsubscribe = zenErrorBoundary.catch((error) => {
  console.error('[Zenith Error]:', error.message);
});

const safeResult = zenErrorBoundary.executeSafely(() => {
  throw new Error('Something went wrong!');
}, 'Default Value');`;
    }
    runSafeTest() {
        const result = zenErrorBoundary.executeSafely(() => {
            throw new Error('Simulated runtime fault');
        }, 'Fallback Value Restored');
        this.safeOutput.set(result ?? 'Fallback Value Restored');
    }
}

ZenErrorBoundaryDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-6"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","ZenErrorBoundary — محدودکننده خطا"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","گرفتن خطاهای ناخواسته و اجرای کدها به صورت کاملاً ایمن"]]]]],["e","div",{"class":"p-4 rounded-xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] flex flex-wrap items-center justify-between gap-3"},[],[],[],[["e","button",{"type":"button","class":"px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium cursor-pointer"},[],[["click","runSafeTest()"]],[],[["t"," شبیه‌سازی خطای کنترل‌شده "]]],["e","span",{"class":"text-xs font-mono text-emerald-600 dark:text-emerald-400","dir":"ltr"},[],[],[],[["b",["","safeOutput()",""]]]]]],["e","zen-doc-api-table",{"title":"جدول API کلاس ZenErrorBoundary"},[[0,"rows","apiRows"]],[],[],[]],["e","div",{"class":"space-y-3"},[],[],[],[["e","h3",{"class":"text-lg font-medium text-slate-900 dark:text-slate-200"},[],[],[],[["t","نمونه کد عملیاتی"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","snippet"]],[],[],[]]]],["e","zen-doc-notes",{"ssrNote":"متد executeSafely در هر دو محیط Node SSR و مرورگر قابل اجراست و شنونده‌های window در SSR نادیده گرفته می‌شوند.","edgeNote":"هنگام استفاده از کامپوننت <zen-error-boundary> خطای رخ‌داده با escapeHtml رندر شده و دکمه تلاش مجدد رویداد zen-retry را ارسال می‌کند."},[],[],[],[]]]]];
ZenErrorBoundaryDoc.__zenStyles = [];
