// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/bindings/zen-reactive.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenReactiveDoc {
    constructor() {
        this.htmlSnippet = `<label for="email-input">ایمیل</label>
<input id="email-input" type="email" zen-model="email" placeholder="ایمیل شما" />`;
        this.tsSnippet = `import { atom, ZenReactive } from '@zenith/index';

const emailAtom = atom('');
const dispose = ZenReactive.applyModel(document.body, { email: emailAtom });

emailAtom.subscribe((val) => console.log('Email Input:', val));
// پس از خروج از صفحه:
dispose();`;
        this.apiRows = [
            { name: 'ZenReactive.applyModel(root, models)', kind: 'Method', type: '() => void', defaultValue: '-', description: 'برقراری اتصال دوطرفه بین فیلدهای [zen-model] و اتم‌ها با بازگرداندن تابع cleanup' },
            { name: 'zen-model', kind: 'Attribute', type: 'string', defaultValue: '-', description: 'نام کلید اتم در آبجکت مدل‌ها برای input، checkbox و select' }
        ];
    }
}
export default ZenReactiveDoc;

ZenReactiveDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","ZenReactive — مدل واکنشی فرم"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","بایندینگ دو-طرفه (Two-way Binding) بین ورودی‌ها و State"]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," ابزار "],["e","code",{"class":"font-mono text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["t","ZenReactive"]]],["t"," ارتباط دوطرفه بین کنترل‌های فرم و اتم‌های وضعیت را بدون نیاز به فریم‌ورک برقرار می‌کند. "]]],["e","h3",{"class":"text-lg font-medium text-slate-900 dark:text-slate-200 mt-6 mb-3"},[],[],[],[["t","نمونه کد عملیاتی"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlSnippet"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsSnippet"]],[],[],[]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"اتصال ورودی‌های DOM با ZenReactive.applyModel تنها در مرورگر انجام می‌شود.","a11yNote":"حتماً برای المان‌های ورودی دارای zen-model از برچسب <label for> مناسب استفاده کنید."},[],[],[],[]]]]]]];
ZenReactiveDoc.__zenStyles = [];
