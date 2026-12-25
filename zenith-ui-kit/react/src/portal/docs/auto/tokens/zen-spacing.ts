// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/tokens/zen-spacing.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenSpacingDoc {
    constructor() {
        this.spaces = [
            { name: '--zen-space-1', px: 4, rem: 0.25 },
            { name: '--zen-space-2', px: 8, rem: 0.5 },
            { name: '--zen-space-3', px: 12, rem: 0.75 },
            { name: '--zen-space-4', px: 16, rem: 1 },
            { name: '--zen-space-5', px: 20, rem: 1.25 },
            { name: '--zen-space-6', px: 24, rem: 1.5 },
            { name: '--zen-space-8', px: 32, rem: 2 },
            { name: '--zen-space-10', px: 40, rem: 2.5 },
            { name: '--zen-space-12', px: 48, rem: 3 },
            { name: '--zen-space-16', px: 64, rem: 4 }
        ];
        this.apiRows = this.spaces.map((sp) => ({
            name: sp.name,
            kind: 'CSS Token',
            type: 'length (rem)',
            defaultValue: `${sp.rem}rem (${sp.px}px)`,
            description: `واحد فاصله‌گذاری استاندارد معادل ${sp.px} پیکسل`
        }));
        this.snippet = `:root {
  --zen-space-1:  0.25rem;  /*  4px */
  --zen-space-2:  0.5rem;   /*  8px */
  --zen-space-3:  0.75rem;  /* 12px */
  --zen-space-4:  1rem;     /* 16px */
  --zen-space-5:  1.25rem;  /* 20px */
  --zen-space-6:  1.5rem;   /* 24px */
  --zen-space-8:  2rem;     /* 32px */
  --zen-space-10: 2.5rem;   /* 40px */
  --zen-space-12: 3rem;     /* 48px */
  --zen-space-16: 4rem;     /* 64px */
}`;
    }
}
export default ZenSpacingDoc;

ZenSpacingDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl","id":"zen-spacing-doc-container"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8 font-sans"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","فاصله‌گذاری (Spacing Tokens)"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","توکن‌های مقیاس‌گذاری فضاهای داخلی و خارجی اجزای برنامه منطبق بر استاندارد ۴ پیکسلی"]]]]],["e","div",{"class":"p-4 bg-indigo-50/70 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-500/15 rounded-2xl flex items-start gap-3 text-slate-700 dark:text-slate-300 font-sans"},[],[],[],[["e","span",{"class":"material-icons text-indigo-600 dark:text-indigo-400 mt-1"},[],[],[],[["t","space_bar"]]],["e","div",{"class":"space-y-1"},[],[],[],[["e","p",{"class":"font-semibold text-sm text-slate-900 dark:text-slate-100"},[],[],[],[["t","معماری فاصله ۴ پیکسلی (Base 4px Grid)"]]],["e","p",{"class":"text-xs text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," تمام فواصل لایوت کیت زنیت بر مبنای مضرب ۴ طراحی شده‌اند تا هماهنگی ریتم بصری کاملاً متوازن باشد. "]]]]]]],["e","div",{"class":"bg-white dark:bg-[#18181b]/40 border border-slate-200 dark:border-[#27272A] rounded-2xl p-6 space-y-4 font-sans"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-slate-900 dark:text-slate-200 border-b border-slate-200 dark:border-[#27272A] pb-2"},[],[],[],[["t","مقیاس فاصله‌گذاری Zenith"]]],["e","div",{"class":"space-y-3"},[],[],[],[["for","sp","spaces","sp.name",[["e","div",{"class":"flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-slate-900 border border-slate-800/80 p-3 rounded-xl"},[],[],[],[["e","div",{"class":"w-full sm:w-48 shrink-0"},[],[],[],[["e","span",{"class":"block text-xs font-bold text-slate-200 font-mono","dir":"ltr"},[],[],[],[["b",["","sp.name",""]]]],["e","span",{"class":"text-[10px] text-slate-400"},[],[],[],[["b",["","sp.px","px / ","sp.rem","rem"]]]]]],["e","div",{"class":"flex-1 w-full bg-slate-950/90 border border-slate-800/60 p-2 rounded-lg flex items-center"},[],[],[],[["e","div",{"class":"h-4 bg-indigo-500 rounded-md transition-all"},[[3,"width","(sp.rem + \"rem\")"]],[],[],[]]]]]]],null]]]]],["e","div",{"class":"bg-white dark:bg-[#18181b]/40 border border-slate-200 dark:border-[#27272A] rounded-2xl p-6 font-sans"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-slate-900 dark:text-slate-200 mb-3 flex items-center gap-1.5 border-b border-slate-200 dark:border-[#27272A] pb-3"},[],[],[],[["e","span",{"class":"material-icons text-sm text-indigo-500 dark:text-indigo-400"},[],[],[],[["t","code"]]],["t"," تنظیمات توکن در فایل استایل پایه "]]],["e","zen-code-block",{"language":"css"},[[0,"code","snippet"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"توکن‌های فاصله‌گذاری در فایل پایه CSS بدون وابستگی به زمان اجرا بارگذاری می‌شوند.","edgeNote":"برای مقیاس‌پذیری صحیح با تنظیمات فونت کاربر، همه توکن‌های فاصله بر اساس واحد rem تعریف شده‌اند."},[],[],[],[]]]]];
ZenSpacingDoc.__zenStyles = [];
