// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/core/zen-lifecycle.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenLifecycleDoc {
    constructor() {
        this.lifecycleSnippet = `import { ZenLifecycle } from '@zenith/index';

const lifecycle = new ZenLifecycle();

lifecycle.onMount(() => {
  const timer = setInterval(() => console.log('tick'), 1000);
  return () => clearInterval(timer);
});

lifecycle.mount();
// در زمان خروج:
lifecycle.destroy();`;
        this.apiRows = [
            { name: 'onMount(callback)', kind: 'Method', type: 'void', defaultValue: '-', description: 'ثبت هوک اتصال و دریافت تابع اختیاری cleanup به عنوان خروجی' },
            { name: 'onDestroy(cleanup)', kind: 'Method', type: 'void', defaultValue: '-', description: 'ثبت مستقیم تابع پاکسازی برای اجرا هنگام نابودی چرخه حیات' },
            { name: 'mount()', kind: 'Method', type: 'void', defaultValue: '-', description: 'اجرای هوک‌های ثبت‌شده و جمع‌آوری توابع cleanup' },
            { name: 'destroy()', kind: 'Method', type: 'void', defaultValue: '-', description: 'اجرای تمام توابع پاکسازی و آزادسازی کامل منابع' }
        ];
    }
}
export default ZenLifecycleDoc;

ZenLifecycleDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","ZenLifecycle — چرخه حیات"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","یکپارچه‌سازی و مدیریت چرخه حیات و جلوگیری از نشت حافظه"]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," کلاس "],["e","code",{"class":"font-mono text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["t","ZenLifecycle"]]],["t"," راهکاری مستقل برای ثبت توابع Mount و پاکسازی خودکار تایمرها، رویدادها و اشتراک‌ها هنگام Unmount فراهم می‌کند. "]]],["e","h3",{"class":"text-lg font-medium text-slate-900 dark:text-slate-200 mt-6 mb-3"},[],[],[],[["t","نمونه کد عملیاتی"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","lifecycleSnippet"]],[],[],[]],["e","div",{"class":"bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 rounded-xl p-4 text-sm text-indigo-800 dark:text-indigo-300 mt-6"},[],[],[],[["e","strong",{"class":"font-medium text-indigo-900 dark:text-indigo-200"},[],[],[],[["t","الگوی پیاده‌سازی:"]]],["t"," با بازگرداندن تابع Cleanup از "],["e","code",{"dir":"ltr"},[],[],[],[["t","onMount"]]],["t"," یا ثبت آن در "],["e","code",{"dir":"ltr"},[],[],[],[["t","onDestroy"]]],["t","، هیچ شنونده‌ای پس از حذف المان در حافظه باقی نمی‌ماند. "]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"کلاس ZenLifecycle فاقد وابستگی مستقیم به DOM است و در SSR بدون خطا نمونه‌سازی و پاکسازی می‌شود.","edgeNote":"فراخوانی مجدد destroy() امن (Idempotent) است و تمام پاکسازی‌های ثبت‌شده را فقط یک بار اجرا می‌کند."},[],[],[],[]]]]]]];
ZenLifecycleDoc.__zenStyles = [];
