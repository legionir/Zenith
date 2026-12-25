// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/animations/zen-truncate.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenTruncateDoc {
    constructor() {
        this.lines = signal(2);
        this.htmlExample = `<p zen-truncate="2">
  متن بسیار طولانی که پس از دو خط با سه‌نقطه کوتاه می‌شود.
</p>

<script type="module">
  import { ZenTruncate } from '@zenith/ui-elements/directives/zen-truncate';
  ZenTruncate.apply(document.body);
</script>`;
        this.apiRows = [
            { name: 'zen-truncate', kind: 'Attribute', type: 'number (string)', defaultValue: "'1'", description: 'تعداد خطوط مجاز پیش از کوتاه شدن متن.' },
            { name: 'ZenTruncate.apply(root)', kind: 'Method', type: '(root: HTMLElement) => void', defaultValue: '-', description: 'اعمال استایل‌های Line Clamp به تمام المان‌های [zen-truncate] درون root.' },
        ];
    }
}

ZenTruncateDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-truncate"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","کوتاه‌سازی متن چندخطی با سه‌نقطه (Line Clamp)"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," دایرکتیو "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","zen-truncate"]]],["t"," تعداد خطوط نمایش متن را محدود کرده و بقیه متن را به‌صورت خودکار با "],["e","code",{"class":"font-mono","dir":"ltr"},[],[],[],[["t","text-overflow: ellipsis"]]],["t"," خلاصه می‌کند. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","div",{"class":"flex flex-wrap items-center gap-2"},[],[],[],[["e","span",{"class":"text-xs font-medium text-slate-700 dark:text-slate-300"},[],[],[],[["t","تعداد خطوط:"]]],["for","count","[1, 2, 3]","count",[["e","button",{"type":"button","class":"px-3 py-1 rounded-lg text-xs border transition-colors"},[[2,"bg-indigo-600","(lines() === count)"],[2,"text-white","(lines() === count)"],[2,"border-indigo-600","(lines() === count)"],[2,"border-slate-300","(lines() !== count)"],[2,"dark:border-[#27272A]","(lines() !== count)"]],[["click","lines.set(count)"]],[],[["b",[" ","count"," خط "]]]]],null]]],["e","p",{"class":"text-sm text-slate-700 dark:text-slate-300 leading-relaxed rounded-xl bg-slate-50 dark:bg-[#18181B] p-4 border border-slate-200 dark:border-[#27272A] overflow-hidden","style":"display: -webkit-box; -webkit-box-orient: vertical;"},[[3,"-webkit-line-clamp","lines()"]],[],[],[["t"," این یک متن نمونه نسبتا طولانی است که برای نمایش عملکرد کوتاه‌سازی خودکار چندخطی در کارت‌ها، لیست محصولات، پیش‌نمایش مقالات و جداول داده‌ای بدون بهم ریختن چیدمان راست‌چین و چپ‌چین استفاده می‌شود. "]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال استفاده"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"پس از اجرای apply استایل‌های -webkit-line-clamp به‌صورت مستقیم روی المان اعمال می‌شوند و بدون نیاز به رصد اسکرول عمل می‌کند.","a11yNote":"متن کامل همچنان در DOM باقی می‌ماند و برای صفحه‌خوان‌ها یا ویژگی title قابل دسترس است.","edgeNote":"برای عملکرد صحیح، المان هدف نباید ارتفاع ثابت کوچک‌تر از ارتفاع خطوط داشته باشد."},[],[],[],[]]]]];
ZenTruncateDoc.__zenStyles = [];
