// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/animations/zen-appear.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenAppearDoc {
    constructor() {
        this.visible = signal(true);
        this.htmlExample = `<div zen-appear="zen-fade-in" data-zen-delay="200">
  محتوای انیمیشن دار
</div>

<script type="module">
  import { ZenAppear } from '@zenith/ui-elements/directives/zen-appear';
  ZenAppear.apply(document.body);
</script>`;
        this.apiRows = [
            { name: 'zen-appear', kind: 'Attribute', type: 'string', defaultValue: "'zen-fade-in'", description: 'نام کلاس CSS که هنگام ورود المان به viewport به آن اضافه می‌شود.' },
            { name: 'data-zen-delay', kind: 'Attribute', type: 'string (ms)', defaultValue: 'undefined', description: 'تاخیر شروع انیمیشن بر حسب میلی‌ثانیه روی animationDelay.' },
            { name: 'ZenAppear.apply(root)', kind: 'Method', type: '(root: HTMLElement) => void', defaultValue: '-', description: 'اتصال IntersectionObserver به تمام المان‌های دارای zen-appear درون root.' },
        ];
    }
    replay() {
        this.visible.set(false);
        if (typeof window !== 'undefined') {
            window.setTimeout(() => this.visible.set(true), 120);
        }
        else {
            this.visible.set(true);
        }
    }
}

ZenAppearDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-appear"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","نمایش انیمیشنی المان‌ها هنگام ورود به محدوده دید (Scroll Reveal)"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," دایرکتیو "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","zen-appear"]]],["t"," با استفاده از "],["e","code",{"class":"font-mono","dir":"ltr"},[],[],[],[["t","IntersectionObserver"]]],["t"," المان را در ورود به ناحیه دید با کلاس انیمیشنی دلخواه ظاهر می‌کند. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","div",{"class":"flex flex-wrap items-center justify-between gap-2"},[],[],[],[["e","h2",{"class":"text-base font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","پیش‌نمایش تعاملی"]]],["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-700 text-white transition-colors"},[],[["click","replay()"]],[],[["t"," اجرای مجدد انیمیشن "]]]]],["e","div",{"class":"rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181B] p-6 text-center transition-all duration-500"},[[2,"opacity-0","(!visible())"],[2,"translate-y-3","(!visible())"],[2,"opacity-100","visible()"],[2,"translate-y-0","visible()"]],[],[],[["e","p",{"class":"text-sm font-medium text-slate-900 dark:text-slate-100"},[],[],[],[["t","المان با افکت ورود ظاهر شد"]]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","نحوه استفاده"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"در اجرای SSR المان‌ها از IntersectionObserver عبور نمی‌کنند و تنها در مرورگر توسط ZenAppear.apply متصل می‌شوند.","a11yNote":"برای کاربران حساس به حرکت (prefers-reduced-motion)، انیمیشن‌ها باید با مدت کوتاه یا غیرفعال‌سازی CSS همراه باشند.","edgeNote":"المان پس از اولین نمایش از observer خارج (unobserve) می‌شود تا پردازش اضافی در اسکرول ایجاد نشود."},[],[],[],[]]]]];
ZenAppearDoc.__zenStyles = [];
