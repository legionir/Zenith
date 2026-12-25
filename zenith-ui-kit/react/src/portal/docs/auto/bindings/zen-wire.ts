// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/bindings/zen-wire.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenWireDoc {
    constructor() {
        this.htmlSnippet = `<button type="button" zen-on-click="submitForm">تایید نهایی</button>`;
        this.tsSnippet = `import { ZenWire } from '@zenith/index';

const context = {
  submitForm: (e: Event) => {
    e.preventDefault();
    console.log('Form Submitted!');
  }
};

const cleanup = ZenWire.wireEvents(document.body, context);
// cleanup();`;
        this.apiRows = [
            { name: 'ZenWire.wireEvents(root, context)', kind: 'Method', type: '() => void', defaultValue: '-', description: 'اتصال صفات zen-on-* زیرمجموعه root به متدهای context با پاکسازی امن' },
            { name: 'zen-on-{event}', kind: 'Attribute', type: 'string', defaultValue: '-', description: 'نام متد در context که هنگام رخداد رویداد اجرا می‌شود' }
        ];
    }
}
export default ZenWireDoc;

ZenWireDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","ZenWire — فرمان‌دهی اعلانی"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","اتصال یکپارچه اکشن‌ها و رویدادهای کاربری در DOM"]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," ابزار "],["e","code",{"class":"font-mono text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["t","ZenWire"]]],["t"," رویدادهای DOM را از طریق صفات اعلانی "],["e","code",{"class":"font-mono","dir":"ltr"},[],[],[],[["t","zen-on-*"]]],["t"," به متدهای کانتکست متصل می‌کند و در زمان پاکسازی تمام شنونده‌ها را حذف می‌نماید. "]]],["e","h3",{"class":"text-lg font-medium text-slate-900 dark:text-slate-200 mt-6 mb-3"},[],[],[],[["t","نمونه کد عملیاتی"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlSnippet"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsSnippet"]],[],[],[]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"اتصال رویدادهای ZenWire.wireEvents در سمت مرورگر و هنگام مانت اجرا می‌شود و روی SSR اثری ندارد.","edgeNote":"تابع پاکسازی بازگردانده‌شده از wireEvents را هنگام Destroy فراخوانی کنید تا از نشت حافظه جلوگیری شود."},[],[],[],[]]]]]]];
ZenWireDoc.__zenStyles = [];
