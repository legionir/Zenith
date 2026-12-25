// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/pwa/zen-pwa.ts by react/scripts/generate-docs.mjs — do not edit.
import { ZenPWA } from "@portal-docs/zen-shim";
import { Zen, ZenNotificationManager } from "@portal-docs/zen-shim";
export class ZenPWADoc {
    constructor() {
        this.isSWSupported = false;
        this.installStatus = 'آماده برای دریافت';
        this.hasInstallPrompt = false;
        this.showCustomBanner = false;
        this.showUpdateModal = false;
        this.logs = [];
        this.unsubscribeUpdate = null;
        this.tsExample = `
import { ZenPWA } from '@zenith/pwa';
import { Zen } from '@zenith/core';

// ۱. راه‌اندازی و ثبت سرویس‌ورکر
async function bootstrapPWA() {
  const success = await ZenPWA.init('/sw.js');
  if (success) {
    console.log('سرویس‌ورکر با موفقیت رجیستر و کنترل شد.');
  }
}

// ۲. مانیتور بنر نصب دستیار
ZenPWA.onInstallAvailable(() => {
  // نمایش بنر نصب سفارشی به کاربر جهت افزایش تعامل
  showMyCustomInstallButton();
});

// ۳. عملکرد دکمه کلیک نصب کاربر
async function clickInstallHandler() {
  const outcome = await ZenPWA.promptInstall();
  console.log('نتیجه نصب:', outcome); // 'accepted' | 'dismissed'
}

// ۴. فرآیند پایش به‌روزرسانی نسخه جدید به صورت بیدرنگ
Zen.on('zen:pwa:update', () => {
  // اطلاع‌رسانی دلنشین به کاربر
  const confirmed = confirm('نسخه جدید بارگذاری شد. اعمال شود؟');
  if (confirmed) {
    ZenPWA.applyUpdate();
  }
});
`;
        this.isSWSupported = typeof navigator !== 'undefined' && 'serviceWorker' in navigator;
        if (this.isSWSupported) {
            this.addLog('پشتیبانی کامل از Service Worker در محیط جاری احراز شد.');
        }
        // Subscribe to Zen event update
        this.unsubscribeUpdate = Zen.on('zen:pwa:update', () => {
            this.addLog('رویداد "zen:pwa:update" با فاز مثبت در EventBus صادر گشت.', 'info');
            this.showUpdateModal = true;
        });
    }
    addLog(text, type = 'success') {
        const now = new Date();
        const timeStr = now.toTimeString().split(' ')[0];
        this.logs.unshift({ time: timeStr, text: `[${type.toUpperCase()}] ${text}` });
        if (this.logs.length > 25) {
            this.logs.pop();
        }
    }
    async registerServiceWorker() {
        this.addLog('آغاز فرآیند دستی ریجستری Service Worker...');
        try {
            const success = await ZenPWA.init('/sw.js');
            if (success) {
                this.addLog('سرویس‌ورکر واقعی با آدرس /sw.js با موفقیت ثبت شد.');
            }
            else {
                this.addLog('ثبت سرویس‌ورکر انجام نشد. پشتیبانی مرورگر را بررسی کنید.');
            }
        }
        catch (err) {
            this.addLog(`خطا در مقداردهی PWA: ${err instanceof Error ? err.message : String(err)}`);
        }
    }
    simulateInstallBanner() {
        this.addLog('شروه شبیه‌سازی سیگنال beforeinstallprompt از مرورگر...');
        this.hasInstallPrompt = true;
        this.showCustomBanner = true;
        this.addLog('بنر اعلان نصب سفارشی با انیمیشن دلنشین فعال گشت.');
    }
    async installPWA() {
        this.addLog('کاربر دکمه "نصب مستقیم" را فشرد. فراخوانی promptInstall...');
        const result = await ZenPWA.promptInstall(); // Will return dismissed since it's mock
        this.addLog(`نتیجه درخواست نصب سیستم وب: ${result}`);
        this.showCustomBanner = false;
        this.hasInstallPrompt = false;
        this.installStatus = result === 'accepted' ? 'نصب شده' : 'رد شده توسط کاربر';
        if (result === 'accepted') {
            ZenNotificationManager.show('اپلیکیشن با موفقیت روی دستگاه نصب شد.', 'success');
        }
    }
    simulateSWUpdate() {
        this.addLog('شبیه‌سازی انتشار بروزرسانی جدید در هاد ریموت سرمور...');
        // Emit Zen PWA update
        Zen.emit('zen:pwa:update');
    }
    applyPWAUpdate() {
        this.showUpdateModal = false;
        this.addLog('کاربر تایید به روزرسانی را صادر کرد. در حال ریفلش و فراخوانی applyUpdate...');
        setTimeout(() => {
            ZenPWA.applyUpdate();
            this.addLog('نوسازی وب‌کش با skipping value انجام پذیرفت.');
        }, 800);
    }
    ngOnDestroy() {
        if (this.unsubscribeUpdate) {
            this.unsubscribeUpdate();
        }
    }
}

ZenPWADoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl","id":"zen-pwa-doc-container"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2"},[],[],[],[["t","مدیریت برنامه‌های وب پیشرونده (ZenPWA)"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","یک واسط مدیریتی یکپارچه جهت پیاده‌سازی و کنترل کامل چرخه عمر اپلیکیشن‌های وب پیشرونده (PWA). شامل پایش بیدرنگ وضعیت دسترسی به نصب، راه‌اندازی شبیه‌ساز به‌روزرسانی سرویس واکر و بارگذاری مجدد هوشمند نرم‌افزار."]]]]],["e","div",{"class":"grid grid-cols-1 lg:grid-cols-2 gap-6"},[],[],[],[["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 flex flex-col justify-between"},[],[],[],[["e","div",null,[],[],[],[["e","div",{"class":"flex items-center justify-between mb-4"},[],[],[],[["e","span",{"class":"text-xs uppercase tracking-wider text-indigo-400 font-bold font-sans"},[],[],[],[["t","وضعیت سخت‌افزاری PWA"]]],["e","div",{"class":"flex items-center gap-1.5 text-xs"},[],[],[],[["if",[["isSWSupported",null,[["e","span",{"class":"inline-block w-2 h-2 rounded-full bg-emerald-500"},[],[],[],[]],["e","span",{"class":"text-emerald-400 font-sans"},[],[],[],[["t","Service Worker مجهز"]]]]],[null,null,[["e","span",{"class":"inline-block w-2 h-2 rounded-full bg-rose-500"},[],[],[],[]],["e","span",{"class":"text-rose-400 font-sans"},[],[],[],[["t","عدم پشتیبانی مرورگر"]]]]]]]]]]],["e","h3",{"class":"text-base font-semibold text-slate-200 mb-2"},[],[],[],[["t","۱. پایش فرآیند ثبات و بستر PWA"]]],["e","p",{"class":"text-xs text-slate-400 mb-6 font-sans"},[],[],[],[["t","بررسی کنید که آیا بستر اجرایی فعلی قابلیت رجیستر و کنترل آفلاین را دارد یا خیر و پکیج نصب را راه‌اندازی کنید."]]],["e","div",{"class":"space-y-3 font-sans"},[],[],[],[["e","div",{"class":"flex justify-between items-center p-3.5 bg-slate-900/60 border border-slate-800 rounded-xl"},[],[],[],[["e","span",{"class":"text-xs text-slate-400 font-bold"},[],[],[],[["t","وضعیت نصب مرورگری:"]]],["e","span",{"class":"text-xs font-mono font-bold"},[[2,"text-emerald-400","(installStatus === \"نصب شده\")"],[2,"text-amber-400","(installStatus !== \"نصب شده\")"]],[],[],[["b",[" ","installStatus"," "]]]]]],["e","div",{"class":"flex justify-between items-center p-3.5 bg-slate-900/60 border border-slate-800 rounded-xl"},[],[],[],[["e","span",{"class":"text-xs text-slate-400 font-bold"},[],[],[],[["t","بنر نصب سفارشی (Install Prompt):"]]],["if",[["hasInstallPrompt",null,[["e","span",{"class":"text-xs text-emerald-400 font-bold flex items-center gap-1"},[],[],[],[["e","span",{"class":"w-1.5 h-1.5 rounded-full bg-emerald-400"},[],[],[],[]],["t"," آماده برای نصب "]]]]],[null,null,[["e","span",{"class":"text-xs text-slate-500 font-bold"},[],[],[],[["t","در انتظار محرک مرورگر"]]]]]]]]]]],["if",[["showCustomBanner",null,[["e","div",{"class":"mt-4 p-4 bg-indigo-950/30 border border-indigo-500/30 rounded-xl animate-fadeIn flex flex-col sm:flex-row justify-between items-center gap-3"},[],[],[],[["e","div",{"class":"text-right"},[],[],[],[["e","h4",{"class":"text-xs font-bold text-slate-150"},[],[],[],[["t","اپلیکیشن را روی گوشی یا دسکتاپ بر خود ذخیره کنید!"]]],["e","p",{"class":"text-[10px] text-indigo-300 font-sans mt-0.5"},[],[],[],[["t","افزودن مستقیم به صفحه خانگی جهت بارگذاری بسیار پرسرعت."]]]]],["e","div",{"class":"flex gap-2 shrink-0"},[],[],[],[["e","button",{"class":"px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-[11px] font-bold transition-transform active:scale-95"},[],[["click","installPWA()"]],[],[["t","نصب مستقیم"]]],["e","button",{"class":"px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-[11px] font-semibold transition-transform active:scale-95"},[],[["click","showCustomBanner = false"]],[],[["t","بعداً"]]]]]]]]]]],["if",[["(logs.length > 0)",null,[["e","div",{"class":"mt-4 bg-slate-950/70 border border-slate-800/80 rounded-xl p-3.5 font-mono text-[11px] text-slate-300 space-y-1.5 max-h-36 overflow-y-auto text-left","dir":"ltr"},[],[],[],[["for","log","logs","log",[["e","div",{"class":"flex gap-2"},[],[],[],[["e","span",{"class":"text-indigo-400 font-bold"},[],[],[],[["b",["[","log.time","]"]]]],["e","span",{"class":"text-slate-200"},[],[],[],[["b",["","log.text",""]]]]]]],null]]]]]]]]],["e","div",{"class":"flex flex-wrap gap-2 pt-6"},[],[],[],[["e","button",{"class":"flex-1 min-w-[130px] bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 px-4 rounded-xl text-xs font-bold transition-all active:scale-95 font-sans disabled:opacity-40"},[[0,"disabled","(!isSWSupported)"]],[["click","registerServiceWorker()"]],[],[["t"," ⚙️ رجیستری Service Worker "]]],["e","button",{"class":"bg-amber-600/10 hover:bg-amber-600/20 border border-amber-500/30 text-amber-300 py-2.5 px-4 rounded-xl text-xs font-bold transition-all active:scale-95 font-sans"},[],[["click","simulateInstallBanner()"]],[],[["t"," شبیه‌سازی دریافت فرخوان نصب "]]]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 flex flex-col justify-between"},[],[],[],[["e","div",null,[],[],[],[["e","span",{"class":"text-xs uppercase tracking-wider text-rose-400 font-bold font-sans"},[],[],[],[["t","به‌روزرسانی و مانیتورینگ بیست‌میدانی"]]],["e","h3",{"class":"text-base font-semibold text-slate-200 mb-2 mt-4 text-right"},[],[],[],[["t","۲. هندلینگ آپدیت‌های در جریان (SW Updates)"]]],["e","p",{"class":"text-xs text-slate-400 mb-6 font-sans"},[],[],[],[["t","به‌طور مداوم تغییرات سورس کد را بررسی کرده و درصورت یافت شدن نسخه جدید، با تایید آگاهانه کاربر، فایل به روزرسانی را اعمال و سیستم را مجددا بارگذاری کنید."]]],["e","div",{"class":"p-6 bg-slate-950 border border-slate-800 rounded-xl text-center space-y-4 font-sans"},[],[],[],[["e","div",{"class":"relative inline-flex items-center justify-center p-3 bg-slate-900 border border-slate-800 rounded-2xl text-rose-400"},[],[],[],[["e","svg",{"xmlns":"http://www.w3.org/2000/svg","class":"h-8 w-8 animate-spin duration-1000","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"1.5"},[],[],[],[["e","path",{"stroke-linecap":"round","stroke-linejoin":"round","d":"M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0L3.3 15.3c1.554-1.554 4.09-2.5 6.7-2.5 3.321 0 6.134 1.5 8 3.8m-2.28-7.6a9 9 0 1 0-11 9.9l1.27-2.4"},[],[],[],[],1]],1]]],["e","div",{"class":"space-y-1"},[],[],[],[["e","span",{"class":"text-xs font-semibold text-slate-200 block"},[],[],[],[["t","مکانیزم بارگذاری مجدد بایلینیک"]]],["e","p",{"class":"text-[10px] text-slate-500 leading-normal max-w-xs mx-auto"},[],[],[],[["t","رویداد سنکرون‌سازی زمانی اجرا خواهد شد که تگ skipping-waiting از مرورگر جهت نوسازی وب‌کش صادر شود."]]]]]]]]],["e","div",{"class":"space-y-3 pt-6 font-sans"},[],[],[],[["e","button",{"class":"w-full bg-rose-600 hover:bg-rose-500 text-white py-2.5 px-4 rounded-xl text-xs font-bold transition-all active:scale-95 shadow-lg shadow-rose-600/10"},[],[["click","simulateSWUpdate()"]],[],[["t"," شبیه‌سازی دریافت نسخه جدید (Release Update) "]]],["e","p",{"class":"text-[10px] text-slate-500 leading-normal text-center"},[],[],[],[["t"," با فشردن کلید فوق، رویداد فرضی "],["e","code",{"class":"font-mono text-rose-400"},[],[],[],[["t","zen:pwa:update"]]],["t"," در کل اتوبوس داده سیستم صادر و شلوبین تأیید نمایان می‌شود. "]]]]]]]]],["if",[["showUpdateModal",null,[["e","div",{"class":"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"},[],[],[],[["e","div",{"class":"bg-slate-900 border border-slate-800 rounded-2xl max-w-sm w-full p-6 text-right space-y-4 shadow-2xl font-sans"},[],[],[],[["e","div",{"class":"flex items-center gap-2 text-rose-400"},[],[],[],[["e","span",{"class":"text-lg"},[],[],[],[["t","🔄"]]],["e","h4",{"class":"text-sm font-bold text-slate-100"},[],[],[],[["t","ارتقای نرم‌افزار به نسخه جدید"]]]]],["e","p",{"class":"text-xs text-slate-400 leading-relaxed"},[],[],[],[["t","یک نسخه کاملاً جدید از اپلیکیشن آماده بارگذاری است. توسعه‌دهندگان Zenith تغییرات مفیدی در پلتفرم اعمال کرده‌اند. آیا مایلید صفحه فوراً بروزرسانی شود؟"]]],["e","div",{"class":"flex gap-2 justify-end pt-2"},[],[],[],[["e","button",{"class":"px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-transform active:scale-95"},[],[["click","applyPWAUpdate()"]],[],[["t","بله، بروزرسانی شود"]]],["e","button",{"class":"px-4 py-2 bg-slate-850 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold transition-transform active:scale-95"},[],[["click","showUpdateModal = false"]],[],[["t","انصراف"]]]]]]]]]]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-8 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","پیاده‌سازی نحوه کار با ZenPWA (TS)"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsExample"]],[],[],[]]]]]]];
ZenPWADoc.__zenStyles = [];
