// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/chart/zen-chart.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenChartDoc {
    constructor() {
        this.htmlExample = `
<!-- لایه توکار گرافیک خطی -->
<zen-chart
  id="revenue-chart"
  type="line"
  height="300"
  animate
  rtl>
</zen-chart>
`;
        this.tsExample = `
interface ZenChartElement extends HTMLElement {
  data: { labels: string[]; datasets: Array<{ label: string; data: number[]; color?: string }> };
  options: { yAxis?: { format?: (v: number) => string }; tooltip?: { format?: (v: number) => string } };
}

const chart = document.getElementById('revenue-chart') as ZenChartElement | null;

if (chart) {
  // ساختار داده ورودی
  chart.data = {
    labels: ['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور'],
    datasets: [
      {
        label: 'پیش‌بینی عملکرد',
        data: [4200000, 5100000, 4800000, 6200000, 5900000, 7100000],
        color: '#6366f1'
      }
    ]
  };

  // قالب‌بندی اعداد و راهنما
  chart.options = {
    yAxis: { format: (v: number) => \`\${(v/1000000).toFixed(1)}M\` },
    tooltip: { format: (v: number) => \`\${v.toLocaleString('fa-IR')} تومان\` }
  };
}
`;
    }
    ngAfterViewInit() {
        if (typeof document === 'undefined')
            return;
        // 1. Line Chart Initialization
        const lineChart = document.getElementById('line-chart-demo');
        if (lineChart) {
            lineChart.data = {
                labels: ['شنبه', 'یکشنبه', 'دوشنبه', 'سه شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'],
                datasets: [
                    {
                        label: 'فروش ۱۴۰۳',
                        data: [4200000, 5100000, 3900000, 6500000, 5900000, 7100050, 6400000],
                        color: '#6366f1'
                    },
                    {
                        label: 'فروش ۱۴۰۲',
                        data: [3100000, 4200000, 4800000, 3900000, 4100000, 5800000, 5100000],
                        color: '#10b981',
                        dashed: true
                    }
                ]
            };
            lineChart.options = {
                yAxis: { format: (v) => `${(v / 1000000).toFixed(1)} میلیون` },
                tooltip: { format: (v) => `${v.toLocaleString('fa-IR')} تومان` }
            };
        }
        // 2. Stacked Bar Chart
        const barChart = document.getElementById('bar-chart-demo');
        if (barChart) {
            barChart.data = {
                labels: ['قشم', 'کیش', 'مشهد', 'تهران', 'اصفهان'],
                datasets: [
                    {
                        label: 'خدمات گردشگری',
                        data: [15, 30, 20, 45, 10],
                        color: '#3b82f6'
                    },
                    {
                        label: 'بخش ترابری',
                        data: [10, 25, 15, 30, 20],
                        color: '#f59e0b'
                    }
                ]
            };
            barChart.options = {
                yAxis: { format: (v) => `${v} شعبه` },
                tooltip: { format: (v) => `${v} کارمند خدماتی` }
            };
        }
        // 3. Donut Pie Chart
        const donutChart = document.getElementById('donut-chart-demo');
        if (donutChart) {
            donutChart.data = {
                labels: ['موبایل', 'کالای خانگی', 'لوازم دیجیتال', 'اکسسوری'],
                datasets: [
                    {
                        label: 'دسته‌بندی‌های کالا',
                        data: [40, 25, 20, 15],
                        colorPalette: ['#6366f1', '#10b981', '#f59e0b', '#ef4444']
                    }
                ]
            };
            donutChart.options = {
                tooltip: { format: (v) => `${v} هزار قلم` }
            };
        }
    }
}

ZenChartDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2"},[],[],[],[["t","نمودارهای پیشرفته (Chart)"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","یک کامپوننت نمودار سبک، قدرتمند و صفر وابستگی با استفاده از گرافیک‌های برداری SVG. پشتیبانی از سه حالت خطی (Line)، ستونی/میله‌ای (Bar) و دایره‌ای/دوناتی (Pie/Donut) با سیستم‌های هوشمند تعاملی فارسی‌سازی‌شده."]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-200 mb-2 text-right"},[],[],[],[["t","۱. نمودار خطی (Interactive Line Chart)"]]],["e","p",{"class":"text-xs text-slate-400 mb-6 text-right"},[],[],[],[["t","دارای شبکه راهنما، پشتیبانی از چند سری داده به صورت همزمان، خطوط مماس پاسخگو به هاور و کارت راهنمای هوشمند شناور."]]],["e","div",{"class":"w-full"},[],[],[],[["e","zen-chart",{"id":"line-chart-demo","type":"line","height":"300","animate":"","rtl":""},[],[],[],[]]]]]],["e","div",{"class":"grid grid-cols-1 md:grid-cols-2 gap-6 mt-6"},[],[],[],[["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-200 mb-2 text-right"},[],[],[],[["t","۲. نمودار ستونی انباشته (Stacked Bar Chart)"]]],["e","p",{"class":"text-xs text-slate-400 mb-6 text-right"},[],[],[],[["t","داده‌ها به صورت تجمیعی و لایه‌به‌لایه روی هم انباشته می‌شوند."]]],["e","div",null,[],[],[],[["e","zen-chart",{"id":"bar-chart-demo","type":"bar","height":"250","stacked":"","animate":"","rtl":""},[],[],[],[]]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-200 mb-2 text-right"},[],[],[],[["t","۳. نمودار عقربه‌ای دونات (Pie / Donut Chart)"]]],["e","p",{"class":"text-xs text-slate-400 mb-6 text-right"},[],[],[],[["t","تقسیم‌بندی‌های دایره‌ای با امکان تنظیم ضخامت داخلی و هاله اطلاعات شناور."]]],["e","div",null,[],[],[],[["e","zen-chart",{"id":"donut-chart-demo","type":"pie","height":"250","donut":"","legend":"","rtl":""},[],[],[],[]]]]]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-8 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","پیاده‌سازی نمودار (HTML)"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-6 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","تزریق داده و پیکربندی قالب‌ها (TS/JS)"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsExample"]],[],[],[]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 mt-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-250 mb-3 text-right"},[],[],[],[["t","ویژگی‌ها و صفت‌ها (Attributes)"]]],["e","div",{"class":"overflow-x-auto text-sm","dir":"rtl"},[],[],[],[["e","table",{"class":"w-full text-right border-collapse"},[],[],[],[["e","thead",null,[],[],[],[["e","tr",{"class":"border-b border-slate-200 dark:border-[#27272A] text-slate-400 text-xs"},[],[],[],[["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","صفت"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","توضیحات"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","مقدار پیش‌فرض"]]]]]]],["e","tbody",{"class":"divide-y divide-slate-200 dark:divide-[#27272A] text-slate-300"},[],[],[],[["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","type"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","نوع نمودار نمایشی: \"line\" | \"bar\" | \"pie\""]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","\"line\""]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","height"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","ارتفاع پیکسل‌های کادر نمودار بر اساس مقدار عددی خام."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","\"300\""]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","rtl"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","زنجیره معکوس‌سازی ترتیب محور X بر مبنای جهت فارسی و عربی."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","غیر فعال"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","theme"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","پوسته رنگی متون و خطوط جدول: \"auto\" | \"light\" | \"dark\""]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","\"auto\""]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","animate"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","فعال‌سازی افکت‌های انیمیشن رسم خط یا ساخت ستون‌ها در تاشوی اولیه."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","غیر فعال"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","stacked"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","در نمودار میله‌ای بار، ستون‌ها را به جای هم‌ردیف روی همدیگر سوار می‌کند."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","غیر فعال"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","donut"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","آیا لایه وسط دایره پاکسازی شود و ظاهر توری دوناتی به خود بگیرد."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","غیر فعال"]]]]]]]]]]]]]]]];
ZenChartDoc.__zenStyles = [];
