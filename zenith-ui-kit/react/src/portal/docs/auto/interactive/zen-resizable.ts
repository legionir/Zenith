// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/interactive/zen-resizable.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenResizableDoc {
    constructor() {
        this.wide = signal(false);
        this.htmlExample = `<div zen-resizable class="w-64 h-48 border rounded-xl p-4">
  پنل قابل تغییر اندازه
</div>

<script type="module">
  import { ZenResizable } from '@zenith/ui-elements/directives/zen-resizable';
  ZenResizable.apply(document.body);
</script>`;
        this.apiRows = [
            { name: 'zen-resizable', kind: 'Attribute', type: 'boolean attribute', defaultValue: "''", description: 'فعال‌سازی دستگیره تغییر عرض و ارتفاع در گوشه المان.' },
            { name: 'zen-resize-handle', kind: 'CSS Token', type: 'CSS class', defaultValue: '12x12 handle', description: 'کلاس دستگیره ایجادشده با نشانگر se-resize.' },
            { name: 'ZenResizable.apply(root)', kind: 'Method', type: '(root: HTMLElement) => void', defaultValue: '-', description: 'اتصال قابلیت تغییر اندازه به تمام المان‌های [zen-resizable] درون root.' },
        ];
    }
}

ZenResizableDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-resizable"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","تغییر اندازه دستی پنل‌ها توسط کاربر (Resizable Panels)"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," دایرکتیو "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","zen-resizable"]]],["t"," یک دستگیره تغییر سایز در گوشه پایین-راست به المان اضافه کرده و عرض و ارتفاع را با کشیدن تغییر می‌دهد. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","div",{"class":"flex flex-wrap items-center justify-between gap-2"},[],[],[],[["e","h2",{"class":"text-base font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","پیش‌نمایش ابعاد پنل"]]],["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-700 text-white"},[],[["click","wide.set((!wide()))"]],[],[["b",[" تغییر عرض (","(wide() ? \"320px\" : \"220px\")",") "]]]]]],["e","div",{"class":"rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181B] p-4 text-xs text-slate-700 dark:text-slate-300 transition-all max-w-full"},[[3,"width","(wide() ? 320 : 220)","px"]],[],[],[["b",[" عرض فعلی پنل: ","(wide() ? \"320px\" : \"220px\")"," "]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال کاربردی"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"درج دستگیره .zen-resize-handle و اندازه‌گیری getComputedStyle تنها در سمت مرورگر انجام می‌شود.","a11yNote":"برای پنل‌های کلیدی، امکان تغییر اندازه با کلیدهای جهت‌نما یا تنظیمات پیش‌فرض را اضافه کنید.","edgeNote":"شنونده‌های موقت document برای mousemove و mouseup پس از mouseup حذف می‌شوند تا نشت حافظه رخ ندهد."},[],[],[],[]]]]];
ZenResizableDoc.__zenStyles = [];
