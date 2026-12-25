// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/chart/zen-sparkline.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenSparklineDoc {
    constructor() {
        this.htmlExample = `
<!-- مینی نمودار خطی تاشوی منطقه -->
<zen-sparkline
  id="ads-stat"
  type="area"
  color="#10b981"
  height="40"
  animate>
</zen-sparkline>
`;
        this.tsExample = `
interface ZenSparklineElement extends HTMLElement {
  data: number[];
}

const spark = document.getElementById('ads-stat') as ZenSparklineElement | null;

// تزریق سری عددی
if (spark) {
  spark.data = [120, 145, 132, 168, 155, 190, 175, 220];
}
`;
    }
    ngAfterViewInit() {
        if (typeof document === 'undefined')
            return;
        // 1. Area Sparkline
        const sparkArea = document.getElementById('sparkline-area');
        if (sparkArea) {
            sparkArea.data = [42, 51, 39, 65, 59, 71, 64, 85, 80, 95];
        }
        // 2. Line Sparkline
        const sparkLine = document.getElementById('sparkline-line');
        if (sparkLine) {
            sparkLine.data = [10, 18, 14, 25, 29, 21, 35, 20, 31, 45];
        }
        // 3. Bar Sparkline
        const sparkBar = document.getElementById('sparkline-bar');
        if (sparkBar) {
            sparkBar.data = [5, 8, 12, 18, 11, 6, 9, 14, 19, 15, 22, 17];
        }
    }
}

ZenSparklineDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2"},[],[],[],[["t","نمودار کوچک (Sparkline)"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","یک کامپوننت فوق‌العاده کوچک و کارآمد (Sparkline) برای نشان دادن الگوها، روند تغییرات و ترندهای آماری بدون اشغال فضا در کارت‌های کارنامه یا آماری پروژه."]]]]],["e","div",{"class":"grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6"},[],[],[],[["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between"},[],[],[],[["e","div",null,[],[],[],[["e","div",{"class":"text-xs text-slate-400"},[],[],[],[["t","درآمد حاصله از تبلیغات"]]],["e","div",{"class":"text-xl font-bold font-mono text-slate-100 mt-1"},[],[],[],[["t","۴۵,۲۰۰,۰۰۰ ریال"]]]]],["e","div",{"class":"w-full h-[60px] mt-4"},[],[],[],[["e","zen-sparkline",{"id":"sparkline-area","type":"area","color":"#10b981","height":"55","animate":""},[],[],[],[]]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between"},[],[],[],[["e","div",null,[],[],[],[["e","div",{"class":"text-xs text-slate-400"},[],[],[],[["t","تعداد کدهای تخفیف مصرف‌شده"]]],["e","div",{"class":"text-xl font-bold font-mono text-slate-100 mt-1"},[],[],[],[["t","۱,۲۸۴ عدد"]]]]],["e","div",{"class":"w-full h-[60px] mt-4"},[],[],[],[["e","zen-sparkline",{"id":"sparkline-line","type":"line","color":"#6366f1","height":"55","animate":""},[],[],[],[]]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between"},[],[],[],[["e","div",null,[],[],[],[["e","div",{"class":"text-xs text-slate-400"},[],[],[],[["t","نرخ لغو بلیت‌های پروازی"]]],["e","div",{"class":"text-xl font-bold font-mono text-slate-100 mt-1"},[],[],[],[["t","۳.۴٪ درصد"]]]]],["e","div",{"class":"w-full h-[60px] mt-4"},[],[],[],[["e","zen-sparkline",{"id":"sparkline-bar","type":"bar","color":"#ef4444","height":"55","animate":""},[],[],[],[]]]]]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-8 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","پیاده‌سازی لایه ساختار مینی-نمودار (HTML)"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-6 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","تزریق داده آرایه‌ای عددی (JS/TS)"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsExample"]],[],[],[]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 mt-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-250 mb-3 text-right"},[],[],[],[["t","ویژگی‌ها و صفت‌ها (Attributes)"]]],["e","div",{"class":"overflow-x-auto text-sm","dir":"rtl"},[],[],[],[["e","table",{"class":"w-full text-right border-collapse"},[],[],[],[["e","thead",null,[],[],[],[["e","tr",{"class":"border-b border-slate-200 dark:border-[#27272A] text-slate-400 text-xs"},[],[],[],[["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","صفت / خصیصه"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","توضیحات"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","مقدار پیش‌فرض"]]]]]]],["e","tbody",{"class":"divide-y divide-slate-200 dark:divide-[#27272A] text-slate-300"},[],[],[],[["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","data"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","رشته آرایه معتبر JSON عددی (پاس داده شده از المان HTML)."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","[]"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","type"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","حالت طرح نمایشی مینی: \"area\" | \"line\" | \"bar\""]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","\"area\""]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","color"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","کد رنگ اصلی خطوط و ساحت نمودار کوچک به فرم HEX ، RGB یا لایه‌ای."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","\"#22c55e\""]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","height"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","ارتفاع پیکسل‌های کادر درگاهی نمودار سبک."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","\"40\""]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","animate"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","سازماندهی افکت لغزشی رسم انیمیشن در هنگام لود شدن صفحه."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","غیر فعال"]]]]]]]]]]]]],["e","zen-doc-notes",{"ssrNote":"اسپارک‌لاین در زمان SSR با ابعاد پایه رندر شده و رسم برداری SVG در سمت مرورگر تکمیل می‌شود.","a11yNote":"برای استفاده کنار کارت‌های آماری، عنوان و مقدار متنی را به صورت مستقل کنار نمودار قرار دهید تا صفحه‌خوان‌ها خلاصه را بخوانند.","edgeNote":"اگر آرایه data خالی باشد یا تمامی مقادیر آن برابر باشند، کامپوننت بدون تقسیم بر صفر خط افقی خنثی نمایش می‌دهد."},[],[],[],[]]]]];
ZenSparklineDoc.__zenStyles = [];
