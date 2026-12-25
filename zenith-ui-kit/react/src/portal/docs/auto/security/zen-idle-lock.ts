// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/security/zen-idle-lock.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenIdleLockDoc {
    constructor() {
        this.htmlSnippet = `<div zen-idle-lock="lockApp" data-zen-timeout="60000"></div>`;
        this.tsSnippet = `import { ZenIdleLock } from '@zenith/index';

const dispose = ZenIdleLock.apply(document.body, {
  lockApp: () => console.log('برنامه قفل شد')
});
// dispose();`;
        this.apiRows = [
            { name: 'zen-idle-lock', kind: 'Attribute', type: 'string', defaultValue: '-', description: 'نام متد موجود در کانتکست برای اجرا پس از بیکاری کاربر' },
            { name: 'data-zen-timeout', kind: 'Attribute', type: 'number (ms)', defaultValue: '60000', description: 'مدت زمان عدم فعالیت به میلی‌ثانیه پیش از قفل شدن' },
            { name: 'ZenIdleLock.apply(root, ctx)', kind: 'Method', type: '() => void', defaultValue: '-', description: 'فعال‌سازی پایش تعامل کاربر و بازگرداندن تابع لغو تایمر و شنونده‌ها' }
        ];
    }
}
export default ZenIdleLockDoc;

ZenIdleLockDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-idle-lock"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","قفل خودکار نشست پس از عدم فعالیت کاربر"]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," چنانچه کاربر برای مدت زمان تعیین‌شده در "],["e","code",{"dir":"ltr"},[],[],[],[["t","data-zen-timeout"]]],["t"," هیچ تعاملی (موس، کیبورد، لمس یا اسکرول) نداشته باشد، دایرکتیو "],["e","code",{"class":"font-mono text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["t","zen-idle-lock"]]],["t"," تابع قفل‌کننده را اجرا می‌کند. "]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlSnippet"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsSnippet"]],[],[],[]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"تایمر و شنونده‌های تعامل کاربر فقط در محیط مرورگر ثبت می‌شوند و در SSR تایمر فعالی ایجاد نمی‌گردد.","edgeNote":"حتماً تابع cleanup بازگشتی را هنگام خروج کاربر یا پاکسازی کامپوننت صدا بزنید تا تایمر و شنونده‌های window آزاد شوند."},[],[],[],[]]]]]]];
ZenIdleLockDoc.__zenStyles = [];
