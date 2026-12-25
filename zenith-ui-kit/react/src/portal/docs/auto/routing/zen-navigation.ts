// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/routing/zen-navigation.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenNavigationDoc {
    constructor() {
        this.navSnippet = `import { zenRouter } from '@zenith/index';

async function onLoginSuccess() {
  await zenRouter.navigate('/dashboard');
}`;
        this.apiRows = [
            { name: 'zenRouter.navigate(path)', kind: 'Method', type: 'Promise<boolean>', defaultValue: '-', description: 'انتقال برنامه‌ای به مسیر هدف همراه با اجرای گاردها و ثبت در تاریخچه' },
            { name: 'zenRouter.back()', kind: 'Method', type: 'void', defaultValue: '-', description: 'بازگشت به مسیر قبلی در تاریخچه مرورگر' },
            { name: 'zen-link', kind: 'Attribute', type: 'boolean', defaultValue: 'false', description: 'فعال‌سازی ناوبری SPA روی تگ‌های <a> بدون بارگذاری مجدد صفحه' }
        ];
    }
}
export default ZenNavigationDoc;

ZenNavigationDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","ناوبری برنامه‌ای (Programmatic Navigation)"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","جابجایی بین مسیرها از طریق کد و کنترل جریان کاربر"]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," علاوه بر لینک‌های دارای "],["e","code",{"dir":"ltr"},[],[],[],[["t","zen-link"]]],["t","، می‌توانید کاربر را از طریق متد "],["e","code",{"class":"font-mono text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["t","zenRouter.navigate()"]]],["t"," به مسیرهای ثبت‌شده هدایت کنید. "]]],["e","h3",{"class":"text-lg font-medium text-slate-900 dark:text-slate-200 mt-6 mb-3"},[],[],[],[["t","نمونه کد عملیاتی"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","navSnippet"]],[],[],[]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"فراخوانی navigate در محیط بدون window بدون خطا نادیده گرفته می‌شود تا در SSR تداخلی پیش نیاید.","edgeNote":"تغییر مسیر همگام با History API مرورگر (pushState / popstate) کار می‌کند."},[],[],[],[]]]]]]];
ZenNavigationDoc.__zenStyles = [];
