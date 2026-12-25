// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/display/zen-json-viewer.ts by react/scripts/generate-docs.mjs — do not edit.
import { __legacyViewChild } from '@portal-docs/runtime';
import { signal, computed, effect } from "@portal-docs/runtime";
export class ZenJsonViewerDoc {
    constructor() {
        this.jsonViewer = __legacyViewChild(this, "jsonViewer");
        // States
        this.playDepth = signal('2');
        this.playCopyButton = signal(true);
        this.jsonError = computed(() => {
            try {
                JSON.parse(this.rawJsonText());
                return false;
            }
            catch {
                return true;
            }
        });
        // Default raw JSON text
        this.rawJsonText = signal(JSON.stringify({
            transaction: {
                id: "tx-98218-a",
                amount: 1450000,
                verified: true
            },
            client: {
                name: "شرکت پویا پیشرو",
                members: ["مریم اسدی", "علی رضایی"],
                location: null
            },
            meta: {
                origin: "European Gateway",
                nodes: [102, 105, { active: true, backup: "node-b" }]
            }
        }, null, 2));
        // Computed data object parsed from text
        this.parsedData = computed(() => {
            try {
                return JSON.parse(this.rawJsonText());
            }
            catch {
                return null;
            }
        });
        this.generatedCode = computed(() => {
            let code = `<zen-json-viewer`;
            code += `\n  depth="${this.playDepth()}"`;
            if (this.playCopyButton()) {
                code += `\n  copy-button`;
            }
            code += `>\n</zen-json-viewer>`;
            return code;
        });
        // Watch for parsing changes and update custom element property reactively
        effect(() => {
            const data = this.parsedData();
            if (this.jsonViewer && this.jsonViewer.nativeElement && data !== null) {
                this.jsonViewer.nativeElement.data = data;
            }
        });
        // Watch for depth or other changes and trigger re-assignment just in case
        effect(() => {
            this.playDepth();
            this.playCopyButton();
            setTimeout(() => {
                const data = this.parsedData();
                if (this.jsonViewer && this.jsonViewer.nativeElement && data !== null) {
                    this.jsonViewer.nativeElement.data = data;
                }
            }, 50);
        });
    }
    ngAfterViewInit() {
        // Initial data load on view mount
        const data = this.parsedData();
        if (this.jsonViewer && this.jsonViewer.nativeElement && data !== null) {
            this.jsonViewer.nativeElement.data = data;
        }
    }
    onDepthChange(event) {
        this.playDepth.set(event.target.value);
    }
    toggleCopyButton() {
        this.playCopyButton.update(v => !v);
    }
    onJsonInput(event) {
        this.rawJsonText.set(event.target.value);
    }
}

ZenJsonViewerDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-bold tracking-tight text-slate-105 mb-2"},[],[],[],[["t","نمایشگر هوشمند ساختار JSON Viewer — JSON"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","یک جزء پیشرفته، تعاملی و زیبا جهت خطایابی و آنالیز پاسخ شبکه‌ها (REST APIs)، مستندسازی ساختارهای داده و کاوش درختی اشیاء چندلایه‌ای پیچیده با قابلیت باز و بسته کردن نودها."]]]]],["e","div",{"class":"grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mb-8"},[],[],[],[["e","div",{"class":"bg-[#121214]/65 border border-[#27272A] rounded-xl p-6 space-y-4"},[],[],[],[["e","h2",{"class":"text-sm font-semibold text-slate-100 flex items-center gap-2"},[],[],[],[["e","span",{"class":"material-icons text-indigo-400"},[],[],[],[["t","edit_note"]]],["t"," مخزن ورودی داده‌های خام (Raw Data Input) "]]],["e","div",{"class":"space-y-1.5"},[],[],[],[["e","span",{"class":"text-xs font-semibold text-slate-400 block pb-1"},[],[],[],[["t","ویرایش متن خام JSON برای شبیه‌سازی زنده:"]]],["e","textarea",{"rows":"12","class":"w-full p-4 font-mono text-xs rounded border border-[#27272A] bg-[#09090B] text-slate-200 outline-none focus:border-indigo-505 transition-colors leading-relaxed","dir":"ltr"},[[0,"value","rawJsonText()"]],[["input","onJsonInput($event)"]],[],[]],["if",[["jsonError()",null,[["e","div",{"class":"text-xs text-rose-450 flex items-center gap-1.5 mt-1"},[],[],[],[["e","span",{"class":"material-icons text-[14px]"},[],[],[],[["t","error_outline"]]],["e","span",null,[],[],[],[["t","فرمت جی‌سان وارد شده غیر معتبر است!"]]]]]]],[null,null,[["e","div",{"class":"text-xs text-emerald-450 flex items-center gap-1.5 mt-1"},[],[],[],[["e","span",{"class":"material-icons text-[14px]"},[],[],[],[["t","done_all"]]],["e","span",null,[],[],[],[["t","فرمت ساختار داده هماهنگ و تایید شد."]]]]]]]]]]],["e","div",{"class":"grid grid-cols-1 md:grid-cols-2 gap-4 pt-2"},[],[],[],[["e","div",{"class":"space-y-1.5"},[],[],[],[["e","span",{"class":"text-xs font-bold text-slate-400 block pb-1"},[],[],[],[["t","عمق باز شدن اولیه (depth)"]]],["e","select",{"class":"w-full px-3 py-2 text-xs rounded border border-[#27272A] bg-[#18181B] text-slate-100 outline-none focus:border-indigo-500 transition-colors"},[[0,"value","playDepth()"]],[["change","onDepthChange($event)"]],[],[["e","option",{"value":"1"},[],[],[],[["t","فقط ساختار اصلی (عمق ۱)"]]],["e","option",{"value":"2"},[],[],[],[["t","ستون‌های سطح متوسط (عمق ۲)"]]],["e","option",{"value":"3"},[],[],[],[["t","تمام کلیدها و آرایه‌ها (عمق ۳)"]]],["e","option",{"value":"5"},[],[],[],[["t","نمایش کامل آبجکت (عمق ۵)"]]]]]]],["e","div",{"class":"space-y-1.5 flex flex-col justify-end"},[],[],[],[["e","label",{"class":"flex items-center gap-2 bg-[#18181B] p-2 rounded border border-[#27272A] hover:bg-[#202024] cursor-pointer transition-colors"},[],[],[],[["e","input",{"type":"checkbox","class":"rounded border-slate-700 bg-[#121214] text-indigo-600 focus:ring-0"},[[0,"checked","playCopyButton()"]],[["change","toggleCopyButton()"]],[],[]],["e","span",{"class":"text-xs font-medium text-slate-300 select-none"},[],[],[],[["t","نمایش دکمه کپی در هدر"]]]]]]]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","h2",{"class":"text-sm font-semibold text-slate-350"},[],[],[],[["t","خروجی تعاملی رندر شده (Interactive Web Component Output)"]]],["e","zen-json-viewer",null,[[1,"depth","playDepth()"],[1,"copy-button","(playCopyButton() ? \"\" : null)"]],[],["jsonViewer"],[]],["e","div",{"class":"bg-[#18181B] border border-[#27272A]/50 rounded-lg p-4"},[],[],[],[["e","h3",{"class":"text-xs font-semibold text-slate-400 mb-2"},[],[],[],[["t","تگ مورد استفاده"]]],["e","pre",{"class":"bg-[#09090B] p-3 rounded font-mono text-xs text-indigo-350 overflow-x-auto text-left","dir":"ltr"},[],[],[],[["b",["","generatedCode()",""]]]]]]]]]],["e","div",{"class":"bg-[#121214] border border-[#27272A] rounded-xl p-6 mb-8"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-100 mb-4"},[],[],[],[["t","ویژگی‌های برجسته و استثنایی"]]],["e","ul",{"class":"space-y-2.5 text-xs text-slate-400 leading-normal"},[],[],[],[["e","li",{"class":"flex items-start gap-2"},[],[],[],[["e","span",{"class":"material-icons text-indigo-400 text-sm mt-0.5"},[],[],[],[["t","check_circle"]]],["e","span",null,[],[],[],[["e","strong",null,[],[],[],[["t","رنگ‌بندی موضوعی هوشمند (Syntax Colors)"]]],["t",": نمایش متمایز رشته‌ها (String)، اعداد (Number)، مقادیر منطقی (Boolean)، آرایه‌ها و مقادیر null با کنتراست رنگ عالی و جذاب."]]]]],["e","li",{"class":"flex items-start gap-2"},[],[],[],[["e","span",{"class":"material-icons text-indigo-400 text-sm mt-0.5"},[],[],[],[["t","check_circle"]]],["e","span",null,[],[],[],[["e","strong",null,[],[],[],[["t","برچسب‌های خلاصه هوشمند"]]],["t",": هنگامی که یک آبجکت یا آرایه را مینیفای و بسته می‌کنید، تعداد کلیدها یا آیتم‌های درونی آن به عنوان راهنما نمایش داده می‌شود (مثلا "],["e","code",{"class":"bg-zinc-800 px-1 py-0.5 rounded text-indigo-300"},[],[],[],[["t","Object(5)"]]],["t",")."]]]]],["e","li",{"class":"flex items-start gap-2"},[],[],[],[["e","span",{"class":"material-icons text-indigo-400 text-sm mt-0.5"},[],[],[],[["t","check_circle"]]],["e","span",null,[],[],[],[["e","strong",null,[],[],[],[["t","سیستم بر پایه Delegation"]]],["t",": برخلاف سیستم‌های رندرینگ دیگر که به ازای هر لایه ده‌ها EventListener مجزا ثبت می‌کنند، این ابزار با داشتن یک شنونده رویداد مرکزی روی بدنه والد، بی‌نهایت سریع عمل کرده و حافظه مرورگر را فرسوده نمی‌سازد."]]]]]]]]],["e","div",{"class":"bg-[#121214] border border-[#27272A] rounded-xl p-6 mb-8"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-100 mb-4"},[],[],[],[["t","جدول مرجع خط عملکردی (API Reference)"]]],["e","div",{"class":"overflow-x-auto","dir":"ltr"},[],[],[],[["e","table",{"class":"w-full text-left font-mono text-xs border-collapse"},[],[],[],[["e","thead",null,[],[],[],[["e","tr",{"class":"border-b border-[#27272A] text-slate-400 text-left"},[],[],[],[["e","th",{"class":"py-3 px-4 font-bold text-right text-slate-100 font-sans"},[],[],[],[["t","Attribute / property"]]],["e","th",{"class":"py-3 px-4"},[],[],[],[["t","Type"]]],["e","th",{"class":"py-3 px-4"},[],[],[],[["t","Default"]]],["e","th",{"class":"py-3 px-4 font-sans text-right text-slate-100"},[],[],[],[["t","کاربرد در توسعه"]]]]]]],["e","tbody",{"class":"divide-y divide-[#27272A]/50 text-slate-400 text-left"},[],[],[],[["e","tr",null,[],[],[],[["e","td",{"class":"py-3 px-4 font-semibold text-indigo-400 text-right font-mono"},[],[],[],[["t","data"]]],["e","td",{"class":"py-3 px-4 text-emerald-400"},[],[],[],[["t","unknown"]]],["e","td",{"class":"py-3 px-4"},[],[],[],[["t","null"]]],["e","td",{"class":"py-3 px-4 font-sans text-right"},[],[],[],[["t","مهمترین ویژگی که داده خام شیء یا آرایه را جهت رندر درختی برای وب‌کامپوننت ارسال می‌کند (باید از طریق پروپرتی ست شود)."]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-3 px-4 font-semibold text-indigo-400 text-right font-mono"},[],[],[],[["t","depth"]]],["e","td",{"class":"py-3 px-4 text-emerald-400"},[],[],[],[["t","string / number"]]],["e","td",{"class":"py-3 px-4"},[],[],[],[["t","2"]]],["e","td",{"class":"py-3 px-4 font-sans text-right"},[],[],[],[["t","تعیین عمق پیش‌فرض باز بودن شاخه‌های درختی زمان رندر اولیه."]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-3 px-4 font-semibold text-indigo-400 text-right font-mono"},[],[],[],[["t","copy-button"]]],["e","td",{"class":"py-3 px-4 text-slate-300"},[],[],[],[["t","boolean (attribute)"]]],["e","td",{"class":"py-3 px-4"},[],[],[],[["t","false"]]],["e","td",{"class":"py-3 px-4 font-sans text-right"},[],[],[],[["t","نمایش نوار ابزار بالا شامل دکمه \"کپی اطلاعات\" با کپی مستقیم سیستمی در کلیپ‌بورد."]]]]]]]]]]]]],["e","div",{"class":"space-y-4 shadow-inner"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-100"},[],[],[],[["t","نحوه به کارگیری در فریمورک‌ها (TypeScript / Vanilla JS)"]]],["e","zen-code-block",{"language":"typescript"},[],[],[],[["t","\ninterface ZenJsonViewerElement extends HTMLElement { data: unknown;\n} // دسترسی به وب‌کامپوننت و پاس دادن اطلاعات به شکل مستقیم\nconst viewer = document.getElementById('my-viewer') as ZenJsonViewerElement | null; if (viewer) { viewer.data = { status: \"success\", code: 200, data: { userName: \"آریا امینی\", role: \"Super Admin\", activeProjectCount: 14 } };\n} "]]]]]]]];
ZenJsonViewerDoc.__zenStyles = [];
