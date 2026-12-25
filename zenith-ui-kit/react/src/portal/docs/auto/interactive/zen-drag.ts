// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/interactive/zen-drag.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenDragDoc {
    constructor() {
        this.dragging = signal(false);
        this.htmlExample = `<div zen-drag="task-123" class="task-card">کارت وظیفه</div>

<script type="module">
  import { ZenDrag } from '@zenith/ui-elements/directives/zen-drag';
  ZenDrag.apply(document.body);
</script>`;
        this.apiRows = [
            { name: 'zen-drag', kind: 'Attribute', type: 'string', defaultValue: "''", description: 'مقدار متنی ارسالی در dataTransfer هنگام شروع کشیدن (text/plain).' },
            { name: 'zen-dragging', kind: 'CSS Token', type: 'CSS class', defaultValue: 'applied on dragstart', description: 'کلاس موقت اضافه‌شده به المان در حین کشیدن همراه با opacity: 0.5.' },
            { name: 'ZenDrag.apply(root)', kind: 'Method', type: '(root: HTMLElement) => void', defaultValue: '-', description: 'آماده‌سازی تمام المان‌های [zen-drag] داخل root.' },
        ];
    }
}

ZenDragDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-drag"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","فعال‌سازی قابلیت کشیدن (Drag) با HTML5 Drag & Drop API"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," دایرکتیو "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","zen-drag"]]],["t"," ویژگی "],["e","code",{"class":"font-mono","dir":"ltr"},[],[],[],[["t","draggable=\"true\""]]],["t"," را روی المان فعال کرده و شناسه داده را در "],["e","code",{"class":"font-mono","dir":"ltr"},[],[],[],[["t","dataTransfer"]]],["t"," قرار می‌دهد. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","h2",{"class":"text-base font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","پیش‌نمایش وضعیت"]]],["e","div",{"draggable":"true","class":"inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181B] text-xs font-medium text-slate-900 dark:text-slate-100 cursor-grab"},[[2,"opacity-50","dragging()"]],[["dragstart","dragging.set(true)"],["dragend","dragging.set(false)"]],[],[["e","span",null,[],[],[],[["t","کارت قابل کشیدن (task-123)"]]],["e","span",{"class":"font-mono text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["b",["","(dragging() ? \"dragging\" : \"idle\")",""]]]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال کاربردی"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"اتریبیوت draggable و شنونده‌های dragstart/dragend در مرورگر اعمال می‌شوند.","a11yNote":"برای دسترس‌پذیری کامل، جابجایی آیتم‌ها را از طریق کیبورد (دکمه‌های بالا/پایین یا انتقال) نیز فراهم کنید.","edgeNote":"در موبایل و مرورگرهای لمسی، HTML5 Drag محدود است و استفاده از Pointer Events یا zen-swipe توصیه می‌شود."},[],[],[],[]]]]];
ZenDragDoc.__zenStyles = [];
