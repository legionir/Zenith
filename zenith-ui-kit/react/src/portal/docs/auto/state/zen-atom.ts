// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/state/zen-atom.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenAtomDoc {
    constructor() {
        this.atomSnippet = `import { atom } from '@zenith/index';

export const counterAtom = atom(0);

console.log(counterAtom.get()); // 0
counterAtom.set(10);
counterAtom.update((prev) => prev + 1);

const unsubscribe = counterAtom.subscribe((newValue) => {
  console.log('Value changed:', newValue);
});
unsubscribe();`;
        this.apiRows = [
            { name: 'atom<T>(initialValue, options?)', kind: 'Method', type: 'Atom<T>', defaultValue: '-', description: 'ایجاد یک اتم جدید با مقدار اولیه و پشتیبانی اختیاری از persistence' },
            { name: 'atom.get()', kind: 'Method', type: 'T', defaultValue: '-', description: 'خواندن مقدار فعلی اتم' },
            { name: 'atom.set(value)', kind: 'Method', type: 'void', defaultValue: '-', description: 'تنظیم مقدار جدید و اطلاع‌رسانی در صورت تغییر' },
            { name: 'atom.update(fn)', kind: 'Method', type: 'void', defaultValue: '-', description: 'به‌روزرسانی مقدار بر پایه مقدار قبلی' },
            { name: 'atom.subscribe(listener)', kind: 'Method', type: '() => void', defaultValue: '-', description: 'ثبت شنونده تغییر و دریافت تابع لغو اشتراک' }
        ];
    }
}
export default ZenAtomDoc;

ZenAtomDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","ZenAtom — کوچکترین واحد State"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","یک ابزار مینیمال، قدرتمند و بدون وابستگی برای مدیریت وضعیت واکنشی"]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," سیستم مدیریت وضعیت زنیث بر اساس مفهوم "],["e","strong",null,[],[],[],[["t","اتم (Atom)"]]],["t"," طراحی شده است. هر اتم یک واحد داده واکنش‌گرا است که بدون نیاز به Zone.js یا کتابخانه‌های سنگین، تغییرات خود را به مشترکان اعلان می‌کند. "]]],["e","h3",{"class":"text-lg font-medium text-slate-900 dark:text-slate-200 mt-6 mb-3"},[],[],[],[["t","نمونه کد عملیاتی"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","atomSnippet"]],[],[],[]],["e","div",{"class":"bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 rounded-xl p-4 text-sm text-indigo-800 dark:text-indigo-300 mt-6"},[],[],[],[["e","strong",{"class":"font-medium text-indigo-900 dark:text-indigo-200"},[],[],[],[["t","الگوی پیشنهادی:"]]],["t"," زمانی که مقدار جدید به مقدار قبلی وابسته است از متد "],["e","code",{"dir":"ltr"},[],[],[],[["t","counterAtom.update(prev => prev + 1)"]]],["t"," استفاده کنید. "]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"اتم‌های وضعیت بدون نیاز به DOM کار می‌کنند و می‌توان مقدار اولیه آن‌ها را روی سرور نیز خواند و مقداردهی کرد.","edgeNote":"همیشه تابع unsubscribe بازگشتی از subscribe را هنگام خروج از کامپوننت صدا بزنید تا نشت حافظه رخ ندهد."},[],[],[],[]]]]]]];
ZenAtomDoc.__zenStyles = [];
