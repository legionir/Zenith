// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/interactive/zen-sticky.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenStickyDoc {
    constructor() {
        this.stuck = signal(false);
        this.htmlExample = `<header zen-sticky data-zen-top="0" zen-stuck-class="shadow-md">
  نوار بالای صفحه
</header>

<script type="module">
  import { ZenSticky } from '@zenith/ui-elements/directives/zen-sticky';
  ZenSticky.apply(document.body);
</script>`;
        this.apiRows = [
            { name: 'zen-sticky', kind: 'Attribute', type: 'boolean attribute', defaultValue: "''", description: 'تنظیم position: sticky و رصد زمان چسبیدن المان.' },
            { name: 'data-zen-top', kind: 'Attribute', type: 'string (px)', defaultValue: "'0'", description: 'فاصله از بالای کانتینر بر حسب پیکسل.' },
            { name: 'zen-stuck-class', kind: 'Attribute', type: 'string (CSS classes)', defaultValue: "'zen-is-stuck'", description: 'کلاس یا کلاس‌های اضافه‌شده هنگام چسبیدن المان.' },
            { name: 'ZenSticky.apply(root)', kind: 'Method', type: '(root: HTMLElement) => void', defaultValue: '-', description: 'راه‌اندازی تمام المان‌های [zen-sticky] داخل root.' },
        ];
    }
}

ZenStickyDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-sticky"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","تشخیص وضعیت چسبیده‌شدن المان‌های sticky و اعمال کلاس سفارشی"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," دایرکتیو "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","zen-sticky"]]],["t"," با قراردادن یک المان ناظر (Sentinel) پیش از المان چسبنده، هنگام چسبیدن کلاس "],["e","code",{"class":"font-mono","dir":"ltr"},[],[],[],[["t","zen-stuck-class"]]],["t"," را اعمال می‌کند. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","div",{"class":"flex flex-wrap items-center justify-between gap-2"},[],[],[],[["e","h2",{"class":"text-base font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","شبیه‌سازی وضعیت Stuck"]]],["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-700 text-white"},[],[["click","stuck.set((!stuck()))"]],[],[["b",[" ","(stuck() ? \"حالت عادی\" : \"حالت Stuck\")"," "]]]]]],["e","div",{"class":"p-3 rounded-xl border text-xs transition-all"},[[2,"shadow-md","stuck()"],[2,"border-indigo-500","stuck()"],[2,"bg-indigo-50","stuck()"],[2,"dark:bg-indigo-950/30","stuck()"],[2,"border-slate-200","(!stuck())"],[2,"dark:border-[#27272A]","(!stuck())"]],[],[],[["b",[" وضعیت فعلی: ","(stuck() ? \"چسبیده (zen-is-stuck فعال)\" : \"در جریان عادی صفحه\")"," "]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال کاربردی"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"درج sentinel و اتصال IntersectionObserver تنها در محیط مرورگر و پس از فراخوانی apply انجام می‌شود.","a11yNote":"از ارتفاع زیاد المان‌های sticky در صفحه موبایل (375px) خودداری کنید تا محتوای اصلی پوشانده نشود.","edgeNote":"برای عملکرد position: sticky هیچ‌یک از والدین نباید overflow: hidden داشته باشد."},[],[],[],[]]]]];
ZenStickyDoc.__zenStyles = [];
