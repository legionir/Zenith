// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/native/zen-haptics.ts by react/scripts/generate-docs.mjs — do not edit.
import { ZenHaptics } from "@portal-docs/zen-shim";
export class ZenHapticsDoc {
    constructor() {
        this.isVibrating = false;
        this.vibrateTimer = null;
        this.tsExample = `
import { ZenHaptics } from '@zenith/services';

// ۱. لرزش کوتاه و ضربتی هنگام لمس دکمه لیست یا تب‌ها
function onTabClick() {
  ZenHaptics.vibrate('light');
}

// ۲. وقوع مواردی مانند ورود تراکنش یا خرید موفق
function onPurchaseComplete() {
  ZenHaptics.vibrate('success');
}

// ۳. هشدار یا اشتباه بودن فرم‌ها
function onValidationError() {
  ZenHaptics.vibrate('error');
}

// ۴. ایجاد ارتعاش با فرکانس زمانی متغیر و شخصی‌سازی‌شده (بر حسب میلی‌ثانیه)
function playRetroHapticPattern() {
  // ۱۰۰ میلی‌ثانیه کارکرد، ۵۰ میلی‌ثانیه خاموشی، ۱۵۰ میلی‌ثانیه لرزش نهایی
  ZenHaptics.vibrate([100, 50, 150]);
}
`;
    }
    triggerHaptic(type) {
        ZenHaptics.vibrate(type);
        this.sparkSimulator(type === 'heavy' || type === 'error' ? 500 : 250);
    }
    triggerCustomHaptic() {
        const pattern = [100, 50, 150, 50, 200];
        ZenHaptics.vibrate(pattern);
        this.sparkSimulator(600);
    }
    sparkSimulator(dur) {
        if (this.vibrateTimer) {
            clearTimeout(this.vibrateTimer);
        }
        this.isVibrating = true;
        this.vibrateTimer = setTimeout(() => {
            this.isVibrating = false;
        }, dur);
    }
}

ZenHapticsDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2"},[],[],[],[["t","بازخورد بیمس (ZenHaptics)"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","یک سرویس قدرتمند لرزش سخت‌افزاری (Haptic Feedback) جهت ارائه بازخورد لمسی پویا به کاربر در ازای فشرده شدن کلیدها، وقوع خطاها، موفقیت آمیز بودن فرآیندها یا رخدادهای درون بازی. دارای ساختار مکانیزم الگوی پالس صوتی و لرزشی هماهنگ."]]]]],["e","div",{"class":"grid grid-cols-1 lg:grid-cols-3 gap-6"},[],[],[],[["e","div",{"class":"lg:col-span-2 bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-200 mb-1"},[],[],[],[["t","۱. محرک‌های بازخورد لمسی (Haptic Triggers)"]]],["e","p",{"class":"text-xs text-slate-400 mb-6"},[],[],[],[["t","با فشردن کلیدهای زیر، افکت‌های مختلف موتور لرزش دستگاه همراه خود را تست کنید."]]],["e","div",{"class":"grid grid-cols-2 gap-3"},[],[],[],[["e","button",{"class":"flex flex-col items-center justify-center p-4 bg-slate-900 border border-slate-800 hover:border-indigo-500/40 rounded-xl transition-all hover:bg-slate-800/50 group text-right"},[],[["click","triggerHaptic(\"light\")"]],[],[["e","span",{"class":"text-xs font-bold text-slate-200 group-hover:text-indigo-400"},[],[],[],[["t","ضربه سبک"]]],["e","span",{"class":"text-[10px] text-slate-500 font-mono mt-1"},[],[],[],[["t","vibrate('light')"]]]]],["e","button",{"class":"flex flex-col items-center justify-center p-4 bg-slate-900 border border-slate-800 hover:border-indigo-500/40 rounded-xl transition-all hover:bg-slate-800/50 group text-right"},[],[["click","triggerHaptic(\"medium\")"]],[],[["e","span",{"class":"text-xs font-bold text-slate-200 group-hover:text-indigo-400"},[],[],[],[["t","ضربه متوسط"]]],["e","span",{"class":"text-[10px] text-slate-500 font-mono mt-1"},[],[],[],[["t","vibrate('medium')"]]]]],["e","button",{"class":"flex flex-col items-center justify-center p-4 bg-slate-900 border border-slate-800 hover:border-indigo-500/40 rounded-xl transition-all hover:bg-slate-800/50 group text-right"},[],[["click","triggerHaptic(\"heavy\")"]],[],[["e","span",{"class":"text-xs font-bold text-slate-200 group-hover:text-indigo-400"},[],[],[],[["t","ضربه شدید"]]],["e","span",{"class":"text-[10px] text-slate-500 font-mono mt-1"},[],[],[],[["t","vibrate('heavy')"]]]]],["e","button",{"class":"flex flex-col items-center justify-center p-4 bg-slate-900 border border-slate-800 hover:border-emerald-500/40 rounded-xl transition-all hover:bg-slate-800/50 group text-right"},[],[["click","triggerHaptic(\"success\")"]],[],[["e","span",{"class":"text-xs font-bold text-emerald-400 group-hover:text-emerald-300"},[],[],[],[["t","الگوی موفقیت"]]],["e","span",{"class":"text-[10px] text-slate-500 font-mono mt-1"},[],[],[],[["t","vibrate('success')"]]]]],["e","button",{"class":"flex flex-col items-center justify-center p-4 bg-slate-900 border border-slate-800 hover:border-amber-500/40 rounded-xl transition-all hover:bg-slate-800/50 group text-right"},[],[["click","triggerHaptic(\"warning\")"]],[],[["e","span",{"class":"text-xs font-bold text-amber-400 group-hover:text-amber-300"},[],[],[],[["t","الگوی هشدار"]]],["e","span",{"class":"text-[10px] text-slate-500 font-mono mt-1"},[],[],[],[["t","vibrate('warning')"]]]]],["e","button",{"class":"flex flex-col items-center justify-center p-4 bg-slate-900 border border-slate-800 hover:border-rose-500/40 rounded-xl transition-all hover:bg-slate-800/50 group text-right"},[],[["click","triggerHaptic(\"error\")"]],[],[["e","span",{"class":"text-xs font-bold text-rose-400 group-hover:text-rose-300"},[],[],[],[["t","الگوی رخ دادن خطا"]]],["e","span",{"class":"text-[10px] text-slate-500 font-mono mt-1"},[],[],[],[["t","vibrate('error')"]]]]]]],["e","button",{"class":"w-full mt-4 flex items-center justify-center gap-2 bg-indigo-600/10 hover:bg-indigo-600/20 border border-indigo-500/30 text-indigo-300 py-3 rounded-xl font-semibold text-xs transition-all active:scale-98"},[],[["click","triggerCustomHaptic()"]],[],[["t"," اجرای لرزش سفارشی متناوب: "],["e","span",{"class":"font-mono text-[10px] bg-slate-950 px-2 py-0.5 rounded text-indigo-400"},[],[],[],[["t","[100, 50, 150, 50, 200]"]]]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 flex flex-col items-center justify-center relative overflow-hidden"},[],[],[],[["e","h4",{"class":"text-sm font-semibold text-slate-200 absolute top-4 right-4"},[],[],[],[["t","۲. شبیه‌ساز تصویری لمس"]]],["e","div",{"class":"w-24 h-44 rounded-[2rem] border-4 border-slate-800 bg-slate-950 relative flex items-center justify-center transition-transform mt-6"},[[2,"animate-shake","isVibrating"]],[],[],[["e","div",{"class":"absolute top-2 w-10 h-3 bg-slate-800 rounded-full"},[],[],[],[]],["if",[["isVibrating",null,[["e","div",{"class":"absolute inset-0 rounded-[1.7rem] bg-indigo-500/10 border-2 border-indigo-500/30 animate-ping"},[],[],[],[]],["e","div",{"class":"absolute inset-2 rounded-[1.5rem] bg-indigo-500/20 border-2 border-indigo-400/40 animate-ping delay-100"},[],[],[],[]]]]]],["e","svg",{"xmlns":"http://www.w3.org/2000/svg","class":"w-8 h-8 text-slate-700 transition-colors","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","viewBox":"0 0 24 24"},[[2,"text-indigo-400","isVibrating"]],[],[],[["e","path",{"d":"M11 17a1 1 0 0 1 2 0v2a1 1 0 0 1-2 0z"},[],[],[],[],1],["e","path",{"d":"m18 8 2-2"},[],[],[],[],1],["e","path",{"d":"m14 4 1-2"},[],[],[],[],1],["e","path",{"d":"m20 14 2 1"},[],[],[],[],1],["e","path",{"d":"m4 14-2 1"},[],[],[],[],1],["e","path",{"d":"m6 6-2-2"},[],[],[],[],1],["e","path",{"d":"M18 13a6 6 0 0 0-12 0"},[],[],[],[],1]],1]]],["e","div",{"class":"mt-4 text-center"},[],[],[],[["e","span",{"class":"text-xs font-semibold"},[[2,"text-indigo-400","isVibrating"],[2,"text-slate-500","(!isVibrating)"]],[],[],[["b",[" ","(isVibrating ? \"در حال پالس ارتعاشی...\" : \"آماده دریافت ورودی\")"," "]]]]]]]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-8 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","پیاده‌سازی در پروژه‌های مختلف (TS)"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsExample"]],[],[],[]]]]]]];
ZenHapticsDoc.__zenStyles = [];
