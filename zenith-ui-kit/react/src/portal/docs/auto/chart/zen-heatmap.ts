// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/chart/zen-heatmap.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenHeatmapDoc {
    constructor() {
        this.persianActivityData = [];
        this.gregorianActivityData = [];
        this.htmlExample = `
<!-- لایه نقشه تقویمی با راهنما و بالن تعاملی -->
<zen-heatmap
  id="commits-tracker"
  weeks="53"
  locale="fa"
  color="#10b981"
  tooltip>
</zen-heatmap>
`;
        this.tsExample = `
interface ZenHeatmapElement extends HTMLElement {
  data: Array<{ date: string; value: number }>;
}

const heatmap = document.getElementById('commits-tracker') as ZenHeatmapElement | null;

// آرایش داده‌ها به فرم تاریخ‌های میلادی و مقدار چگالی عددی
if (heatmap) {
  heatmap.data = [
    { date: "2026-01-10", value: 4 },
    { date: "2026-01-11", value: 12 },
    { date: "2026-01-12", value: 0 },
    { date: "2026-02-15", value: 7 }
  ];
}
`;
    }
    ngOnInit() {
        this.persianActivityData = this.generateActivityData(53);
        this.gregorianActivityData = this.generateActivityData(26);
    }
    generateActivityData(weeksCount) {
        const arr = [];
        const today = new Date();
        const daysCount = weeksCount * 7;
        for (let i = 0; i < daysCount; i++) {
            const d = new Date(today.getTime() - i * 24 * 60 * 60 * 1000);
            const rand = Math.random();
            let val = 0;
            // Generates nice active density groups
            if (rand > 0.85) {
                val = Math.floor(Math.random() * 12) + 1;
            }
            else if (rand > 0.6) {
                val = Math.floor(Math.random() * 4) + 1;
            }
            const y = d.getFullYear();
            const m = String(d.getMonth() + 1).padStart(2, '0');
            const rDay = String(d.getDate()).padStart(2, '0');
            const dateStr = `${y}-${m}-${rDay}`;
            arr.push({
                date: dateStr,
                value: val
            });
        }
        return arr;
    }
}

ZenHeatmapDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2"},[],[],[],[["t","نقشه گرمایی فعالیت (Heatmap)"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","یک کامپوننت تقویمی نقشه گرمایی سبک و قدرتمند مشابه تم گیت‌هاب (Contribution Graph)، برای ردگیری عملکردها، ترددها، گزارش کارهای روزانه و میزان مشارکت کاربران. پشتیبانی کامل از چینش راست‌به‌چپ (RTL) فارسی، همگام‌ساز زمان و کارت راهنمای هاور هوشمند."]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-200 mb-1"},[],[],[],[["t","۱. نقشه مشارکت سالانه فارسی (RTL Year Heatmap)"]]],["e","p",{"class":"text-xs text-slate-400 mb-6"},[],[],[],[["t","آرایش راست‌به‌چپ با شروع تقویمی روزهای هفته از «شنبه» تا «جمعه» و نمایش ماه‌های شمسی/میلادی به فرم محلی."]]],["e","div",{"class":"w-full"},[],[],[],[["e","zen-heatmap",{"id":"heatmap-fa","weeks":"53","locale":"fa","color":"#10b981","tooltip":""},[[0,"data","persianActivityData"]],[],[],[]]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-200 mb-1"},[],[],[],[["t","۲. نقشه گرمایی پروژه‌ای انگلیسی (LTR Project Heatmap)"]]],["e","p",{"class":"text-xs text-slate-400 mb-6 font-sans"},[],[],[],[["t","بازه فشرده ۲۶ هفته (۶ ماه)، جهت‌گیری چپ‌به‌راست (شروع هفته از یکشنبه)، رنگ‌بندی تم ارغوانی/بنفش ملایم."]]],["e","div",{"class":"w-full"},[],[],[],[["e","zen-heatmap",{"id":"heatmap-en","weeks":"26","locale":"en","color":"#6366f1","tooltip":""},[[0,"data","gregorianActivityData"]],[],[],[]]]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-8 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","پیاده‌سازی نمودار نقشه گرمایی (HTML)"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-6 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","تولید داده‌های دوره‌ای پویا (JS/TS)"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsExample"]],[],[],[]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 mt-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-250 mb-3 text-right"},[],[],[],[["t","ویژگی‌ها و صفت‌ها (Attributes)"]]],["e","div",{"class":"overflow-x-auto text-sm","dir":"rtl"},[],[],[],[["e","table",{"class":"w-full text-right border-collapse"},[],[],[],[["e","thead",null,[],[],[],[["e","tr",{"class":"border-b border-slate-200 dark:border-[#27272A] text-slate-400 text-xs"},[],[],[],[["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","صفت / پراپرتی"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","توضیحات"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","مقدار پیش‌فرض"]]]]]]],["e","tbody",{"class":"divide-y divide-slate-200 dark:divide-[#27272A] text-slate-300"},[],[],[],[["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","weeks"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","تعداد کل ستون‌های هفته که نقشه تقویمی به نمایش می‌کشد."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","52"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","locale"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","زبان و ساختار هماهنگ روزها و ماه‌ها: \"fa\" (راست‌به‌چپ) | \"en\" (چپ‌به‌راست)"]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","\"fa\""]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","color"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","کد رنگ پایه هگز جهت تشکیل طیف‌های ۴ گانه مشارکت چگالی لایه‌ها."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","\"#10b981\""]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","tooltip"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","فعال‌سازی یا غیرفعال کردن سیستم گجت بالن اطلاعات متنی در هاور سلول‌ها."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","غیر فعال"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","data"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","پراپرتی جاوااسکریپتی آرایه‌ای از اشیا دارای کلیدهای date و value."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","[]"]]]]]]]]]]]]],["e","zen-doc-notes",{"ssrNote":"کامپوننت در SSR بدنه کانتینر را رندر کرده و رندر خانه‌های تقویمی پس از مقداردهی property data در مرورگر انجام می‌شود.","a11yNote":"هر سلول نقشه گرمایی با عنوان تاریخ و مقدار شمارش برچسب‌گذاری شده و در صفحه موبایل به صورت افقی قابل اسکرول است.","edgeNote":"برای نمایش ۵۳ هفته در نمایشگرهای کوچک (375px)، کانتینر داخلی دارای اسکرول افقی ایمن بدون سرریز بدنه اصلی است."},[],[],[],[]]]]];
ZenHeatmapDoc.__zenStyles = [];
