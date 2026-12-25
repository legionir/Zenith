// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/display/zen-stat-card.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal, computed } from "@portal-docs/runtime";
export class ZenStatCardDoc {
    constructor() {
        this.htmlSnippet = `<!-- نمونه ساده -->
<zen-stat-card
  label="کاربران آنلاین"
  value="۱۲٫۴۵۰ نفر">
</zen-stat-card>

<!-- نمونه کامل همراه با آیکون و نوسان صعودی -->
<zen-stat-card
  label="نرخ کلیک بنر"
  value="۴٫۸۲٪"
  change="+۰٫۷٪"
  change-type="increase"
  icon="mouse"
  icon-color="indigo"
  trend-label="نسبت به هفته پیش">
</zen-stat-card>`;
        // Playground state signals
        this.playLabel = signal('فروش کل روزانه');
        this.playValue = signal('۴,۸۵۰,۰۰۰ ریال');
        this.playChange = signal('+۱۸.۳%');
        this.playChangeType = signal('increase');
        this.playIcon = signal('payments');
        this.playIconColor = signal('emerald');
        this.playTrendLabel = signal('پیشرفت نسبت به دیروز');
        this.generatedCode = computed(() => {
            return `<zen-stat-card
  label="${this.playLabel()}"
  value="${this.playValue()}"
  change="${this.playChange()}"
  change-type="${this.playChangeType()}"
  icon="${this.playIcon()}"
  icon-color="${this.playIconColor()}"
  trend-label="${this.playTrendLabel()}">
</zen-stat-card>`;
        });
    }
    // Playground handlers
    onLabelInput(event) {
        const input = event.target;
        this.playLabel.set(input.value);
    }
    onValueInput(event) {
        const input = event.target;
        this.playValue.set(input.value);
    }
    onChangeInput(event) {
        const input = event.target;
        this.playChange.set(input.value);
    }
    onTypeChange(event) {
        const select = event.target;
        this.playChangeType.set(select.value);
    }
    onIconInput(event) {
        const input = event.target;
        this.playIcon.set(input.value);
    }
    onIconColorChange(event) {
        const select = event.target;
        this.playIconColor.set(select.value);
    }
    onTrendLabelInput(event) {
        const input = event.target;
        this.playTrendLabel.set(input.value);
    }
}

ZenStatCardDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-bold tracking-tight text-slate-100 mb-2"},[],[],[],[["t","کارت آمار — Stat Card Component"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","یک جزء ایده‌آل و مدرن برای بخش داشبورد، نمایش آمار، ارقام کلیدی، نرخ رشد و شاخص‌های کارکرد (KPI)."]]]]],["e","div",{"class":"grid grid-cols-1 lg:grid-cols-3 gap-8 items-start mb-8"},[],[],[],[["e","div",{"class":"lg:col-span-1 space-y-4"},[],[],[],[["e","h2",{"class":"text-sm font-semibold text-slate-350"},[],[],[],[["t","پیش‌نمایش زنده وب‌کامپوننت"]]],["e","div",{"class":"bg-[#121214]/40 border border-[#27272A] p-6 rounded-xl flex items-center justify-center min-h-[170px] relative overflow-hidden"},[],[],[],[["e","zen-stat-card",{"class":"w-full"},[[1,"label","playLabel()"],[1,"value","playValue()"],[1,"change","playChange()"],[1,"change-type","playChangeType()"],[1,"icon","playIcon()"],[1,"icon-color","playIconColor()"],[1,"trend-label","playTrendLabel()"]],[],[],[]]]],["e","div",{"class":"bg-[#18181B] border border-[#27272A]/50 rounded-lg p-4"},[],[],[],[["e","h3",{"class":"text-xs font-semibold text-slate-400 mb-2"},[],[],[],[["t","کد تولید شده"]]],["e","pre",{"class":"bg-[#09090B] p-3 rounded font-mono text-xs text-indigo-350 overflow-x-auto text-left","dir":"ltr"},[],[],[],[["b",["","generatedCode()",""]]]]]]]],["e","div",{"class":"lg:col-span-2 bg-[#121214]/60 border border-[#27272A] rounded-xl p-6 space-y-4"},[],[],[],[["e","h2",{"class":"text-sm font-semibold text-slate-100 mb-4 flex items-center gap-2"},[],[],[],[["e","span",{"class":"material-icons text-indigo-400"},[],[],[],[["t","tune"]]],["t"," تنظیمات و شخصی‌سازی کارت آمار "]]],["e","div",{"class":"grid grid-cols-1 md:grid-cols-2 gap-4"},[],[],[],[["e","div",{"class":"space-y-1.5"},[],[],[],[["e","label",{"for":"stat-play-label","class":"text-xs font-bold text-slate-400"},[],[],[],[["t","عنوان شاخص (Label)"]]],["e","input",{"id":"stat-play-label","type":"text","class":"w-full px-3 py-2 text-xs rounded border border-[#27272A] bg-[#18181B] text-slate-100 outline-none focus:border-indigo-500 transition-colors"},[[0,"value","playLabel()"]],[["input","onLabelInput($event)"]],[],[]]]],["e","div",{"class":"space-y-1.5"},[],[],[],[["e","label",{"for":"stat-play-value","class":"text-xs font-bold text-slate-400"},[],[],[],[["t","مقدار عددی (Value)"]]],["e","input",{"id":"stat-play-value","type":"text","class":"w-full px-3 py-2 text-xs rounded border border-[#27272A] bg-[#18181B] text-slate-100 outline-none focus:border-indigo-500 transition-colors"},[[0,"value","playValue()"]],[["input","onValueInput($event)"]],[],[]]]],["e","div",{"class":"space-y-1.5"},[],[],[],[["e","label",{"for":"stat-play-change","class":"text-xs font-bold text-slate-400"},[],[],[],[["t","میزان نوسان / رشد (Change)"]]],["e","input",{"id":"stat-play-change","type":"text","class":"w-full px-3 py-2 text-xs rounded border border-[#27272A] bg-[#18181B] text-slate-100 outline-none focus:border-indigo-500 transition-colors"},[[0,"value","playChange()"]],[["input","onChangeInput($event)"]],[],[]]]],["e","div",{"class":"space-y-1.5"},[],[],[],[["e","label",{"for":"stat-play-change-type","class":"text-xs font-bold text-slate-400"},[],[],[],[["t","نوع نوسان (Change Type)"]]],["e","select",{"id":"stat-play-change-type","class":"w-full px-3 py-2 text-xs rounded border border-[#27272A] bg-[#18181B] text-slate-100 outline-none focus:border-indigo-500 transition-colors"},[[0,"value","playChangeType()"]],[["change","onTypeChange($event)"]],[],[["e","option",{"value":"increase"},[],[],[],[["t","رشد صعودی (increase)"]]],["e","option",{"value":"decrease"},[],[],[],[["t","افت نزولی (decrease)"]]],["e","option",{"value":"neutral"},[],[],[],[["t","خنثی / بدون تغییر (neutral)"]]]]]]],["e","div",{"class":"space-y-1.5"},[],[],[],[["e","label",{"for":"stat-play-icon","class":"text-xs font-bold text-slate-400"},[],[],[],[["t","کد آیکون متریال (Icon)"]]],["e","input",{"id":"stat-play-icon","type":"text","class":"w-full px-3 py-2 text-xs rounded border border-[#27272A] bg-[#18181B] text-slate-100 outline-none focus:border-indigo-500 transition-colors"},[[0,"value","playIcon()"]],[["input","onIconInput($event)"]],[],[]]]],["e","div",{"class":"space-y-1.5"},[],[],[],[["e","label",{"for":"stat-play-icon-color","class":"text-xs font-bold text-slate-400"},[],[],[],[["t","رنگ آیکون (Icon Color)"]]],["e","select",{"id":"stat-play-icon-color","class":"w-full px-3 py-2 text-xs rounded border border-[#27272A] bg-[#18181B] text-slate-100 outline-none focus:border-indigo-500 transition-colors"},[[0,"value","playIconColor()"]],[["change","onIconColorChange($event)"]],[],[["e","option",{"value":"indigo"},[],[],[],[["t","بنفش (indigo)"]]],["e","option",{"value":"emerald"},[],[],[],[["t","سبز (emerald)"]]],["e","option",{"value":"rose"},[],[],[],[["t","قرمز (rose)"]]],["e","option",{"value":"sky"},[],[],[],[["t","آبی (sky)"]]],["e","option",{"value":"amber"},[],[],[],[["t","نارنجی (amber)"]]],["e","option",{"value":"default"},[],[],[],[["t","خاکستری (default)"]]]]]]],["e","div",{"class":"space-y-1.5 md:col-span-2"},[],[],[],[["e","label",{"for":"stat-play-trend-label","class":"text-xs font-bold text-slate-400"},[],[],[],[["t","توضیح زیرین نوسان (Trend Label)"]]],["e","input",{"id":"stat-play-trend-label","type":"text","class":"w-full px-3 py-2 text-xs rounded border border-[#27272A] bg-[#18181B] text-slate-100 outline-none focus:border-indigo-500 transition-colors"},[[0,"value","playTrendLabel()"]],[["input","onTrendLabelInput($event)"]],[],[]]]]]]]]]],["e","div",{"class":"space-y-4 mb-8"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-100 flex items-center gap-2"},[],[],[],[["e","span",{"class":"material-icons text-indigo-400"},[],[],[],[["t","dashboard"]]],["t"," طراحی داشبورد آمار واکنش‌گرا (Dashboard Grid) "]]],["e","p",{"class":"text-sm text-slate-400"},[],[],[],[["t","با چیدمان مناسب کارت‌های آمار در یک شبکه واکنش‌گرا، جذابیت و خوانایی داشبورد خود را بهبود ببخشید."]]],["e","div",{"class":"grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 pt-2"},[],[],[],[["e","zen-stat-card",{"label":"فروش کل ماه","value":"۱۲۲,۳۴۰,۰۰۰ ریال","change":"+۱۹.۴%","change-type":"increase","icon":"monetization_on","icon-color":"emerald","trend-label":"نسبت به کل ماه قبل"},[],[],[],[]],["e","zen-stat-card",{"label":"ثبت‌نام اعضای حدید","value":"۱,۴۳۰ کاربر","change":"+۸.۲%","change-type":"increase","icon":"person_add","icon-color":"indigo","trend-label":"در ۳۰ روز گذشته"},[],[],[],[]],["e","zen-stat-card",{"label":"لغو تراکنش‌ها","value":"۱۸ مورد","change":"-۱۲.۵%","change-type":"decrease","icon":"cancel_presentation","icon-color":"rose","trend-label":"کاهش عالی عودت‌ها"},[],[],[],[]],["e","zen-stat-card",{"label":"سرعت پردازش توکن","value":"۳۲۰ms","change":"پایدار","change-type":"neutral","icon":"speed","icon-color":"sky","trend-label":"وضعیت سرورها سبز"},[],[],[],[]]]]]],["e","div",{"class":"bg-[#121214] border border-[#27272A] rounded-xl p-6 mb-8"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-100 mb-4"},[],[],[],[["t","مستندات مشخصه‌ها و ویژگی‌ها (API Document)"]]],["e","div",{"class":"overflow-x-auto","dir":"ltr"},[],[],[],[["e","table",{"class":"w-full text-left font-mono text-xs border-collapse"},[],[],[],[["e","thead",null,[],[],[],[["e","tr",{"class":"border-b border-[#27272A] text-slate-400 text-left"},[],[],[],[["e","th",{"class":"py-3 px-4 font-bold text-right text-slate-100 font-sans"},[],[],[],[["t","مشخصه (Attribute)"]]],["e","th",{"class":"py-3 px-4"},[],[],[],[["t","Type"]]],["e","th",{"class":"py-3 px-4"},[],[],[],[["t","Default"]]],["e","th",{"class":"py-3 px-4 font-sans text-right text-slate-100"},[],[],[],[["t","توضیحات عملکرد"]]]]]]],["e","tbody",{"class":"divide-y divide-[#27272A]/50 text-slate-400 text-left"},[],[],[],[["e","tr",null,[],[],[],[["e","td",{"class":"py-3 px-4 font-semibold text-indigo-400 text-right font-mono"},[],[],[],[["t","label"]]],["e","td",{"class":"py-3 px-4 text-emerald-400"},[],[],[],[["t","string"]]],["e","td",{"class":"py-3 px-4"},[],[],[],[["t","'شاخص کلیدی'"]]],["e","td",{"class":"py-3 px-4 font-sans text-right"},[],[],[],[["t","عنوان اصلی نمایش داده شده در بالای کارت."]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-3 px-4 font-semibold text-indigo-400 text-right font-mono"},[],[],[],[["t","value"]]],["e","td",{"class":"py-3 px-4 text-emerald-400"},[],[],[],[["t","string"]]],["e","td",{"class":"py-3 px-4"},[],[],[],[["t","'۰'"]]],["e","td",{"class":"py-3 px-4 font-sans text-right"},[],[],[],[["t","نرخ یا آمار کلیدی عددی/متنی."]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-3 px-4 font-semibold text-indigo-400 text-right font-mono"},[],[],[],[["t","change"]]],["e","td",{"class":"py-3 px-4 text-emerald-400"},[],[],[],[["t","string"]]],["e","td",{"class":"py-3 px-4"},[],[],[],[["t","''"]]],["e","td",{"class":"py-3 px-4 font-sans text-right"},[],[],[],[["t","میزان افزایش یا کاهش در دوره تناوب فعلی."]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-3 px-4 font-semibold text-indigo-400 text-right font-mono"},[],[],[],[["t","change-type"]]],["e","td",{"class":"py-3 px-4 text-slate-300"},[],[],[],[["t","'increase' | 'decrease' | 'neutral'"]]],["e","td",{"class":"py-3 px-4"},[],[],[],[["t","'neutral'"]]],["e","td",{"class":"py-3 px-4 font-sans text-right"},[],[],[],[["t","تعیین نوع رنگ‌بندی و آیکون جهت دار نوسان."]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-3 px-4 font-semibold text-indigo-400 text-right font-mono"},[],[],[],[["t","icon"]]],["e","td",{"class":"py-3 px-4 text-emerald-400"},[],[],[],[["t","string"]]],["e","td",{"class":"py-3 px-4"},[],[],[],[["t","''"]]],["e","td",{"class":"py-3 px-4 font-sans text-right"},[],[],[],[["t","آیکون متریال قرار گرفته در هدر کارت."]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-3 px-4 font-semibold text-indigo-400 text-right font-mono"},[],[],[],[["t","icon-color"]]],["e","td",{"class":"py-3 px-4 text-slate-305"},[],[],[],[["t","'indigo' | 'emerald' | 'rose' | 'sky' | 'amber' | 'default'"]]],["e","td",{"class":"py-3 px-4"},[],[],[],[["t","'default'"]]],["e","td",{"class":"py-3 px-4 font-sans text-right"},[],[],[],[["t","تعیین رنگ و پس‌زمینه افکت آیکون."]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-3 px-4 font-semibold text-indigo-400 text-right font-mono"},[],[],[],[["t","trend-label"]]],["e","td",{"class":"py-3 px-4 text-emerald-400"},[],[],[],[["t","string"]]],["e","td",{"class":"py-3 px-4"},[],[],[],[["t","''"]]],["e","td",{"class":"py-3 px-4 font-sans text-right"},[],[],[],[["t","متن مکمل آوزا رشد، نمایش داده شده در پایین کارت."]]]]]]]]]]]]],["e","div",{"class":"space-y-4 shadow-inner"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-100"},[],[],[],[["t","نحوه استفاده در کدهای HTML"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlSnippet"]],[],[],[]]]],["e","zen-doc-notes",{"ssrNote":"در SSR بدون وابستگی به آبجکت‌های سراسری رندر شده و در کلاینت صفات تغییر یافته بلافاصله بروزرسانی می‌شوند.","a11yNote":"شاخص‌های رشد/افت (increase/decrease) علاوه بر رنگ، توسط علامت و آیکون متمایز نیز نمایش داده می‌شوند.","edgeNote":"از escapeHtml برای مقادیر متنی label، value، change و trend-label استفاده می‌شود تا ایمنی XSS تضمین گردد."},[],[],[],[]]]]];
ZenStatCardDoc.__zenStyles = [];
