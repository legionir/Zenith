// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/layout/zen-app.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenAppDoc {
    constructor() {
        this.rtlMode = signal(true);
        this.htmlExample = `<zen-app theme="dark" rtl="true">
  <router-outlet></router-outlet>
</zen-app>

<script type="module">
  import { ZenApp } from '@zenith/components';
</script>`;
        this.apiRows = [
            { name: 'theme', kind: 'Attribute', type: "'light' | 'dark' | 'system'", defaultValue: "'dark'", description: 'تنظیم تم فعال برنامه و افزودن کلاس متناظر.' },
            { name: 'rtl', kind: 'Attribute', type: "'true' | 'false'", defaultValue: "'true'", description: 'تعیین جهت‌دهی راست‌به‌چپ برای متون فارسی و عربی.' },
            { name: 'default slot', kind: 'Slot', type: 'HTML', defaultValue: '-', description: 'محتوای اصلی اپلیکیشن یا خروجی روتر.' },
        ];
    }
}

ZenAppDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-app"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","ریشه اصلی اپلیکیشن با مدیریت تم (روشن/تاریک) و جهت صفحه (RTL/LTR)"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," کامپوننت "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","<zen-app>"]]],["t"," کانتینر پایه کل برنامه است که کلاس‌های تم و جهت راست‌به‌چپ یا چپ‌به‌راست را روی سند یا ریشه اعمال می‌کند. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","div",{"class":"flex flex-wrap items-center justify-between gap-2"},[],[],[],[["e","h2",{"class":"text-base font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","پیش‌نمایش تنظیمات کانتینر"]]],["e","div",{"class":"flex gap-2"},[],[],[],[["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg text-xs border border-slate-300 dark:border-[#27272A] text-slate-700 dark:text-slate-200"},[],[["click","rtlMode.set((!rtlMode()))"]],[],[["b",[" جهت: ","(rtlMode() ? \"RTL\" : \"LTR\")"," "]]]]]]]],["e","div",{"class":"rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181B] p-4 text-xs text-slate-800 dark:text-slate-200"},[[1,"dir","(rtlMode() ? \"rtl\" : \"ltr\")"]],[],[],[["b",[" ","(rtlMode() ? \"چیدمان راست‌چین فعال است\" : \"Left-to-right layout active\")"," "]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال استفاده"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"در رندر اولیه SSR دستکاری documentElement تنها در محیط مرورگر انجام می‌شود تا تداخلی با hydration ایجاد نشود.","a11yNote":"اتریبیوت rtl مقدار dir استاندارد مرورگر را تنظیم می‌کند تا صفحه‌خوان‌ها و ترتیب Tab با جهت صفحه هم‌خوان بمانند.","edgeNote":"برای جلوگیری از تداخل با روتر میزبان، از یک نمونه <zen-app> در بالاترین لایه برنامه استفاده کنید."},[],[],[],[]]]]];
ZenAppDoc.__zenStyles = [];
