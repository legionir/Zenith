// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/pwa/zen-offline-queue.ts by react/scripts/generate-docs.mjs — do not edit.
import { ZenOfflineQueue } from "@portal-docs/zen-shim";
import { ZenNotificationManager } from "@portal-docs/zen-shim";
export class ZenOfflineQueueDoc {
    constructor() {
        this.isOnline = true;
        this.pendingCount = 0;
        this.localPendingItems = [];
        this.terminalLogs = [];
        this.offlineTsCode = `
import { ZenOfflineQueue } from '@zenith/pwa';

// ثبت خرید جدید در فاز آفلاین
function registerOrderOffline(orderData: Record<string, unknown>) {
  ZenOfflineQueue.enqueue({
    id: 'req_order_' + Date.now(),
    url: 'https://api.my-app.com/v1/orders',
    method: 'POST',
    body: orderData,
    headers: { 'Authorization': 'Bearer JWT_TOKEN' },
    onSuccess: (data) => {
      console.log('سفارش شما با موفقیت ثبت شد!', data);
      ZenNotificationManager.show('موفقیت‌آمیز: فاکتور صادر گردید.', 'success');
    },
    onError: (err) => {
      console.error('خطا در همگام‌سازی سفارش:', err);
    }
  });
}
`;
    }
    ngOnInit() {
        this.isOnline = typeof navigator !== 'undefined' ? navigator.onLine : true;
        this.refreshLocalQueueInfo();
        this.addLog('کتابخانه ZenOfflineQueue با ساختار محلی آماده به‌کار شد.');
    }
    addLog(message, payload) {
        const now = new Date();
        const timeStr = now.toTimeString().split(' ')[0];
        this.terminalLogs.unshift({ time: timeStr, message, payload });
    }
    toggleNetwork() {
        this.isOnline = !this.isOnline;
        this.addLog(`ارتباط شبکه تست شبیه‌سازی شد: ${this.isOnline ? 'آنلاین (Online)' : 'آفلاین (Offline)'}`);
        // Override window/navigator status mock internally or safely trigger process if Online and has items
        if (this.isOnline) {
            this.processQueueManually();
        }
    }
    refreshLocalQueueInfo() {
        this.pendingCount = ZenOfflineQueue.pending;
        this.localPendingItems = [...ZenOfflineQueue.items];
    }
    addRequest(title, bodyContent) {
        if (!title) {
            ZenNotificationManager.show('خطا: لطفاً عنوان درخواست را ثبت کنید.', 'error');
            return;
        }
        const payloadSeed = { title, body: bodyContent, userId: 12 };
        const reqId = 'req_' + Math.floor(Math.random() * 100000);
        this.addLog(`درخواست جدید با شناسه ${reqId} ایجاد شد.`);
        if (!this.isOnline) {
            this.addLog(`شناسایی قطعی شبکه آفلاین! ذخیره مستقیم در LocalStorage ...`);
        }
        ZenOfflineQueue.enqueue({
            id: reqId,
            url: 'https://jsonplaceholder.typicode.com/posts',
            method: 'POST',
            body: payloadSeed,
            onSuccess: (res) => {
                this.addLog(`درخواست ${reqId} فرستاده شد و با موفقیت همگام گشت!`, res);
                this.refreshLocalQueueInfo();
            },
            onError: (err) => {
                const errorMsg = err instanceof Error ? err.message : String(err);
                this.addLog(`خطای همگام‌سازی برای درخواست ${reqId}: ${errorMsg}`);
                this.refreshLocalQueueInfo();
            }
        });
        this.refreshLocalQueueInfo();
    }
    async processQueueManually() {
        this.addLog('رویکرد دستی فرستادن اطلاعات صف آفلاین صادر شد. فراخوانی processQueue...');
        const hasPending = ZenOfflineQueue.pending > 0;
        if (hasPending) {
            await ZenOfflineQueue.processQueue();
            this.refreshLocalQueueInfo();
            this.addLog('فرجام عملیات صف با موفقیت انجام پذیرفت.');
        }
        else {
            this.addLog('صف همگام‌ساز خالی است.');
        }
    }
    clearQueue() {
        ZenOfflineQueue.clear();
        this.refreshLocalQueueInfo();
        this.addLog('کل صف آفلاین به دستور کاربر حذف شد.');
    }
}

ZenOfflineQueueDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl","id":"zen-offline-queue-doc-container"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2 font-sans"},[],[],[],[["t","صف آفلاین پیشرفته (ZenOfflineQueue)"]]],["e","p",{"class":"text-slate-400 font-sans"},[],[],[],[["t","مکانیزم هوشمند همگام‌سازی ناهمگام (Background Synchronization) جهت ذخیره‌سازی محلی درخواست‌های ارسالی کاربر در دوران قطع اتصال اینترنت و اجرای خودکار صف بلافاصله پس از بازیابی ارتباط شبکه."]]]]],["e","div",{"class":"grid grid-cols-1 lg:grid-cols-2 gap-6"},[],[],[],[["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 flex flex-col justify-between"},[],[],[],[["e","div",{"class":"space-y-4"},[],[],[],[["e","div",{"class":"flex items-center justify-between"},[],[],[],[["e","span",{"class":"text-xs uppercase tracking-wider text-emerald-400 font-bold font-sans"},[],[],[],[["t","پنل تست و شبیه‌سازی صف"]]],["e","div",{"class":"flex items-center gap-2"},[],[],[],[["e","span",{"class":"text-xs text-slate-300 font-sans"},[],[],[],[["t","وضعیت شبکه آزمایشی:"]]],["e","button",{"class":"px-3 py-1 text-xs font-bold border rounded-full transition-all active:scale-95 font-sans"},[[4,"class","(isOnline ? \"bg-emerald-500/10 text-emerald-400 border-emerald-500/30\" : \"bg-rose-500/10 text-rose-400 border-rose-500/30\")"]],[["click","toggleNetwork()"]],[],[["b",[" ","(isOnline ? \"🟢 آنلاین (Online)\" : \"🔴 آفلاین (Offline)\")"," "]]]]]]]],["e","h3",{"class":"text-base font-semibold text-slate-200 font-sans"},[],[],[],[["t","ثبت تراکنش جدید در صف آفلاین"]]],["e","p",{"class":"text-xs text-slate-400 leading-relaxed font-sans"},[],[],[],[["t"," در وضعیت "],["e","strong",null,[],[],[],[["t","آفلاین"]]],["t","، درخواست شما در حافظه محلی ("],["e","code",{"class":"font-mono text-emerald-400"},[],[],[],[["t","LocalStorage"]]],["t",") صف‌آرایی می‌شود. با تغییر وضعیت به "],["e","strong",null,[],[],[],[["t","آنلاین"]]],["t","، درخواست‌ها بلافاصله به سرور ابری ارسال می‌گردند. "]]],["e","div",{"class":"space-y-3 font-sans"},[],[],[],[["e","div",null,[],[],[],[["e","span",{"class":"block text-xs text-slate-400 mb-1 font-bold"},[],[],[],[["t","عنوان درخواست (Title):"]]],["e","input",{"type":"text","value":"سفارش کالا در فاز آفلاین","class":"w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none focus:border-indigo-500 transition-colors"},[],[],["inputTitle"],[]]]],["e","div",null,[],[],[],[["e","span",{"class":"block text-xs text-slate-400 mb-1 font-bold"},[],[],[],[["t","بدنه پیام (Body Content):"]]],["e","textarea",{"rows":"2","class":"w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 outline-none focus:border-indigo-500 transition-colors"},[],[],["inputBody"],[["t","توسط مکانیزم ZenOfflineQueue در حالت عدم دسترسی به شبکه ذخیره شده است."]]]]],["e","div",{"class":"flex gap-2"},[],[],[],[["e","button",{"class":"flex-1 bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 px-4 rounded-xl text-xs font-bold transition-all active:scale-95"},[],[["click","addRequest(inputTitle.value, inputBody.value)"]],[],[["t"," 📥 ثبت درخواست (ارسال / صف‌آرایی) "]]]]]]],["e","div",{"class":"space-y-2 mt-4 font-sans"},[],[],[],[["e","div",{"class":"flex justify-between items-center"},[],[],[],[["e","span",{"class":"text-xs text-slate-300 font-bold"},[],[],[],[["t","تعداد درخواست‌های در انتظار صف (Pending):"]]],["e","span",{"class":"px-2 py-0.5 bg-indigo-500/20 text-indigo-400 border border-indigo-500/40 rounded text-xs font-bold font-mono"},[],[],[],[["b",[" ","pendingCount"," "]]]]]],["e","div",{"class":"space-y-1.5 max-h-48 overflow-y-auto"},[],[],[],[["if",[["(localPendingItems.length === 0)",null,[["e","div",{"class":"text-center py-4 bg-slate-900/40 border border-dashed border-slate-850 rounded-xl text-[11px] text-slate-500"},[],[],[],[["t"," هیچ درخواستی در صف به تاخیر نیفتاده است. همه‌ چیز با سرور سنکرون است. "]]]]],[null,null,[["for","item","localPendingItems","item.id",[["e","div",{"class":"p-3 bg-slate-900/80 border border-slate-800 rounded-xl flex items-center justify-between text-xs"},[],[],[],[["e","div",null,[],[],[],[["e","span",{"class":"font-bold text-slate-300 block text-right"},[],[],[],[["b",["","item.url.substring(0, 35)","..."]]]],["e","span",{"class":"text-[10px] text-slate-500 font-mono block text-right"},[],[],[],[["b",["Method: ","item.method"," (ID: ","item.id",")"]]]]]],["e","span",{"class":"px-2 py-1 rounded bg-amber-400/10 text-amber-500 text-[10px] font-bold"},[],[],[],[["t","در انتظار همگام‌ساز"]]]]]],null]]]]]]]]]]],["e","div",{"class":"flex gap-2 pt-6 font-sans"},[],[],[],[["e","button",{"class":"flex-1 bg-indigo-900/40 hover:bg-indigo-900/60 border border-indigo-500/30 text-indigo-300 py-2.5 px-4 rounded-xl text-xs font-bold transition-all active:scale-95 disabled:opacity-40"},[[0,"disabled","((localPendingItems.length === 0) || (!isOnline))"]],[["click","processQueueManually()"]],[],[["t"," ⚡ همگام‌سازی دستی صف (Sync Now) "]]],["e","button",{"class":"bg-rose-950/40 hover:bg-rose-900/50 border border-rose-500/30 text-rose-300 py-2.5 px-3 rounded-xl text-xs font-bold transition-all active:scale-95 disabled:opacity-40"},[[0,"disabled","(localPendingItems.length === 0)"]],[["click","clearQueue()"]],[],[["t"," 🗑️ پاک‌کردن کل صف "]]]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 flex flex-col justify-between"},[],[],[],[["e","div",null,[],[],[],[["e","span",{"class":"text-xs uppercase tracking-wider text-slate-400 font-bold font-sans"},[],[],[],[["t","دیباگر رویدادها (Terminal Logs)"]]],["e","h3",{"class":"text-base font-semibold text-slate-200 font-sans mt-4"},[],[],[],[["t","مانیتور بیدرنگ ارتباطات و درخواست‌ها"]]],["e","p",{"class":"text-xs text-slate-400 font-sans mb-3"},[],[],[],[["t"," روند سنکرون‌سازی و پاسخ‌های دریافتی از وب‌سرویس‌ها را به صورت واقع‌بینانه رصد کنید. "]]],["e","div",{"class":"bg-slate-950/80 border border-slate-800 rounded-xl p-4 font-mono text-[11px] text-slate-300 space-y-2 h-76 max-h-76 overflow-y-auto text-left","dir":"ltr"},[],[],[],[["if",[["(terminalLogs.length === 0)",null,[["e","span",{"class":"text-slate-600 block italic"},[],[],[],[["t","Waiting for requests or sync actions inside terminal..."]]]]],[null,null,[["for","log","terminalLogs","log",[["e","div",null,[],[],[],[["e","span",{"class":"text-indigo-400"},[],[],[],[["b",["[","log.time","]"]]]],["e","span",{"class":"text-slate-400"},[],[],[],[["b",[" ","log.message",""]]]],["if",[["log.payload",null,[["e","pre",{"class":"mt-1 text-[10px] text-emerald-400 bg-slate-900/50 p-2 rounded border border-slate-800/60 overflow-x-auto"},[],[],[],[["b",["","__zenPipe(\"json\", log.payload)",""]]]]]]]]]]],null]]]]]]]]],["e","div",{"class":"pt-6 font-sans text-xs text-left text-slate-500 leading-normal","dir":"ltr"},[],[],[],[["t"," * Backend targets real public JSONPlaceholder API ("],["e","code",{"class":"font-mono text-slate-400"},[],[],[],[["t","https://jsonplaceholder.typicode.com"]]],["t","). "]]]]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-8 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","نمونه پیاده‌سازی همگام‌ساز آفلاین (TypeScript)"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","offlineTsCode"]],[],[],[]]]]]]];
ZenOfflineQueueDoc.__zenStyles = [];
