// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/animations/zen-watermark.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenWatermarkDoc {
    constructor() {
        this.watermarkText = signal('CONFIDENTIAL');
        this.htmlExample = `<div zen-watermark="CONFIDENTIAL" data-zen-color="rgba(239,68,68,0.12)">
  محتوای حساس سازمانی
</div>

<script type="module">
  import { ZenWatermark } from '@zenith/ui-elements/directives/zen-watermark';
  ZenWatermark.apply(document.body);
</script>`;
        this.apiRows = [
            { name: 'zen-watermark', kind: 'Attribute', type: 'string', defaultValue: "'CONFIDENTIAL'", description: 'متن واترمارک نمایش‌داده‌شده در مرکز المان.' },
            { name: 'data-zen-color', kind: 'Attribute', type: 'CSS color', defaultValue: "'rgba(0,0,0,0.1)'", description: 'رنگ و شفافیت متن واترمارک.' },
            { name: 'ZenWatermark.apply(root)', kind: 'Method', type: '(root: HTMLElement) => void', defaultValue: '-', description: 'افزودن لایه واترمارک ایمن با textContent روی المان‌های [zen-watermark].' },
        ];
    }
    onTextChange(event) {
        const input = event.target;
        if (input) {
            this.watermarkText.set(input.value);
        }
    }
}

ZenWatermarkDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-watermark"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","افزودن واترمارک متنی غیرتعاملی روی بخش‌های حساس"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," دایرکتیو "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","zen-watermark"]]],["t"," لایه متنی مورب با "],["e","code",{"class":"font-mono","dir":"ltr"},[],[],[],[["t","pointer-events: none"]]],["t"," روی المان قرار می‌دهد تا مانع کلیک یا تعامل کاربر نشود. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","div",{"class":"flex flex-wrap items-center gap-3"},[],[],[],[["e","label",{"for":"wm-label","class":"text-xs font-medium text-slate-700 dark:text-slate-300"},[],[],[],[["t","متن واترمارک:"]]],["e","input",{"id":"wm-label","type":"text","class":"px-3 py-1.5 rounded-lg border border-slate-300 dark:border-[#27272A] bg-white dark:bg-[#18181B] text-slate-900 dark:text-slate-100 text-xs"},[[0,"value","watermarkText()"]],[["input","onTextChange($event)"]],[],[]]]],["e","div",{"class":"relative overflow-hidden rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181B] p-8 text-center"},[],[],[],[["e","span",{"aria-hidden":"true","class":"pointer-events-none select-none absolute inset-0 flex items-center justify-center -rotate-12 text-2xl font-bold tracking-widest text-rose-500/20","dir":"ltr"},[],[],[],[["b",[" ","watermarkText()"," "]]]],["e","p",{"class":"relative text-sm text-slate-700 dark:text-slate-300"},[],[],[],[["t","محتوای محرمانه و قابل کلیک در زیر لایه واترمارک"]]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال استفاده"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"درج لایه واترمارک در DOM پس از فراخوانی apply در کلاینت انجام می‌شود.","a11yNote":"لایه واترمارک با user-select: none و pointer-events: none تنظیم می‌شود تا ناوبری و انتخاب متن اصلی مختل نشود.","edgeNote":"اگر موقعیت CSS المان میزبان static باشد، به‌طور خودکار به relative تغییر می‌یابد."},[],[],[],[]]]]];
ZenWatermarkDoc.__zenStyles = [];
