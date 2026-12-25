// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/layout/zen-masonry.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenMasonryDoc {
    constructor() {
        this.columns = signal('3');
        this.htmlExample = `<zen-masonry columns="3" gap="1.5rem">
  <div style="height: 100px">تصویر</div>
  <div style="height: 250px">متن طولانی</div>
  <div style="height: 150px">کارت محصول</div>
</zen-masonry>`;
        this.apiRows = [
            { name: 'columns', kind: 'Attribute', type: 'number (string)', defaultValue: "'3'", description: 'تعداد ستون‌های شبکه آجری.' },
            { name: 'gap', kind: 'Attribute', type: 'CSS length', defaultValue: "'1rem'", description: 'فاصله افقی بین ستون‌ها و حاشیه پایینی هر کارت.' },
            { name: 'updateChildren()', kind: 'Method', type: '() => void', defaultValue: '-', description: 'بروزرسانی چیدمان و فاصله فرزندان پس از افزودن داینامیک المان‌ها.' },
        ];
    }
}

ZenMasonryDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-masonry"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","چیدمان شبکه‌ای آجری (Masonry) برای کارت‌ها و گالری‌های با ارتفاع متغیر"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," کامپوننت "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","<zen-masonry>"]]],["t"," با تکیه بر "],["e","code",{"class":"font-mono","dir":"ltr"},[],[],[],[["t","CSS column-count"]]],["t"," آیتم‌های با ارتفاع متفاوت را بدون فاصله خالی اضافه کنار هم می‌چیند. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","div",{"class":"flex flex-wrap items-center justify-between gap-2"},[],[],[],[["e","h2",{"class":"text-base font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","پیش‌نمایش تعاملی"]]],["e","div",{"class":"flex gap-2"},[],[],[],[["for","col","[\"2\", \"3\"]","col",[["e","button",{"type":"button","class":"px-3 py-1 rounded-lg text-xs border"},[[2,"bg-indigo-600","(columns() === col)"],[2,"text-white","(columns() === col)"],[2,"border-indigo-600","(columns() === col)"]],[["click","columns.set(col)"]],[],[["b",[" ","col"," ستون "]]]]],null]]]]],["e","zen-masonry",{"gap":"0.75rem"},[[1,"columns","columns()"]],[],[],[["e","div",{"class":"h-16 rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181B] p-3 text-xs text-slate-700 dark:text-slate-300"},[],[],[],[["t","کارت کوتاه"]]],["e","div",{"class":"h-28 rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181B] p-3 text-xs text-slate-700 dark:text-slate-300"},[],[],[],[["t","کارت بلندتر"]]],["e","div",{"class":"h-20 rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181B] p-3 text-xs text-slate-700 dark:text-slate-300"},[],[],[],[["t","کارت متوسط"]]],["e","div",{"class":"h-24 rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181B] p-3 text-xs text-slate-700 dark:text-slate-300"},[],[],[],[["t","کارت نمونه"]]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال استفاده"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"چیدمان چندستونه مبتنی بر CSS استاندارد است و بدون نیاز به اندازه‌گیری جاوااسکریپت عمل می‌کند.","a11yNote":"توجه داشته باشید پیمایش صفحه‌خوان به‌صورت ستونی (بالا به پایین در هر ستون) انجام می‌شود.","edgeNote":"برای جلوگیری از شکستن یک کارت بین دو ستون، ویژگی break-inside: avoid به‌طور خودکار تنظیم می‌شود."},[],[],[],[]]]]];
ZenMasonryDoc.__zenStyles = [];
