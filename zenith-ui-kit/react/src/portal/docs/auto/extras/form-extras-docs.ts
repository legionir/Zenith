// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/extras/form-extras-docs.ts by react/scripts/generate-docs.mjs — do not edit.
import { inject, PLATFORM_ID, signal, viewChild, } from "@portal-docs/runtime";
import { isPlatformBrowser } from "@portal-docs/runtime";
export class ZenMentionDoc {
    constructor() {
        this.platformId = inject(PLATFORM_ID);
        this.mentionRef = viewChild('mentionEl');
        this.lastSelected = signal('—');
        this.apiRows = [
            { name: 'triggers', kind: 'Attribute', type: 'string', defaultValue: "'@'", description: 'کاراکترهای شروع منشن جداشده با کاما (مانند @,#)' },
            { name: 'placeholder', kind: 'Attribute', type: 'string', defaultValue: "''", description: 'متن راهنمای داخل ورودی' },
            { name: 'disabled', kind: 'Attribute', type: 'boolean', defaultValue: 'false', description: 'غیرفعال‌سازی فیلد ورودی' },
            { name: 'items', kind: 'Property', type: 'ZenMentionItem[]', defaultValue: '[]', description: 'فهرست کاربران یا برچسب‌های پیشنهادی' },
            { name: 'zen-mention-select', kind: 'Event', type: 'CustomEvent<{ item: ZenMentionItem; trigger: string }>', defaultValue: '—', description: 'انتشار پس از انتخاب یک پیشنهاد از لیست' },
        ];
        this.snippet = `<zen-mention triggers="@,#" placeholder="پیام خود را بنویسید..."></zen-mention>`;
        this.sampleItems = [
            { id: '1', label: 'سارا محمدی', handle: 'sara', role: 'طراح محصول' },
            { id: '2', label: 'علی رضایی', handle: 'ali', role: 'مهندس فرانت‌اند' },
            { id: '3', label: 'نگار کریمی', handle: 'negar', role: 'مدیر پروژه' },
            { id: '4', label: 'انتشار فوری', handle: 'urgent', role: 'برچسب' },
        ];
    }
    ngAfterViewInit() {
        if (!isPlatformBrowser(this.platformId))
            return;
        const el = this.mentionRef()?.nativeElement;
        if (el)
            el.items = this.sampleItems;
    }
    onSelect(event) {
        const detail = event.detail;
        if (detail?.item) {
            this.lastSelected.set(`${detail.trigger ?? '@'}${detail.item.handle} (${detail.item.label})`);
        }
    }
}
export class ZenNumberInputDoc {
    constructor() {
        this.currentValue = signal(12500);
        this.apiRows = [
            { name: 'value', kind: 'Attribute', type: 'number', defaultValue: '0', description: 'مقدار عددی فعلی' },
            { name: 'min / max', kind: 'Attribute', type: 'number', defaultValue: '-Infinity / Infinity', description: 'حد پایین و بالای مجاز' },
            { name: 'step', kind: 'Attribute', type: 'number', defaultValue: '1', description: 'گام افزایش یا کاهش' },
            { name: 'locale', kind: 'Attribute', type: "'fa' | 'en'", defaultValue: "'fa'", description: 'قالب‌بندی نمایش ارقام' },
            { name: 'zen-change', kind: 'Event', type: 'CustomEvent<{ value: number }>', defaultValue: '—', description: 'هنگام تغییر مقدار معتبر صادر می‌شود' },
        ];
        this.snippet = `<zen-number-input value="12500" min="0" max="50000" step="500" locale="fa"></zen-number-input>`;
    }
    onChange(event) {
        const val = event.detail?.value;
        if (typeof val === 'number')
            this.currentValue.set(val);
    }
}
export class ZenMarkdownEditorDoc {
    constructor() {
        this.initialMd = `## سلام زنیث\nاین یک متن **ضخیم** و *مورب* با \`کد درون‌خطی\` است.\n- مورد اول\n- مورد دوم\n> نقل‌قول نمونه`;
        this.apiRows = [
            { name: 'value', kind: 'Attribute', type: 'string', defaultValue: "''", description: 'محتوای مارک‌داون اولیه یا جاری' },
            { name: 'placeholder', kind: 'Attribute', type: 'string', defaultValue: "''", description: 'متن راهنمای ویرایشگر' },
            { name: 'zen-change', kind: 'Event', type: 'CustomEvent<{ value: string; html: string }>', defaultValue: '—', description: 'در هر تغییر متن همراه با HTML ایمن‌شده ارسال می‌شود' },
            { name: 'renderSafeMarkdown(md)', kind: 'Method', type: 'string => string', defaultValue: '—', description: 'تبدیل ایمن مارک‌داون به HTML بدون خطر XSS' },
        ];
        this.snippet = `<zen-markdown-editor value="## عنوان\nمتن **نمونه**"></zen-markdown-editor>`;
    }
}
export class ZenFormulaInputDoc {
    constructor() {
        this.resultLabel = signal('1689.5');
        this.apiRows = [
            { name: 'value', kind: 'Attribute', type: 'string', defaultValue: "''", description: 'عبارت ریاضی ورودی' },
            { name: 'placeholder', kind: 'Attribute', type: 'string', defaultValue: "''", description: 'متن راهنمای فرمول' },
            { name: 'zen-formula-change', kind: 'Event', type: 'CustomEvent<ZenFormulaResult>', defaultValue: '—', description: 'نتیجه ارزیابی ({ ok, value, error })' },
            { name: 'evaluateFormula(expr)', kind: 'Method', type: 'string => ZenFormulaResult', defaultValue: '—', description: 'پارسر بازگشتی ایمن با پشتیبانی از + - * / ^ ()' },
        ];
        this.snippet = `<zen-formula-input value="(1200 + 350) * 1.09"></zen-formula-input>`;
    }
    onFormula(event) {
        const detail = event.detail;
        this.resultLabel.set(detail?.ok ? String(detail.value ?? '—') : detail?.error ?? 'error');
    }
}

ZenMentionDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","<zen-mention> — اشاره به کاربر و برچسب"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","با تایپ "],["e","code",{"dir":"ltr"},[],[],[],[["t","@"]]],["t"," یا "],["e","code",{"dir":"ltr"},[],[],[],[["t","#"]]],["t"," لیست پیشنهادها باز می‌شود و با کلیدهای جهت‌دار و Enter قابل انتخاب است."]]]]],["e","div",{"class":"p-4 rounded-xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] space-y-3"},[],[],[],[["e","zen-mention",null,[],[["zen-mention-select","onSelect($event)"]],["mentionEl"],[]],["e","p",{"class":"text-xs text-slate-500 dark:text-slate-400"},[],[],[],[["b",["آخرین انتخاب: ","lastSelected()",""]]]]]],["e","zen-doc-api-table",{"title":"جدول API کامپوننت zen-mention"},[[0,"rows","apiRows"]],[],[],[]],["e","zen-code-block",{"language":"html"},[[0,"code","snippet"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"در SSR فیلد پایه رندر می‌شود و لیست پیشنهادها پس از مقداردهی items در مرورگر فعال می‌شود.","a11yNote":"پشتیبانی از ناوبری ArrowUp/ArrowDown، تایید با Enter و بستن منو با Escape.","edgeNote":"تمامی برچسب‌های پیشنهادی قبل از رندر با escapeHtml ایمن‌سازی می‌شوند."},[],[],[],[]]]]];
ZenMentionDoc.__zenStyles = [];
ZenNumberInputDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","<zen-number-input> — ورودی عددی با دکمه‌های گام"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","پشتیبانی از حداقل/حداکثر، گام دلخواه، جداکننده هزارگان و نمایش ارقام فارسی."]]]]],["e","div",{"class":"p-4 rounded-xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] flex flex-wrap items-center gap-4"},[],[],[],[["e","zen-number-input",{"value":"12500","min":"0","max":"50000","step":"500","locale":"fa"},[],[["zen-change","onChange($event)"]],[],[]],["e","span",{"class":"text-sm text-slate-600 dark:text-slate-400 tabular-nums","dir":"ltr"},[],[],[],[["b",["value: ","currentValue()",""]]]]]],["e","zen-doc-api-table",{"title":"جدول API کامپوننت zen-number-input"},[[0,"rows","apiRows"]],[],[],[]],["e","zen-code-block",{"language":"html"},[[0,"code","snippet"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"ورودی عددی در SSR بدون خطای window رندر می‌شود و کلیدهای گام در مرورگر فعال می‌شوند.","a11yNote":"دکمه‌های افزایش/کاهش دارای برچسب ARIA هستند و کلیدهای ArrowUp/ArrowDown گام را تغییر می‌دهند.","edgeNote":"ارقام فارسی و عربی به صورت خودکار نرمال‌سازی شده و خروجی عددی در بازه min تا max محدود (clamp) می‌شود."},[],[],[],[]]]]];
ZenNumberInputDoc.__zenStyles = [];
ZenMarkdownEditorDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","<zen-markdown-editor> — ویرایشگر مارک‌داون ایمن"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","نوار ابزار قالب‌بندی، نمای دوستونه و پیش‌نمایش کاملاً ایمن در برابر XSS."]]]]],["e","zen-markdown-editor",null,[[1,"value","initialMd"]],[],[],[]],["e","zen-doc-api-table",{"title":"جدول API کامپوننت zen-markdown-editor"},[[0,"rows","apiRows"]],[],[],[]],["e","zen-code-block",{"language":"html"},[[0,"code","snippet"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"تابع renderSafeMarkdown مستقل از DOM بوده و در سرور و کلاینت خروجی یکسان تولید می‌کند.","a11yNote":"دکمه‌های نوار ابزار با عنوان و نقش button مشخص شده و نمای دوستونه در موبایل به شکل عمودی می‌چیند.","edgeNote":"تمامی تگ‌های HTML خام و لینک‌های javascript:/data: پیش از نمایش توسط renderSafeMarkdown خنثی می‌شوند."},[],[],[],[]]]]];
ZenMarkdownEditorDoc.__zenStyles = [];
ZenFormulaInputDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","<zen-formula-input> — ورودی محاسباتی ایمن"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","ارزیابی زنده عبارت‌های ریاضی با پارسر اختصاصی بازگشتی و بدون "],["e","code",{"dir":"ltr"},[],[],[],[["t","eval()"]]],["t","."]]]]],["e","div",{"class":"p-4 rounded-xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] space-y-2"},[],[],[],[["e","zen-formula-input",{"value":"(1200 + 350) * 1.09"},[],[["zen-formula-change","onFormula($event)"]],[],[]],["e","p",{"class":"text-xs text-slate-500 dark:text-slate-400 tabular-nums","dir":"ltr"},[],[],[],[["b",["result: ","resultLabel()",""]]]]]],["e","zen-doc-api-table",{"title":"جدول API کامپوننت zen-formula-input"},[[0,"rows","apiRows"]],[],[],[]],["e","zen-code-block",{"language":"html"},[[0,"code","snippet"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"پارسر evaluateFormula کاملاً خالص بوده و روی سرور و کلاینت بدون eval یا Function اجرا می‌شود.","a11yNote":"نتیجه زنده و خطای عبارت در زیر ورودی با کنتراست خوانا نمایش داده می‌شود.","edgeNote":"تقسیم بر صفر، پرانتزهای نابرابر و عبارات نامعتبر با پیام خطا و ok: false گزارش می‌شوند؛ ارقام فارسی پشتیبانی می‌شوند."},[],[],[],[]]]]];
ZenFormulaInputDoc.__zenStyles = [];
