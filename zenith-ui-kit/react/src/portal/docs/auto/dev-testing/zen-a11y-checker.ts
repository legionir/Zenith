// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/dev-testing/zen-a11y-checker.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
import { ZenA11yChecker } from "@portal-docs/zen-shim";
export class ZenA11yCheckerDoc {
    constructor() {
        this.issues = signal([]);
        this.hasChecked = signal(false);
        this.apiRows = [
            { name: 'ZenA11yChecker.check(root?)', kind: 'Method', type: 'Promise<A11yIssue[]>', defaultValue: 'document.body', description: 'اسکن درخت DOM و بازگرداندن لیست خطاهای دسترسی‌پذیری' },
            { name: 'ZenA11yChecker.report(options)', kind: 'Method', type: 'Promise<void>', defaultValue: '-', description: 'تولید گزارش ساختاریافته (HTML/JSON) و ذخیره آخرین خروجی' },
            { name: 'A11yIssue', kind: 'API', type: '{ rule, severity, message, target }', defaultValue: '-', description: 'ساختار داده هر خطای کشف‌شده همراه با شدت و المان هدف' }
        ];
        this.a11ySnippet = `import { ZenA11yChecker } from '@zenith/index';

const issues = await ZenA11yChecker.check(document.body);
console.log('ممیزی‌ها:', issues);

await ZenA11yChecker.report({
  format: 'html',
  output: 'a11y-report.html'
});`;
    }
    async runSandboxAudit(rawHtml) {
        if (!rawHtml)
            return;
        const mockContainer = document.createElement('div');
        mockContainer.innerHTML = rawHtml;
        const res = await ZenA11yChecker.check(mockContainer);
        this.issues.set(res);
        this.hasChecked.set(true);
    }
    async exportReport() {
        await ZenA11yChecker.report({
            format: 'html',
            output: 'a11y-report.html'
        });
        const latestHtml = localStorage.getItem('zen_a11y_latest_report');
        if (latestHtml) {
            const blob = new Blob([latestHtml], { type: 'text/html' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'zenith-a11y-report.html';
            a.click();
            URL.revokeObjectURL(url);
        }
    }
}
export default ZenA11yCheckerDoc;

ZenA11yCheckerDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2 font-sans"},[],[],[],[["t","بررسی دسترسی‌پذیری (ZenA11yChecker)"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400 font-sans"},[],[],[],[["t","موتور بومی بررسی انطباق وب‌سایت با کدهای بهینه و استانداردهای WCAG 2.1"]]]]],["e","div",{"class":"grid grid-cols-1 lg:grid-cols-2 gap-6 font-sans"},[],[],[],[["e","div",{"class":"bg-white dark:bg-[#18181b]/40 border border-slate-200 dark:border-[#27272A] rounded-2xl p-6 space-y-6"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 border-b border-slate-200 dark:border-[#27272A] pb-3"},[],[],[],[["e","span",{"class":"material-icons text-sm"},[],[],[],[["t","analytics"]]],["t"," محیط تست تعاملی کد و خطایابی دسترسی (A11y Sandbox) "]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","label",{"for":"a11y-html-input","class":"block text-xs text-slate-600 dark:text-slate-400"},[],[],[],[["t","کد HTML آزمایشی جهت ممیزی:"]]],["e","textarea",{"id":"a11y-html-input","rows":"6","style":"font-family: monospace; direction: ltr;","class":"w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-indigo-300 font-mono outline-none focus:border-indigo-500/50 transition-colors","placeholder":"<!-- کدهای HTML تستر -->"},[],[],["htmlCodeInput"],[["t","<div>\n  <img src=\"banner.png\">\n  <button class=\"icon-only-btn\"><span class=\"material-icons\">home</span></button>\n  <input type=\"text\" placeholder=\"نام کاربری\" />\n  <div id=\"duplicate-row\">اول</div>\n  <div id=\"duplicate-row\">دوم</div>\n</div>"]]],["e","div",{"class":"flex gap-2"},[],[],[],[["e","button",{"type":"button","class":"flex-1 bg-emerald-600 hover:bg-emerald-500 text-white py-2 rounded-xl text-xs font-bold transition-all active:scale-95 flex items-center justify-center gap-1"},[],[["click","runSandboxAudit(htmlCodeInput.value)"]],[],[["e","span",{"class":"material-icons text-xs"},[],[],[],[["t","search"]]],["t"," شروع آنالیز فوری "]]],["e","button",{"type":"button","class":"bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-xl text-xs font-bold transition-all active:scale-95 flex items-center gap-1"},[[0,"disabled","(issues().length === 0)"]],[["click","exportReport()"]],[],[["e","span",{"class":"material-icons text-xs"},[],[],[],[["t","download"]]],["t"," گزارش HTML "]]]]]]],["if",[["(issues().length > 0)",null,[["e","div",{"class":"space-y-3.5"},[],[],[],[["e","span",{"class":"block text-xs font-semibold text-rose-500 dark:text-rose-400"},[],[],[],[["b",["تعداد ","issues().length"," مورد خطا شناسایی شد:"]]]],["e","div",{"class":"max-h-[220px] overflow-y-auto space-y-2 pr-1"},[],[],[],[["for","issue","issues()","((issue.rule + \":\") + issue.target)",[["e","div",{"class":"bg-slate-900 border border-slate-800 rounded-lg p-3 space-y-1.5 text-xs text-right"},[],[],[],[["e","div",{"class":"flex justify-between items-center"},[],[],[],[["e","span",{"class":"font-bold text-slate-300"},[],[],[],[["b",["قانون: ","issue.rule",""]]]],["e","span",{"class":"px-2 py-0.5 rounded text-[9px] font-bold"},[[4,"class","((issue.severity === \"critical\") ? \"bg-red-500/10 text-red-400\" : \"bg-amber-500/10 text-amber-400\")"]],[],[],[["b",[" ","((issue.severity === \"critical\") ? \"بحرانی\" : \"متوسط\")"," "]]]]]],["e","p",{"class":"text-slate-400 text-[11px] leading-relaxed"},[],[],[],[["b",["","issue.message",""]]]],["e","code",{"class":"block text-left text-[10px] text-pink-400 bg-black/40 p-1 rounded font-mono truncate","dir":"ltr"},[[0,"title","issue.target"]],[],[],[["b",["","issue.target",""]]]]]]],null]]]]]]],["hasChecked()",null,[["e","div",{"class":"bg-emerald-950/20 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 p-4 rounded-xl text-center text-xs"},[],[],[],[["t"," خروجی تمیز است! کدهای شما هیچ خطای ممیزی دسترسی‌پذیری نداشتند. "]]]]]]]]],["e","div",{"class":"space-y-6"},[],[],[],[["e","div",{"class":"bg-white dark:bg-[#18181b]/40 border border-slate-200 dark:border-[#27272A] rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-slate-900 dark:text-slate-200 mb-4 flex items-center gap-1.5 border-b border-slate-200 dark:border-[#27272A] pb-3"},[],[],[],[["e","span",{"class":"material-icons text-sm text-indigo-500 dark:text-indigo-400"},[],[],[],[["t","code"]]],["t"," مثال کدنویسی و اجرای ممیزی دسترسی‌پذیری "]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","a11ySnippet"]],[],[],[]]]]]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"متد ZenA11yChecker.check در صورت نبود document با آرایه خالی برمی‌گردد تا در SSR خطا ایجاد نشود.","a11yNote":"بررسی خودکار alt تصاویر، برچسب دکمه‌ها، فیلدهای فرم، شناسه‌های یکتا و ترتیب سلسله‌مراتبی تیترها (H1-H6)."},[],[],[],[]]]]];
ZenA11yCheckerDoc.__zenStyles = [];
