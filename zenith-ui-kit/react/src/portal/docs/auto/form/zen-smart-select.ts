// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/form/zen-smart-select.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenSmartSelectDoc {
    constructor() {
        this.selectedValue = signal('zarinpal');
        this.isSearchable = signal(true);
        this.optionsData = [
            { value: 'zarinpal', label: 'زرین‌پال', description: 'انتقال سریع پایا با کمترین کارمزد تراکنش', icon: 'payments' },
            { value: 'saman', label: 'کیف‌پول سامان', description: 'متصل به حساب‌های منتخب ملی و ملت', icon: 'account_balance_wallet' },
            { value: 'shaparak', label: 'شاپرک الکترونیکی', description: 'تسویه رسمی سیستم فدرال شتاب تحت شاپ کانتینر', icon: 'security' },
            { value: 'nextpay', label: 'نکست‌پای آسان', description: 'دارای سوییچینگ خودکار میان بانک‌های عضو شتاب', icon: 'bolt' }
        ];
    }
    ngAfterViewInit() {
        this.initOptions();
    }
    initOptions() {
        if (typeof document === 'undefined')
            return;
        const el = document.getElementById('playground-select');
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
    toggleSearchable() {
        const nextVal = !this.isSearchable();
        this.isSearchable.set(nextVal);
        if (typeof document === 'undefined')
            return;
        const el = document.getElementById('playground-select');
        if (el) {
            if (nextVal) {
                el.setAttribute('searchable', '');
            }
            else {
                el.removeAttribute('searchable');
            }
            setTimeout(() => this.initOptions(), 50);
        }
    }
    resetPlayground() {
        this.selectedValue.set('');
        if (typeof document === 'undefined')
            return;
        const el = document.getElementById('playground-select');
        el?.reset?.();
    }
}

ZenSmartSelectDoc.__zenTemplate = [["e","div",{"class":"space-y-6"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2"},[],[],[],[["t","<zen-smart-select>"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","فیلد انتخاب هوشمند و سفارشی (Smart Custom Selection Dropdown) مجهز به فیلتر جستجوی آنی، پشتیبانی از آیکون‌های متریال و توصیحات زیرعنوان برای هر گزینه، انیمیشن‌های روان و هدایت بهینه"]]]]],["e","div",{"class":"rounded-xl border border-[#27272A] bg-[#121214] overflow-hidden"},[],[],[],[["e","div",{"class":"px-4 py-3 border-b border-[#27272A] bg-[#18181B] flex items-center justify-between"},[],[],[],[["e","span",{"class":"text-xs font-semibold text-slate-400"},[],[],[],[["t","انتخابگر روش‌های پرداخت و هاب ارزی"]]],["e","span",{"class":"text-xs text-slate-500 font-mono"},[],[],[],[["t","Animated Dropdown with Search"]]]]],["e","div",{"class":"p-6 bg-[#09090b] grid grid-cols-1 md:grid-cols-2 gap-8 items-center justify-center"},[],[],[],[["e","div",{"class":"w-full max-w-sm border border-[#27272A] bg-[#121214] rounded-lg p-5 space-y-4"},[],[],[],[["e","h3",{"class":"text-xs font-semibold text-slate-400 mb-2"},[],[],[],[["t","تسویه با درگاه واسط بانکی"]]],["e","zen-smart-select",{"id":"playground-select","label":"انتخاب درگاه اصلی","placeholder":"درگاه مورد نظر را انتخاب کنید...","required":"","searchable":""},[[1,"value","selectedValue()"]],[["change","onChange($event)"]],[],[]],["e","div",{"class":"flex items-center gap-2 pt-2 justify-end"},[],[],[],[["e","button",null,[[4,"class","(\"px-3 py-1.5 rounded text-xs transition-colors cursor-pointer select-none \" + ((isSearchable() ? \"bg-indigo-600 text-white\" : \"border border-[#27272A] text-slate-400\")))"]],[["click","toggleSearchable()"]],[],[["b",[" حالت جستجو: ","(isSearchable() ? \"فعال\" : \"غیرفعال\")"," "]]]],["e","button",{"class":"px-3 py-1.5 border border-[#27272A] text-slate-500 hover:text-slate-200 rounded text-xs transition-colors cursor-pointer select-none"},[],[["click","resetPlayground()"]],[],[["t"," پاک کردن انتخاب "]]]]]]],["e","div",{"class":"w-full max-w-sm bg-[#121214]/60 border border-[#27272A] rounded-lg p-5 min-h-[170px] flex flex-col justify-between space-y-4"},[],[],[],[["e","div",null,[],[],[],[["e","h4",{"class":"text-xs font-semibold text-slate-400 flex items-center justify-between select-none mb-3"},[],[],[],[["e","span",null,[],[],[],[["t","رویداد تغییر حالت (Reacting to Changes)"]]],["e","span",{"class":"px-2 py-0.5 rounded text-[10px] bg-indigo-950 text-indigo-400 font-mono"},[],[],[],[["t","State View"]]]]],["e","div",{"class":"bg-[#09090B] border border-[#27272A] rounded p-4 font-mono text-xs space-y-3"},[],[],[],[["e","p",{"class":"text-slate-400"},[],[],[],[["t","Selected Value: "],["e","span",{"class":"text-indigo-400 font-bold"},[],[],[],[["b",["\"","selectedValue()","\""]]]]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","Active Option: "],["e","span",{"class":"text-slate-200"},[],[],[],[["b",["\"","getActiveLabel()","\""]]]]]],["e","div",{"class":"border-t border-[#27272A] pt-2 mt-2"},[],[],[],[["e","p",{"class":"text-[10px] text-slate-500 leading-relaxed"},[],[],[],[["t"," با کلیک روی گزینه‌های کشاب، رویدادی به اسم "],["e","code",{"class":"bg-[#18181B] px-1 py-0.5 rounded text-[#10B981]"},[],[],[],[["t","change"]]],["t"," صادر شده و مقدار آیدی انتخاب شده را به کنترلر یا فرم والد ارسال می‌نماید. "]]]]]]]]]]]]]]],["e","div",{"class":"my-8"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-100 mb-4"},[],[],[],[["t","ویژگی‌های کانتینر گزینشی (zen-smart-select Attributes)"]]],["e","div",{"class":"overflow-x-auto rounded-lg border border-[#27272A] bg-[#121214]"},[],[],[],[["e","table",{"class":"w-full text-right text-sm"},[],[],[],[["e","thead",{"class":"bg-[#18181B] text-slate-300 border-b border-[#27272A]"},[],[],[],[["e","tr",null,[],[],[],[["e","th",{"class":"p-3"},[],[],[],[["t","ویژگی"]]],["e","th",{"class":"p-3"},[],[],[],[["t","نوع کاراکتر"]]],["e","th",{"class":"p-3"},[],[],[],[["t","پیش‌فرض"]]],["e","th",{"class":"p-3 max-w-[300px]"},[],[],[],[["t","توضیح"]]]]]]],["e","tbody",{"class":"text-slate-400 divide-y divide-[#27272A]"},[],[],[],[["e","tr",null,[],[],[],[["e","td",{"class":"p-3 font-mono text-[#F43F5E] select-all"},[],[],[],[["t","label"]]],["e","td",{"class":"p-3"},[],[],[],[["t","string"]]],["e","td",{"class":"p-3"},[],[],[],[["t","''"]]],["e","td",{"class":"p-3"},[],[],[],[["t","برچسب متنی زیبای بالای کشاب گزینه‌ها"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"p-3 font-mono text-[#F43F5E] select-all"},[],[],[],[["t","placeholder"]]],["e","td",{"class":"p-3"},[],[],[],[["t","string"]]],["e","td",{"class":"p-3"},[],[],[],[["t","'انتخاب کنید...'"]]],["e","td",{"class":"p-3"},[],[],[],[["t","پوشش متنی خاکستری در زمان خالی بودن فیلد گزینش"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"p-3 font-mono text-[#F43F5E] select-all"},[],[],[],[["t","searchable"]]],["e","td",{"class":"p-3"},[],[],[],[["t","boolean"]]],["e","td",{"class":"p-3"},[],[],[],[["t","false"]]],["e","td",{"class":"p-3"},[],[],[],[["t","فعال کردن جعبه فیلترکننده پویای گزینه‌های داخل دراپ داون"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"p-3 font-mono text-[#F43F5E] select-all"},[],[],[],[["t","value"]]],["e","td",{"class":"p-3"},[],[],[],[["t","string"]]],["e","td",{"class":"p-3"},[],[],[],[["t","''"]]],["e","td",{"class":"p-3"},[],[],[],[["t","شناسه انحصاری گزینه فعال شده فعلی فیلد"]]]]]]]]]]]]],["e","div",{"class":"my-8"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-100 mb-4"},[],[],[],[["t","پروپرتی‌های آرایه گزینه‌ها (ZenSelectOption Interface)"]]],["e","div",{"class":"p-4 bg-[#121214] border border-[#27272A] rounded-lg"},[],[],[],[["e","p",{"class":"text-sm text-slate-300 mb-3 leading-relaxed"},[],[],[],[["t","برای معرفی گزینه‌ها، یک آرایه تحت اینترفیس زیر تهیه کرده و به پراپرتی "],["e","code",{"class":"text-indigo-400 font-mono"},[],[],[],[["t",".options"]]],["t"," المان شلیک کنید:"]]],["e","zen-code-block",{"language":"typescript"},[],[],[],[["b",["\ninterface ZenSelectOption ","\"{\""," value: string; // شناسه منحصر‌به‌فرد مقدار label: string; // متن نمایشی اصلی گزینه description?: string; // زیرعنوان توضیحی کوچک (اختیاری) icon?: string; // نام آیکون متریال مانند payment/wallet (اختیاری)\n","\"}\""," "]]]]]]]]]]];
ZenSmartSelectDoc.__zenStyles = [];
