// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/demos/basic/basic-demo.ts by react/scripts/generate-docs.mjs — do not edit.
import { ElementRef, inject } from "@portal-docs/runtime";
// Local/Internal Imports of Zenith components & directives
import { atom } from "@portal-docs/zen-shim";
import { selector } from "@portal-docs/zen-shim";
import { createStore } from "@portal-docs/zen-shim";
import { effect } from "@portal-docs/zen-shim";
// Relative imports for internal Zenith elements in `/src/zenith`
import { zenEventBus } from "@portal-docs/zen-shim";
import { ZenBind } from "@portal-docs/zen-shim";
import { ZenReactive } from "@portal-docs/zen-shim";
import { ZenWire } from "@portal-docs/zen-shim";
import { ZenRipple } from "@portal-docs/zen-shim";
import { ZenTypewriter } from "@portal-docs/zen-shim";
import { ZenCountUp } from "@portal-docs/zen-shim";
import { ZenAppear } from "@portal-docs/zen-shim";
export class ZenBasicDemo {
    // Event Tracker
    constructor() {
        this.demoTsCode = `import { atom, selector, effect } from '@zenith/state';
import { zenEventBus } from '@zenith/core/zen-event-bus';

const counter = atom(5);
const doubled = selector([counter], ([n]) => n * 2);
const stopEffect = effect([doubled], ([val]) => {
  zenEventBus.emit('COUNTER_UPDATED', { val });
});`;
        this.demoHtmlCode = `<div class="text-4xl font-mono" zen-bind="countVal">0</div>
<button type="button" zen-ripple zen-on-click="increment">+ افزایش</button>`;
        // UI logs console
        this.eventLogs = [];
        // Angular ElementRef injection compliant with ESLint rules (using inject)
        this.elementRef = inject(ElementRef);
        // --- STATE 1: Atom, Selector, Effect ---
        this.counterAtom = atom(5);
        this.doubleSelector = selector([this.counterAtom], ([count]) => count * 2);
        this.isEvenSelector = selector([this.counterAtom], ([count]) => count % 2 === 0 ? 'زوج' : 'فرد');
        // --- STATE 2: Advanced Store ---
        this.profileStore = createStore({
            initialState: {
                username: 'پویا رحیمی',
                role: 'برنامه‌نویس ارشد',
                status: 'آنلاین'
            }
        });
        // 3. Register Global Event Bus listener to append to UI logs console
        this.unsubscribeBus = zenEventBus.on('*', (data) => {
            this.eventLogs.unshift({
                event: 'EVENT',
                payloadString: JSON.stringify(data),
                timestamp: new Date()
            });
            // Limit to 15 logs in viewport
            if (this.eventLogs.length > 15) {
                this.eventLogs.pop();
            }
        });
        // 4. Register a ZenEffect that executes side effects reactively from our count
        this.unsubscribeEffect = effect([this.counterAtom], ([currentCount]) => {
            console.log('[ZenEffect] Counter Atom changed:', currentCount);
            zenEventBus.emit('COUNTER_EFFECT_TRIGGERED', { count: currentCount });
        });
    }
    ngAfterViewInit() {
        if (typeof document === 'undefined')
            return;
        const host = this.elementRef.nativeElement;
        // Apply standard visual and motion directives
        ZenRipple.apply(host);
        ZenTypewriter.apply(host);
        ZenCountUp.apply(host);
        ZenAppear.apply(host);
        // Apply dynamic bidirectional form mapping
        ZenReactive.applyModel(host, {
            username: this.profileStore // hooks into <input> elements
        });
        // Create declarative DOM updates (State -> View)
        ZenBind.apply(host, {
            countVal: this.counterAtom,
            doubleVal: this.doubleSelector,
            evenOddVal: this.isEvenSelector,
            storeName: selector([this.profileStore], ([store]) => store.username),
            storeNameDisplay: selector([this.profileStore], ([store]) => store.username),
            storeRoleDisplay: selector([this.profileStore], ([store]) => store.role),
            storeStatusDisplay: selector([this.profileStore], ([store]) => store.status)
        });
        // Wire up events dynamically (Wire -> DOM Events)
        ZenWire.wireEvents(host, {
            increment: () => this.increment(),
            decrement: () => this.decrement(),
            reset: () => this.reset(),
            handleUsernameInput: (e) => this.updateUsername(e),
            setDev: () => this.updateRole('برنامه‌نویس ارشد'),
            setDesigner: () => this.updateRole('طراح ارشد رابط کاربری'),
            setManager: () => this.updateRole('مدیر محصول ارشد'),
            toggleStatus: () => this.toggleStatus()
        });
    }
    ngOnDestroy() {
        if (this.unsubscribeBus)
            this.unsubscribeBus();
        if (this.unsubscribeEffect)
            this.unsubscribeEffect();
    }
    // --- Handlers called by ZenWire inside Zenith View Context ---
    increment() {
        this.counterAtom.update(prev => prev + 1);
        zenEventBus.emit('COUNTER_CHANGED', { value: this.counterAtom.get(), type: 'increment' });
    }
    decrement() {
        this.counterAtom.update(prev => prev - 1);
        zenEventBus.emit('COUNTER_CHANGED', { value: this.counterAtom.get(), type: 'decrement' });
    }
    reset() {
        this.counterAtom.set(5);
        zenEventBus.emit('COUNTER_CHANGED', { value: 5, type: 'reset' });
    }
    updateUsername(e) {
        const input = e.target;
        this.profileStore.set({ username: input.value });
        zenEventBus.emit('USER_UPDATE', { field: 'username', value: input.value });
    }
    updateRole(role) {
        this.profileStore.set({ role });
        zenEventBus.emit('USER_UPDATE', { field: 'role', value: role });
    }
    toggleStatus() {
        const current = this.profileStore.get().status;
        const nextStatus = current === 'آنلاین' ? 'مشغول' : current === 'مشغول' ? 'آفلاین' : 'آنلاین';
        this.profileStore.set({ status: nextStatus });
        zenEventBus.emit('USER_UPDATE', { field: 'status', value: nextStatus });
    }
    // --- Angular Local helpers ---
    triggerManualEvent(eventName, payload) {
        zenEventBus.emit(eventName, { message: payload });
    }
    clearLogs() {
        this.eventLogs = [];
    }
}

ZenBasicDemo.__zenTemplate = [["e","div",{"class":"space-y-8 max-w-7xl mx-auto p-4 md:p-8 text-slate-300 select-none pb-16"},[],[],[],[["e","div",{"zen-appear":"zen-fade-in","class":"border-b border-[#27272A] pb-6 mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4"},[],[],[],[["e","div",null,[],[],[],[["e","h1",{"class":"text-3xl font-bold tracking-tight text-white mb-2"},[],[],[],[["t","دموی جامع امکانات پایه‌ای زنیث"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","یک پیش‌نمایش تعاملی کاملاً بومی از سیستم مدیریت حالت واکنشی، بایندینگ اعلانی، دایرکتیوهای هسته و رویدادهای زنیث"]]]]],["e","div",{"class":"flex items-center gap-3 shrink-0"},[],[],[],[["e","span",{"class":"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs rounded-full flex items-center gap-1.5"},[],[],[],[["e","span",{"class":"w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"},[],[],[],[]],["t"," هسته زنیث فعال است "]]]]]]],["e","div",{"class":"grid grid-cols-1 lg:grid-cols-2 gap-8"},[],[],[],[["e","zen-card",null,[],[],[],[["e","div",{"slot":"header","class":"flex items-center gap-3"},[],[],[],[["e","span",{"class":"material-icons text-indigo-400"},[],[],[],[["t","donut_large"]]],["e","span",null,[],[],[],[["t","۱. مدیریت حالت واکنشی (Atom & Selector)"]]]]],["e","div",{"slot":"content","class":"space-y-6"},[],[],[],[["e","p",{"class":"text-sm text-slate-400 leading-relaxed"},[],[],[],[["t"," در لایه مدیریت حالت زنیث، هر "],["e","code",null,[],[],[],[["t","ZenAtom"]]],["t"," یک اتم داده کوچک و مستقل است. با استفاده از "],["e","code",null,[],[],[],[["t","ZenSelector"]]],["t"," می‌توان حالت‌های مشتق‌شده را به شکل خودکار و بهینه‌سازی شده محاسبه نمود. "]]],["e","div",{"class":"bg-[#09090B] p-6 rounded-xl border border-[#27272A] flex flex-col items-center justify-center gap-4"},[],[],[],[["e","span",{"class":"text-[10px] uppercase font-bold tracking-wider text-slate-500"},[],[],[],[["t","مقدار اتم (تغییر از طریق کلیک یا دکمه‌های زیر)"]]],["e","div",{"class":"text-6xl font-mono font-bold text-indigo-400","zen-bind":"countVal"},[],[],[],[["t","0"]]],["e","div",{"class":"flex items-center gap-3 mt-1"},[],[],[],[["e","button",{"class":"px-4 py-2 bg-zinc-800 text-slate-200 hover:bg-zinc-700 rounded transition-all focus:outline-none","zen-ripple":"","zen-on-click":"decrement"},[],[],[],[["t","- کاهش"]]],["e","button",{"class":"px-4 py-2 bg-zinc-800 text-slate-200 hover:bg-zinc-700 rounded transition-all focus:outline-none","zen-ripple":"","zen-on-click":"reset"},[],[],[],[["t","ریست"]]],["e","button",{"class":"px-4 py-2 bg-indigo-600 text-white hover:bg-indigo-500 rounded transition-all focus:outline-none","zen-ripple":"","zen-on-click":"increment"},[],[],[],[["t","+ افزایش"]]]]]]],["e","div",{"class":"grid grid-cols-2 gap-4 text-xs"},[],[],[],[["e","div",{"class":"bg-zinc-900 border border-zinc-800/80 rounded-xl p-4 flex flex-col gap-1"},[],[],[],[["e","span",{"class":"text-slate-500"},[],[],[],[["t","مقدار دوبرابر (Selector):"]]],["e","span",{"class":"text-rose-400 text-xl font-mono font-bold","zen-bind":"doubleVal"},[],[],[],[["t","0"]]]]],["e","div",{"class":"bg-zinc-900 border border-zinc-800/80 rounded-xl p-4 flex flex-col gap-1"},[],[],[],[["e","span",{"class":"text-slate-500"},[],[],[],[["t","وضعیت زوج/فرد (Selector):"]]],["e","span",{"class":"text-emerald-400 text-xl font-bold","zen-bind":"evenOddVal"},[],[],[],[["t","زوج"]]]]]]]]]]],["e","zen-card",null,[],[],[],[["e","div",{"slot":"header","class":"flex items-center gap-3"},[],[],[],[["e","span",{"class":"material-icons text-purple-400"},[],[],[],[["t","admin_panel_settings"]]],["e","span",null,[],[],[],[["t","۲. استور شیئی ساختاریافته (ZenStore)"]]]]],["e","div",{"slot":"content","class":"space-y-6"},[],[],[],[["e","p",{"class":"text-sm text-slate-400 leading-relaxed"},[],[],[],[["t"," برای مدیریت حالات غیر ابتدایی و ساختارمند فرم، "],["e","code",null,[],[],[],[["t","ZenStore"]]],["t"," بهترین گزینه است. این استور به‌روزرسانی‌های جزئی (Partial) را پشتیبانی نموده و بازخوردهای رندر بیهوده را کاهش می‌دهد. "]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","div",{"class":"space-y-1"},[],[],[],[["e","label",{"for":"basic-demo-username","class":"text-[10px] uppercase font-bold tracking-wider text-slate-500"},[],[],[],[["t","تغییر نام کاربر (اتصال دوطرفه به استور)"]]],["e","input",{"id":"basic-demo-username","type":"text","class":"w-full border border-[#27272A] bg-[#09090B] rounded px-3 py-2 text-sm text-slate-200 focus:border-indigo-500/50 outline-none","zen-bind":"storeName","zen-on-input":"handleUsernameInput","placeholder":"نام را تایپ نمایید..."},[],[],[],[]]]],["e","div",{"class":"space-y-2"},[],[],[],[["e","span",{"class":"block text-[10px] uppercase font-bold tracking-wider text-slate-500"},[],[],[],[["t","تغییر نقش کاربری"]]],["e","div",{"class":"flex gap-2"},[],[],[],[["e","button",{"class":"flex-1 bg-zinc-800 hover:bg-zinc-700/80 text-xs text-slate-300 py-2 rounded transition-all cursor-pointer","zen-on-click":"setDev"},[],[],[],[["t","برنامه‌نویس"]]],["e","button",{"class":"flex-1 bg-zinc-800 hover:bg-zinc-700/80 text-xs text-slate-300 py-2 rounded transition-all cursor-pointer","zen-on-click":"setDesigner"},[],[],[],[["t","طراح گرافیک"]]],["e","button",{"class":"flex-1 bg-zinc-800 hover:bg-zinc-700/80 text-xs text-slate-300 py-2 rounded transition-all cursor-pointer","zen-on-click":"setManager"},[],[],[],[["t","مدیر پروژه"]]]]]]],["e","button",{"class":"w-full bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 text-xs py-2 rounded border border-indigo-500/20 font-medium transition-all cursor-pointer","zen-on-click":"toggleStatus"},[],[],[],[["t"," تغییر وضعیت کنونی کاربر "]]]]],["e","div",{"class":"p-4 bg-[#09090B] border border-[#27272A] rounded-xl"},[],[],[],[["e","span",{"class":"text-slate-500 text-xs block mb-2"},[],[],[],[["t","مقادیر واکنش‌گرای واقعی درون استور:"]]],["e","div",{"class":"grid grid-cols-3 gap-2 font-mono text-xs text-center"},[],[],[],[["e","div",{"class":"p-2.5 bg-zinc-900 rounded-lg"},[],[],[],[["e","div",{"class":"text-slate-500 mb-1"},[],[],[],[["t","نام:"]]],["e","strong",{"class":"text-slate-200","zen-bind":"storeNameDisplay"},[],[],[],[["t","..."]]]]],["e","div",{"class":"p-2.5 bg-zinc-900 rounded-lg"},[],[],[],[["e","div",{"class":"text-slate-500 mb-1"},[],[],[],[["t","نقش:"]]],["e","strong",{"class":"text-slate-200","zen-bind":"storeRoleDisplay"},[],[],[],[["t","..."]]]]],["e","div",{"class":"p-2.5 bg-zinc-900 rounded-lg"},[],[],[],[["e","div",{"class":"text-slate-500 mb-1"},[],[],[],[["t","وضعیت:"]]],["e","strong",{"class":"text-emerald-400","zen-bind":"storeStatusDisplay"},[],[],[],[["t","..."]]]]]]]]]]]]],["e","zen-card",{"class":"col-span-1 lg:col-span-2"},[],[],[],[["e","div",{"slot":"header","class":"flex items-center justify-between w-full"},[],[],[],[["e","div",{"class":"flex items-center gap-3"},[],[],[],[["e","span",{"class":"material-icons text-emerald-400"},[],[],[],[["t","directions_bus"]]],["e","span",null,[],[],[],[["t","۳. اتوبوس رویداد سراسری (ZenEventBus)"]]]]],["e","button",{"class":"text-xs bg-zinc-800 hover:bg-zinc-700 text-slate-300 px-3 py-1.5 rounded transition-all"},[],[["click","clearLogs()"]],[],[["t","پاکسازی رویدادها"]]]]],["e","div",{"slot":"content","class":"space-y-4"},[],[],[],[["e","p",{"class":"text-sm text-slate-400"},[],[],[],[["t"," سیستم اتوبوس رویداد ("],["e","code",null,[],[],[],[["t","ZenEventBus"]]],["t",") امکان ارتباط از نوع Pub/Sub را بدون چفت‌شدگی (Loose Coupling) فراهم می‌سازد. هر فعالیتی در دموهای بالا انجام دهید، یک رویداد در اتوبوس منتشر کرده و کنسول شبیه‌ساز پایینی آن را مستقیماً شنود و ثبت می‌کند: "]]],["e","div",{"class":"bg-[#09090B] p-4 rounded-xl border border-[#27272A] min-h-[140px] max-h-[220px] overflow-y-auto font-mono text-xs space-y-2"},[],[],[],[["if",[["(eventLogs.length === 0)",null,[["e","div",{"class":"text-center text-slate-600 mt-8"},[],[],[],[["t","هیچ رویدادی تاکنون دریافت نشده است. فعالیتی در دکمه‌ها یا فیلدهای بالا داشته باشید."]]]]]]],["for","log","eventLogs","log.timestamp",[["e","div",{"class":"flex items-center justify-between border-b border-[#27272A]/50 pb-1.5 text-slate-400"},[],[],[],[["e","div",{"class":"flex items-center gap-2"},[],[],[],[["e","span",{"class":"text-indigo-400 font-bold"},[],[],[],[["b",["@ [","log.event","]"]]]],["e","span",{"class":"text-slate-200"},[],[],[],[["b",["","log.payloadString",""]]]]]],["e","span",{"class":"text-slate-600 font-light text-[10px]"},[],[],[],[["b",["","__zenPipe(\"date\", log.timestamp, \"HH:mm:ss.SSS\")",""]]]]]]],null]]],["e","div",{"class":"flex flex-col sm:flex-row gap-3"},[],[],[],[["e","button",{"class":"flex-1 bg-zinc-900 hover:bg-zinc-800 border border-[#27272A] text-slate-300 py-2.5 rounded text-xs flex items-center justify-center gap-2 cursor-pointer"},[],[["click","triggerManualEvent(\"ALERT_TRIGGERED\", \"هشدار دستی از دکمه انگولار!\")"]],[],[["e","span",{"class":"material-icons text-sm text-amber-400"},[],[],[],[["t","warning"]]],["t"," ارسال رویداد دستی ALERT_TRIGGERED "]]],["e","button",{"class":"flex-1 bg-zinc-900 hover:bg-zinc-800 border border-[#27272A] text-slate-300 py-2.5 rounded text-xs flex items-center justify-center gap-2 cursor-pointer"},[],[["click","triggerManualEvent(\"SYS_PING\", \"پینگ در ثانیه جاری\")"]],[],[["e","span",{"class":"material-icons text-sm text-sky-400"},[],[],[],[["t","info"]]],["t"," ارسال رویداد دستی SYS_PING "]]]]]]]]],["e","zen-card",{"class":"col-span-1 lg:col-span-2"},[],[],[],[["e","div",{"slot":"header","class":"flex items-center gap-3"},[],[],[],[["e","span",{"class":"material-icons text-rose-400"},[],[],[],[["t","auto_awesome"]]],["e","span",null,[],[],[],[["t","۴. جلوه‌های تعاملی و انیمیشنی بومی زنیث"]]]]],["e","div",{"slot":"content","class":"grid grid-cols-1 md:grid-cols-3 gap-6"},[],[],[],[["e","div",{"class":"bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-2"},[],[],[],[["e","h4",{"class":"text-xs font-bold text-slate-400 uppercase tracking-wider"},[],[],[],[["t","تایپ ماشین‌تحریر (ZenTypewriter)"]]],["e","p",{"class":"text-xs text-slate-500"},[],[],[],[["t","متن به آرامی و به صورت زنده کاراکتر به کاراکتر تایپ می‌شود:"]]],["e","div",{"class":"bg-[#09090B] p-3 rounded border border-zinc-800/80 min-h-[50px] flex items-center"},[],[],[],[["e","div",{"class":"text-sm font-semibold text-rose-400","zen-typewriter":"کیت رابط کاربری زنیث، همواره سریع، پایدار و پویا","data-zen-speed":"100"},[],[],[],[]]]]]],["e","div",{"class":"bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-2"},[],[],[],[["e","h4",{"class":"text-xs font-bold text-slate-400 uppercase tracking-wider"},[],[],[],[["t","شمارنده انیمیشنی (ZenCountUp)"]]],["e","p",{"class":"text-xs text-slate-500"},[],[],[],[["t","انتقال انیمیشنی رقم ارسالی به روش بهینه:"]]],["e","div",{"class":"bg-[#09090B] p-3 rounded border border-zinc-800/80 flex items-center justify-between"},[],[],[],[["e","div",null,[],[],[],[["e","div",{"class":"text-3xl font-mono font-bold text-emerald-400 inline","zen-count-up":"14850","data-zen-duration":"2500"},[],[],[],[["t","0"]]],["e","span",{"class":"text-[10px] text-slate-500 font-medium mr-1.5"},[],[],[],[["t","بار دانلود"]]]]],["e","span",{"class":"px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-[10px] rounded border border-emerald-500/20"},[],[],[],[["t","زنده"]]]]]]],["e","div",{"class":"bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-2"},[],[],[],[["e","h4",{"class":"text-xs font-bold text-slate-400 uppercase tracking-wider"},[],[],[],[["t","بازخورد کلیک موج (ZenRipple)"]]],["e","p",{"class":"text-xs text-slate-500"},[],[],[],[["t","بر روی عنصر زیر کلیک کنید تا افکت موجی زیبا را به دفعات تجربه کنید:"]]],["e","div",{"class":"p-4 bg-indigo-900/10 border border-indigo-500/20 text-indigo-300 rounded text-center text-xs font-medium cursor-pointer transition-all select-none hover:bg-indigo-900/20 relative overflow-hidden","zen-ripple":""},[],[],[],[["t"," ناحیه بازخورد موج واکنشی زنیث "]]]]]]]]]]],["e","section",{"class":"space-y-4"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-white"},[],[],[],[["t","کد نمونه استفاده از Atom، Store و Directives"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","demoTsCode"]],[],[],[]],["e","zen-code-block",{"language":"html"},[[0,"code","demoHtmlCode"]],[],[],[]]]],["e","zen-doc-notes",{"ssrNote":"تمامی دایرکتیوها (ZenBind, ZenWire, ZenRipple) در ngAfterViewInit روی DOM مرورگر اعمال می‌شوند تا SSR بدون خطا اجرا شود.","a11yNote":"دکمه‌های کنترلی و ورودی‌ها با برچسب‌های label/for متصل هستند و رویدادهای اتوبوس در ناحیه قابل خواندن نمایش داده می‌شوند.","edgeNote":"برای جلوگیری از نشت حافظه، اشتراک zenEventBus و effect حتماً در ngOnDestroy لغو می‌شوند."},[],[],[],[]]]]];
ZenBasicDemo.__zenStyles = ["\n    @keyframes fadeIn {\n      from { opacity: 0; transform: translateY(12px); }\n      to { opacity: 1; transform: translateY(0); }\n    }\n    .zen-fade-in {\n      animation: fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;\n    }\n  "];
