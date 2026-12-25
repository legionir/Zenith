// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/tokens/zen-typography.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenTypographyDoc {
    constructor() {
        this.textSizes = [
            { name: '--zen-text-xs', px: 12, rem: 0.75 },
            { name: '--zen-text-sm', px: 14, rem: 0.875 },
            { name: '--zen-text-base', px: 16, rem: 1 },
            { name: '--zen-text-lg', px: 18, rem: 1.125 },
            { name: '--zen-text-xl', px: 20, rem: 1.25 },
            { name: '--zen-text-2xl', px: 24, rem: 1.5 },
            { name: '--zen-text-3xl', px: 30, rem: 1.875 },
            { name: '--zen-text-4xl', px: 36, rem: 2.25 }
        ];
        this.fontWeights = [
            { name: '--zen-font-normal', weight: 400, label: 'قلم معمولی (Normal)' },
            { name: '--zen-font-medium', weight: 500, label: 'قلم متوسط (Medium)' },
            { name: '--zen-font-semibold', weight: 600, label: 'قلم نیمه‌ضخیم (SemiBold)' },
            { name: '--zen-font-bold', weight: 700, label: 'قلم ضخیم (Bold)' }
        ];
        this.lineHeights = [
            { name: '--zen-leading-tight', val: 1.25 },
            { name: '--zen-leading-normal', val: 1.5 },
            { name: '--zen-leading-loose', val: 1.75 }
        ];
        this.apiRows = [
            { name: '--zen-font-sans', kind: 'CSS Token', type: 'font-family', defaultValue: 'Vazirmatn, Inter, sans-serif', description: 'خانواده فونت اصلی رابط کاربری' },
            { name: '--zen-font-mono', kind: 'CSS Token', type: 'font-family', defaultValue: 'JetBrains Mono, monospace', description: 'فونت کدهای فنی و مقادیر عددی' },
            { name: '--zen-text-xs..4xl', kind: 'CSS Token', type: 'length (rem)', defaultValue: '0.75rem..2.25rem', description: 'مقیاس اندازه متن بر پایه rem' },
            { name: '--zen-font-normal..bold', kind: 'CSS Token', type: 'number', defaultValue: '400..700', description: 'ضخامت فونت استاندارد' },
            { name: '--zen-leading-tight..loose', kind: 'CSS Token', type: 'number', defaultValue: '1.25..1.75', description: 'ضریب ارتفاع خط برای خوانایی فارسی' }
        ];
        this.snippet = `:root {
  --zen-font-sans:  'Vazirmatn', 'Inter', system-ui, sans-serif;
  --zen-font-mono:  'JetBrains Mono', 'Fira Code', monospace;

  --zen-text-xs:   0.75rem;   /* 12px */
  --zen-text-sm:   0.875rem;  /* 14px */
  --zen-text-base: 1rem;      /* 16px */
  --zen-text-lg:   1.125rem;  /* 18px */
  --zen-text-xl:   1.25rem;   /* 20px */
  --zen-text-2xl:  1.5rem;    /* 24px */
  --zen-text-3xl:  1.875rem;  /* 30px */
  --zen-text-4xl:  2.25rem;   /* 36px */

  --zen-font-normal:    400;
  --zen-font-medium:    500;
  --zen-font-semibold:  600;
  --zen-font-bold:      700;

  --zen-leading-tight:  1.25;
  --zen-leading-normal: 1.5;
  --zen-leading-loose:  1.75;
}`;
    }
}
export default ZenTypographyDoc;

ZenTypographyDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl","id":"zen-typography-doc-container"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8 font-sans"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","توکن‌های تایپوگرافی (Typography Tokens)"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","تنظیم ابعاد متن، قلم‌ها، فواصل خطوط و ضخامت‌های استاندارد بومی زبان‌های لاتین و فارسی"]]]]],["e","div",{"class":"p-4 bg-indigo-50/70 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-500/15 rounded-2xl flex items-start gap-3 text-slate-700 dark:text-slate-300 font-sans"},[],[],[],[["e","span",{"class":"material-icons text-indigo-600 dark:text-indigo-400 mt-1"},[],[],[],[["t","title"]]],["e","div",{"class":"space-y-1"},[],[],[],[["e","p",{"class":"font-semibold text-sm text-slate-900 dark:text-slate-100"},[],[],[],[["t","فونت بومی (Vazirmatn & JetBrains Mono)"]]],["e","p",{"class":"text-xs text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," فریم‌ورک برای متون فارسی از "],["e","code",{"class":"bg-indigo-900/20 text-indigo-700 dark:text-indigo-400 px-1 rounded text-[10px] font-mono","dir":"ltr"},[],[],[],[["t","Vazirmatn"]]],["t"," و برای کدها از "],["e","code",{"class":"bg-indigo-900/20 text-indigo-700 dark:text-indigo-400 px-1 rounded text-[10px] font-mono","dir":"ltr"},[],[],[],[["t","JetBrains Mono"]]],["t"," استفاده می‌کند. "]]]]]]],["e","div",{"class":"grid grid-cols-1 md:grid-cols-2 gap-6 font-sans"},[],[],[],[["e","div",{"class":"bg-white dark:bg-[#18181b]/40 border border-slate-200 dark:border-[#27272A] rounded-2xl p-6 space-y-4"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-slate-900 dark:text-slate-200 border-b border-slate-200 dark:border-[#27272A] pb-2"},[],[],[],[["t","سایز متن‌های استاندارد (Text Sizes)"]]],["e","div",{"class":"space-y-3"},[],[],[],[["for","size","textSizes","size.name",[["e","div",{"class":"p-3 bg-slate-900 border border-slate-800/70 rounded-xl space-y-1.5"},[],[],[],[["e","div",{"class":"flex justify-between items-center text-[10px] text-slate-400"},[],[],[],[["e","span",{"class":"font-mono text-indigo-400 font-semibold","dir":"ltr"},[],[],[],[["b",["","size.name",""]]]],["e","span",{"class":"font-mono","dir":"ltr"},[],[],[],[["b",["","size.px","px / ","size.rem","rem"]]]]]],["e","p",{"class":"text-slate-100 font-semibold"},[[3,"fontSize","(size.rem + \"rem\")"]],[],[],[["t"," سامانه نرم‌افزاری زنیث "]]]]]],null]]]]],["e","div",{"class":"space-y-6"},[],[],[],[["e","div",{"class":"bg-white dark:bg-[#18181b]/40 border border-slate-200 dark:border-[#27272A] rounded-2xl p-6 space-y-4"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-slate-900 dark:text-slate-200 border-b border-slate-200 dark:border-[#27272A] pb-2"},[],[],[],[["t","ضخامت کلمات (Font Weights)"]]],["e","div",{"class":"grid grid-cols-2 gap-3"},[],[],[],[["for","w","fontWeights","w.name",[["e","div",{"class":"p-3 bg-slate-900 border border-slate-800/60 rounded-xl space-y-1"},[],[],[],[["e","span",{"class":"block text-[10px] text-indigo-400 font-mono text-left","dir":"ltr"},[],[],[],[["b",["","w.name"," (","w.weight",")"]]]],["e","p",{"class":"text-slate-100 text-xs"},[[3,"fontWeight","w.weight"]],[],[],[["b",["","w.label",""]]]]]]],null]]]]],["e","div",{"class":"bg-white dark:bg-[#18181b]/40 border border-slate-200 dark:border-[#27272A] rounded-2xl p-6 space-y-4"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-slate-900 dark:text-slate-200 border-b border-slate-200 dark:border-[#27272A] pb-2"},[],[],[],[["t","ارتفاع و فواصل خطوط (Line Heights)"]]],["e","div",{"class":"space-y-3"},[],[],[],[["for","lh","lineHeights","lh.name",[["e","div",{"class":"p-4 bg-slate-900 border border-slate-800/60 rounded-xl space-y-2"},[],[],[],[["e","div",{"class":"flex justify-between items-center text-[10px] text-slate-400"},[],[],[],[["e","span",{"class":"font-mono text-indigo-400 font-semibold","dir":"ltr"},[],[],[],[["b",["","lh.name",""]]]],["e","span",null,[],[],[],[["b",["ضریب ارتفاع: ","lh.val",""]]]]]],["e","p",{"class":"text-xs text-slate-300 text-right"},[[3,"lineHeight","lh.val"]],[],[],[["t"," نمونه متن خوانای فارسی برای نمایش ارتفاع خطوط در کارت‌ها و پاراگراف‌های مستندات. "]]]]]],null]]]]]]]]],["e","div",{"class":"bg-white dark:bg-[#18181b]/40 border border-slate-200 dark:border-[#27272A] rounded-2xl p-6 font-sans"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-slate-900 dark:text-slate-200 mb-3 flex items-center gap-1.5 border-b border-slate-200 dark:border-[#27272A] pb-3"},[],[],[],[["e","span",{"class":"material-icons text-sm text-indigo-500 dark:text-indigo-400"},[],[],[],[["t","code"]]],["t"," پیکربندی استایل ریشه توکن‌های تایپوگرافی "]]],["e","zen-code-block",{"language":"css"},[[0,"code","snippet"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"توکن‌های تایپوگرافی در CSS تعریف شده و در خروجی SSR بلافاصله با استایل پایه اعمال می‌شوند.","a11yNote":"استفاده از واحد rem تضمین می‌کند بزرگ‌نمایی متن مرورگر کاربر بدون شکستن لایوت اعمال شود."},[],[],[],[]]]]];
ZenTypographyDoc.__zenStyles = [];
