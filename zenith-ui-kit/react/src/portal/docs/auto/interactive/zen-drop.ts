// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/interactive/zen-drop.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenDropDoc {
    constructor() {
        this.lastDropped = signal('none');
        this.htmlExample = `<div zen-drop="dropItem" class="kanban-column">ستون هدف</div>

<script type="module">
  import { ZenDrop } from '@zenith/ui-elements/directives/zen-drop';
  const ctx = {
    dropItem: ({ droppedData }) => console.log('Received ID:', droppedData),
  };
  ZenDrop.apply(document.body, ctx);
</script>`;
        this.apiRows = [
            { name: 'zen-drop', kind: 'Attribute', type: 'string (method key)', defaultValue: "''", description: 'نام متد داخل context برای دریافت { droppedData, originalEvent }.' },
            { name: 'zen-drag-over', kind: 'CSS Token', type: 'CSS class', defaultValue: 'toggled on dragover', description: 'کلاس اضافه‌شده هنگام عبور آیتم کشیده‌شده از روی ناحیه هدف.' },
            { name: 'ZenDrop.apply(root, context)', kind: 'Method', type: '(root: HTMLElement, context: Record<string, unknown>) => void', defaultValue: '-', description: 'راه‌اندازی نواحی رهاسازی داخل root.' },
        ];
    }
}

ZenDropDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-drop"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","تعریف ناحیه دریافت (Drop Zone) و خواندن داده کشیده‌شده"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," دایرکتیو "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","zen-drop"]]],["t"," در کنار "],["e","code",{"class":"font-mono","dir":"ltr"},[],[],[],[["t","zen-drag"]]],["t"," کار کرده و هنگام رها کردن آیتم، داده "],["e","code",{"class":"font-mono","dir":"ltr"},[],[],[],[["t","droppedData"]]],["t"," را تحویل می‌دهد. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","h2",{"class":"text-base font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","شبیه‌سازی رهاسازی"]]],["e","div",{"class":"flex flex-wrap items-center gap-3"},[],[],[],[["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-700 text-white"},[],[["click","lastDropped.set(\"task-123\")"]],[],[["t"," شبیه‌سازی Drop با task-123 "]]],["e","span",{"class":"text-xs font-mono text-emerald-700 dark:text-emerald-400","dir":"ltr"},[],[],[],[["b",["droppedData = ","lastDropped()",""]]]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال کاربردی"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"شنونده‌های dragover، dragleave و drop تنها پس از اجرای apply در مرورگر متصل می‌شوند.","a11yNote":"برای نواحی رهاسازی وضعیت بصری مشخص با کلاس zen-drag-over و برچسب aria-dropeffect در نظر بگیرید.","edgeNote":"اگر کاربر آیتمی بیرون از المان‌های zen-drag رها کند، مقدار droppedData ممکن است خالی یا undefined باشد."},[],[],[],[]]]]];
ZenDropDoc.__zenStyles = [];
