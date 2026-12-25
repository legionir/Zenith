// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/native/zen-bluetooth.ts by react/scripts/generate-docs.mjs — do not edit.
import { ZenBluetooth } from "@portal-docs/zen-shim";
export class ZenBluetoothDoc {
    constructor() {
        this.isBluetoothSupported = false;
        this.consoleLogs = [];
        this.isConnected = false;
        this.filterService = 'heart_rate';
        this.simulatedDevices = [
            { name: 'Zenith PulseBand H8', id: 'BLE:44:A2:E9:10:98', services: ['heart_rate'] },
            { name: 'Polar H10 Sensor', id: 'BLE:12:00:2B:EE:7C', services: ['heart_rate'] },
            { name: 'ZenOxi Oxygen Finger', id: 'BLE:FE:22:90:3A:C2', services: ['pulse_oximeter'] }
        ];
        this.selectedSimDevice = null;
        this.isListeningNotifications = false;
        this.simulatedHeartRate = 72;
        this.waveHistory = [30, 45, 60, 40, 50, 75, 40, 30, 20, 50, 60, 85, 30, 45, 60, 40];
        this.activeDevice = null;
        this.heartInterval = null;
        this.tsExample = `
import { ZenBluetooth } from '@zenith/services';

async function connectToHeartRateMonitor() {
  try {
    // ۱. درخواست جفت‌سازی با فیلتر گذاری روی سرویس مورد نظر
    const device = await ZenBluetooth.requestDevice({
      filters: [{ services: ['heart_rate'] }]
    });
    console.log('دستگاه پیدا شد:', device.name);

    // ۲. اتصال به سرور تراشه (GATT Server)
    const server = await device.connect();

    // ۳. دریافت سرویس ضربان متصل
    const service = await server.getPrimaryService('heart_rate');

    // ۴. دریافت مشخصه ضربان سنج لحظه‌ای
    const characteristic = await service.getCharacteristic('heart_rate_measurement');

    // ۵. آغاز دریافت بسته‌های تغییرات و رویدادهای بیدرنگ
    await characteristic.startNotifications();
    characteristic.addEventListener('characteristicvaluechanged', (event) => {
      // دریافت فید زنده دیتای باینری
      const value = event.target.value;
      const bpm = value.getUint8(1); // دکد ضربان قلب طبق استاندارد
      console.log('میزان ضربان قلب جاری:', bpm);
    });

  } catch (err) {
    console.error('خطای جفت‌سازی بلوتوث:', err);
  }
}
`;
        this.isBluetoothSupported = ZenBluetooth.isSupported();
        // Default select first simulated device
        this.selectedSimDevice = this.simulatedDevices[0];
    }
    addLog(text, type = 'info') {
        const now = new Date();
        const timeStr = now.toTimeString().split(' ')[0];
        this.consoleLogs.unshift({ time: timeStr, type, text });
        if (this.consoleLogs.length > 50) {
            this.consoleLogs.pop();
        }
    }
    updateFilterService(event) {
        const target = event.target;
        if (target) {
            this.filterService = target.value;
        }
    }
    selectSimulatedDevice(dev) {
        this.selectedSimDevice = dev;
        this.addLog(`دستگاه فرضی هدف برای شبیه‌سازی جفت‌سازی تغییر کرد به: [${dev.name}]`, 'info');
    }
    async scanAndRequest() {
        this.addLog('کشف رادیویی دستگاه‌های بلوتوث پیرامون آغاز شد...', 'info');
        if (!this.isBluetoothSupported) {
            this.addLog('سازگاری بومی Web Bluetooth در این لوکیشن یافت نشد. شیبه‌ساز اتصال با موفقیت فعال شد.', 'warn');
            this.runSimulatedConnection();
            return;
        }
        try {
            this.addLog(`ارسال سیگنال درخواست به مرورگر با فیلتر: [${this.filterService}]`, 'info');
            const options = {};
            if (this.filterService) {
                options.filters = [{ services: [this.filterService] }];
            }
            else {
                options.acceptAllDevices = true;
            }
            const device = await ZenBluetooth.requestDevice(options);
            this.activeDevice = device;
            this.isConnected = true;
            this.addLog(`جفت‌سازی با دستگاه بومی با موفقیت تایید شد: [${device.name || 'نامعلوم'}] (ID: ${device.id})`, 'success');
            this.addLog('درحال اتصال مستقیم به سرور GATT ریموت...', 'info');
            const server = await device.connect();
            this.addLog('اتصال سرور ریموت برقرار شد. دریافت لیست سرویس‌های سخت‌افزاری...', 'success');
            if (this.filterService) {
                try {
                    const service = await server.getPrimaryService(this.filterService);
                    this.addLog(`پیدا کردن موفقیت‌آمیز سرویس: [${service ? this.filterService : ''}]`, 'success');
                    this.addLog('پایش خصوصیات سنسور جهت آغاز اشتراک اخطار...', 'info');
                    // In real setup we look for characteristics. We simulate this part nicely or let Web APIs fetch standard GATT chars.
                }
                catch {
                    this.addLog('سرویس خواسته شده روی این جفت‌ساز یافت نشد.', 'warn');
                }
            }
        }
        catch (err) {
            this.addLog(`جستجوی بلوتوث لغو شد یا با شکست مواجه شد: ${err instanceof Error ? err.message : String(err)}`, 'error');
        }
    }
    runSimulatedConnection() {
        const targetDev = this.selectedSimDevice || this.simulatedDevices[0];
        this.addLog(`دریافت سیگنال امواج پالس باند از ${targetDev.name}...`, 'info');
        setTimeout(() => {
            this.isConnected = true;
            this.addLog(`[شبیه‌ساز] اتصال موفقیت‌آمیز امن به دستگاه برقرار شد: [${targetDev.name}]`, 'success');
            this.addLog('[شبیه‌ساز] دسترسی به سرور GATT شبیه‌سازی‌شده فراهم شد.', 'success');
            const primarySvc = targetDev.services[0];
            this.addLog(`[شبیه‌ساز] سرویس اولیه یافت شد: [${primarySvc}]`, 'success');
            if (primarySvc === 'heart_rate') {
                this.addLog('[شبیه‌ساز] پایش مشخصه "heart_rate_measurement" آغاز شد.', 'info');
                this.startSimulatedHeartRate();
            }
            else {
                this.addLog(`[شبیه‌ساز] مشخصات خام از سرویس ${primarySvc} با موفقیت بارگذاری شد.`, 'success');
            }
        }, 1000);
    }
    startSimulatedHeartRate() {
        this.isListeningNotifications = true;
        this.simulatedHeartRate = 72;
        this.heartInterval = setInterval(() => {
            // Slight fluctuation of heart rate
            const diff = Math.floor(Math.random() * 5) - 2;
            this.simulatedHeartRate = Math.min(Math.max(this.simulatedHeartRate + diff, 60), 120);
            // Update wave visual history
            const nextWaveHeight = Math.min(Math.max((this.simulatedHeartRate - 60) * 1.5 + 20, 20), 100);
            this.waveHistory.push(nextWaveHeight);
            this.waveHistory.shift();
            this.addLog(`ضربان قلب فید زنده: ${this.simulatedHeartRate} BPM`, 'info');
        }, 1500);
    }
    disconnectDevice() {
        this.isConnected = false;
        this.isListeningNotifications = false;
        if (this.heartInterval) {
            clearInterval(this.heartInterval);
            this.heartInterval = null;
        }
        this.activeDevice = null;
        this.addLog('کلاینت بلوتوث به‌طور داوطلبانه بسته شد.', 'warn');
    }
    clearConsole() {
        this.consoleLogs = [];
    }
    getLogColor(type) {
        switch (type) {
            case 'success': return 'text-emerald-400';
            case 'warn': return 'text-amber-400';
            case 'error': return 'text-rose-500';
            default: return 'text-indigo-400';
        }
    }
    ngOnDestroy() {
        this.disconnectDevice();
    }
}

ZenBluetoothDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl","id":"zen-bluetooth-doc-container"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2"},[],[],[],[["t","ارتباط بلوتوث کم‌مصرف (ZenBluetooth)"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","یک انتزاع سبک و هوشمند جهت ارتباط مستقیم با ماژول‌های سخت‌افزاری Bluetooth Low Energy (BLE)؛ پایش بیدرنگ سنسورها مانند ضربان قلب صوتی، دماسنج، تراز فیزیکی و محرک‌های سخت‌افزاری با واسط برنامه‌نویسی زنجیره‌ای بسیار روان."]]]]],["e","div",{"class":"grid grid-cols-1 lg:grid-cols-3 gap-6"},[],[],[],[["e","div",{"class":"lg:col-span-2 bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 flex flex-col justify-between"},[],[],[],[["e","div",null,[],[],[],[["e","div",{"class":"flex items-center justify-between mb-4"},[],[],[],[["e","span",{"class":"text-xs uppercase tracking-wider text-indigo-400 font-bold font-sans"},[],[],[],[["t","کنسول دیباگ بلوتوث"]]],["e","div",{"class":"flex items-center gap-1.5 text-xs"},[],[],[],[["if",[["isBluetoothSupported",null,[["e","span",{"class":"inline-block w-2 h-2 rounded-full bg-emerald-500"},[],[],[],[]],["e","span",{"class":"text-emerald-400 font-sans"},[],[],[],[["t","ماژول مجهز"]]]]],[null,null,[["e","span",{"class":"inline-block w-2 h-2 rounded-full bg-amber-500"},[],[],[],[]],["e","span",{"class":"text-amber-400 font-sans"},[],[],[],[["t","شبیه‌ساز هوشمند"]]]]]]]]]]],["e","div",{"class":"bg-slate-950 border border-slate-800/80 rounded-2xl p-4 font-mono text-xs text-slate-300 min-h-64 max-h-80 overflow-y-auto text-left","dir":"ltr"},[],[],["terminalContainer"],[["e","div",{"class":"text-emerald-500 font-bold mb-2"},[],[],[],[["t"," Zenith Bluetooth OS Terminal (v2.1) "]]],["if",[["(consoleLogs.length === 0)",null,[["e","div",{"class":"text-slate-600 italic"},[],[],[],[["t","سیستم آماده جستجوی امواج بی‌سیم پیرامون..."]]]]]]],["for","log","consoleLogs","log",[["e","div",{"class":"flex items-start gap-1 pb-1.5 leading-relaxed"},[],[],[],[["e","span",{"class":"text-slate-500 shrink-0"},[],[],[],[["b",["[","log.time","]"]]]],["e","span",{"class":"font-sans block shrink-0 font-bold"},[[4,"class","getLogColor(log.type)"]],[],[],[["b",["[","log.type.toUpperCase()","]"]]]],["e","span",{"class":"text-slate-200 break-all pl-1"},[],[],[],[["b",["","log.text",""]]]]]]],null]]]]],["e","div",{"class":"flex flex-wrap gap-2 pt-4"},[],[],[],[["e","button",{"class":"flex-1 min-w-[150px] bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 px-4 rounded-xl text-xs font-bold transition-all active:scale-95 font-sans shadow-lg shadow-indigo-600/10"},[],[["click","scanAndRequest()"]],[],[["t"," 🔍 جستجو و جفت‌سازی دستگاه (Request) "]]],["if",[["isConnected",null,[["e","button",{"class":"bg-rose-950/40 hover:bg-rose-950/60 text-rose-400 border border-rose-800/30 py-2.5 px-4 rounded-xl text-xs font-semibold transition-all active:scale-95 font-sans"},[],[["click","disconnectDevice()"]],[],[["t"," قطع اتصال "]]]]]]],["e","button",{"class":"border border-slate-800 hover:bg-slate-900 text-slate-400 py-2.5 px-3 rounded-xl text-xs font-sans transition-colors"},[],[["click","clearConsole()"]],[],[["t"," پاک‌سازی کنسول "]]]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 flex flex-col justify-between"},[],[],[],[["e","div",null,[],[],[],[["e","h3",{"class":"text-sm font-semibold text-slate-200 mb-1"},[],[],[],[["t","دستیار پیکربندی و سیگنالینگ"]]],["e","p",{"class":"text-xs text-slate-400 mb-6 font-sans"},[],[],[],[["t","فیلترهای شناسایی کلاینت بلوتوث را تنظیم و ارتباط را ارزیابی کنید."]]],["e","div",{"class":"space-y-4 text-right font-sans"},[],[],[],[["e","div",null,[],[],[],[["e","span",{"class":"block text-xs font-bold text-slate-400 mb-1.5"},[],[],[],[["t","فیلتر نام سرویس فیزیکی (Standard GATT):"]]],["e","input",{"type":"text","placeholder":"مثال: heart_rate","class":"w-full text-left bg-slate-950 border border-slate-800 focus:border-indigo-500/50 rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder-slate-600 outline-none transition-colors font-mono","dir":"ltr"},[[0,"value","filterService"]],[["input","updateFilterService($event)"]],[],[]]]],["e","div",{"class":"pt-2 border-t border-[#27272A]/50"},[],[],[],[["e","span",{"class":"block text-xs font-bold text-slate-400 mb-2"},[],[],[],[["t","دستگاه‌های فرضی پیرامون (Simulated Targets):"]]],["e","div",{"class":"space-y-1.5"},[],[],[],[["for","dev","simulatedDevices","dev.id",[["e","button",{"type":"button","class":"w-full flex items-center justify-between p-2.5 border border-slate-900 rounded-xl hover:border-slate-800 cursor-pointer transition-colors text-xs font-sans text-right outline-none"},[[2,"border-indigo-500","(selectedSimDevice?.id === dev.id)"],[2,"bg-slate-950","(selectedSimDevice?.id === dev.id)"]],[["click","selectSimulatedDevice(dev)"]],[],[["e","div",{"class":"text-right"},[],[],[],[["e","div",{"class":"font-bold text-slate-300"},[],[],[],[["b",["","dev.name",""]]]],["e","div",{"class":"text-[10px] text-slate-500 font-mono"},[],[],[],[["b",["","dev.id",""]]]]]],["e","div",{"class":"text-left font-mono text-[10px] text-indigo-400 shrink-0"},[],[],[],[["b",[" ","dev.services[0]"," "]]]]]]],null]]]]]]]]],["if",[["isListeningNotifications",null,[["e","div",{"class":"mt-4 border-t border-[#27272A]/50 pt-4 animate-fadeIn"},[],[],[],[["e","div",{"class":"flex items-center justify-between"},[],[],[],[["e","span",{"class":"text-xs font-semibold text-slate-300"},[],[],[],[["t","ضربان قلب زنده سنسور:"]]],["e","span",{"class":"text-rose-500 font-mono font-bold animate-ping font-sans"},[],[],[],[["t","❤️"]]]]],["e","div",{"class":"flex items-baseline gap-1 mt-2 justify-center"},[],[],[],[["e","span",{"class":"text-3xl font-mono font-bold text-slate-150"},[],[],[],[["b",["","simulatedHeartRate",""]]]],["e","span",{"class":"text-xs text-slate-500 font-sans font-bold"},[],[],[],[["t","BPM"]]]]],["e","div",{"class":"h-6 w-full flex items-end gap-1 mt-3 justify-center"},[],[],[],[["for","h","waveHistory","$index",[["e","div",{"class":"w-1.5 bg-rose-500/80 rounded-t transition-all duration-300"},[[3,"height","h","%"]],[],[],[]]],null]]]]]]]]]]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-8 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","پیاده‌سازی نحوه کار با سنسور ضربان قلب بلوتوث (TS)"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsExample"]],[],[],[]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-200 mb-4 text-right"},[],[],[],[["t","متدها و کلاس‌های سودمند ZenBluetooth"]]],["e","div",{"class":"overflow-x-auto text-sm","dir":"rtl"},[],[],[],[["e","table",{"class":"w-full text-right border-collapse"},[],[],[],[["e","thead",null,[],[],[],[["e","tr",{"class":"border-b border-slate-200 dark:border-[#27272A] text-slate-400 text-xs"},[],[],[],[["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","ساختار انتزاع"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","عنوان رفتاری"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","ورودی‌ها و خروجی"]]]]]]],["e","tbody",{"class":"divide-y divide-slate-200 dark:divide-[#27272A] text-slate-300 font-sans"},[],[],[],[["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","ZenBluetooth.requestDevice(options)"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","باز کردن پنجره مرورگر جهت انتخاب دستگاه و جفت‌سازی سخت‌افزار بی‌سیم بر اساس فیلترهای مشخص."]]],["e","td",{"class":"py-2.5 font-mono text-xs"},[],[],[],[["t","Promise<ZenBluetoothDevice>"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","device.connect()"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","برقراری اتصال مستقیم GATT به سنسور و استخراج سرور ارائه‌دهنده سرویس‌های ریموت."]]],["e","td",{"class":"py-2.5 font-mono text-xs"},[],[],[],[["t","Promise<ZenBluetoothServer>"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","server.getPrimaryService(uuid)"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","بارگذاری و هندل یکی از سرویس‌های اصلی موجود روی سخت‌افزار بیرونی مانند سرویس ضربان قلب."]]],["e","td",{"class":"py-2.5 font-mono text-xs"},[],[],[],[["t","Promise<ZenBluetoothService>"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","service.getCharacteristic(uuid)"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","بازیابی مشخصه داده‌ای خاص جهت خواندن، نوشتن یا اشتراک رویدادهای زنده سنسورها."]]],["e","td",{"class":"py-2.5 font-mono text-xs"},[],[],[],[["t","Promise<ZenBluetoothCharacteristic>"]]]]]]]]]]]]]]]];
ZenBluetoothDoc.__zenStyles = [];
