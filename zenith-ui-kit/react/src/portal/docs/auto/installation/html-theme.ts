// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/installation/html-theme.ts by react/scripts/generate-docs.mjs — do not edit.
export class HtmlTheme {
    constructor() {
        this.htmlSnippet = `<!doctype html>
<html lang="fa" dir="rtl" class="dark" data-theme="dark">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
  </head>
  <body>
    <app-root></app-root>
  </body>
</html>`;
        this.configSnippet = `import { Zen } from '@zenith/index';

Zen.config({ theme: 'dark', rtl: true, locale: 'fa' });`;
        this.apiRows = [
            { name: 'dir="rtl" | "ltr"', kind: 'Attribute', type: "'rtl' | 'ltr'", defaultValue: "'rtl'", description: 'تعیین جهت جریان متن و لایوت در ریشه سند' },
            { name: 'data-theme', kind: 'Attribute', type: "'light' | 'dark'", defaultValue: "'dark'", description: 'فعال‌سازی مجموعه توکن‌های روشن یا تاریک در CSS' },
            { name: 'Zen.config({ theme, rtl })', kind: 'Method', type: 'void', defaultValue: '-', description: 'تغییر پویای تم و جهت در زمان اجرا' }
        ];
    }
}
export default HtmlTheme;

HtmlTheme.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","پیکربندی تم اولیه در HTML"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","مدیریت لایه‌ها، تم، و جهت راست‌چین در سند ریشه HTML"]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," برای راه‌اندازی صحیح زنیث، المان ریشه "],["e","code",{"class":"px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono text-xs","dir":"ltr"},[],[],[],[["t","<html>"]]],["t"," باید صفت "],["e","code",{"class":"px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono text-xs","dir":"ltr"},[],[],[],[["t","dir=\"rtl\""]]],["t"," و حالت تم فعال ("],["e","code",{"class":"px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono text-xs","dir":"ltr"},[],[],[],[["t","data-theme=\"dark\""]]],["t"," یا روشن) را دریافت کند. "]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlSnippet"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","configSnippet"]],[],[],[]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"تنظیم dir='rtl' و تم پیش‌فرض در index.html مانع از پرش ظاهری (FOUC) پیش از لود جاوااسکریپت در SSR می‌شود.","edgeNote":"تغییر کلاس dark و صفت data-theme به صورت هم‌زمان باعث همگام‌سازی کلاس‌های Tailwind و توکن‌های CSS زنیث می‌گردد."},[],[],[],[]]]]]]];
HtmlTheme.__zenStyles = [];
