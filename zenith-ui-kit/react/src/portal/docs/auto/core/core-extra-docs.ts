// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/core/core-extra-docs.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
import { createZenContext, zenMemo } from "@portal-docs/zen-shim";
export class ZenContextDoc {
    constructor() {
        this.roleCtx = createZenContext('guest');
        this.role = signal(this.roleCtx.defaultValue);
        this.roles = ['guest', 'editor', 'admin'];
        this.index = 0;
        this.apiRows = [
            { name: 'createZenContext(defaultVal, id?)', kind: 'Method', type: 'ZenContext<T>', defaultValue: '—', description: 'ساخت یک توکن کانتکست تایپ‌شده با مقدار پیش‌فرض' },
            { name: 'context.provide(el, value)', kind: 'Method', type: '{ update, dispose }', defaultValue: '—', description: 'تزریق مقدار کانتکست روی المان میزبان' },
            { name: 'context.consume(el)', kind: 'Method', type: 'T', defaultValue: 'defaultValue', description: 'یافتن نزدیک‌ترین ارائه‌دهنده در نیاکان یا بازگشت پیش‌فرض' },
        ];
        this.snippet = `import { createZenContext } from '@zenith/core';

export const ThemeContext = createZenContext<'light' | 'dark'>('dark');
const handle = ThemeContext.provide(hostEl, 'light');
const current = ThemeContext.consume(childEl);
handle.update('dark');
handle.dispose();`;
    }
    cycleRole() {
        this.index = (this.index + 1) % this.roles.length;
        this.role.set(this.roles[this.index]);
    }
}
export class ZenHydrationDoc {
    constructor() {
        this.selectedStrategy = signal('visible');
        this.apiRows = [
            { name: 'zenHydrate(el, options)', kind: 'Method', type: '() => void', defaultValue: '—', description: 'اجرای هیدراسیون بر اساس استراتژی و بازگرداندن تابع cleanup' },
            { name: 'strategy', kind: 'Property', type: "'immediate' | 'visible' | 'idle' | 'interaction'", defaultValue: "'visible'", description: 'سیاست زمان‌بندی اجرای hydrate' },
        ];
        this.snippet = `import { zenHydrate } from '@zenith/core';

zenHydrate(widgetEl, {
  strategy: 'visible',
  hydrate: () => import('./heavy-widget').then(m => m.mount(widgetEl))
});`;
    }
}
export class ZenMemoCoreDoc {
    constructor() {
        this.calls = signal(0);
        this.lastResult = signal(0);
        this.square = zenMemo((n) => {
            this.calls.update((c) => c + 1);
            return n * n;
        }, { maxSize: 16, ttlMs: 30_000 });
        this.apiRows = [
            { name: 'zenMemo(fn, options?)', kind: 'Method', type: 'MemoizedFn', defaultValue: '—', description: 'تابع حافظه‌دار با پشتیبانی از maxSize و ttlMs' },
            { name: 'maxSize', kind: 'Property', type: 'number', defaultValue: '100', description: 'حداکثر ورودی‌های کش پیش از حذف LRU' },
            { name: 'ttlMs', kind: 'Property', type: 'number', defaultValue: 'Infinity', description: 'عمر معتبر هر رکورد کش به میلی‌ثانیه' },
        ];
        this.snippet = `import { zenMemo } from '@zenith/core';

const expensive = zenMemo((x: number) => x * x, { maxSize: 64, ttlMs: 10_000 });
expensive(12); // computed
expensive(12); // cached`;
    }
    compute(n) {
        this.lastResult.set(this.square(n));
    }
}

ZenContextDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","ZenContext — انتقال داده بدون Prop Drilling"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","ارسال واکنش‌پذیر تنظیمات و داده‌ها به عمق درخت کامپوننت‌ها با پشتیبانی از مقدار پیش‌فرض امن برای SSR."]]]]],["e","div",{"class":"flex items-center gap-3"},[],[],[],[["e","button",{"type":"button","class":"px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium cursor-pointer"},[],[["click","cycleRole()"]],[],[["t"," تغییر مقدار کانتکست "]]],["e","span",{"class":"text-sm text-slate-700 dark:text-slate-300"},[],[],[],[["t","نقش فعلی: "],["e","strong",{"class":"font-mono text-indigo-600 dark:text-indigo-400"},[],[],[],[["b",["","role()",""]]]]]]]],["e","zen-doc-api-table",{"title":"جدول API ماژول ZenContext"},[[0,"rows","apiRows"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","snippet"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"در SSR مقدار defaultValue بدون خطای DOM برگردانده می‌شود و provide/consume در درخت DOM مرورگر فعال است.","a11yNote":"تغییر مقدار کانتکست به‌صورت واکنشی مشترکان را به‌روزرسانی می‌کند و کنترل‌های تست دارای focus استاندارد هستند.","edgeNote":"برای جلوگیری از نگهداری مرجع گره‌های حذف‌شده، متد dispose() را در زمان پاکسازی فراخوانی کنید."},[],[],[],[]]]]];
ZenContextDoc.__zenStyles = [];
ZenHydrationDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","ZenHydration — هیدراسیون تدریجی"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","راه‌اندازی هوشمند اجزا در زمان مناسب: فوری، هنگام دیده‌شدن، در زمان بیکاری یا پس از اولین تعامل کاربر."]]]]],["e","div",{"class":"flex flex-wrap items-center gap-3 p-4 rounded-xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214]"},[],[],[],[["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs cursor-pointer"},[],[["click","selectedStrategy.set(\"visible\")"]],[],[["t"," شبیه‌سازی Visible "]]],["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg bg-slate-700 text-white text-xs cursor-pointer"},[],[["click","selectedStrategy.set(\"idle\")"]],[],[["t"," شبیه‌سازی Idle "]]],["e","span",{"class":"text-xs font-mono text-emerald-600 dark:text-emerald-400","dir":"ltr"},[],[],[],[["b",["strategy: ","selectedStrategy()",""]]]]]],["e","zen-doc-api-table",{"title":"جدول API ماژول ZenHydration"},[[0,"rows","apiRows"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","snippet"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"zenHydrate در SSR بدون خطای IntersectionObserver یا requestIdleCallback خارج شده و منتظر کلاینت می‌ماند.","edgeNote":"تابع لغو بازگشتی، Observer و Listenerهای تعاملی ثبت‌شده را به صورت خودکار آزاد می‌کند."},[],[],[],[]]]]];
ZenHydrationDoc.__zenStyles = [];
ZenMemoCoreDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","ZenMemo (Core) — حافظه پنهان LRU و TTL"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","ذخیره‌سازی هوشمند نتایج توابع محاسباتی با محدودیت ظرفیت LRU و انقضای زمانی."]]]]],["e","div",{"class":"flex flex-wrap items-center gap-3"},[],[],[],[["e","button",{"type":"button","class":"px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium cursor-pointer"},[],[["click","compute(12)"]],[],[["t"," محاسبه برای ۱۲ "]]],["e","button",{"type":"button","class":"px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-sm font-medium cursor-pointer"},[],[["click","compute(25)"]],[],[["t"," محاسبه برای ۲۵ "]]],["e","span",{"class":"text-sm font-mono text-slate-700 dark:text-slate-300","dir":"ltr"},[],[],[],[["b",["result: ","lastResult()"," | misses: ","calls()",""]]]]]],["e","zen-doc-api-table",{"title":"جدول API تابع zenMemo"},[[0,"rows","apiRows"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","snippet"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"zenMemo یک الگوریتم خالص Map/LRU است و بدون هیچ وابستگی مرورگر روی سرور و کلاینت یکسان عمل می‌کند.","edgeNote":"هنگام رسیدن به سقف maxSize، قدیمی‌ترین کلید بر اساس ترتیب استفاده از کش حذف می‌شود."},[],[],[],[]]]]];
ZenMemoCoreDoc.__zenStyles = [];
