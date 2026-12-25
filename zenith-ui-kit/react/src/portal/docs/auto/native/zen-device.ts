// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/native/zen-device.ts by react/scripts/generate-docs.mjs — do not edit.
import { ZenDevice } from "@portal-docs/zen-shim";
export class ZenDeviceDoc {
    constructor() {
        this.isOnline = true;
        this.orientation = 'portrait';
        this.isIOS = false;
        this.isAndroid = false;
        this.isPWA = false;
        this.batteryLevel = '';
        this.batteryCharging = false;
        this.networkType = 'unknown';
        this.networkDownlink = 0;
        this.latLongString = '';
        this.wakeLocked = false;
        this.shaking = false;
        this.shakeCount = 0;
        this.isShakeMonitoring = false;
        this.deviceInstance = new ZenDevice();
        this.resizeListener = null;
        this.onlineListener = null;
        this.offlineListener = null;
        this.tsExample = `
import { ZenDevice } from '@zenith/services';

// ۱. خواندن خواص ثابت دستگاه جاری
console.log('Online status:', ZenDevice.isOnline);
console.log('Mobile iOS?', ZenDevice.isIOS);
console.log('Responsive direction:', ZenDevice.orientation);

// ۲. پرس‌وجو از موقعیت مکانی بومی GPS
async function retrieveCoords() {
  try {
    const coords = await ZenDevice.getLocation({ accuracy: 'high' });
    console.log('GPS Coords:', coords.latitude, coords.longitude);
  } catch (err) {
    console.error('موقعیت دریافت نشد.', err);
  }
}

// ۳. بیدار ساز امن نمایشگر (Wake Lock)
async function lockScreenWake() {
  await ZenDevice.requestWakeLock();
  // جهت غیرفعال‌سازی:
  // await ZenDevice.releaseWakeLock();
}

// ۴. پایشگر حرکت لرزشی و تکان دادن فیزیکی گوشی به همراه شتاب‌سنج
const device = new ZenDevice();
device.startShakeDetection({
  threshold: 25,
  onShake: () => {
    console.log('دستگاه تکان داده شد!');
  }
});
`;
    }
    ngOnInit() {
        this.refreshStaticStates();
        this.initializeDynamicSensors();
        this.setupListeners();
        this.startShakeSensor();
    }
    refreshStaticStates() {
        this.isOnline = ZenDevice.isOnline;
        this.orientation = ZenDevice.orientation;
        this.isIOS = ZenDevice.isIOS;
        this.isAndroid = ZenDevice.isAndroid;
        this.isPWA = ZenDevice.isPWA;
    }
    async initializeDynamicSensors() {
        try {
            const bat = await ZenDevice.getBattery();
            if (bat) {
                this.batteryLevel = `${Math.round(bat.level * 100)}%`;
                this.batteryCharging = bat.charging;
            }
            else {
                this.batteryLevel = 'نامشخص';
                this.batteryCharging = false;
            }
        }
        catch {
            this.batteryLevel = 'نامشخص';
            this.batteryCharging = false;
        }
        const net = ZenDevice.getNetworkInfo();
        this.networkType = net?.type ?? 'unknown';
        this.networkDownlink = net?.downlink ?? 0;
    }
    setupListeners() {
        if (typeof window !== 'undefined') {
            this.resizeListener = () => {
                this.orientation = ZenDevice.orientation;
            };
            window.addEventListener('resize', this.resizeListener);
            this.onlineListener = () => this.isOnline = true;
            this.offlineListener = () => this.isOnline = false;
            window.addEventListener('online', this.onlineListener);
            window.addEventListener('offline', this.offlineListener);
        }
    }
    async fetchLocation() {
        this.latLongString = 'درحال بازخوانی جغرافیایی...';
        try {
            const loc = await ZenDevice.getLocation({ accuracy: 'high' });
            this.latLongString = `Latitude: ${loc.latitude.toFixed(5)} / Longitude: ${loc.longitude.toFixed(5)}`;
        }
        catch (err) {
            this.latLongString = `عدم دسترسی (error: ${err instanceof Error ? err.message : String(err)})`;
        }
    }
    async enableWakeLock() {
        await ZenDevice.requestWakeLock();
        this.wakeLocked = true;
    }
    async disableWakeLock() {
        await ZenDevice.releaseWakeLock();
        this.wakeLocked = false;
    }
    async startShakeSensor() {
        try {
            this.isShakeMonitoring = true;
            await this.deviceInstance.startShakeDetection({
                threshold: 25,
                onShake: () => {
                    this.triggerVisualShake();
                }
            });
        }
        catch (err) {
            console.warn('[ZenDeviceDoc] Accelerometer is not supported or was blocked:', err);
            this.isShakeMonitoring = false;
        }
    }
    simulateShake() {
        this.triggerVisualShake();
    }
    triggerVisualShake() {
        if (this.shaking)
            return;
        this.shaking = true;
        this.shakeCount++;
        setTimeout(() => {
            this.shaking = false;
        }, 400);
    }
    ngOnDestroy() {
        this.deviceInstance.stopShakeDetection();
        if (typeof window !== 'undefined') {
            if (this.resizeListener)
                window.removeEventListener('resize', this.resizeListener);
            if (this.onlineListener)
                window.removeEventListener('online', this.onlineListener);
            if (this.offlineListener)
                window.removeEventListener('offline', this.offlineListener);
        }
        if (this.wakeLocked) {
            ZenDevice.releaseWakeLock();
        }
    }
}

ZenDeviceDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl","id":"zen-device-doc-container"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2"},[],[],[],[["t","اطلاعات دستگاه و سنسورها (ZenDevice)"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","یک واسط کاربردی پیشرفته جهت ردگیری اطلاعات حیاتی سیستم‌عاملی و سخت‌افزاری کاربر؛ مانند ارائه‌ موقعیت جغرافیایی زنده، ردیاب وضعیت باتری، سرعت و نرخ ترافیک شبکه، سیستم بیدار نگهداشتن نمایشگر (Screen Wake Lock)، و ردیاب شتاب‌سنج تکان‌دادن فیزیکی دستگاه (Shake Detection)."]]]]],["e","div",{"class":"grid grid-cols-1 lg:grid-cols-3 gap-6"},[],[],[],[["e","div",{"class":"lg:col-span-2 space-y-6"},[],[],[],[["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-200 mb-4 text-right"},[],[],[],[["t","۱. مشخصات عمومی دستگاه جاری (Static Attributes)"]]],["e","div",{"class":"grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-sans","dir":"rtl"},[],[],[],[["e","div",{"class":"flex items-center justify-between p-3.5 bg-slate-950/40 rounded-xl border border-slate-800"},[],[],[],[["e","span",{"class":"text-slate-400 font-sans"},[],[],[],[["t","وضعیت اتصال به اینترنت:"]]],["e","span",{"class":"font-bold flex items-center gap-1.5"},[[2,"text-emerald-400","isOnline"],[2,"text-rose-400","(!isOnline)"]],[],[],[["e","span",{"class":"w-1.5 h-1.5 rounded-full"},[[2,"bg-emerald-400","isOnline"],[2,"bg-rose-400","(!isOnline)"]],[],[],[]],["b",[" ","(isOnline ? \"متصل به شبکه\" : \"آفلاین\")"," "]]]]]],["e","div",{"class":"flex items-center justify-between p-3.5 bg-slate-950/40 rounded-xl border border-slate-800"},[],[],[],[["e","span",{"class":"text-slate-400 font-sans"},[],[],[],[["t","جهت‌گیری نمایشگر:"]]],["e","span",{"class":"font-bold text-slate-200 font-sans"},[],[],[],[["b",[" ","((orientation === \"portrait\") ? \"عمودی (Portrait)\" : \"افقی (Landscape)\")"," "]]]]]],["e","div",{"class":"flex items-center justify-between p-3.5 bg-slate-950/40 rounded-xl border border-slate-800"},[],[],[],[["e","span",{"class":"text-slate-400 font-sans"},[],[],[],[["t","سیستم‌عامل iOS:"]]],["e","span",{"class":"font-bold font-sans"},[[2,"text-indigo-400","isIOS"],[2,"text-slate-500","(!isIOS)"]],[],[],[["b",[" ","(isIOS ? \"بله\" : \"خیر\")"," "]]]]]],["e","div",{"class":"flex items-center justify-between p-3.5 bg-slate-950/40 rounded-xl border border-slate-800"},[],[],[],[["e","span",{"class":"text-slate-400 font-sans"},[],[],[],[["t","سیستم‌عامل Android:"]]],["e","span",{"class":"font-bold font-sans"},[[2,"text-indigo-400","isAndroid"],[2,"text-slate-500","(!isAndroid)"]],[],[],[["b",[" ","(isAndroid ? \"بله\" : \"خیر\")"," "]]]]]],["e","div",{"class":"flex items-center justify-between p-3.5 bg-slate-950/40 rounded-xl border border-slate-800 sm:col-span-2"},[],[],[],[["e","span",{"class":"text-slate-400 font-sans"},[],[],[],[["t","نرم‌افزار به‌صورت PWA نصب شده؟"]]],["e","span",{"class":"font-bold font-sans"},[[2,"text-emerald-400","isPWA"],[2,"text-slate-400","(!isPWA)"]],[],[],[["b",[" ","(isPWA ? \"بله (Standalone)\" : \"خیر (Browser Mode)\")"," "]]]]]]]]]],["e","div",{"class":"grid grid-cols-1 sm:grid-cols-2 gap-6"},[],[],[],[["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 space-y-4"},[],[],[],[["e","h3",{"class":"text-xs uppercase tracking-wider text-slate-400 font-bold mb-2"},[],[],[],[["t","سنسورهای سیستمی (Dynamic Inputs)"]]],["e","div",{"class":"space-y-1"},[],[],[],[["e","div",{"class":"flex justify-between text-xs text-slate-300 font-sans"},[],[],[],[["e","span",null,[],[],[],[["t","شارژ باتری دستگاه:"]]],["e","span",{"class":"font-mono font-bold"},[],[],[],[["b",["","(batteryLevel || \"درحال خواندن...\")",""]]]]]],["e","div",{"class":"w-full h-2 bg-slate-900 border border-slate-800 rounded-full overflow-hidden"},[],[],[],[["e","div",{"class":"h-full bg-emerald-500 transition-all duration-500"},[[3,"width","batteryLevel"]],[],[],[]]]],["e","div",{"class":"text-[10px] text-slate-500 leading-none"},[],[],[],[["b",[" ","(batteryCharging ? \"باتری متصل به شارژر است\" : \"استفاده از نیروی باتری آزاد\")"," "]]]]]],["e","div",{"class":"border-t border-[#27272A]/50 pt-3 space-y-1"},[],[],[],[["e","div",{"class":"flex justify-between text-xs text-slate-300 font-sans"},[],[],[],[["e","span",null,[],[],[],[["t","نوع شبکه ارتباطی:"]]],["e","span",{"class":"font-mono text-indigo-400 uppercase font-bold"},[],[],[],[["b",["","networkType",""]]]]]],["e","div",{"class":"flex justify-between text-xs text-slate-300 font-sans"},[],[],[],[["e","span",null,[],[],[],[["t","تخمین پهنای باند دانلینک:"]]],["e","span",{"class":"font-mono text-slate-200"},[],[],[],[["b",["","networkDownlink"," Mbps"]]]]]]]],["e","div",{"class":"border-t border-[#27272A]/50 pt-3"},[],[],[],[["e","button",{"class":"w-full flex items-center justify-center gap-2 bg-indigo-600/10 hover:bg-indigo-600/20 border border-indigo-500/20 text-indigo-400 hover:text-indigo-300 py-1.5 rounded-xl font-medium text-xs transition-colors"},[],[["click","fetchLocation()"]],[],[["t"," 📍 به‌روزرسانی موقعیت GPS "]]],["if",[["latLongString",null,[["e","div",{"class":"text-left font-mono text-[10px] text-slate-400 mt-2 text-center","dir":"ltr"},[],[],[],[["b",[" ","latLongString"," "]]]]]]]]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 flex flex-col justify-between"},[],[],[],[["e","div",null,[],[],[],[["e","h3",{"class":"text-xs uppercase tracking-wider text-slate-400 font-bold mb-2"},[],[],[],[["t","جلوگیری از خاموشی صفحه (Wake Lock)"]]],["e","p",{"class":"text-xs text-slate-400 leading-relaxed font-sans mb-4"},[],[],[],[["t","برای زمان‌های مطالعه، اجرای ویدیو یا صفحات نقشه تعاملی که مایلید مانع قفل شدن و خاموشی خودکار صفحه نمایش شوید."]]]]],["e","div",{"class":"space-y-2"},[],[],[],[["if",[["(!wakeLocked)",null,[["e","button",{"class":"w-full bg-slate-900 border border-slate-800 hover:border-indigo-500/30 text-indigo-400 py-2.5 rounded-xl font-medium text-xs transition-colors"},[],[["click","enableWakeLock()"]],[],[["t"," فعال کردن Wake Lock "]]]]],[null,null,[["e","button",{"class":"w-full bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 rounded-xl font-medium text-xs transition-colors shadow-lg shadow-indigo-500/10"},[],[["click","disableWakeLock()"]],[],[["t"," رهاسازی Wake Lock "]]]]]]],["e","div",{"class":"text-center text-[10px]"},[[2,"text-indigo-400","wakeLocked"],[2,"text-slate-500","(!wakeLocked)"]],[],[],[["b",[" ","(wakeLocked ? \"✓ صفحه نمایش همواره روشن می‌ماند\" : \"قفل اتوماتیک صفحه مجاز است\")"," "]]]]]]]]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 flex flex-col justify-between text-center relative overflow-hidden"},[],[],[],[["e","div",null,[],[],[],[["e","h3",{"class":"text-sm font-semibold text-slate-200 text-right mb-1"},[],[],[],[["t","۲. سنسور تشخیص تکان دستگاه (Shake Detection)"]]],["e","p",{"class":"text-xs text-slate-400 mb-6 text-right"},[],[],[],[["t","با شبیه‌سازی تکان فیزیکی توسط دکمه زیر یا تکان دادن موبایل خود، رویداد را بسنجید."]]],["e","div",{"class":"w-28 h-28 mx-auto bg-slate-950 border border-slate-800 rounded-2xl flex flex-col items-center justify-center relative transition-transform shadow-inner mt-4"},[[2,"animate-shake","shaking"]],[],[],[["if",[["(shakeCount > 0)",null,[["e","div",{"class":"absolute inset-0 border border-amber-500/30 rounded-2xl animate-ping opacity-75"},[],[],[],[]]]]]],["e","svg",{"xmlns":"http://www.w3.org/2000/svg","class":"w-12 h-12 transition-colors duration-300","fill":"none","stroke":"currentColor","stroke-width":"1.5","stroke-linecap":"round","stroke-linejoin":"round","viewBox":"0 0 24 24"},[[2,"text-amber-400","shaking"],[2,"text-slate-600","(!shaking)"]],[],[],[["e","rect",{"width":"14","height":"20","x":"5","y":"2","rx":"2","ry":"2"},[],[],[],[],1],["e","path",{"d":"M12 18h.01"},[],[],[],[],1]],1],["if",[["(shakeCount > 0)",null,[["e","span",{"class":"absolute bottom-1 right-2 text-[10px] font-mono text-amber-500 font-bold"},[],[],[],[["b",["SHARES: ","shakeCount",""]]]]]]]]]]]],["e","div",{"class":"space-y-3 mt-6"},[],[],[],[["e","button",{"class":"w-full bg-amber-600/10 hover:bg-amber-600/25 border border-amber-500/30 text-amber-300 py-2.5 rounded-xl font-bold text-xs transition-colors active:scale-95"},[],[["click","simulateShake()"]],[],[["t"," شبیه‌سازی تکان فیزیکی (Simulate) "]]],["e","p",{"class":"text-[10px] text-slate-400 font-sans leading-normal"},[],[],[],[["b",[" ","(isShakeMonitoring ? \"در حال پایش سنسور شتاب‌سنج...\" : \"سنسور شتاب‌سنج متصل نیست\")"," "]]]]]]]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-8 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","پیاده‌سازی ردگیر و پایش وضعیت دستگاه (TS)"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsExample"]],[],[],[]]]]]]];
ZenDeviceDoc.__zenStyles = [];
