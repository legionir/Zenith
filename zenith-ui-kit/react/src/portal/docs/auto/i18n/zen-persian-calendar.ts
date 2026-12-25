// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/i18n/zen-persian-calendar.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal, computed } from "@portal-docs/runtime";
import { JalaliDate } from "@portal-docs/zen-shim";
export class ZenPersianCalendarDoc {
    constructor() {
        this.selectedGregorian = signal('2026-06-15');
        this.baseJalaliDate = signal(null);
        this.parsedStrResult = signal(null);
        this.jalaliDate = computed(() => {
            const rawGStr = this.selectedGregorian();
            if (!rawGStr)
                return null;
            const parts = rawGStr.split('-');
            const d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
            return JalaliDate.fromGregorian(d);
        });
        this.jalaliFormatted = computed(() => {
            const jal = this.jalaliDate();
            return jal ? jal.format('jYYYY/jMM/jDD') : '';
        });
        this.isHoliday = computed(() => {
            const jal = this.jalaliDate();
            return jal ? jal.isHoliday() : false;
        });
        this.apiRows = [
            { name: 'JalaliDate.fromGregorian(date)', kind: 'Method', type: 'JalaliDate', defaultValue: '-', description: 'تبدیل شیء Date جاوااسکریپت به تقویم شمسی' },
            { name: 'JalaliDate.parse(str)', kind: 'Method', type: 'JalaliDate', defaultValue: '-', description: 'پارس رشته تاریخ شمسی (مثلاً 1404/05/20)' },
            { name: 'jalali.format(pattern)', kind: 'Method', type: 'string', defaultValue: "'jYYYY/jMM/jDD'", description: 'خروجی فرمت‌شده با الگوهای jYYYY/jMM/jDD' },
            { name: 'jalali.add(value, unit)', kind: 'Method', type: 'JalaliDate', defaultValue: '-', description: 'افزودن روز، ماه یا سال به تاریخ شمسی' },
            { name: 'jalali.isHoliday()', kind: 'Method', type: 'boolean', defaultValue: 'false', description: 'تشخیص جمعه و تعطیلات رسمی تقویم ایران' }
        ];
        this.tsCheatCode = `import { JalaliDate } from '@zenith/index';

const jalali = JalaliDate.fromGregorian(new Date());
console.log(jalali.format('jYYYY/jMM/jDD'));

const day = JalaliDate.parse('1404/05/20');
console.log(day.toGregorian());

const nextWeek = jalali.add(7, 'day');
const isFree = nextWeek.isHoliday();`;
    }
    ngOnInit() {
        this.baseJalaliDate.set(JalaliDate.now());
    }
    onGregorianChange(event) {
        const value = event.target.value;
        if (value) {
            this.selectedGregorian.set(value);
        }
    }
    formatOffset(value, unit) {
        const jal = this.jalaliDate();
        return jal ? jal.add(value, unit).format('jYYYY/jMM/jDD') : '';
    }
    manipulateDate(value, unit) {
        const jal = this.jalaliDate();
        if (!jal)
            return;
        const greg = jal.add(value, unit).toGregorian();
        const y = greg.getFullYear();
        const m = String(greg.getMonth() + 1).padStart(2, '0');
        const d = String(greg.getDate()).padStart(2, '0');
        this.selectedGregorian.set(`${y}-${m}-${d}`);
    }
    parseCustomString(val) {
        try {
            const greg = JalaliDate.parse(val).toGregorian();
            this.parsedStrResult.set(greg.toDateString());
        }
        catch (e) {
            const err = e;
            this.parsedStrResult.set(`خطا در پردازش: ${err?.message || String(e)}`);
        }
    }
}
export default ZenPersianCalendarDoc;

ZenPersianCalendarDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl","id":"zen-persian-calendar-doc-container"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2 font-sans"},[],[],[],[["t","تقویم هجری شمسی (JalaliDate)"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400 font-sans"},[],[],[],[["t","کلاس تقویم شمسی برای تبدیل دوسویه میلادی و شمسی، محاسبات تاریخ، تشخیص تعطیلات رسمی و فرمت‌بندی"]]]]],["e","div",{"class":"grid grid-cols-1 lg:grid-cols-2 gap-6 font-sans"},[],[],[],[["e","div",{"class":"bg-white dark:bg-[#18181b]/40 border border-slate-200 dark:border-[#27272A] rounded-2xl p-6 space-y-6"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 pb-3 border-b border-slate-200 dark:border-[#27272A]"},[],[],[],[["e","span",{"class":"material-icons text-sm"},[],[],[],[["t","calendar_month"]]],["t"," موتور محاسبات تقویم شمسی "]]],["e","div",{"class":"space-y-3"},[],[],[],[["e","label",{"for":"jalali-greg-input","class":"block text-xs text-slate-600 dark:text-slate-400 font-medium"},[],[],[],[["t","انتخاب تاریخ میلادی جهت تبدیل فوری:"]]],["e","input",{"id":"jalali-greg-input","type":"date","class":"w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 font-mono text-left","dir":"ltr"},[[0,"value","selectedGregorian()"]],[["change","onGregorianChange($event)"]],[],[]]]],["e","div",{"class":"p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-3"},[],[],[],[["e","div",{"class":"flex justify-between items-center text-xs text-slate-400"},[],[],[],[["e","span",null,[],[],[],[["t","تاریخ تبدیل شده (شمسی):"]]],["e","span",{"class":"text-emerald-400 font-bold font-mono","dir":"ltr"},[],[],[],[["b",["","jalaliFormatted()",""]]]]]],["e","div",{"class":"flex justify-between items-center text-xs text-slate-400"},[],[],[],[["e","span",null,[],[],[],[["t","روز / ماه / سال مجزا:"]]],["e","span",{"class":"text-indigo-400 font-medium font-mono","dir":"ltr"},[],[],[],[["b",[" ","jalaliDate()?.day"," / ","jalaliDate()?.month"," / ","jalaliDate()?.year"," "]]]]]],["e","div",{"class":"flex justify-between items-center text-xs text-slate-400"},[],[],[],[["e","span",null,[],[],[],[["t","وضعیت تعطیلی / جمعه:"]]],["e","span",{"class":"px-2 py-0.5 text-[10px] rounded font-bold"},[[4,"class","(isHoliday() ? \"bg-rose-500/10 text-rose-400\" : \"bg-slate-800 text-slate-300\")"]],[],[],[["b",[" ","(isHoliday() ? \"تعطیل رسمی یا جمعه\" : \"روز کاری عادی\")"," "]]]]]]]],["e","div",{"class":"space-y-3 pt-4 border-t border-slate-200 dark:border-[#27272A]"},[],[],[],[["e","h4",{"class":"text-xs font-bold text-slate-700 dark:text-slate-300"},[],[],[],[["t","عملیات زمانی:"]]],["e","div",{"class":"grid grid-cols-3 gap-2 text-center"},[],[],[],[["e","button",{"type":"button","class":"p-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs text-slate-300 transition-all flex flex-col items-center gap-1"},[],[["click","manipulateDate(7, \"day\")"]],[],[["e","span",{"class":"text-[10px] text-slate-400"},[],[],[],[["t","۷ روز بعد"]]],["e","span",{"class":"font-bold font-mono text-indigo-400","dir":"ltr"},[],[],[],[["b",["","formatOffset(7, \"day\")",""]]]]]],["e","button",{"type":"button","class":"p-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs text-slate-300 transition-all flex flex-col items-center gap-1"},[],[["click","manipulateDate(1, \"month\")"]],[],[["e","span",{"class":"text-[10px] text-slate-400"},[],[],[],[["t","۱ ماه بعد"]]],["e","span",{"class":"font-bold font-mono text-indigo-400","dir":"ltr"},[],[],[],[["b",["","formatOffset(1, \"month\")",""]]]]]],["e","button",{"type":"button","class":"p-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs text-slate-300 transition-all flex flex-col items-center gap-1"},[],[["click","manipulateDate((-12), \"month\")"]],[],[["e","span",{"class":"text-[10px] text-slate-400"},[],[],[],[["t","۱ سال قبل"]]],["e","span",{"class":"font-bold font-mono text-indigo-400","dir":"ltr"},[],[],[],[["b",["","formatOffset((-1), \"year\")",""]]]]]]]]]],["e","div",{"class":"space-y-3 pt-4 border-t border-slate-200 dark:border-[#27272A]"},[],[],[],[["e","label",{"for":"jalali-parse-input","class":"block text-xs text-slate-600 dark:text-slate-400 font-medium"},[],[],[],[["t","پارس و اعتبارسنجی رشته شمسی:"]]],["e","div",{"class":"flex gap-2"},[],[],[],[["e","input",{"id":"jalali-parse-input","type":"text","value":"1404/05/20","class":"flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 font-mono text-left","dir":"ltr"},[],[],["customStringInput"],[]],["e","button",{"type":"button","class":"bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center"},[],[["click","parseCustomString(customStringInput.value)"]],[],[["t"," پارس کردن "]]]]],["if",[["parsedStrResult()",null,[["e","div",{"class":"p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-300 flex justify-between items-center"},[],[],[],[["e","span",null,[],[],[],[["t","میلادی معادل:"]]],["e","span",{"class":"font-mono text-emerald-400 font-semibold","dir":"ltr"},[],[],[],[["b",["","parsedStrResult()",""]]]]]]]]]]]]]],["e","div",{"class":"space-y-6"},[],[],[],[["e","div",{"class":"bg-white dark:bg-[#18181b]/40 border border-slate-200 dark:border-[#27272A] rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-slate-900 dark:text-slate-200 mb-4 flex items-center gap-1.5 border-b border-slate-200 dark:border-[#27272A] pb-3"},[],[],[],[["e","span",{"class":"material-icons text-sm text-indigo-500 dark:text-indigo-400"},[],[],[],[["t","description"]]],["t"," کدهای مرجع استفاده (JalaliDate) "]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsCheatCode"]],[],[],[]]]]]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"محاسبات JalaliDate بر پایه الگوریتم ریاضی خالص انجام می‌شود و برای SSR نیازی به Intl مرورگر ندارد.","edgeNote":"برای پارس رشته‌های ورودی، پیش از فراخوانی parse از معتبر بودن قالب YYYY/MM/DD اطمینان حاصل کنید."},[],[],[],[]]]]];
ZenPersianCalendarDoc.__zenStyles = [];
