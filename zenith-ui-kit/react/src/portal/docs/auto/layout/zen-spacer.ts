// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/layout/zen-spacer.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenSpacerDoc {
    constructor() {
        this.enabled = signal(true);
        this.htmlExample = `<div style="display: flex; align-items: center;">
  <span>لوگو</span>
  <zen-spacer></zen-spacer>
  <span>ورود به حساب</span>
</div>`;
        this.apiRows = [
            { name: 'flex', kind: 'CSS Token', type: 'flex: 1 1 0%', defaultValue: 'automatic', description: 'گسترش خودکار برای پر کردن فضای خالی موجود در محور اصلی کانتینر Flex.' },
        ];
    }
}

ZenSpacerDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-spacer"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","ایجاد فضای منعطف (Flex Grow) بین المان‌های داخل ردیف یا ستون"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," کامپوننت "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","<zen-spacer>"]]],["t"," تمام فضای باقی‌مانده داخل کانتینر فلکس را اشغال می‌کند تا المان‌های دو طرف به لبه‌ها هدایت شوند. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","div",{"class":"flex flex-wrap items-center justify-between gap-2"},[],[],[],[["e","h2",{"class":"text-base font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","پیش‌نمایش توزیع فضا"]]],["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg text-xs bg-indigo-600 hover:bg-indigo-700 text-white"},[],[["click","enabled.set((!enabled()))"]],[],[["b",[" ","(enabled() ? \"حذف Spacer\" : \"فعال‌سازی Spacer\")"," "]]]]]],["e","div",{"class":"flex items-center gap-2 rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181B] p-4 text-xs"},[],[],[],[["e","span",{"class":"px-3 py-1.5 rounded-lg bg-indigo-600 text-white"},[],[],[],[["t","لوگو"]]],["if",[["enabled()",null,[["e","zen-spacer",null,[],[],[],[]]]]]],["e","span",{"class":"px-3 py-1.5 rounded-lg border border-slate-300 dark:border-[#27272A] text-slate-700 dark:text-slate-200"},[],[],[],[["t","منوی حساب"]]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال استفاده"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"المان فاقد محتوای متنی یا شنونده رویداد است و مستقیما با CSS flex: 1 1 auto رندر می‌شود.","a11yNote":"به‌عنوان المان چیدمان خالص، برای صفحه‌خوان‌ها مزاحمتی ایجاد نمی‌کند.","edgeNote":"تنها درون کانتینرهایی با display: flex یا zen-stack تاثیر دارد."},[],[],[],[]]]]];
ZenSpacerDoc.__zenStyles = [];
