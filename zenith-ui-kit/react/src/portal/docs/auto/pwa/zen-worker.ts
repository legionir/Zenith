// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/pwa/zen-worker.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenWorkerDoc {
    constructor() {
        this.isOnline = true;
        this.isPushSubscribed = false;
        this.pushSubscriptionJson = null;
        this.terminalLogs = [];
        this.syncTasks = [];
        this.periodicSchedules = [];
        this.workerTsCode = `
import { ZenWorker } from '@zenith/pwa';

// ۱. عضویت در رادارهای پوش نوتیفیکیشن
async function enableNotifications() {
  try {
    const subscription = await ZenWorker.subscribePush('YOUR_VAPID_PUBLIC_KEY');
    // ارسال شناسه کلید و اشتراک فیزیکی اختصاصی به سرور بک‌اند
    await http.post('/api/push/subscribe', subscription);
    console.log('عضویت موفقیت‌آمیز در پوش نوتیفیکیشن صورت گرفت.');
  } catch (error) {
    console.error('موانع مرورگر وجود دارد یا پرمیشن رد شد', error);
  }
}

// ۲. رجیستر تسک آفلاین جهت همگام‌سازی بمحض آنلاین شدن
async function requestSyncMessages() {
  await ZenWorker.registerSync('sync-messages');
}

// ۳. رجیستر تسک دوره‌ای در سیستم‌عامل سیستم
async function requestPeriodicSync() {
  await ZenWorker.registerPeriodicSync('sync-feed', {
    minInterval: 6 * 60 * 60 * 1000 // هر ۶ ساعت یک‌بار
  });
}
`;
    }
    ngOnInit() {
        this.addLog('SYS', 'سیستم هماهنگ‌ساز پس‌زمینه ZenWorker آماده به کار شد.');
        this.prepopulateData();
    }
    prepopulateData() {
        this.syncTasks = [
            { id: '1', tag: 'sync-messages', status: 'SYNCED', registeredAt: '12:10:00' },
            { id: '2', tag: 'sync-analytics', status: 'SYNCED', registeredAt: '12:12:00' }
        ];
        this.periodicSchedules = [
            { tag: 'sync-feed', intervalHours: 6, lastExecution: '12:00' }
        ];
    }
    addLog(tag, message) {
        const now = new Date();
        const timeStr = now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0');
        this.terminalLogs.unshift({ time: timeStr, tag, message });
        if (this.terminalLogs.length > 50) {
            this.terminalLogs.pop();
        }
    }
    getLogColorClass(tag) {
        switch (tag) {
            case 'PUSH': return 'text-cyan-400 font-bold';
            case 'SYNC': return 'text-indigo-400 font-bold';
            case 'PERIODIC': return 'text-amber-400 font-bold';
            case 'ERROR': return 'text-rose-500 font-bold';
            default: return 'text-slate-500 font-medium';
        }
    }
    toggleNetwork() {
        this.isOnline = !this.isOnline;
        this.addLog('SYS', `شبکه به وضعیت [ ${this.isOnline ? 'آنلاین' : 'آفلاین'} ] سوئیچ گردید.`);
        // If we transition to online, trigger any pending sync tasks.
        if (this.isOnline) {
            const pendingCount = this.syncTasks.filter(t => t.status === 'PENDING').length;
            if (pendingCount > 0) {
                this.addLog('SYNC', `شبکه ریکاوری شد! یافتن وظایف همگام‌سازی معلق (تعداد: ${pendingCount})...`);
                this.syncTasks.forEach(task => {
                    if (task.status === 'PENDING') {
                        this.processSyncTask(task);
                    }
                });
            }
        }
    }
    async subscribePush(vapidKey) {
        if (!vapidKey || vapidKey.trim() === '') {
            this.addLog('ERROR', 'خطا: کلید امنیتی VAPID نباید خالی باشد.');
            return;
        }
        this.addLog('PUSH', 'فراخوانی متد ZenWorker.subscribePush...');
        this.addLog('PUSH', `پرمیشن‌های مروگر بررسی می‌شوند...`);
        // Simulate API flow
        await new Promise(resolve => setTimeout(resolve, 800));
        this.isPushSubscribed = true;
        const mockEndpoint = 'https://updates.push.services.mozilla.com/wpush/v2/gAAAAABlaY...';
        const mockAuth = '8s_9Hsa-Dms_KLa9...';
        const mockP256dh = 'BMX43_as9Dsm-29djs_sk...';
        const mockSub = {
            endpoint: mockEndpoint,
            keys: {
                p256dh: mockP256dh,
                auth: mockAuth
            }
        };
        this.pushSubscriptionJson = JSON.stringify(mockSub, null, 2);
        this.addLog('PUSH', `عضویت با موفقیت رجیستر شد! توکن رمزگذاری شده صادر گشت.`);
    }
    registerSync(tag) {
        if (!tag || tag.trim() === '') {
            this.addLog('ERROR', 'خطا: تگ همگام‌سازی نباید خالی باشد.');
            return;
        }
        this.addLog('SYNC', `ثبت تسک آفلاین با برچسب "${tag}" صادر شد.`);
        const now = new Date();
        const timeStr = now.toTimeString().split(' ')[0];
        const newTask = {
            id: String(Date.now()),
            tag: tag.trim(),
            status: this.isOnline ? 'SYNCED' : 'PENDING',
            registeredAt: timeStr
        };
        this.syncTasks.unshift(newTask);
        if (!this.isOnline) {
            this.addLog('SYNC', `کاربر آفلاین است. این تسک به صف معلق مرورگر محول شد تا بمحض بازیابی خطوط اینترنت اجرا شود.`);
        }
        else {
            this.addLog('SYNC', `کاربر آنلاین است؛ شتاب دهنده پس‌زمینه فیزیکی فوراً تسک را اجرا کرد.`);
        }
    }
    async processSyncTask(task) {
        this.addLog('SYNC', `اجرای وظیفه همگام‌سازی به تعویق افتاده "${task.tag}" استارت خورد.`);
        await new Promise(resolve => setTimeout(resolve, 500));
        task.status = 'SYNCED';
        this.addLog('SYNC', `تسک "${task.tag}" با موفقیت تکمیل شد و اطلاعات به دیتابیس ابری منتقل گشت.`);
    }
    registerPeriodicSync(tag, intervalHours) {
        if (!tag || tag.trim() === '') {
            this.addLog('ERROR', 'خطا: نام تسک دوره‌ای نباید خالی باشد.');
            return;
        }
        this.addLog('PERIODIC', `ثبت متمرکز تسک همگام‌سازی دوره‌ای "${tag}" با تکرار فواصل ${intervalHours} ساعته.`);
        const exists = this.periodicSchedules.some(item => item.tag === tag);
        if (!exists) {
            const now = new Date();
            const timeStr = now.toTimeString().split(' ')[0];
            this.periodicSchedules.push({
                tag: tag.trim(),
                intervalHours,
                lastExecution: timeStr
            });
            this.addLog('PERIODIC', `تعیین و ثبت زمان‌بند مرورگر با موفقیت پایان یافت.`);
        }
        else {
            this.addLog('PERIODIC', `برنامه دوره‌ای "${tag}" از قبل ثبت شده بود و زمان‌بند ارتقا یافت.`);
        }
    }
    triggerPeriodicSyncManual(tag) {
        const found = this.periodicSchedules.find(item => item.tag === tag);
        if (found) {
            this.addLog('PERIODIC', `تحریک زمان‌بند سیستم عامل به تسک "${tag}" (ماک پینگ)...`);
            const now = new Date();
            const timeStr = now.toTimeString().split(' ')[0];
            found.lastExecution = timeStr;
            this.addLog('PERIODIC', `عملیات دوره‌ای پس‌زمینه با هندلر موفق دیتایی به اتمام رسید.`);
        }
    }
}

ZenWorkerDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl","id":"zen-worker-doc-container"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2 font-sans"},[],[],[],[["t","مدیریت هماهنگ تسک‌های پس‌زمینه (ZenWorker)"]]],["e","p",{"class":"text-slate-400 font-sans"},[],[],[],[["t","کنترل پس‌زمینه و نوتیفیکیشن‌های ارسالی با کتابخانه قدرتمند ZenWorker. مدیریت یکپارچه Push Notifications، بازیابی اتصال موقت شبکه و اجرای مأموریت‌های دوره‌ای محاسباتی (Periodic Background Sync)."]]]]],["e","div",{"class":"grid grid-cols-1 lg:grid-cols-2 gap-6"},[],[],[],[["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 flex flex-col justify-between"},[],[],[],[["e","div",{"class":"space-y-6"},[],[],[],[["e","div",{"class":"space-y-3"},[],[],[],[["e","div",{"class":"flex items-center justify-between"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-indigo-400 flex items-center gap-1.5"},[],[],[],[["e","span",{"class":"material-icons text-sm"},[],[],[],[["t","notifications_active"]]],["t"," الف) سیستم نوتیفیکیشن‌های فشاری (Push) "]]],["e","span",{"class":"px-2 py-0.5 text-[10px] font-bold rounded"},[[4,"class","(isPushSubscribed ? \"bg-emerald-500/10 text-emerald-400\" : \"bg-amber-500/10 text-amber-500\")"]],[],[],[["b",[" ","(isPushSubscribed ? \"فعال / Subscribed\" : \"غیرفعال / Unsubscribed\")"," "]]]]]],["e","p",{"class":"text-xs text-slate-400 leading-normal font-sans"},[],[],[],[["t"," کلید عمومی VAPID را ثبت کرده و اشتراک توکن مرورگر را دریافت نمایید. "]]],["e","div",{"class":"flex gap-2 font-sans"},[],[],[],[["e","input",{"type":"text","value":"BEl62v_mZ6BGSBv-Y97X5t_M6w... (VAPID Key)","class":"flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 font-mono"},[],[],["vapidKeyInput"],[]],["e","button",{"class":"bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all active:scale-95 flex items-center gap-1"},[],[["click","subscribePush(vapidKeyInput.value)"]],[],[["e","span",{"class":"material-icons text-xs"},[],[],[],[["t","vpn_key"]]],["e","span",null,[],[],[],[["t","ثبت اشتراک"]]]]]]],["if",[["pushSubscriptionJson",null,[["e","div",{"class":"p-3 bg-slate-950/60 rounded-xl border border-slate-800/80 space-y-1.5 font-mono text-[10px] text-emerald-400 overflow-x-auto text-left","dir":"ltr"},[],[],[],[["e","div",{"class":"flex justify-between items-center text-[9px] text-slate-500 mb-1 border-b border-slate-900 pb-1","dir":"rtl"},[],[],[],[["e","span",{"class":"text-emerald-400 font-bold"},[],[],[],[["t","توکن اشتراک با موفقیت صادر گشت:"]]],["e","button",{"class":"text-slate-400 hover:text-white"},[],[["click","pushSubscriptionJson = null"]],[],[["t","بستن"]]]]],["b",[" ","pushSubscriptionJson"," "]]]]]]]]]],["e","div",{"class":"space-y-3 pt-4 border-t border-slate-200/10 dark:border-[#27272A]/40"},[],[],[],[["e","div",{"class":"flex items-center justify-between"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-indigo-400 flex items-center gap-1.5"},[],[],[],[["e","span",{"class":"material-icons text-sm"},[],[],[],[["t","sync"]]],["t"," ب) فرآیند همگام‌سازی پیش‌زمینه (Background Sync) "]]],["e","button",{"class":"px-2 py-0.5 text-[10px] font-bold border rounded-full transition-all active:scale-95 font-sans"},[[4,"class","(isOnline ? \"bg-emerald-500/10 text-emerald-400 border-emerald-500/30\" : \"bg-rose-500/10 text-rose-400 border-rose-500/30\")"]],[["click","toggleNetwork()"]],[],[["b",[" ","(isOnline ? \"🟢 آنلاین\" : \"🔴 آفلاین (معلق‌ساز تسک‌ها)\")"," "]]]]]],["e","p",{"class":"text-xs text-slate-400 leading-normal font-sans"},[],[],[],[["t"," نام تسک را وارد کنید. اگر آفلاین باشید، اجرای آن تا زمان بازیابی اینترنت به حالت تعلیق در می‌آید و بمحض اتصال خودبخود لود می‌گردد. "]]],["e","div",{"class":"flex gap-2 font-sans"},[],[],[],[["e","input",{"type":"text","placeholder":"e.g. sync-messages","class":"flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 font-mono"},[],[],["syncTagInput"],[]],["e","button",{"class":"bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all active:scale-95 flex items-center gap-1"},[],[["click","registerSync(syncTagInput.value); syncTagInput.value = \"\""]],[],[["e","span",{"class":"material-icons text-xs"},[],[],[],[["t","add_link"]]],["e","span",null,[],[],[],[["t","ثبت Sync"]]]]]]],["e","div",{"class":"space-y-1.5 max-h-36 overflow-y-auto"},[],[],[],[["for","task","syncTasks","task.id",[["e","div",{"class":"p-2.5 bg-slate-900/60 border border-slate-850 rounded-xl flex items-center justify-between text-xs font-sans"},[],[],[],[["e","span",{"class":"font-mono text-slate-300 font-bold"},[],[],[],[["b",["","task.tag",""]]]],["e","div",{"class":"flex items-center gap-2"},[],[],[],[["e","span",{"class":"text-[9px] text-slate-500 font-mono"},[],[],[],[["b",["","task.registeredAt",""]]]],["e","span",{"class":"px-2 py-0.5 rounded text-[10px] font-bold font-sans"},[[4,"class","((task.status === \"SYNCED\") ? \"bg-emerald-500/10 text-emerald-400\" : ((task.status === \"PENDING\") ? \"bg-amber-500/10 text-amber-400\" : \"bg-rose-500/10 text-rose-400\"))"]],[],[],[["b",[" ","((task.status === \"SYNCED\") ? \"همگام شد\" : ((task.status === \"PENDING\") ? \"در انتظار شبکه\" : \"شکست خورد\"))"," "]]]]]]]]],null]]]]],["e","div",{"class":"space-y-3 pt-4 border-t border-slate-200/10 dark:border-[#27272A]/40 font-sans"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-indigo-400 flex items-center gap-1.5"},[],[],[],[["e","span",{"class":"material-icons text-sm"},[],[],[],[["t","update"]]],["t"," ج) پایش دوره‌ای پیش‌زمینه (Periodic Sync) "]]],["e","p",{"class":"text-xs text-slate-400 leading-normal"},[],[],[],[["t"," تسکی را تنظیم کنید که در پس‌زمینه سیستم‌عامل در فاصله‌های مشخص تکرار شود (مانند دریافت خبرنامه جدید هر ۶ ساعت). "]]],["e","div",{"class":"flex flex-wrap sm:flex-nowrap gap-2"},[],[],[],[["e","input",{"type":"text","value":"sync-feed","class":"flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 font-mono"},[],[],["periodicTagInput"],[]],["e","select",{"class":"bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300"},[],[],["intervalSelect"],[["e","option",{"value":"6"},[],[],[],[["t","هر ۲ ساعت"]]],["e","option",{"value":"6","selected":""},[],[],[],[["t","هر ۶ ساعت"]]],["e","option",{"value":"12"},[],[],[],[["t","هر ۱۲ ساعت"]]],["e","option",{"value":"24"},[],[],[],[["t","هر ۲۴ ساعت"]]]]],["e","button",{"class":"bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all active:scale-95 flex items-center gap-1 shrink-0"},[],[["click","registerPeriodicSync(periodicTagInput.value, (+intervalSelect.value))"]],[],[["e","span",{"class":"material-icons text-xs"},[],[],[],[["t","schedule"]]],["e","span",null,[],[],[],[["t","سازماندهی"]]]]]]],["e","div",{"class":"space-y-1.5"},[],[],[],[["for","item","periodicSchedules","item.tag",[["e","div",{"class":"p-2.5 bg-slate-900/60 border border-slate-850 rounded-xl flex items-center justify-between text-xs"},[],[],[],[["e","div",{"class":"text-right"},[],[],[],[["e","span",{"class":"font-mono text-slate-300 font-bold block"},[],[],[],[["b",["","item.tag",""]]]],["e","span",{"class":"text-[10px] text-slate-500"},[],[],[],[["b",["تکرار هر ","item.intervalHours"," ساعت"]]]]]],["e","div",{"class":"flex items-center gap-3"},[],[],[],[["e","button",{"class":"text-indigo-400 hover:text-indigo-300 bg-indigo-500/10 px-2 py-1 rounded text-[10px] b-1 transition-all","title":"اجرای دستی فورس"},[],[["click","triggerPeriodicSyncManual(item.tag)"]],[],[["t"," اجرای دستی "]]],["e","span",{"class":"text-[10px] text-slate-400 font-mono"},[],[],[],[["b",["آخرین اجرا: ","item.lastExecution",""]]]]]]]]],null]]]]]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 flex flex-col justify-between"},[],[],[],[["e","div",null,[],[],[],[["e","span",{"class":"text-xs uppercase tracking-wider text-slate-400 font-bold font-sans"},[],[],[],[["t","دیباگر پس‌زمینه (ZenWorker Logs)"]]],["e","h3",{"class":"text-base font-semibold text-slate-200 font-sans mt-4"},[],[],[],[["t","رصد رویدادهای پشت صحنه"]]],["e","p",{"class":"text-xs text-slate-400 font-sans mb-3"},[],[],[],[["t"," عملیات دریافت اعلان‌ها، لود پس‌زمینه موقت و زمان‌بندی‌های ثبت شده سیستم‌عامل را در این ترمینال پایش کنید. "]]],["e","div",{"class":"bg-slate-950/80 border border-slate-800 rounded-xl p-4 font-mono text-[11px] text-slate-300 space-y-2 h-100 max-h-100 overflow-y-auto text-left","dir":"ltr"},[],[],[],[["if",[["(terminalLogs.length === 0)",null,[["e","span",{"class":"text-slate-600 block italic"},[],[],[],[["t","Waiting for ZenWorker background ticks inside terminal..."]]]]],[null,null,[["for","log","terminalLogs","log",[["e","div",null,[],[],[],[["e","span",null,[[4,"class","getLogColorClass(log.tag)"]],[],[],[["b",["[","log.time","] [","log.tag","]"]]]],["e","span",{"class":"text-slate-300"},[],[],[],[["b",[" ","log.message",""]]]]]]],null]]]]]]]]],["e","div",{"class":"pt-6 font-sans text-xs text-right text-slate-500 leading-normal gap-1 flex items-center justify-end","dir":"rtl"},[],[],[],[["e","span",{"class":"material-icons text-slate-500 text-xs flex items-center justify-center h-3 w-3"},[],[],[],[["t","info"]]],["e","span",null,[],[],[],[["t","این شبیه‌ساز رفتار دقیق کلاس "],["e","code",{"class":"font-mono text-indigo-400"},[],[],[],[["t","ZenWorker"]]],["t"," در مرورگرهای مدرن را بازنمایی می‌کند."]]]]]]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-8 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","الگوی مصرف کاربردی در کامپوننت‌های فرانت‌اند"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","workerTsCode"]],[],[],[]]]]]]];
ZenWorkerDoc.__zenStyles = [];
