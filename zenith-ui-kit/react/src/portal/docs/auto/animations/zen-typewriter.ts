// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/animations/zen-typewriter.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenTypewriterDoc {
    constructor() {
        this.shownText = signal('Welcome to Zenith UI Kit');
        this.htmlExample = `<div zen-typewriter="Welcome to Zenith" data-zen-speed="50"></div>

<script type="module">
  import { ZenTypewriter } from '@zenith/ui-elements/directives/zen-typewriter';
  ZenTypewriter.apply(document.body);
</script>`;
        this.apiRows = [
            { name: 'zen-typewriter', kind: 'Attribute', type: 'string', defaultValue: "''", description: 'متن نهایی که کاراکتر به کاراکتر نمایش داده می‌شود.' },
            { name: 'data-zen-speed', kind: 'Attribute', type: 'string (ms)', defaultValue: "'50'", description: 'فاصله زمانی بین چاپ هر کاراکتر بر حسب میلی‌ثانیه.' },
            { name: 'ZenTypewriter.apply(root)', kind: 'Method', type: '(root: HTMLElement) => void', defaultValue: '-', description: 'اتصال IntersectionObserver به المان‌های تایپ شونده درون root.' },
        ];
    }
    restart() {
        const full = 'Welcome to Zenith UI Kit';
        this.shownText.set('');
        if (typeof window !== 'undefined') {
            window.setTimeout(() => this.shownText.set(full), 150);
        }
        else {
            this.shownText.set(full);
        }
    }
}

ZenTypewriterDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-typewriter"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","نمایش متنی با افکت تایپ ماشین‌تحریر هنگام ورود به صفحه"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," دایرکتیو "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","zen-typewriter"]]],["t"," متن تعیین‌شده را کاراکتر به کاراکتر با سرعت قابل تنظیم نمایش می‌دهد. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","div",{"class":"flex flex-wrap items-center justify-between gap-2"},[],[],[],[["e","h2",{"class":"text-base font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","پیش‌نمایش"]]],["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-700 text-white"},[],[["click","restart()"]],[],[["t","تکرار افکت"]]]]],["e","div",{"class":"rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181B] p-4 font-mono text-sm text-slate-900 dark:text-slate-100 min-h-12","dir":"ltr"},[],[],[],[["b",[" ","shownText()"," "]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال استفاده"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"با بررسی پشتیبانی IntersectionObserver تنها در مرورگر تایپ تدریجی را اجرا می‌کند.","a11yNote":"برای متون طولانی بهتر است متن کامل را در aria-label نگه دارید تا خوانش صفحه‌خوان قطعه‌قطعه نشود.","edgeNote":"اتریبیوت zen-typewriter پس از شروع تایپ حذف می‌شود تا از اجرای تکراری در اسکرول جلوگیری شود."},[],[],[],[]]]]];
ZenTypewriterDoc.__zenStyles = [];
