// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/state/zen-effect.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenEffectDoc {
    constructor() {
        this.effectSnippet = `import { atom, effect } from '@zenith/index';

const themeAtom = atom('dark');

const cleanup = effect(({ get }) => {
  const currentTheme = get(themeAtom);
  document.documentElement.setAttribute('data-theme', currentTheme);

  return () => {
    console.log('Cleanup before next run or destroy');
  };
});

themeAtom.set('light');
cleanup();`;
        this.apiRows = [
            { name: 'effect(fn, options?)', kind: 'Method', type: '() => void', defaultValue: '-', description: 'اجرای واکنشی تابع اثر جانبی و بازگرداندن تابع توقف کامل' },
            { name: 'get(subscribable)', kind: 'API', type: '<T>(s: Subscribable<T>) => T', defaultValue: '-', description: 'خواندن مقدار وابستگی و ثبت خودکار آن برای اجرای مجدد افکت' }
        ];
    }
}
export default ZenEffectDoc;

ZenEffectDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","ZenEffect — اثرات جانبی"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","مدیریت خودکار اثرات جانبی هم‌زمان با تغییر اتم‌ها و استورها"]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," ابزار "],["e","code",{"class":"font-mono text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["t","effect"]]],["t"," وابستگی‌های خوانده‌شده توسط تابع "],["e","code",{"dir":"ltr"},[],[],[],[["t","get"]]],["t"," را به صورت خودکار ردیابی می‌کند و با هر تغییر در آن‌ها، اثر جانبی را همراه با پاکسازی قبلی اجرا می‌نماید. "]]],["e","h3",{"class":"text-lg font-medium text-slate-900 dark:text-slate-200 mt-6 mb-3"},[],[],[],[["t","نمونه کد عملیاتی"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","effectSnippet"]],[],[],[]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"از دستکاری مستقیم document/window در داخل effect روی سرور بدون شرط محیط مرورگر خودداری کنید.","edgeNote":"توقف افکت با فراخوانی تابع cleanup بازگشتی، تمام اشتراک‌های ثبت‌شده به وابستگی‌ها را بلافاصله لغو می‌کند."},[],[],[],[]]]]]]];
ZenEffectDoc.__zenStyles = [];
