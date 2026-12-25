// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/media/zen-barcode-scanner.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenBarcodeScannerDoc {
    constructor() {
        this.htmlExample = `
<zen-barcode-scanner
  id="qr-scanner"
  formats='["qr_code","ean_13","code_128"]'
  camera="environment"
  beep
  overlay>
</zen-barcode-scanner>
`;
        this.tsExample = `
document.getElementById('qr-scanner')!
  .addEventListener('zen-scan', (e: CustomEvent) => {
    
    // مقدار خام خوانده شده از بارکد
    console.log('بارکد:', e.detail.value);
    
    // نوع فرمت شناسایی شده (مثلا QR یا EAN_13)
    console.log('فرمت:', e.detail.format);
});
`;
    }
    ngAfterViewInit() {
        if (typeof document === 'undefined')
            return;
        const scanner = document.getElementById('qr-scanner-demo');
        const resultDiv = document.getElementById('scan-result');
        if (scanner && resultDiv) {
            scanner.addEventListener('zen-scan', ((e) => {
                resultDiv.innerHTML = `
          <span class="text-[10px] text-slate-400 uppercase tracking-widest pl-2 border-l border-slate-700/50 ml-2">${e.detail.format}</span>
          <span class="font-bold">${e.detail.value}</span>
        `;
                resultDiv.classList.add('bg-indigo-900/40', 'border-indigo-500/50');
                setTimeout(() => {
                    resultDiv.classList.remove('bg-indigo-900/40', 'border-indigo-500/50');
                }, 800);
            }));
        }
    }
}

ZenBarcodeScannerDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2"},[],[],[],[["t","دوربین اسکنر بارکد (Barcode Scanner)"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","یک واسط مدرن با لایه گرافیکی شناور و هوشمند برای خواندن انواع بارکدها و کدهای QR به صورت آنی از روی دوربین دستگاه. با قابلیت استفاده از محیط وب به صورت پایدار و سریع."]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-200 mb-2 text-right"},[],[],[],[["t","رابط درگاهی اسکن دوربین با لایه راهنما"]]],["e","div",{"class":"mt-6"},[],[],[],[["e","zen-barcode-scanner",{"id":"qr-scanner-demo","formats":"[\"qr_code\",\"ean_13\"]","camera":"environment","beep":"","overlay":""},[],[],[],[]]]],["e","div",{"class":"mt-4 p-4 rounded-xl bg-slate-900 border border-slate-700 font-mono text-sm text-green-400 text-center min-h-[4rem] flex flex-col items-center justify-center transition-all duration-300","id":"scan-result"},[],[],[],[["e","span",{"class":"text-slate-500 animate-pulse text-xs"},[],[],[],[["t","در انتظار اسکن بارکد..."]]]]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-8 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","پیاده‌سازی دوربین اسکنر (HTML)"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-6 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","ایونت خواندن موفق بارکد (TS)"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsExample"]],[],[],[]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 mt-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-250 mb-3 text-right"},[],[],[],[["t","ویژگی‌ها و صفت‌ها (Attributes)"]]],["e","div",{"class":"overflow-x-auto text-sm","dir":"rtl"},[],[],[],[["e","table",{"class":"w-full text-right border-collapse"},[],[],[],[["e","thead",null,[],[],[],[["e","tr",{"class":"border-b border-slate-200 dark:border-[#27272A] text-slate-400 text-xs"},[],[],[],[["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","صفت"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","توضیحات"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","مقدار پیش‌فرض"]]]]]]],["e","tbody",{"class":"divide-y divide-slate-200 dark:divide-[#27272A] text-slate-300"},[],[],[],[["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","formats"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","آرایه‌ای از فرمت‌های مجاز برای اسکن (مانند qr_code, ean_13)"]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","کدهای پرکاربرد"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","camera"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","انتخاب دوربین پشت دستگاه (environment) یا دوربین سلفی جلو (user)."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","\"environment\""]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","height"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","ارتفاع کنترل اسکنر که در صورت خالی بودن نسبت ۴ به ۳ و فول‌عرض حفظ می‌شود."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","\"auto\""]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","beep"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","پخش یک هشدار صوتی استاندارد سریع (بوق ۸۸۰ هرتز) بلافاصله پس از اسکن موفق."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","نبود اثر"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","overlay"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","ترسیم یک لایه گرافیکی پیکسلی تاریک با شبیه‌سازی حاشیه، انیمیشن لیزر و دکمه‌ها روی دوربین."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","نبود اثر"]]]]]]]]]]]]]]]];
ZenBarcodeScannerDoc.__zenStyles = [];
