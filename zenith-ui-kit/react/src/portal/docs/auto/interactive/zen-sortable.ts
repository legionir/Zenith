// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/interactive/zen-sortable.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenSortableDoc {
    constructor() {
        this.items = signal(['آیتم اول', 'آیتم دوم', 'آیتم سوم']);
        this.htmlExample = `<ul zen-sortable zen-on-sort="handleSort">
  <li>آیتم ۱</li>
  <li>آیتم ۲</li>
</ul>

<script type="module">
  import { ZenSortable } from '@zenith/ui-elements/directives/zen-sortable';
  ZenSortable.apply(document.body, {
    handleSort: ({ items }) => console.log('ترتیب جدید:', items.length),
  });
</script>`;
        this.apiRows = [
            { name: 'zen-sortable', kind: 'Attribute', type: 'boolean attribute', defaultValue: "''", description: 'لیست والد که فرزندان مستقیم آن قابل جابجایی می‌شوند.' },
            { name: 'zen-on-sort', kind: 'Attribute', type: 'string (method key)', defaultValue: 'undefined', description: 'نام متد context جهت دریافت { list, items } پس از رهاسازی.' },
            { name: 'zen-sortable-dragging', kind: 'CSS Token', type: 'CSS class', defaultValue: 'toggled on drag', description: 'کلاس اضافه‌شده به آیتم در حال جابجایی همراه با opacity: 0.4.' },
            { name: 'ZenSortable.apply(root, context?)', kind: 'Method', type: '(root: HTMLElement, context?: Record<string, unknown>) => void', defaultValue: '-', description: 'اتصال قابلیت مرتب‌سازی به لیست‌های [zen-sortable].' },
        ];
    }
    reverse() {
        this.items.set([...this.items()].reverse());
    }
}

ZenSortableDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-sortable"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","مرتب‌سازی فرزندان لیست با Drag & Drop و رویداد بازگشتی"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," دایرکتیو "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","zen-sortable"]]],["t"," فرزندان مستقیم لیست را قابل کشیدن کرده و هنگام رهاسازی ترتیب جدید را به تابع "],["e","code",{"class":"font-mono","dir":"ltr"},[],[],[],[["t","zen-on-sort"]]],["t"," گزارش می‌دهد. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","div",{"class":"flex flex-wrap items-center justify-between gap-2"},[],[],[],[["e","h2",{"class":"text-base font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","پیش‌نمایش ترتیب آیتم‌ها"]]],["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-700 text-white"},[],[["click","reverse()"]],[],[["t","معکوس کردن ترتیب"]]]]],["e","ul",{"class":"space-y-2 text-xs"},[],[],[],[["for","item","items()","item",[["e","li",{"class":"px-3 py-2 rounded-lg border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181B] text-slate-800 dark:text-slate-200"},[],[],[],[["b",[" ","item"," "]]]]],null]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال کاربردی"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"شنونده‌های drag و تغییر ترتیب DOM پس از فراخوانی apply در مرورگر متصل می‌شوند.","a11yNote":"در کنار جابجایی کشیدنی، دکمه‌های انتقال به بالا و پایین برای کاربران صفحه‌خوان و موبایل ضروری است.","edgeNote":"فرزندان لیست باید به‌صورت مستقیم داخل المان دارای zen-sortable قرار گیرند."},[],[],[],[]]]]];
ZenSortableDoc.__zenStyles = [];
