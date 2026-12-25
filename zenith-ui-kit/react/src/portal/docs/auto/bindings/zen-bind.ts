// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/bindings/zen-bind.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenBindDoc {
    constructor() {
        this.htmlSnippet = `<h1>کاربر: <span zen-bind="userName"></span></h1>`;
        this.tsSnippet = `import { atom, ZenBind } from '@zenith/index';

const userName = atom('علی');
const dispose = ZenBind.apply(document.body, { userName });

userName.set('زهرا');
// در زمان پاکسازی:
dispose();`;
        this.apiRows = [
            { name: 'ZenBind.apply(root, bindings)', kind: 'Method', type: '() => void', defaultValue: '-', description: 'اتصال المان‌های [zen-bind] زیرمجموعه root به اتم‌های وضعیت و بازگرداندن تابع cleanup' },
            { name: 'zen-bind', kind: 'Attribute', type: 'string', defaultValue: '-', description: 'نام کلید اتم متناظر در آبجکت bindings' }
        ];
    }
}
export default ZenBindDoc;

ZenBindDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","ZenBind — بایندینگ اعلانی"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","اتصال مستقیم مقادیر State به المان‌های DOM بدون نیاز به کدهای اضافی"]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," سیستم "],["e","code",{"class":"font-mono text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["t","ZenBind"]]],["t"," به صورت خودکار المان‌های دارای صفت "],["e","code",{"class":"font-mono","dir":"ltr"},[],[],[],[["t","zen-bind"]]],["t"," را شناسایی کرده و با تغییر مقدار اتم‌ها، متن یا مقدار ورودی آن‌ها را به‌روزرسانی می‌کند. "]]],["e","h3",{"class":"text-lg font-medium text-slate-900 dark:text-slate-200 mt-6 mb-3"},[],[],[],[["t","نمونه کد عملیاتی"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlSnippet"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsSnippet"]],[],[],[]],["e","div",{"class":"bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 rounded-xl p-4 text-sm text-indigo-800 dark:text-indigo-300 mt-6"},[],[],[],[["e","strong",{"class":"font-medium text-indigo-900 dark:text-indigo-200"},[],[],[],[["t","ایمنی XSS:"]]],["t"," مقادیر متنی از طریق "],["e","code",{"dir":"ltr"},[],[],[],[["t","textContent"]]],["t"," روی DOM اعمال می‌شوند تا تزریق HTML ناخواسته رخ ندهد. "]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"فراخوانی ZenBind.apply در سمت سرور تنها پس از رندر مرورگر (onMount / afterNextRender) اجرا شود.","edgeNote":"تابع cleanup بازگشتی از ZenBind.apply را در زمان حذف کامپوننت صدا بزنید تا اشتراک اتم‌ها آزاد شود."},[],[],[],[]]]]]]];
ZenBindDoc.__zenStyles = [];
