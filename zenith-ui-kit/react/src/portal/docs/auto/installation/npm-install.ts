// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/installation/npm-install.ts by react/scripts/generate-docs.mjs — do not edit.
export class NpmInstall {
    constructor() {
        this.installSnippet = `# نصب با npm
npm install @zenith-ui/core

# نصب با pnpm
pnpm add @zenith-ui/core`;
        this.importSnippet = `import { Zen, registerZenithElements } from '@zenith/index';

registerZenithElements();
Zen.config({ theme: 'dark', rtl: true });`;
        this.apiRows = [
            { name: '@zenith/index', kind: 'API', type: 'ESM Barrel', defaultValue: '-', description: 'نقطه ورود یکپارچه تمام کامپوننت‌ها، دایرکتیوها و سرویس‌ها' },
            { name: 'registerZenithElements()', kind: 'Method', type: 'void', defaultValue: '-', description: 'ثبت خودکار تمامی Custom Elements در مرورگر' }
        ];
    }
}
export default NpmInstall;

NpmInstall.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","نصب از npm"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","راهنمای نصب بسته زنیث از طریق مدیریت بسته‌های Node"]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," نصب زنیث بسیار ساده است. برای شروع، بسته اصلی زنیث را از طریق npm یا pnpm نصب کرده و سپس در پروژه وارد کنید. "]]],["e","zen-code-block",{"language":"shell"},[[0,"code","installSnippet"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","importSnippet"]],[],[],[]],["e","div",{"class":"bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 rounded-xl p-4 text-sm text-indigo-800 dark:text-indigo-300"},[],[],[],[["e","strong",{"class":"font-medium text-indigo-900 dark:text-indigo-200"},[],[],[],[["t","توجه:"]]],["t"," زنیث به صورت بومی با Angular و Web Components سازگار است و نیازی به ابزارهای جانبی سنگین ندارد. "]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"ماژول اصلی زنیث در محیط Node SSR قابل ایمپورت است و توابع ثبت DOM در زمان اجرای سرور به صورت ایمن رد می‌شوند.","edgeNote":"پیشنهاد می‌شود نسخه‌های Node.js 20+ و TypeScript 5+ استفاده شود."},[],[],[],[]]]]]]];
NpmInstall.__zenStyles = [];
