// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/interactive/zen-ripple.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenRippleDoc {
    constructor() {
        this.clicks = signal(0);
        this.htmlExample = `<button zen-ripple class="px-4 py-2 rounded bg-indigo-600 text-white">
  کلیک کنید
</button>

<script type="module">
  import { ZenRipple } from '@zenith/ui-elements/directives/zen-ripple';
  ZenRipple.apply(document.body);
</script>`;
        this.apiRows = [
            { name: 'zen-ripple', kind: 'Attribute', type: 'boolean attribute', defaultValue: "''", description: 'افزودن انیمیشن موجی ۵۰۰ms روی mousedown از مختصات کلیک.' },
            { name: 'ZenRipple.apply(root)', kind: 'Method', type: '(root: HTMLElement) => void', defaultValue: '-', description: 'اتصال دایرکتیو به تمام دکمه‌ها و المان‌های [zen-ripple].' },
        ];
    }
}

ZenRippleDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-ripple"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","افکت موجی بازخورد کلیک با Web Animations API"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," دایرکتیو "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","zen-ripple"]]],["t"," روی رویداد "],["e","code",{"class":"font-mono","dir":"ltr"},[],[],[],[["t","mousedown"]]],["t"," دایره موجی در نقطه کلیک تولید کرده و پس از ۵۰۰ میلی‌ثانیه از DOM حذف می‌کند. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","h2",{"class":"text-base font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","پیش‌نمایش تعاملی"]]],["e","div",{"class":"flex flex-wrap items-center gap-3"},[],[],[],[["e","button",{"type":"button","class":"relative overflow-hidden px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium active:scale-[0.98] transition-all"},[],[["click","clicks.set((clicks() + 1))"]],[],[["b",[" دکمه تعاملی (کلیک: ","clicks()",") "]]]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال کاربردی"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"شنونده mousedown و انیمیشن Web Animations API تنها در مرورگر اجرا می‌شوند.","a11yNote":"موج تزئینی با pointer-events: none ایجاد می‌شود و بر رویدادهای کلیک و فوکوس کیبورد تاثیری نمی‌گذارد.","edgeNote":"روی المان میزبان به‌صورت خودکار overflow: hidden و در صورت نیاز position: relative تنظیم می‌شود."},[],[],[],[]]]]];
ZenRippleDoc.__zenStyles = [];
