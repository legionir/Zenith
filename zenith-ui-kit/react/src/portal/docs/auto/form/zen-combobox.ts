// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/form/zen-combobox.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenComboboxDoc {
    constructor() {
        this.tsSnippet = `interface ZenComboboxOption {
  value: string;         // شناسه منحصر‌به‌فرد یا آیدی مقدار
  label: string;         // متن اصلی جهت نمایش و جستجو
  description?: string;  // متن تبیینی ظریف پایین گزینه (اختیاری)
}`;
        this.selectedValue = signal('tehran');
        this.optionsData = [
            { value: 'tehran', label: 'تهران', description: 'هاب مرکزی پایتخت و منطقه ۱ شهرداری' },
            { value: 'isfahan', label: 'اصفهان', description: 'شعبه جنوب هاب اصفهان خیابان چهارباغ' },
            { value: 'shiraz', label: 'شیراز', description: 'مرکز توزیع استان فارس و حومه' },
            { value: 'tabriz', label: 'تبریز', description: 'شعبه غرب تبریز دروازه تهران' },
            { value: 'mashhad', label: 'مشهد', description: 'ایستگاه مبادله شمال‌شرق سناباد' }
        ];
    }
    ngAfterViewInit() {
        this.initOptions();
    }
    initOptions() {
        if (typeof document === 'undefined')
            return;
        const el = document.getElementById('playground-combobox');
        if (el) {
            el.options = this.optionsData;
        }
    }
    onChange(e) {
        const detail = e.detail;
        this.selectedValue.set(detail?.value || '');
    }
    getActiveLabel() {
        const active = this.optionsData.find(opt => opt.value === this.selectedValue());
        return active ? active.label : 'هیچ کدام';
    }
    resetPlayground() {
        this.selectedValue.set('');
        if (typeof document === 'undefined')
            return;
        const el = document.getElementById('playground-combobox');
        el?.reset?.();
    }
}

ZenComboboxDoc.__zenTemplate = [["e","div",{"class":"space-y-6"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2"},[],[],[],[["t","<zen-combobox>"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","کامبوباکس پیشرفته (Autocomplete Combobox) مجهز به قابلیت فیلتر پویا و خودکار، ورودی متنی آزاد و هماهنگ، بهینه‌سازی شده برای تعامل با کیبورد و لمس"]]]]],["e","div",{"class":"rounded-xl border border-[#27272A] bg-[#121214] overflow-hidden"},[],[],[],[["e","div",{"class":"px-4 py-3 border-b border-[#27272A] bg-[#18181B] flex items-center justify-between"},[],[],[],[["e","span",{"class":"text-xs font-semibold text-slate-400"},[],[],[],[["t","جستجو و تکمیل خودکار (مکان‌های هدف یا شهرهای اصلی)"]]],["e","span",{"class":"text-xs text-slate-500 font-mono"},[],[],[],[["t","Dynamic Autocomplete Dropdown"]]]]],["e","div",{"class":"p-6 bg-[#09090b] grid grid-cols-1 md:grid-cols-2 gap-8 items-center justify-center"},[],[],[],[["e","div",{"class":"w-full max-w-sm border border-[#27272A] bg-[#121214] rounded-lg p-5 space-y-4"},[],[],[],[["e","h3",{"class":"text-xs font-semibold text-slate-400 mb-2"},[],[],[],[["t","مقصد ارسال مرسولات هاب"]]],["e","zen-combobox",{"id":"playground-combobox","label":"شهر مقصد","placeholder":"شهر مورد نظر را جستجو کنید...","required":""},[[1,"value","selectedValue()"]],[["change","onChange($event)"]],[],[]],["e","div",{"class":"flex items-center gap-2 pt-2 justify-end"},[],[],[],[["e","button",{"type":"button","class":"px-3 py-1.5 border border-[#27272A] text-slate-500 hover:text-slate-200 rounded text-xs transition-colors cursor-pointer select-none"},[],[["click","resetPlayground()"]],[],[["t"," پاک کردن کامبوباکس "]]]]]]],["e","div",{"class":"w-full max-w-sm bg-[#121214]/60 border border-[#27272A] rounded-lg p-5 min-h-[170px] flex flex-col justify-between space-y-4"},[],[],[],[["e","div",null,[],[],[],[["e","h4",{"class":"text-xs font-semibold text-slate-400 flex items-center justify-between select-none mb-3"},[],[],[],[["e","span",null,[],[],[],[["t","رویداد تغییر مقدار (Combobox Value State)"]]],["e","span",{"class":"px-2 py-0.5 rounded text-[10px] bg-indigo-950 text-indigo-400 font-mono"},[],[],[],[["t","State View"]]]]],["e","div",{"class":"bg-[#09090B] border border-[#27272A] rounded p-4 font-mono text-xs space-y-3"},[],[],[],[["e","p",{"class":"text-slate-400"},[],[],[],[["t","Selected Value ID: "],["e","span",{"class":"text-indigo-400 font-bold"},[],[],[],[["b",["\"","selectedValue()","\""]]]]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","Active Location: "],["e","span",{"class":"text-slate-200"},[],[],[],[["b",["\"","getActiveLabel()","\""]]]]]],["e","div",{"class":"border-t border-[#27272A] pt-2 mt-2"},[],[],[],[["e","p",{"class":"text-[10px] text-slate-500 leading-relaxed"},[],[],[],[["t"," با تایپ متن یا انتخاب گزینه دلخواه از منوی بازشو، رویداد صادر شده فیلد والد را به روزرسانی می‌کند. "]]]]]]]]]]]]]]],["e","div",{"class":"my-8"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-100 mb-4"},[],[],[],[["t","ویژگی‌های المان (zen-combobox Attributes)"]]],["e","div",{"class":"overflow-x-auto rounded-lg border border-[#27272A] bg-[#121214]"},[],[],[],[["e","table",{"class":"w-full text-right text-sm"},[],[],[],[["e","thead",{"class":"bg-[#18181B] text-slate-300 border-b border-[#27272A]"},[],[],[],[["e","tr",null,[],[],[],[["e","th",{"class":"p-3"},[],[],[],[["t","ویژگی"]]],["e","th",{"class":"p-3"},[],[],[],[["t","نوع کاراکتر"]]],["e","th",{"class":"p-3"},[],[],[],[["t","پیش‌فرض"]]],["e","th",{"class":"p-3 max-w-[300px]"},[],[],[],[["t","توضیح"]]]]]]],["e","tbody",{"class":"text-slate-400 divide-y divide-[#27272A]"},[],[],[],[["e","tr",null,[],[],[],[["e","td",{"class":"p-3 font-mono text-[#F43F5E] select-all"},[],[],[],[["t","label"]]],["e","td",{"class":"p-3"},[],[],[],[["t","string"]]],["e","td",{"class":"p-3"},[],[],[],[["t","''"]]],["e","td",{"class":"p-3"},[],[],[],[["t","برچسب متنی بالای کامبوباکس"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"p-3 font-mono text-[#F43F5E] select-all"},[],[],[],[["t","placeholder"]]],["e","td",{"class":"p-3"},[],[],[],[["t","string"]]],["e","td",{"class":"p-3"},[],[],[],[["t","'جستجو یا انتخاب...'"]]],["e","td",{"class":"p-3"},[],[],[],[["t","متن راهنمای خاکستری رنگ داخل اینپوت سفارشی"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"p-3 font-mono text-[#F43F5E] select-all"},[],[],[],[["t","value"]]],["e","td",{"class":"p-3"},[],[],[],[["t","string"]]],["e","td",{"class":"p-3"},[],[],[],[["t","''"]]],["e","td",{"class":"p-3"},[],[],[],[["t","شناسه منحصر به فرد گزینه فعال فعلی فیلد"]]]]]]]]]]]]],["e","div",{"class":"my-8"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-100 mb-4"},[],[],[],[["t","ساختار گزینه‌های پیشنهادی (ZenComboboxOption Interface)"]]],["e","div",{"class":"p-4 bg-[#121214] border border-[#27272A] rounded-lg"},[],[],[],[["e","p",{"class":"text-sm text-slate-300 mb-3 leading-relaxed"},[],[],[],[["t","برای مقداردهی گزینه‌های پیشنهادی کامبوباکس، از ساختار زیر استفاده کنید:"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsSnippet"]],[],[],[]]]]]],["e","zen-doc-notes",{"ssrNote":"تزریق لیست options از طریق خاصه جاوااسکریپتی در مرورگر (ngAfterViewInit) انجام و لیست بازشو در disconnectedCallback تمیز می‌شود.","a11yNote":"انتخاب گزینه‌ها با کلیدهای جهت‌نما و Enter و بستن منو با Escape یا کلیک بیرون پشتیبانی می‌شود.","edgeNote":"عناوین و توضیحات گزینه‌ها برای جلوگیری از XSS با escapeHtml رندر می‌شوند."},[],[],[],[]]]]];
ZenComboboxDoc.__zenStyles = [];
