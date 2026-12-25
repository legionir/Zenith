// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/core-directives/zen-rules.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenRulesDoc {
    constructor() {
        this.htmlSnippet = `<label for="email-rule">ایمیل کاری</label>
<input id="email-rule" type="email" zen-rules="required | email | min:5" />`;
        this.tsSnippet = `import { ZenRules } from '@zenith/index';

const dispose = ZenRules.apply(document.body);
// dispose();`;
        this.apiRows = [
            { name: 'zen-rules', kind: 'Attribute', type: 'string', defaultValue: '-', description: 'لیست قوانین جداشده با | مانند required، email، min:n و max:n' },
            { name: 'ZenRules.apply(root)', kind: 'Method', type: '() => void', defaultValue: '-', description: 'اتصال شنونده‌های اعتبارسنجی روی ورودی‌های زیرمجموعه root' }
        ];
    }
}
export default ZenRulesDoc;

ZenRulesDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-rules"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","اعتبارسنجی اعلانی و لحظه‌ای روی فیلدهای فرم"]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," دایرکتیو "],["e","code",{"class":"font-mono text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["t","zen-rules"]]],["t"," قوانین اعتبارسنجی را به صورت رشته‌ای روی فیلدها اعمال کرده و در صورت خطا کلاس "],["e","code",{"dir":"ltr"},[],[],[],[["t","zen-invalid"]]],["t"," را اضافه می‌کند. "]]],["e","h3",{"class":"text-lg font-medium text-slate-900 dark:text-slate-200 mt-6 mb-3"},[],[],[],[["t","مثال کاربردی"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlSnippet"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsSnippet"]],[],[],[]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"قوانین اعتبارسنجی DOM در مرورگر اجرا می‌شوند؛ اعتبارسنجی نهایی سمت سرور همچنان الزامی است.","a11yNote":"در کنار کلاس zen-invalid می‌توانید aria-invalid را برای اطلاع‌رسانی به صفحه‌خوان‌ها تنظیم کنید."},[],[],[],[]]]]]]];
ZenRulesDoc.__zenStyles = [];
