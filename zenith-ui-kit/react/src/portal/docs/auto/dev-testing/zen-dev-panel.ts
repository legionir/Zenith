// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/dev-testing/zen-dev-panel.ts by react/scripts/generate-docs.mjs — do not edit.
import { ZenDevPanel, ZenDevRegistry } from "@portal-docs/zen-shim";
export class ZenDevPanelDoc {
    constructor() {
        this.cheatCode = `import { ZenDevPanel } from '@zenith/dev';

/**
 * پیکربندی مجزای پنل مانیتورینگ
 */
ZenDevPanel.init({
  position: 'bottom-right',
  tabs: ['state', 'events', 'network', 'performance', 'a11y']
});`;
    }
    ngOnInit() {
        // Initialize the ZenDevPanel live so they can instantly see and use it!
        ZenDevPanel.init({
            position: 'bottom-right'
        });
        // Seed some initial registry data for demo
        ZenDevRegistry.logEvent('auth:init', { offlineCachedSession: false });
        ZenDevRegistry.logNetwork('https://api.zenith.dev/v1/auth/session', 'GET', 200, 'fetch');
        ZenDevRegistry.logPerformance('App Module Initialize Bootstrap', 8.24);
    }
    emitMockEvent(name) {
        if (!name)
            return;
        // Emit inside ZenDevRegistry manually
        ZenDevRegistry.logEvent(name, {
            userId: 104,
            role: 'developer',
            sessionExpires: '30m',
            clientDetails: 'Zenith Angular Dev Environment'
        });
    }
    simulateNetwork(url, method, status) {
        ZenDevRegistry.logNetwork(url, method, status, 'fetch');
    }
    logMockPerf(name) {
        if (!name)
            return;
        ZenDevRegistry.logPerformance(name, Math.random() * 45 + 5);
    }
}
export default ZenDevPanelDoc;

ZenDevPanelDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl","id":"zen-dev-panel-doc-container"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2 font-sans"},[],[],[],[["t","پنل توسعه زنده (ZenDevPanel)"]]],["e","p",{"class":"text-slate-400 font-sans"},[],[],[],[["t","یک ابزار قدرتمند بومی که به صورت مستقیم وضعیت برنامه‌ها، رویدادهای گذرگاه رویداد، درخواست‌های شبکه و ممیزی دسترسی‌پذیری را در مرورگر مانیتور می‌کند."]]]]],["e","div",{"class":"p-4 bg-indigo-950/20 border border-indigo-500/15 rounded-2xl flex items-start gap-3 text-slate-300 font-sans"},[],[],[],[["e","span",{"class":"material-icons text-indigo-400 mt-1"},[],[],[],[["t","info"]]],["e","div",{"class":"space-y-1"},[],[],[],[["e","p",{"class":"font-semibold text-sm"},[],[],[],[["t","💡 فعال‌سازی خودکار پنل نمونه در صفحه جاری!"]]],["e","p",{"class":"text-xs text-slate-400 leading-relaxed"},[],[],[],[["t","به محض ورود به این بخش، دکمه شناور "],["e","code",{"class":"bg-[#1e1b4b] text-indigo-400 px-1 py-0.5 rounded text-[10px] font-mono font-bold"},[],[],[],[["t","Z-Dev"]]],["t"," در گوشه پایین سمت راست نمایشگر ظاهر گردیده است. روی آن کلیک کنید تا پنل توسعه را به طور زنده کنترل کنید."]]]]]]],["e","div",{"class":"grid grid-cols-1 lg:grid-cols-2 gap-6 font-sans"},[],[],[],[["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 space-y-6"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-emerald-400 flex items-center gap-1.5 pb-3 border-b border-slate-200/10 dark:border-[#27272A]/40"},[],[],[],[["e","span",{"class":"material-icons text-sm"},[],[],[],[["t","dashboard"]]],["t"," کارگاه تعاملی تولید لاگ‌ها در پنل توسعه "]]],["e","p",{"class":"text-xs text-slate-400 leading-relaxed"},[],[],[],[["t"," با کلیک روی دکمه‌های زیر، درخواست‌های شبیه‌سازی‌شده به پنل توسعه تزریق نمایید تا بلافاصله تغییرات را ببینید: "]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","div",{"class":"p-4 bg-slate-950/80 rounded-xl border border-slate-900 border-dashed space-y-3"},[],[],[],[["e","span",{"class":"block text-xs font-semibold text-slate-300"},[],[],[],[["t","۱. شبیه‌سازی ایجاد رویداد در گذرگاه (ZenEventBus)"]]],["e","div",{"class":"flex gap-2"},[],[],[],[["e","input",{"type":"text","value":"user:login_success","placeholder":"نام رویداد","class":"flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-100 font-mono text-left","dir":"ltr"},[],[],["eventNameInput"],[]],["e","button",{"class":"bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-1.5 rounded-lg text-xs font-bold transition-all active:scale-95"},[],[["click","emitMockEvent(eventNameInput.value)"]],[],[["t"," ارسال رویداد "]]]]]]],["e","div",{"class":"p-4 bg-slate-950/80 rounded-xl border border-slate-900 border-dashed space-y-3"},[],[],[],[["e","span",{"class":"block text-xs font-semibold text-slate-300"},[],[],[],[["t","۲. شبیه‌سازی درخواست شبکه (Network API)"]]],["e","div",{"class":"grid grid-cols-2 gap-2 text-center"},[],[],[],[["e","button",{"class":"p-2 bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded-lg text-[11px] text-slate-300 transition-all flex items-center justify-center gap-1"},[],[["click","simulateNetwork(\"https://api.zenith.dev/v1/orders\", \"POST\", 201)"]],[],[["e","span",{"class":"w-2 height-2 bg-emerald-500 rounded-full inline-block"},[],[],[],[]],["t"," درخواست موفق (201) "]]],["e","button",{"class":"p-2 bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded-lg text-[11px] text-slate-300 transition-all flex items-center justify-center gap-1"},[],[["click","simulateNetwork(\"https://api.zenith.dev/v1/checkout\", \"GET\", 400)"]],[],[["e","span",{"class":"w-2 height-2 bg-rose-500 rounded-full inline-block"},[],[],[],[]],["t"," درخواست خطا (400) "]]]]]]],["e","div",{"class":"p-4 bg-slate-950/80 rounded-xl border border-slate-900 border-dashed space-y-3"},[],[],[],[["e","span",{"class":"block text-xs font-semibold text-slate-300"},[],[],[],[["t","۳. ثبت لاگ کارایی رندر کامپوننت (Perf Marker)"]]],["e","div",{"class":"flex gap-2"},[],[],[],[["e","input",{"type":"text","value":"VirtualList Scroll Render","placeholder":"نام بخش","class":"flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-100 font-mono text-left","dir":"ltr"},[],[],["perfNameInput"],[]],["e","button",{"class":"bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-1.5 rounded-lg text-xs font-bold transition-all active:scale-95"},[],[["click","logMockPerf(perfNameInput.value)"]],[],[["t"," ثبت عملکرد "]]]]]]]]]]],["e","div",{"class":"space-y-6"},[],[],[],[["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-slate-200 mb-4 flex items-center gap-1.5 border-b border-slate-200/10 dark:border-[#27272A]/40 pb-3"},[],[],[],[["e","span",{"class":"material-icons text-sm text-indigo-400"},[],[],[],[["t","code"]]],["t"," راهنمای راه‌اندازی و استفاده در اپلیکیشن "]]],["e","p",{"class":"text-xs text-slate-400 leading-relaxed mb-4"},[],[],[],[["t"," کافیست در فایل اصلی راه‌اندازی مروگر (مانند "],["e","code",{"class":"text-pink-400 font-mono"},[],[],[],[["t","main.ts"]]],["t",") یا در فاز اولیه ماژول مربوطه، متد "],["e","code",{"class":"text-pink-400 font-mono"},[],[],[],[["t","ZenDevPanel.init"]]],["t"," را صدا بزنید تا در محیط توسعه فعال شود. "]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","cheatCode"]],[],[],[]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-slate-200 mb-4 flex items-center gap-1.5 border-b border-slate-200/10 dark:border-[#27272A]/40 pb-3"},[],[],[],[["e","span",{"class":"material-icons text-sm text-indigo-400"},[],[],[],[["t","help_outline"]]],["t"," ویژگی‌های هسته تفکیک شده "]]],["e","ul",{"class":"text-xs text-slate-400 space-y-2.5 leading-relaxed list-disc pr-4"},[],[],[],[["e","li",null,[],[],[],[["e","b",null,[],[],[],[["t","بررسی وضعیت داده‌ها (State):"]]],["t"," مشاهده بی‌وقفه اتم‌ها و استورهای سراسری با پتانسیل کلیک و تغییری زنده."]]],["e","li",null,[],[],[],[["e","b",null,[],[],[],[["t","نگهبانی شبکه (Network Tracker):"]]],["t"," مانیتور و لاگ تمام درخواست‌های fetch کلاینت در ثانیه."]]],["e","li",null,[],[],[],[["e","b",null,[],[],[],[["t","ارزیاب خطی دسترسی‌پذیری (A11y Audit):"]]],["t"," یافتن ناهمگونی‌های a11y کدهای DOM بر اساس قالب و قوانین فشرده بومی."]]]]]]]]]]]]]];
ZenDevPanelDoc.__zenStyles = [];
