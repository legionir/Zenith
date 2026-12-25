// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/native/zen-nfc.ts by react/scripts/generate-docs.mjs — do not edit.
import { isPlatformBrowser } from "@portal-docs/runtime";
import { inject, PLATFORM_ID, signal } from "@portal-docs/runtime";
import { ZenNFC } from "@portal-docs/zen-shim";
import { ZenNotificationManager } from "@portal-docs/zen-shim";
export class ZenNFCDoc {
    constructor() {
        this.platformId = inject(PLATFORM_ID);
        this.stateVersion = signal(0);
        this.isNFCSupported = false;
        this.isScanning = false;
        this.selectedRecordType = 'url';
        this.recordPayload = 'https://zenith.dev/nfc-tag-99';
        this.decodedRecords = [];
        this.logs = [];
        this.apiRows = [
            { name: 'ZenNFC.isSupported()', kind: 'Method', type: '() => boolean', defaultValue: 'false', description: 'بررسی وجود NDEFReader در مرورگر (در محیط غیر اندروید/دسکتاپ false برمی‌گرداند).' },
            { name: 'ZenNFC.read()', kind: 'Method', type: '() => Promise<{ records: NFCRecord[] }>', defaultValue: '-', description: 'آغاز اسکن تگ NFC و بازگرداندن رکوردهای رمزگشایی‌شده.' },
            { name: 'ZenNFC.write(records)', kind: 'Method', type: '(records: NFCRecord[]) => Promise<void>', defaultValue: '-', description: 'نگارش رکوردهای متنی یا URL روی تگ فیزیکی نزدیک دستگاه.' },
        ];
        this.tsExample = `
import { ZenNFC } from '@zenith/services';

// ۱. بررسی قابلیت ارتباط میدان‌نزدیک (NFC) سخت‌افزاری
if (ZenNFC.isSupported()) {
  console.log('دستگاه جاری مجهز به ماژول NFC می‌باشد.');
}

// ۲. راه‌اندازی و پایش همیشگی تگ‌ها (NFC Scanning)
async function startNFCScanner() {
  try {
    const tag = await ZenNFC.read();
    console.log('تگ فیزیکی به دستگاه متصل شد!');
    
    for (const record of tag.records) {
      console.log('نوع رکورد:', record.type);
      console.log('محتوای داده:', record.data);
    }
  } catch (err) {
    console.error('خطای دریافت یا اسکن تگ:', err);
  }
}

// ۳. نوشتن مستقیم فید جدید روی تگ (NFC Writing)
async function programTag() {
  try {
    await ZenNFC.write([
      { type: 'url', data: 'https://zenith.dev/target-product-id' }
    ]);
    console.log('اطلاعات با موفقیت روی چیپست تگ فیزیکی رایت شد.');
  } catch (err) {
    console.error('موقعیت تگ اشتباه است یا دسترسی مسدود شد.', err);
  }
}
`;
        this.isNFCSupported = isPlatformBrowser(this.platformId) && ZenNFC.isSupported();
    }
    addLog(text) {
        const now = new Date();
        const timeStr = now.toTimeString().split(' ')[0];
        this.logs.unshift({ time: timeStr, text });
        if (this.logs.length > 25) {
            this.logs.pop();
        }
    }
    updatePayload(event) {
        const inputElement = event.target;
        if (inputElement) {
            this.recordPayload = inputElement.value;
        }
    }
    async startNFCScan() {
        if (!this.isNFCSupported) {
            this.isScanning = true;
            this.addLog('پایش مداوم فرکانس‌های گیرنده آغاز شد (حالت شبیه‌سازی)');
            return;
        }
        try {
            this.isScanning = true;
            this.addLog('در حال مقداردهی ماژول NDEFReader...');
            const tag = await ZenNFC.read();
            this.addLog(`ارتباط با تگ با موفقیت برقرار شد. (${tag.records.length} رکورد یافت شد)`);
            this.decodedRecords = tag.records;
        }
        catch (err) {
            this.isScanning = false;
            this.addLog(`خطا در اسکن تگ فیزیکی: ${err instanceof Error ? err.message : String(err)}`);
        }
    }
    stopNFCScan() {
        this.isScanning = false;
        this.addLog('اسکنر سخت‌افزاری با موفقیت خاموش شد.');
    }
    simulateNFCTagScan() {
        if (!this.isScanning) {
            this.isScanning = true;
            this.addLog('گیرنده فعال شد تا درخواست شبیه‌سازی را بپذیرد.');
        }
        this.addLog('سگنال رادیویی دریافت شد: شبیه سازی اتصال تگ RF...');
        setTimeout(() => {
            this.decodedRecords = [
                { type: 'url', data: 'https://zenith.dev/simulated-product' },
                { type: 'text', data: 'تگ شبیه‌سازی‌شده آزمایشی Zenith' }
            ];
            this.addLog('اطلاعات تگ رمزگشایی شد. جزئیات در فیلد پایین نمایش داده شد.');
        }, 800);
    }
    async writeNFCTag() {
        if (!this.recordPayload)
            return;
        const payloadRecord = {
            type: this.selectedRecordType,
            data: this.recordPayload
        };
        this.addLog(`شروع فرآیند نوشتن رکورد [${this.selectedRecordType}] به تگ...`);
        if (!this.isNFCSupported) {
            setTimeout(() => {
                this.addLog(`[شبیه‌ساز] مقدار "${this.recordPayload}" روی تگ مجازی ثبت شد.`);
                ZenNotificationManager.show('داده جدید روی تگ شبیه‌سازی‌شده نوشته شد.', 'success');
            }, 700);
            return;
        }
        try {
            await ZenNFC.write([payloadRecord]);
            this.addLog('چیپ تگ مجاور رایت شد.');
            ZenNotificationManager.show('داده با موفقیت روی تگ فیزیکی نوشته شد!', 'success');
        }
        catch (err) {
            this.addLog(`خطای نوشتن روی تگ: ${err instanceof Error ? err.message : String(err)}`);
            ZenNotificationManager.show('عملیات نوشتن با خطا مواجه شد. لطفاً تگ را نزدیک‌تر کنید.', 'error');
        }
    }
    ngOnDestroy() {
        this.isScanning = false;
    }
}

ZenNFCDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl","id":"zen-nfc-doc-container"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2"},[],[],[],[["t","ارتباط تگ سخت‌افزاری (ZenNFC)"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","یک واسط یکپارچه و بهینه‌شده جهت تعامل فوری با تراشه‌ها و تگ‌های فیزیکی NFC به‌صورت دوطرفه (خواندن فرکانس رادیویی و نوشتن مستقیم داده). با پشتیبانی کامل از استانداردهای نوع متن، آدرس وب (URL)، و بسته‌های هوشمند JSON."]]]]],["e","div",{"class":"grid grid-cols-1 lg:grid-cols-2 gap-6"},[],[],[],[["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 flex flex-col justify-between"},[],[],[],[["e","div",null,[],[],[],[["e","div",{"class":"flex items-center justify-between mb-4"},[],[],[],[["e","span",{"class":"text-xs uppercase tracking-wider text-indigo-400 font-bold font-sans"},[],[],[],[["t","اسکنر رادیویی تگ"]]],["e","div",{"class":"flex items-center gap-1.5 text-xs"},[],[],[],[["if",[["isNFCSupported",null,[["e","span",{"class":"inline-block w-2 h-2 rounded-full bg-emerald-500"},[],[],[],[]],["e","span",{"class":"text-emerald-400 font-sans"},[],[],[],[["t","سخت‌افزار مجهز"]]]]],[null,null,[["e","span",{"class":"inline-block w-2 h-2 rounded-full bg-amber-500"},[],[],[],[]],["e","span",{"class":"text-amber-400 font-sans"},[],[],[],[["t","حالت شبیه‌ساز فعال"]]]]]]]]]]],["e","h3",{"class":"text-base font-semibold text-slate-200 mb-2"},[],[],[],[["t","۱. پایش تعاملی و ردگیری تراشه (NFC Scanner)"]]],["e","p",{"class":"text-xs text-slate-400 mb-6 font-sans"},[],[],[],[["t","برنامه را در حالت گوش‌به‌زنگ قرار داده و تگ NFC خود را به پنل پشتی دستگاه نزدیک کنید تا داده‌های آن فوراً استخراج شوند."]]],["e","div",{"class":"relative py-12 bg-slate-950 border border-slate-800/80 rounded-2xl flex flex-col items-center justify-center overflow-hidden mb-4 shadow-inner"},[],[],[],[["if",[["isScanning",null,[["e","div",{"class":"absolute inset-0 bg-gradient-to-b from-indigo-500/0 via-indigo-500/10 to-indigo-500/0 animate-scan z-0 pointer-events-none"},[],[],[],[]],["e","div",{"class":"absolute inset-0 z-0 flex items-center justify-center pointer-events-none"},[],[],[],[["e","div",{"class":"w-32 h-32 rounded-full border border-indigo-500/10 animate-ping"},[],[],[],[]],["e","div",{"class":"w-48 h-48 rounded-full border border-indigo-500/5 animate-ping delay-300"},[],[],[],[]]]]]]]],["e","div",{"class":"relative w-20 h-20 rounded-2xl border border-slate-800 flex items-center justify-center bg-slate-900/60 z-10 transition-colors duration-300 shadow-md"},[[2,"animate-pulse","isScanning"],[2,"border-indigo-500","isScanning"],[2,"text-indigo-400","isScanning"]],[],[],[["e","svg",{"xmlns":"http://www.w3.org/2000/svg","width":"32","height":"32","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"1.5","stroke-linecap":"round","stroke-linejoin":"round"},[],[],[],[["e","path",{"d":"M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"},[],[],[],[],1],["e","path",{"d":"M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12z"},[],[],[],[],1],["e","circle",{"cx":"12","cy":"12","r":"1"},[],[],[],[],1]],1]]],["e","div",{"class":"mt-4 text-center z-10 font-sans"},[],[],[],[["if",[["isScanning",null,[["e","span",{"class":"text-xs text-indigo-400 font-bold block animate-pulse"},[],[],[],[["t","در حال اسکن فرکانس رادیویی تگ..."]]],["e","span",{"class":"text-[10px] text-slate-500 mt-1 block"},[],[],[],[["t","تگ فیزیکی را نزدیک تراشه دریافت‌کننده موبایل بگیرید"]]]]],[null,null,[["e","span",{"class":"text-xs text-slate-400 block font-bold"},[],[],[],[["t","اسکنر خاموش است"]]],["e","span",{"class":"text-[10px] text-slate-500 mt-1 block"},[],[],[],[["t","آماده دریافت فرمان پایش مداوم فرکانس"]]]]]]]]]]],["if",[["(logs.length > 0)",null,[["e","div",{"class":"mt-4 bg-slate-950/70 border border-slate-800/80 rounded-xl p-3.5 font-mono text-[11px] text-slate-300 space-y-2 max-h-40 overflow-y-auto text-left","dir":"ltr"},[],[],[],[["for","log","logs","log",[["e","div",{"class":"flex gap-2"},[],[],[],[["e","span",{"class":"text-indigo-400 font-bold"},[],[],[],[["b",["[","log.time","]"]]]],["e","span",{"class":"text-slate-200"},[],[],[],[["b",["","log.text",""]]]]]]],null]]]]]]],["if",[["(decodedRecords.length > 0)",null,[["e","div",{"class":"mt-4 border border-emerald-950/20 bg-emerald-950/10 rounded-xl p-4 animate-fadeIn"},[],[],[],[["e","h4",{"class":"text-xs font-semibold text-emerald-400 mb-2 font-sans flex items-center gap-1.5"},[],[],[],[["e","span",{"class":"w-1.5 h-1.5 rounded-full bg-emerald-400"},[],[],[],[]],["t"," رکورد‌های استخراج شده از تگ: "]]],["e","div",{"class":"space-y-2 text-sm text-slate-200"},[],[],[],[["for","rec","decodedRecords","rec",[["e","div",{"class":"p-2.5 bg-slate-950/60 rounded-lg border border-slate-800 flex justify-between items-center font-sans"},[],[],[],[["e","span",{"class":"text-xs text-indigo-400 font-mono font-bold"},[],[],[],[["b",["","rec.type",""]]]],["e","span",{"class":"text-xs font-bold text-slate-350 select-all font-mono"},[],[],[],[["b",["","rec.data",""]]]]]]],null]]]]]]]]]]],["e","div",{"class":"flex gap-2 pt-4"},[],[],[],[["if",[["(!isScanning)",null,[["e","button",{"type":"button","class":"flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 px-4 rounded-xl text-xs font-semibold transition-all active:scale-95 font-sans"},[],[["click","startNFCScan()"]],[],[["t"," روشن کردن پایش رادیویی "]]]]],[null,null,[["e","button",{"type":"button","class":"flex-1 flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 py-2.5 px-4 rounded-xl text-xs font-semibold transition-all active:scale-95 font-sans"},[],[["click","stopNFCScan()"]],[],[["t"," خاموش کردن اسکنر "]]]]]]],["if",[["(!isNFCSupported)",null,[["e","button",{"type":"button","class":"bg-amber-600/10 hover:bg-amber-600/20 border border-amber-500/30 text-amber-300 py-2.5 px-4 rounded-xl text-xs font-bold transition-all active:scale-95 font-sans"},[],[["click","simulateNFCTagScan()"]],[],[["t"," شبیه‌سازی دریافت تگ "]]]]]]]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 flex flex-col justify-between"},[],[],[],[["e","div",null,[],[],[],[["e","span",{"class":"text-xs uppercase tracking-wider text-rose-400 font-bold font-sans"},[],[],[],[["t","نویسنده هوشمند فرکانسی"]]],["e","h3",{"class":"text-base font-semibold text-slate-200 mb-2 mt-4 text-right"},[],[],[],[["t","۲. بارگذاری داده جدید روی تگ (NFC Writer)"]]],["e","p",{"class":"text-xs text-slate-400 mb-6 font-sans"},[],[],[],[["t","یک رکورد سفارشی انتخاب و پیکربندی کنید، سپس با تایید دکمه، داده را برای ذخیره به تراشه NFC ارسال کنید."]]],["e","div",{"class":"space-y-4 font-sans text-right"},[],[],[],[["e","div",null,[],[],[],[["e","span",{"class":"block text-xs font-bold text-slate-400 mb-1.5"},[],[],[],[["t","نوع داده مورد نظر جهت ریختن در تگ:"]]],["e","div",{"class":"grid grid-cols-2 gap-2"},[],[],[],[["e","button",{"type":"button","class":"py-2.5 border border-slate-800 hover:border-slate-700 text-slate-300 text-xs rounded-xl font-semibold transition-all"},[[2,"border-indigo-500","(selectedRecordType === \"url\")"],[2,"bg-indigo-600/10","(selectedRecordType === \"url\")"],[2,"text-indigo-400","(selectedRecordType === \"url\")"]],[["click","selectedRecordType = \"url\""]],[],[["t"," آدرس وب (URL) "]]],["e","button",{"type":"button","class":"py-2.5 border border-slate-800 hover:border-slate-700 text-slate-300 text-xs rounded-xl font-semibold transition-all"},[[2,"border-indigo-500","(selectedRecordType === \"text\")"],[2,"bg-indigo-600/10","(selectedRecordType === \"text\")"],[2,"text-indigo-400","(selectedRecordType === \"text\")"]],[["click","selectedRecordType = \"text\""]],[],[["t"," متن آزاد (Plain text) "]]]]]]],["e","div",null,[],[],[],[["e","span",{"class":"block text-xs font-bold text-slate-400 mb-1.5"},[],[],[],[["t","مقدار داده فیلد:"]]],["e","input",{"type":"text","class":"w-full text-left bg-slate-950 border border-slate-800 focus:border-indigo-500/50 rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder-slate-600 outline-none transition-colors font-mono","dir":"ltr"},[[0,"value","recordPayload"],[0,"placeholder","((selectedRecordType === \"url\") ? \"https://example.com/id\" : \"مثال: شناسه کاربری شماره ۲۴\")"]],[["input","updatePayload($event)"]],[],[]]]]]]]],["e","div",{"class":"space-y-3 pt-6"},[],[],[],[["e","button",{"type":"button","class":"w-full bg-indigo-600 hover:bg-indigo-500 text-white disabled:opacity-40 disabled:cursor-not-allowed py-2.5 px-4 rounded-xl text-xs font-bold transition-all active:scale-95 font-sans shadow-lg shadow-indigo-600/10"},[[0,"disabled","(!recordPayload)"]],[["click","writeNFCTag()"]],[],[["t"," ارسال و ریختن داده روی تگ بعدی "]]],["e","p",{"class":"text-[10px] text-slate-500 leading-normal text-center"},[],[],[],[["t"," در محیط فیزیکی، همزمان با تایید دکمه، باید تگ را به محدوده آنتن دستگاه نزدیک کنید. "]]]]]]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-8 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","پیاده‌سازی نحوه کار با سنسور NFC (TS)"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"بررسی پشتیبانی سخت‌افزاری با ZenNFC.isSupported() در SSR مقدار false بازمی‌گرداند و بدون خطا رندر می‌شود.","a11yNote":"وضعیت اسکن و خطاهای خواندن/نوشتن به صورت متنی و رنگی با کنتراست مناسب نمایش داده می‌شوند.","edgeNote":"Web NFC API نیازمند بستر امن HTTPS و تعامل مستقیم کاربر (User Gesture) هنگام فراخوانی است.","browserSupport":"Chrome Android 89+ و مرورگرهای مبتنی بر Chromium موبایل دارای سخت‌افزار NFC (در دسکتاپ و iOS در دسترس نیست)."},[],[],[],[]]]]];
ZenNFCDoc.__zenStyles = [];
