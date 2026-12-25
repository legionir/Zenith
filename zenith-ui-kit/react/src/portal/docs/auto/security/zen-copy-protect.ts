// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/security/zen-copy-protect.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenCopyProtectDoc {
    constructor() {
        this.htmlSnippet = `<div zen-copy-protect>محتوای محافظت‌شده</div>`;
        this.tsSnippet = `import { ZenCopyProtect } from '@zenith/index';

const dispose = ZenCopyProtect.apply(document.body);
// dispose();`;
        this.apiRows = [
            { name: 'zen-copy-protect', kind: 'Attribute', type: 'boolean', defaultValue: 'false', description: 'غیرفعال‌سازی انتخاب متن، کپی و کلیک‌راست روی محدوده مشخص‌شده' },
            { name: 'ZenCopyProtect.apply(root)', kind: 'Method', type: '() => void', defaultValue: '-', description: 'اتصال شنونده‌های محافظت کپی با بازگرداندن تابع cleanup' }
        ];
    }
}
export default ZenCopyProtectDoc;

ZenCopyProtectDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-copy-protect"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","محافظت از متن در برابر کپی، برش و انتخاب ناخواسته"]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," با اعمال دایرکتیو "],["e","code",{"class":"font-mono text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["t","zen-copy-protect"]]],["t"," روی المان‌ها، از رویدادهای "],["e","code",{"dir":"ltr"},[],[],[],[["t","copy"]]],["t","، "],["e","code",{"dir":"ltr"},[],[],[],[["t","cut"]]],["t"," و کلیک‌راست در بخش‌های حساس جلوگیری می‌شود. "]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlSnippet"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsSnippet"]],[],[],[]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"اتصال شنونده‌های کپی و منوی زمینه در سمت مرورگر اجرا می‌شود و در SSR رندر متن عادی مختل نمی‌گردد.","edgeNote":"این ابزار یک لایه بازدارنده سطح رابط کاربری است و جایگزین کنترل دسترسی یا رمزنگاری سمت سرور نیست."},[],[],[],[]]]]]]];
ZenCopyProtectDoc.__zenStyles = [];
