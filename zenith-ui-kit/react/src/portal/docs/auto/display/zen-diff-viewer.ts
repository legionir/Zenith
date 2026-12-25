// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/display/zen-diff-viewer.ts by react/scripts/generate-docs.mjs — do not edit.
import { __legacyViewChild } from '@portal-docs/runtime';
import { signal, computed, effect } from "@portal-docs/runtime";
export class ZenDiffViewerDoc {
    constructor() {
        this.diffViewer = __legacyViewChild(this, "diffViewer");
        this.typescriptSample = `interface ZenDiffViewerElement extends HTMLElement {
  oldValue: string;
  newValue: string;
}

const diffViewer = document.querySelector('zen-diff-viewer') as ZenDiffViewerElement | null;

if (diffViewer) {
  diffViewer.oldValue = 'const name = "Poya";\\nconsole.log("Hello " + name);';
  diffViewer.newValue = 'const name = "Poya Rahimi";\\nconsole.log(\`Hello \${name}\`);\\n// Added new comment here!';
}`;
        // Signal States
        this.oldValueInput = signal(`{\n  "appName": "Zenith Kit",\n  "version": "1.4.0",\n  "status": "beta",\n  "packages": ["auth", "store"]\n}`);
        this.newValueInput = signal(`{\n  "appName": "Zenith UI Kit",\n  "version": "1.5.0",\n  "status": "stable",\n  "author": "Zenith Team",\n  "packages": ["auth", "store", "charts"]\n}`);
        this.playMode = signal('split');
        this.oldTitleInput = signal('نسخه قبلی (v1.4)');
        this.newTitleInput = signal('نسخه جدید (v1.5)');
        this.generatedCode = computed(() => {
            let code = `<zen-diff-viewer`;
            code += `\n  mode="${this.playMode()}"`;
            code += `\n  old-title="${this.oldTitleInput()}"`;
            code += `\n  new-title="${this.newTitleInput()}"`;
            code += `>\n</zen-diff-viewer>`;
            return code;
        });
        // Reactively update original web component values when signal inputs are altered
        effect(() => {
            const oldVal = this.oldValueInput();
            const newVal = this.newValueInput();
            if (this.diffViewer && this.diffViewer.nativeElement) {
                this.diffViewer.nativeElement.oldValue = oldVal;
                this.diffViewer.nativeElement.newValue = newVal;
            }
        });
        // Handle attributes rerender effect trigger
        effect(() => {
            this.playMode();
            this.oldTitleInput();
            this.newTitleInput();
            setTimeout(() => {
                if (this.diffViewer && this.diffViewer.nativeElement) {
                    this.diffViewer.nativeElement.oldValue = this.oldValueInput();
                    this.diffViewer.nativeElement.newValue = this.newValueInput();
                }
            }, 50);
        });
    }
    ngAfterViewInit() {
        if (this.diffViewer && this.diffViewer.nativeElement) {
            this.diffViewer.nativeElement.oldValue = this.oldValueInput();
            this.diffViewer.nativeElement.newValue = this.newValueInput();
        }
    }
    onOldValueChange(event) {
        this.oldValueInput.set(event.target.value);
    }
    onNewValueChange(event) {
        this.newValueInput.set(event.target.value);
    }
    onModeChange(event) {
        this.playMode.set(event.target.value);
    }
    onOldTitleChange(event) {
        this.oldTitleInput.set(event.target.value);
    }
    onNewTitleChange(event) {
        this.newTitleInput.set(event.target.value);
    }
}

ZenDiffViewerDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-bold tracking-tight text-slate-105 mb-2"},[],[],[],[["t","نمایشگر تفاوت نسخه تفاضلی — Diff Viewer"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","یک ابزار قدرتمند بومی با قابلیت مقایسه هوشمند خط‌به‌خط متون به دو شکل مجزا (Split) یا یکپارچه (Unified)؛ ایده‌آل برای مقایسه نسخه‌های فایل‌ها، تغییرات پیکربندی، کدهای برنامه‌نویسی و تاریخچه تغییرات."]]]]],["e","div",{"class":"grid grid-cols-1 xl:grid-cols-2 gap-8 items-start mb-8"},[],[],[],[["e","div",{"class":"bg-[#121214]/65 border border-[#27272A] rounded-xl p-6 space-y-4"},[],[],[],[["e","h2",{"class":"text-sm font-semibold text-slate-100 flex items-center gap-2"},[],[],[],[["e","span",{"class":"material-icons text-indigo-400"},[],[],[],[["t","compare_arrows"]]],["t"," تنظیمات و ورودی اطلاعات تفاضلی "]]],["e","div",{"class":"grid grid-cols-1 md:grid-cols-2 gap-4"},[],[],[],[["e","div",{"class":"space-y-1.5 text-right"},[],[],[],[["e","span",{"class":"text-xs font-semibold text-slate-400 block pb-1"},[],[],[],[["t","متن نسخه قدیمی (نسخه اول):"]]],["e","textarea",{"rows":"6","class":"w-full p-3 font-mono text-xs rounded border border-[#27272A] bg-[#09090B] text-slate-200 outline-none focus:border-indigo-500 transition-colors leading-relaxed","dir":"ltr"},[[0,"value","oldValueInput()"]],[["input","onOldValueChange($event)"]],[],[]]]],["e","div",{"class":"space-y-1.5 text-right"},[],[],[],[["e","span",{"class":"text-xs font-semibold text-slate-400 block pb-1"},[],[],[],[["t","متن نسخه جدید (تغییر یافته):"]]],["e","textarea",{"rows":"6","class":"w-full p-3 font-mono text-xs rounded border border-[#27272A] bg-[#09090B] text-slate-200 outline-none focus:border-indigo-500 transition-colors leading-relaxed","dir":"ltr"},[[0,"value","newValueInput()"]],[["input","onNewValueChange($event)"]],[],[]]]]]],["e","div",{"class":"grid grid-cols-1 md:grid-cols-3 gap-4 pt-2"},[],[],[],[["e","div",{"class":"space-y-1.5 text-right"},[],[],[],[["e","span",{"class":"text-xs font-semibold text-slate-400 block pb-1"},[],[],[],[["t","نحوه نمایش (mode):"]]],["e","select",{"class":"w-full px-3 py-2 text-xs rounded border border-[#27272A] bg-[#18181B] text-slate-100 outline-none focus:border-indigo-500 transition-colors"},[[0,"value","playMode()"]],[["change","onModeChange($event)"]],[],[["e","option",{"value":"split"},[],[],[],[["t","صفحه دو ستونه (Split)"]]],["e","option",{"value":"unified"},[],[],[],[["t","نمای یکپارچه (Unified)"]]]]]]],["e","div",{"class":"space-y-1.5 text-right"},[],[],[],[["e","span",{"class":"text-xs font-semibold text-slate-400 block pb-1"},[],[],[],[["t","عنوان ستون چپ:"]]],["e","input",{"type":"text","class":"w-full px-3 py-2 text-xs rounded border border-[#27272A] bg-[#18181B] text-slate-100 outline-none focus:border-indigo-500 transition-colors"},[[0,"value","oldTitleInput()"]],[["input","onOldTitleChange($event)"]],[],[]]]],["e","div",{"class":"space-y-1.5 text-right"},[],[],[],[["e","span",{"class":"text-xs font-semibold text-slate-400 block pb-1"},[],[],[],[["t","عنوان ستون راست:"]]],["e","input",{"type":"text","class":"w-full px-3 py-2 text-xs rounded border border-[#27272A] bg-[#18181B] text-slate-100 outline-none focus:border-indigo-500 transition-colors"},[[0,"value","newTitleInput()"]],[["input","onNewTitleChange($event)"]],[],[]]]]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","h2",{"class":"text-sm font-semibold text-slate-350"},[],[],[],[["t","پیش‌نمایش وب‌کامپوننت (Web Component Live Output)"]]],["e","zen-diff-viewer",null,[[1,"mode","playMode()"],[1,"old-title","oldTitleInput()"],[1,"new-title","newTitleInput()"]],[],["diffViewer"],[]],["e","div",{"class":"bg-[#18181B] border border-[#27272A]/50 rounded-lg p-4"},[],[],[],[["e","h3",{"class":"text-xs font-semibold text-slate-400 mb-2"},[],[],[],[["t","تگ والد تولید شده"]]],["e","pre",{"class":"bg-[#09090B] p-3 rounded font-mono text-xs text-indigo-350 overflow-x-auto text-left","dir":"ltr"},[],[],[],[["b",["","generatedCode()",""]]]]]]]]]],["e","div",{"class":"bg-[#121214] border border-[#27272A] rounded-xl p-6 mb-8"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-100 mb-4"},[],[],[],[["t","جدول مرجع عملکردی (API Reference)"]]],["e","div",{"class":"overflow-x-auto","dir":"ltr"},[],[],[],[["e","table",{"class":"w-full text-left font-mono text-xs border-collapse"},[],[],[],[["e","thead",null,[],[],[],[["e","tr",{"class":"border-b border-[#27272A] text-slate-400 text-left"},[],[],[],[["e","th",{"class":"py-3 px-4 font-bold text-right text-slate-100 font-sans"},[],[],[],[["t","Attribute / Property"]]],["e","th",{"class":"py-3 px-4"},[],[],[],[["t","Type"]]],["e","th",{"class":"py-3 px-4"},[],[],[],[["t","Default"]]],["e","th",{"class":"py-3 px-4 font-sans text-right text-slate-100"},[],[],[],[["t","کاربرد در توسعه"]]]]]]],["e","tbody",{"class":"divide-y divide-[#27272A]/50 text-slate-400 text-left"},[],[],[],[["e","tr",null,[],[],[],[["e","td",{"class":"py-3 px-4 font-semibold text-indigo-400 text-right font-mono"},[],[],[],[["t","oldValue"]]],["e","td",{"class":"py-3 px-4 text-emerald-400"},[],[],[],[["t","string (Property)"]]],["e","td",{"class":"py-3 px-4"},[],[],[],[["t","''"]]],["e","td",{"class":"py-3 px-4 font-sans text-right"},[],[],[],[["t","مقدار متنی سند اولیه جهت مقایسه. به صورت property مقداردهی می‌شود."]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-3 px-4 font-semibold text-indigo-400 text-right font-mono"},[],[],[],[["t","newValue"]]],["e","td",{"class":"py-3 px-4 text-emerald-400"},[],[],[],[["t","string (Property)"]]],["e","td",{"class":"py-3 px-4"},[],[],[],[["t","''"]]],["e","td",{"class":"py-3 px-4 font-sans text-right"},[],[],[],[["t","مقدار متنی نسخه اعمال شده دوم جهت شناسایی تفاضل‌ها."]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-3 px-4 font-semibold text-indigo-400 text-right font-mono"},[],[],[],[["t","mode"]]],["e","td",{"class":"py-3 px-4 text-slate-300"},[],[],[],[["t","string (\"split\" | \"unified\")"]]],["e","td",{"class":"py-3 px-4"},[],[],[],[["t","\"split\""]]],["e","td",{"class":"py-3 px-4 font-sans text-right"},[],[],[],[["t","تعیین نوع ساختار مقایسه. ستونی (split) یا پیوسته روی خطوط اصلی (unified)."]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-3 px-4 font-semibold text-indigo-400 text-right font-mono"},[],[],[],[["t","old-title"]]],["e","td",{"class":"py-3 px-4 text-emerald-400"},[],[],[],[["t","string"]]],["e","td",{"class":"py-3 px-4"},[],[],[],[["t","\"نسخه قبل\""]]],["e","td",{"class":"py-3 px-4 font-sans text-right"},[],[],[],[["t","عنوان هدر ستون مربوط به نسخه اولیه."]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-3 px-4 font-semibold text-indigo-400 text-right font-mono"},[],[],[],[["t","new-title"]]],["e","td",{"class":"py-3 px-4 text-emerald-400"},[],[],[],[["t","string"]]],["e","td",{"class":"py-3 px-4"},[],[],[],[["t","\"نسخه جدید\""]]],["e","td",{"class":"py-3 px-4 font-sans text-right"},[],[],[],[["t","عنوان هدر ستون مربوط به نسخه ثانویه."]]]]]]]]]]]]],["e","div",{"class":"space-y-4 shadow-inner"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-100"},[],[],[],[["t","راهنمای استفاده در JS و کدنویسی"]]],["e","zen-code-block",{"language":"typescript"},[],[],[],[["b",[" ","typescriptSample"," "]]]]]],["e","zen-doc-notes",{"ssrNote":"المان <zen-diff-viewer> در زمان SSR اسکلت پایه را رندر کرده و مقایسه خط‌به‌خط و هایلایت تفاوت‌ها پس از اتصال در مرورگر انجام می‌شود.","a11yNote":"کدها با جهت‌گیری ایزوله LTR و تفکیک متنی نمایش داده می‌شوند تا خطاهای خوانش در چیدمان RTL رخ ندهد.","edgeNote":"برای فایل‌های بسیار حجیم (بیش از ۱۰ هزار خط) بهتر است متن‌ها پیش از ارسال به oldValue و newValue صفحه‌بندی یا خلاصه شوند."},[],[],[],[]]]]];
ZenDiffViewerDoc.__zenStyles = [];
