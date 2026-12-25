// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/state/zen-selector.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenSelectorDoc {
    constructor() {
        this.selectorSnippet = `import { atom, selector } from '@zenith/index';

const priceAtom = atom(100);
const discountAtom = atom(10);

const finalPriceSelector = selector({
  get: ({ get }) => {
    const originalPrice = get(priceAtom);
    const discount = get(discountAtom);
    return originalPrice - originalPrice * (discount / 100);
  }
});

console.log(finalPriceSelector.get()); // 90
priceAtom.set(200);
console.log(finalPriceSelector.get()); // 180`;
        this.apiRows = [
            { name: 'selector({ get })', kind: 'Method', type: 'Subscribable<T>', defaultValue: '-', description: 'ایجاد مقدار محاسبه‌شده واکنشی از یک یا چند اتم' },
            { name: 'selector.get()', kind: 'Method', type: 'T', defaultValue: '-', description: 'خواندن آخرین مقدار کش‌شده یا بازمحاسبه آن' },
            { name: 'selector.subscribe(fn)', kind: 'Method', type: '() => void', defaultValue: '-', description: 'اشتراک در تغییرات مقدار خروجی سلکتور' }
        ];
    }
}
export default ZenSelectorDoc;

ZenSelectorDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","ZenSelector — مشتق‌گیری از Atom"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","ساخت وضعیت‌های ترکیبی و محاسبه‌شده به صورت خودکار"]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," ابزار "],["e","code",{"class":"font-mono text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["t","selector"]]],["t"," وابستگی‌های خود را به صورت خودکار کشف کرده و تنها زمانی که اتم‌های ورودی تغییر کنند مقدار مشتق‌شده را بازمحاسبه می‌کند. "]]],["e","h3",{"class":"text-lg font-medium text-slate-900 dark:text-slate-200 mt-6 mb-3"},[],[],[],[["t","نمونه کد عملیاتی"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","selectorSnippet"]],[],[],[]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"سلکتورها محاسبات خالص حافظه هستند و در اجرای SSR به صورت هم‌گام و ایمن مقداردهی می‌شوند.","edgeNote":"از ایجاد حلقه وابستگی متقابل بین دو سلکتور خودداری کنید."},[],[],[],[]]]]]]];
ZenSelectorDoc.__zenStyles = [];
