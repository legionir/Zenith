// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/core-directives/zen-model.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenModelDoc {
    constructor() {
        this.htmlSnippet = `<label for="username-field">نام کاربری</label>
<input id="username-field" type="text" zen-model="username" />`;
        this.tsSnippet = `import { atom, ZenReactive } from '@zenith/index';

const usernameAtom = atom('کاربر مهمان');
const dispose = ZenReactive.applyModel(document.body, { username: usernameAtom });
// dispose();`;
        this.apiRows = [
            { name: 'zen-model', kind: 'Attribute', type: 'string', defaultValue: '-', description: 'نام کلید اتم متناظر برای همگام‌سازی دوطرفه مقدار فرم' },
            { name: 'ZenReactive.applyModel(root, map)', kind: 'Method', type: '() => void', defaultValue: '-', description: 'فعال‌سازی بایندینگ دوطرفه و بازگرداندن تابع لغو شنونده‌ها' }
        ];
    }
}
export default ZenModelDoc;

ZenModelDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-model"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","اتصال دوطرفه میان لایه منطق و کنترل‌های فرم (Two-way Data Binding)"]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," دایرکتیو "],["e","code",{"class":"font-mono text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["t","zen-model"]]],["t"," مقدار فیلدهای "],["e","code",{"dir":"ltr"},[],[],[],[["t","input"]]],["t","، "],["e","code",{"dir":"ltr"},[],[],[],[["t","select"]]],["t"," و "],["e","code",{"dir":"ltr"},[],[],[],[["t","textarea"]]],["t"," را به صورت دوطرفه با اتم‌های وضعیت همگام می‌کند. "]]],["e","h3",{"class":"text-lg font-medium text-slate-900 dark:text-slate-200 mt-6 mb-3"},[],[],[],[["t","مثال کاربردی"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlSnippet"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsSnippet"]],[],[],[]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"مقدار اولیه اتم در کلاینت روی فیلد فرم اعمال می‌شود و اتصال رویداد تنها در مرورگر انجام می‌گیرد.","a11yNote":"برای دسترس‌پذیری فرم، فیلد متصل به zen-model را با صفت id و label مناسب همراه کنید."},[],[],[],[]]]]]]];
ZenModelDoc.__zenStyles = [];
