// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/animations/zen-count-up.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenCountUpDoc {
    constructor() {
        this.currentCount = signal(1250);
        this.htmlExample = `<span zen-count-up="1500" data-zen-duration="2000">0</span>

<script type="module">
  import { ZenCountUp } from '@zenith/ui-elements/directives/zen-count-up';
  ZenCountUp.apply(document.body);
</script>`;
        this.apiRows = [
            { name: 'zen-count-up', kind: 'Attribute', type: 'string (integer)', defaultValue: "'0'", description: 'عدد مقصد که شمارش باید به آن برسد.' },
            { name: 'data-zen-duration', kind: 'Attribute', type: 'string (ms)', defaultValue: "'2000'", description: 'مدت زمان کامل شدن شمارش به میلی‌ثانیه.' },
            { name: 'ZenCountUp.apply(root)', kind: 'Method', type: '(root: HTMLElement) => void', defaultValue: '-', description: 'راه‌اندازی ناظر نمایش روی تمام المان‌های [zen-count-up] داخل root.' },
        ];
    }
    run(target) {
        this.currentCount.set(target);
    }
}

ZenCountUpDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-count-up"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","انیمیشن شمارش نرم اعداد هنگام ورود به محدوده دید"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," دایرکتیو "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","zen-count-up"]]],["t"," عدد هدف را با منحنی شتاب "],["e","code",{"class":"font-mono","dir":"ltr"},[],[],[],[["t","easeOutQuart"]]],["t"," از صفر تا مقدار نهایی شمارش می‌کند. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","div",{"class":"flex flex-wrap items-center justify-between gap-2"},[],[],[],[["e","h2",{"class":"text-base font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","پیش‌نمایش شمارنده"]]],["e","div",{"class":"flex gap-2"},[],[],[],[["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-700 text-white"},[],[["click","run(1250)"]],[],[["t","شمارش تا 1,250"]]],["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-300 dark:border-[#27272A] text-slate-700 dark:text-slate-200"},[],[["click","run(9840)"]],[],[["t","شمارش تا 9,840"]]]]]]],["e","div",{"class":"rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181B] p-6 text-center"},[],[],[],[["e","span",{"class":"text-3xl font-bold font-mono text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["b",["","currentCount().toLocaleString()",""]]]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال استفاده"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"در رندر اولیه مقدار پایه داخل تگ نمایش داده می‌شود و شمارش با requestAnimationFrame تنها در مرورگر آغاز می‌شود.","a11yNote":"برای اعداد زنده بهتر است از aria-live='off' یا ثبت مقدار نهایی در aria-label استفاده شود تا صفحه‌خوان‌ها در هر فریم قطع نشوند.","edgeNote":"اگر IntersectionObserver پشتیبانی نشود یا عدد نامعتبر باشد، از مقدار fallback صفر استفاده می‌شود."},[],[],[],[]]]]];
ZenCountUpDoc.__zenStyles = [];
