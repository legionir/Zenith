// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/chart/zen-gauge.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenGaugeDoc {
    constructor() {
        this.liveValue = 78;
        this.thresholds = [
            { value: 33, color: '#ef4444' }, // قرمز ملایم
            { value: 66, color: '#f59e0b' }, // نارنجی/زرد
            { value: 100, color: '#10b981' } // سبز زنده
        ];
        this.thresholdsJson = JSON.stringify(this.thresholds);
        this.timeThresholds = [
            { value: 60, color: '#6366f1' } // ایندیگو ثابت
        ];
        this.timeThresholdsJson = JSON.stringify(this.timeThresholds);
        this.freqThresholds = [
            { value: 1000, color: '#3b82f6' }, // آبی
            { value: 2000, color: '#ec4899' } // صورتی کریستالی
        ];
        this.freqThresholdsJson = JSON.stringify(this.freqThresholds);
        this.htmlExample = `
<!-- نمودار عقربه‌دار با آستانه‌های رنگی متغیر -->
<zen-gauge
  value="78"
  min="0"
  max="100"
  label="امتیاز کیفیت سیستم"
  suffix="٪"
  thresholds='[
    {"value": 33, "color": "#ef4444"},
    {"value": 66, "color": "#f59e0b"},
    {"value": 100, "color": "#10b981"}
  ]'
  animate>
</zen-gauge>
`;
        this.tsExample = `
interface ZenGaugeElement extends HTMLElement {
  value: number;
  thresholds: Array<{ value: number; color: string }>;
}

// تعریف آستانه‌های رنگی و مقدار برای تعامل داینامیک
const gauge = document.querySelector('zen-gauge') as ZenGaugeElement | null;

if (gauge) {
  gauge.value = 78;
  gauge.thresholds = [
    { value: 33, color: '#ef4444' },
    { value: 66, color: '#f59e0b' },
    { value: 100, color: '#10b981' }
  ];
}
`;
    }
    updateLiveValue(event) {
        const target = event.target;
        this.liveValue = parseInt(target.value, 10);
    }
}

ZenGaugeDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2"},[],[],[],[["t","نمودار عقربه‌ای (Gauge)"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","یک کامپوننت نمودار عقربه‌ای و حلقه‌ای مدرن و پاسخگو برای نمایش مقادیر نسبی، وضعیت‌های عملکردی و شاخص‌های کلیدی کارایی (KPI). دارای انیمیشن اولیه رسم، بخش‌بندی‌های مدرن، سیستم مدرج‌سازی درجه‌ها و رنگ‌بندی تطبیقی بر اساس آستانه و مرزهای مشخص‌شده."]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-200 mb-2"},[],[],[],[["t","۱. پیش‌نمایش زنده تعاملی (Interactive Playground)"]]],["e","p",{"class":"text-xs text-slate-400 mb-6"},[],[],[],[["t","با جابه‌جایی اسلایدر زیر، مقدار عقربه و رنگ بخش‌ها درجا بر اساس آستانه‌های رنگی تعریف‌شده تغییر می‌کنند."]]],["e","div",{"class":"flex flex-col items-center justify-center py-6"},[],[],[],[["e","div",{"class":"w-full max-w-[260px] h-[190px]"},[],[],[],[["e","zen-gauge",{"min":"0","max":"100","label":"امتیاز کیفیت سیستم","suffix":"٪","animate":""},[[1,"value","liveValue"],[1,"thresholds","thresholdsJson"]],[],[],[]]]],["e","div",{"class":"w-full max-w-xs mt-6 space-y-3"},[],[],[],[["e","div",{"class":"flex justify-between text-xs text-slate-400"},[],[],[],[["e","span",{"class":"font-mono"},[],[],[],[["t","۱۰۰٪"]]],["e","span",{"class":"font-sans font-medium text-slate-300"},[],[],[],[["b",["مقدار جاری: ","liveValue","٪"]]]],["e","span",{"class":"font-mono"},[],[],[],[["t","۰٪"]]]]],["e","input",{"type":"range","min":"0","max":"100","class":"w-full h-1.5 bg-slate-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-500 outline-none"},[[0,"value","liveValue"]],[["input","updateLiveValue($event)"]],[],[]]]]]]]],["e","div",{"class":"grid grid-cols-1 md:grid-cols-2 gap-6 mt-6"},[],[],[],[["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-200 mb-1"},[],[],[],[["t","۲. رنگ ثابت سفارشی (Custom Solid Color)"]]],["e","p",{"class":"text-xs text-slate-400 mb-6"},[],[],[],[["t","استفاده ساده از یک رنگ ثابت بدون تعریف لایه‌ها و آستانه‌های مختلف."]]],["e","div",{"class":"flex flex-col items-center"},[],[],[],[["e","div",{"class":"w-full max-w-[200px] h-[150px]"},[],[],[],[["e","zen-gauge",{"value":"45","min":"0","max":"60","label":"زمان باقی‌مانده (دقیقه)","animate":""},[[1,"thresholds","timeThresholdsJson"]],[],[],[]]]]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-200 mb-1"},[],[],[],[["t","۳. مقیاس‌های بزرگ با پیشوند (Large Scales with Prefix)"]]],["e","p",{"class":"text-xs text-slate-400 mb-6"},[],[],[],[["t","نمایش واحدها و علائم دلخواه به صورت پیشوند یا پسوند در مرکز عقربه."]]],["e","div",{"class":"flex flex-col items-center"},[],[],[],[["e","div",{"class":"w-full max-w-[200px] h-[150px]"},[],[],[],[["e","zen-gauge",{"value":"1420","min":"500","max":"2000","label":"فرکانس پردازنده","prefix":"+","suffix":" MHz","animate":""},[[1,"thresholds","freqThresholdsJson"]],[],[],[]]]]]]]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-8 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","پیاده‌سازی نمودار عقربه‌دار (HTML)"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-6 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","پیکربندی آستانه‌های رنگی تعاملی (TS/JS)"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsExample"]],[],[],[]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 mt-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-250 mb-3 text-right"},[],[],[],[["t","ویژگی‌ها و صفت‌ها (Attributes)"]]],["e","div",{"class":"overflow-x-auto text-sm","dir":"rtl"},[],[],[],[["e","table",{"class":"w-full text-right border-collapse"},[],[],[],[["e","thead",null,[],[],[],[["e","tr",{"class":"border-b border-slate-200 dark:border-[#27272A] text-slate-400 text-xs"},[],[],[],[["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","صفت"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","توضیحات"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","مقدار پیش‌فرض"]]]]]]],["e","tbody",{"class":"divide-y divide-slate-200 dark:divide-[#27272A] text-slate-300"},[],[],[],[["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","value"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","مقدار عددی جاری جهت نمایش انحراف عقربه."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","0"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","min"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","حداقل مقدار انتهای چپ بدنه مدرج نمودار."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","0"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","max"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","حداکثر مقدار انتهای راست بدنه مدرج نمودار."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","100"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","label"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","عنوان فارسی توضیحی در زیر مقدار عددی مرکزی."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","\"\""]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","prefix"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","پیشوندی که قبل از عدد مرکز عقربه به زنجیره الحاق می‌شود."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","\"\""]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","suffix"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","پسوند نمایش واحدها در بلاک مرکزی (مانند درصد یا واحد مالی)."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","\"\""]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","thresholds"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","آرایه‌ای با قالب معتبر JSON شامل مقادیر آستانه و کدهای هگز رنگی مربوطه."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","[]"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","animate"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","فعال‌سازی افکت چرخشی نرم ترند شدن عقربه در هاور یا لود اولیه."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","غیر فعال"]]]]]]]]]]]]],["e","zen-doc-notes",{"ssrNote":"نمودار SVG عقربه‌ای بدون وابستگی به Canvas/Window در SSR ایمن بوده و انیمیشن حرکتی در کلاینت اجرا می‌شود.","a11yNote":"مقدار جاری، حداقل، حداکثر و برچسب شاخص با صفت‌های متنی خوانا برای صفحه‌خوان‌ها در بدنه SVG منعکس می‌شوند.","edgeNote":"اگر value خارج از بازه [min, max] باشد، عقربه به صورت ایمن در لبه بازه (clamp) محدود می‌ماند تا از چرخش خطا جلوگیری شود."},[],[],[],[]]]]];
ZenGaugeDoc.__zenStyles = [];
