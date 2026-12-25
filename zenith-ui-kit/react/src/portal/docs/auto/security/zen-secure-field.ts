// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/security/zen-secure-field.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenSecureFieldDoc {
    constructor() {
        this.htmlSnippet = `<label for="secure-pass">رمز عبور</label>
<input id="secure-pass" type="password" zen-secure-field />`;
        this.tsSnippet = `import { ZenSecureField } from '@zenith/index';

const dispose = ZenSecureField.apply(document.body);
// dispose();`;
        this.apiRows = [
            { name: 'zen-secure-field', kind: 'Attribute', type: 'boolean', defaultValue: 'false', description: 'غیرفعال‌سازی autocomplete و جلوگیری از کپی/برش در فیلدهای حساس' },
            { name: 'ZenSecureField.apply(root)', kind: 'Method', type: '() => void', defaultValue: '-', description: 'اتصال تنظیمات امنیتی روی ورودی‌های [zen-secure-field]' }
        ];
    }
}
export default ZenSecureFieldDoc;

ZenSecureFieldDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-secure-field"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","ایمن‌سازی فیلدهای ورودی حساس در فرم‌ها"]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," این دایرکتیو ذخیره‌شدن تاریخچه خودکار مرورگر ("],["e","code",{"dir":"ltr"},[],[],[],[["t","autocomplete"]]],["t",") و عملیات کپی و برش را روی فیلدهای حساس غیرفعال می‌کند. "]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlSnippet"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsSnippet"]],[],[],[]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"تنظیم صفات امنیتی ورودی و شنونده‌های رویداد روی فیلدها در مرورگر اجرا می‌شود.","a11yNote":"برای فیلدهای رمز عبور همچنان برچسب واضح (<label for>) و راهنمای خطا قرار دهید."},[],[],[],[]]]]]]];
ZenSecureFieldDoc.__zenStyles = [];
