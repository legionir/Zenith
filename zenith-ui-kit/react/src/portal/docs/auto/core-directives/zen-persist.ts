// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/core-directives/zen-persist.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenPersistDoc {
    constructor() {
        this.htmlSnippet = `<label for="draft-email">ایمیل پیش‌نویس</label>
<input id="draft-email" type="email" zen-persist="draft-email" placeholder="ایمیل شما" />`;
        this.tsSnippet = `import { ZenPersist } from '@zenith/index';

const dispose = ZenPersist.apply(document.body);
// dispose();`;
        this.apiRows = [
            { name: 'zen-persist', kind: 'Attribute', type: 'string', defaultValue: '-', description: 'کلید یکتای ذخیره‌سازی مقدار فیلد در localStorage مرورگر' },
            { name: 'ZenPersist.apply(root)', kind: 'Method', type: '() => void', defaultValue: '-', description: 'بازیابی مقادیر ذخیره‌شده و اتصال شنونده ذخیره خودکار روی فرم' }
        ];
    }
}
export default ZenPersistDoc;

ZenPersistDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-persist"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","ذخیره‌سازی و بازیابی خودکار مقادیر فرم در مرورگر (localStorage)"]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," با افزودن دایرکتیو "],["e","code",{"class":"font-mono text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["t","zen-persist"]]],["t","، مقادیر فیلدهای ورودی به صورت خودکار در "],["e","code",{"dir":"ltr"},[],[],[],[["t","localStorage"]]],["t"," ذخیره شده و پس از بارگذاری مجدد صفحه بازیابی می‌شوند. "]]],["e","h3",{"class":"text-lg font-medium text-slate-900 dark:text-slate-200 mt-6 mb-3"},[],[],[],[["t","مثال کاربردی"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlSnippet"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsSnippet"]],[],[],[]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"دسترسی به localStorage در سرور وجود ندارد؛ متد ZenPersist.apply تنها پس از اتصال در مرورگر اجرا می‌شود.","edgeNote":"اطلاعات حساس (مانند رمز عبور یا توکن) را هرگز با zen-persist در localStorage ذخیره نکنید."},[],[],[],[]]]]]]];
ZenPersistDoc.__zenStyles = [];
