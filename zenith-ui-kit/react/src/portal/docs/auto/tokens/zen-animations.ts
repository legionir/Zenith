// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/tokens/zen-animations.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenAnimationsDoc {
    constructor() {
        this.boxTriggered = signal(false);
        this.selectedEasing = signal('--zen-ease-spring');
        this.selectedDuration = signal('--zen-duration-slow');
        this.apiRows = [
            { name: '--zen-duration-fast', kind: 'CSS Token', type: 'duration', defaultValue: '150ms', description: 'مدت زمان انتقال‌های کوتاه مثل تغییر رنگ و هاور.' },
            { name: '--zen-duration-normal', kind: 'CSS Token', type: 'duration', defaultValue: '250ms', description: 'مدت زمان استاندارد باز و بسته شدن منوها و دیالوگ‌ها.' },
            { name: '--zen-duration-slow / --zen-duration-slower', kind: 'CSS Token', type: 'duration', defaultValue: '400ms / 600ms', description: 'مدت زمان مناسب جابجایی‌های بزرگ‌تر و شیت‌های موبایل.' },
            { name: '--zen-ease-spring', kind: 'CSS Token', type: 'cubic-bezier', defaultValue: 'cubic-bezier(0.34, 1.56, 0.64, 1)', description: 'منحنی حرکت فنری با بازگشت نرم.' },
        ];
        this.durations = [
            { name: '--zen-duration-fast', val: '150ms', label: ' سریع (Fast)' },
            { name: '--zen-duration-normal', val: '250ms', label: 'معمولی (Normal)' },
            { name: '--zen-duration-slow', val: '400ms', label: 'کاهش‌یافته (Slow)' },
            { name: '--zen-duration-slower', val: '600ms', label: 'خیلی کند (Slower)' }
        ];
        this.easings = [
            { name: '--zen-ease-in', label: 'شروع با لنگر (Ease In)', formula: 'cubic-bezier(0.4, 0, 1, 1)' },
            { name: '--zen-ease-out', label: 'توقف نرم (Ease Out)', formula: 'cubic-bezier(0, 0, 0.2, 1)' },
            { name: '--zen-ease-in-out', label: 'توازن سرعت (Ease In Out)', formula: 'cubic-bezier(0.4, 0, 0.2, 1)' },
            { name: '--zen-ease-spring', label: 'کشش فنری فیزیکی (Spring)', formula: 'cubic-bezier(0.34, 1.56, 0.64, 1)' },
            { name: '--zen-ease-bounce', label: 'جهش بانس در مقصد (Bounce)', formula: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)' }
        ];
        this.snippet = `:root {
  --zen-duration-fast:    150ms;
  --zen-duration-normal:  250ms;
  --zen-duration-slow:    400ms;
  --zen-duration-slower:  600ms;

  --zen-ease-in:      cubic-bezier(0.4, 0, 1, 1);
  --zen-ease-out:     cubic-bezier(0, 0, 0.2, 1);
  --zen-ease-in-out:  cubic-bezier(0.4, 0, 0.2, 1);
  --zen-ease-spring:  cubic-bezier(0.34, 1.56, 0.64, 1);
  --zen-ease-bounce:  cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --zen-duration-fast:   0ms;
    --zen-duration-normal: 0ms;
    --zen-duration-slow:   0ms;
    --zen-duration-slower: 0ms;
  }
}`;
    }
    triggerAnimation() {
        this.boxTriggered.set(!this.boxTriggered());
    }
    setEasing(event) {
        const target = event.target;
        this.selectedEasing.set(target.value);
    }
    setDuration(event) {
        const target = event.target;
        this.selectedDuration.set(target.value);
    }
}
export default ZenAnimationsDoc;

ZenAnimationsDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl","id":"zen-animations-doc-container"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8 font-sans"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2 font-medium"},[],[],[],[["t","انیمیشن و زمان‌بندی (Animation Tokens)"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","توکن‌های کنترل منحنی سرعت (Easing Curves) و مدت‌زمان نمایش حرکات زنده با الهام از فیزیک طبیعی"]]]]],["e","div",{"class":"p-4 bg-indigo-950/20 border border-indigo-500/15 rounded-2xl flex items-start gap-3 text-slate-300 font-sans"},[],[],[],[["e","span",{"class":"material-icons text-indigo-400 mt-1"},[],[],[],[["t","motion_photos_active"]]],["e","div",{"class":"space-y-1"},[],[],[],[["e","p",{"class":"font-semibold text-sm"},[],[],[],[["t","⚡ احترام به تنظیمات دسترسی (Prefers-Reduced-Motion)"]]],["e","p",{"class":"text-xs text-slate-400 leading-relaxed text-slate-300/80"},[],[],[],[["t"," سیستم انیمیشن Zenith به صورت بومی تنظیمات سیستم‌عامل کاربر در خصوص سرعت فرآیندها را بررسی کرده و در صورت فعال بودن گزینه کاهش حرکت، تمام زمان‌بندی‌ها را به صفر تنزل می‌دهد. "]]]]]]],["e","div",{"class":"grid grid-cols-1 lg:grid-cols-2 gap-6 font-sans"},[],[],[],[["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 space-y-4"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-slate-200 border-b border-slate-200/5 dark:border-[#27272A]/30 pb-2 flex items-center gap-1.5"},[],[],[],[["e","span",{"class":"material-icons text-indigo-400 text-sm"},[],[],[],[["t","science"]]],["t"," تست زنده منحنی‌های سرعت (Easing Curves) "]]],["e","p",{"class":"text-xs text-slate-400 leading-relaxed"},[],[],[],[["t"," یک منحنی انتقال را انتخاب کرده و دکمه را فشار دهید تا سرعت و رفتار جابجایی ذره را ببینید: "]]],["e","div",{"class":"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-4"},[],[],[],[["e","div",{"class":"h-16 bg-slate-900 border border-slate-800/60 rounded-xl relative overflow-hidden flex items-center px-4"},[],[],[],[["e","div",null,[[4,"class","\"w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 shadow-md flex items-center justify-center transition-all absolute left-4\""],[3,"transitionDuration","((\"var(\" + selectedDuration()) + \")\")"],[3,"transitionTimingFunction","((\"var(\" + selectedEasing()) + \")\")"],[3,"transform","(boxTriggered() ? \"translateX(calc(100% + 220px))\" : \"translateX(0)\")"]],[],[],[["e","span",{"class":"w-2 h-2 bg-white rounded-full"},[],[],[],[]]]]]],["e","div",{"class":"grid grid-cols-2 gap-4"},[],[],[],[["e","div",null,[],[],[],[["e","label",{"for":"easing-select","class":"block text-[11px] text-slate-400 mb-1"},[],[],[],[["t","منحنی حرکت (Easing):"]]],["e","select",{"id":"easing-select","class":"w-full bg-slate-900 text-xs text-slate-200 border border-slate-800 p-2 rounded-lg outline-none"},[[0,"value","selectedEasing()"]],[["change","setEasing($event)"]],[],[["for","es","easings","es.name",[["e","option",null,[[0,"value","es.name"]],[],[],[["b",["","es.label",""]]]]],null]]]]],["e","div",null,[],[],[],[["e","label",{"for":"duration-select","class":"block text-[11px] text-slate-400 mb-1"},[],[],[],[["t","سرعت زمان (Duration):"]]],["e","select",{"id":"duration-select","class":"w-full bg-slate-900 text-xs text-slate-200 border border-slate-800 p-2 rounded-lg outline-none"},[[0,"value","selectedDuration()"]],[["change","setDuration($event)"]],[],[["for","dur","durations","dur.name",[["e","option",null,[[0,"value","dur.name"]],[],[],[["b",["","dur.label"," (","dur.val",")"]]]]],null]]]]]]],["e","div",{"class":"flex justify-between items-center pt-2"},[],[],[],[["e","button",{"type":"button","class":"bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-lg px-4 py-2 transition-all"},[],[["click","triggerAnimation()"]],[],[["b",[" ","(boxTriggered() ? \"بازگشت به نقطه شروع\" : \"پرتاب هوشمند ذره\")"," "]]]]]]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 space-y-4"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-slate-200 border-b border-slate-200/5 dark:border-[#27272A]/30 pb-2"},[],[],[],[["t","لیست کامل زمان‌ها و توکن‌ها"]]],["e","div",{"class":"space-y-2 text-xs"},[],[],[],[["e","div",{"class":"grid grid-cols-2 md:grid-cols-4 gap-2"},[],[],[],[["for","dur","durations","dur.name",[["e","div",{"class":"p-3 bg-slate-900 border border-slate-800/80 rounded-xl text-center space-y-1"},[],[],[],[["e","span",{"class":"block font-bold text-indigo-400 font-mono text-[10px]","dir":"ltr"},[],[],[],[["b",["","dur.name",""]]]],["e","span",{"class":"block text-slate-300 font-bold text-[11px]"},[],[],[],[["b",["","dur.label",""]]]],["e","span",{"class":"text-[9px] text-slate-500 font-mono"},[],[],[],[["b",["","dur.val",""]]]]]]],null]]],["e","div",{"class":"space-y-2 mt-4"},[],[],[],[["for","es","easings","es.name",[["e","div",{"class":"p-3 bg-slate-900 border border-slate-800/50 rounded-xl space-y-1.5"},[],[],[],[["e","div",{"class":"flex justify-between items-center text-[10px]"},[],[],[],[["e","span",{"class":"font-bold text-indigo-400 font-mono","dir":"ltr"},[],[],[],[["b",["","es.name",""]]]],["e","span",{"class":"text-slate-300 font-bold"},[],[],[],[["b",["","es.label",""]]]]]],["e","p",{"class":"text-[10px] text-slate-400 font-mono leading-none text-left","dir":"ltr"},[],[],[],[["b",["","es.formula",""]]]]]]],null]]]]]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 font-sans"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-slate-200 mb-3 flex items-center gap-1.5 border-b border-slate-200/10 dark:border-[#27272A]/40 pb-3"},[],[],[],[["e","span",{"class":"material-icons text-sm text-indigo-400"},[],[],[],[["t","code"]]],["t"," تنظیمات توکن در فایل استایل پایه "]]],["e","zen-code-block",{"language":"css"},[[0,"code","snippet"]],[],[],[]]]],["e","zen-doc-api-table",{"title":"جدول توکن‌های انیمیشن و زمان‌بندی (CSS Tokens)"},[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"توکن‌های CSS در فایل استایل سراسری تعریف می‌شوند و بدون وابستگی به جاوااسکریپت در SSR در دسترس هستند.","a11yNote":"کوئری رسانه‌ای prefers-reduced-motion: reduce به صورت خودکار مقادیر مدت زمان را به 0ms کاهش می‌دهد.","edgeNote":"از استفاده از انیمیشن‌های بیش از ۶۰۰ میلی‌ثانیه در اجزای پرتکرار موبایل پرهیز کنید."},[],[],[],[]]]]];
ZenAnimationsDoc.__zenStyles = [];
