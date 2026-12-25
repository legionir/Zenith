// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/angular/install-config.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenAngularInstallConfig {
    constructor() {
        this.configSnippet = `// app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideZenith } from '@zenith/angular';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideZenith({
      rtl: true,
      locale: 'fa',
      theme: 'dark',
      keyboard: true,
      safeArea: true,
      backHandler: true,
      pwaServiceWorkerUrl: '/sw.js'
    })
  ]
};`;
        this.serviceSnippet = `import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ZenThemeService, ZenKeyboardService, ZenNotificationService } from '@zenith/angular';

@Component({
  selector: 'app-shell',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <button (click)="theme.toggleTheme()">
      {{ theme.isDark() ? 'حالت روشن' : 'حالت تاریک' }}
    </button>
    <p>ارتفاع کیبورد: {{ keyboard.height() }}px</p>
  \`
})
export class ShellComponent {
  readonly theme = inject(ZenThemeService);
  readonly keyboard = inject(ZenKeyboardService);
  readonly notifications = inject(ZenNotificationService);
}`;
    }
}
export default ZenAngularInstallConfig;

ZenAngularInstallConfig.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl","id":"zen-angular-install-config-container"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","نصب و پیکربندی در Angular 21"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","راه‌اندازی استاندارد بدون Zone با استفاده از provideAppInitializer، سرویس‌های مبتنی بر Signal و دایرکتیوهای مستقل."]]]]],["e","div",{"class":"p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl flex items-start gap-3 text-slate-700 dark:text-slate-300"},[],[],[],[["e","span",{"class":"material-icons text-indigo-500 dark:text-indigo-400 mt-1"},[],[],[],[["t","info"]]],["e","div",{"class":"space-y-1"},[],[],[],[["e","p",{"class":"font-semibold text-sm"},[],[],[],[["t","معماری مدرن Angular 21"]]],["e","p",{"class":"text-xs text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," متد "],["e","code",{"class":"bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 px-1.5 py-0.5 rounded text-[11px] font-mono"},[],[],[],[["t","provideZenith"]]],["t"," از "],["e","code",{"class":"font-mono"},[],[],[],[["t","provideAppInitializer"]]],["t"," استفاده می‌کند و در کنار ثبت وب‌کامپوننت‌ها، سرویس‌های موبایل‌محور ("],["e","code",{"class":"font-mono"},[],[],[],[["t","ZenKeyboard"]]],["t","، "],["e","code",{"class":"font-mono"},[],[],[],[["t","ZenSafeArea"]]],["t"," و "],["e","code",{"class":"font-mono"},[],[],[],[["t","ZenBackHandler"]]],["t",") را راه‌اندازی می‌کند. "]]]]]]],["e","div",{"class":"space-y-6"},[],[],[],[["e","div",{"class":"bg-slate-50 dark:bg-[#18181b]/40 border border-slate-200 dark:border-[#27272A]/70 rounded-2xl p-6 space-y-4"},[],[],[],[["e","h3",{"class":"text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2"},[],[],[],[["e","span",{"class":"w-6 h-6 flex items-center justify-center bg-indigo-600/20 text-indigo-600 dark:text-indigo-400 rounded-full text-xs"},[],[],[],[["t","۱"]]],["t"," پیکربندی ارائه‌دهنده ریشه (app.config.ts) "]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","configSnippet"]],[],[],[]]]],["e","div",{"class":"bg-slate-50 dark:bg-[#18181b]/40 border border-slate-200 dark:border-[#27272A]/70 rounded-2xl p-6 space-y-4"},[],[],[],[["e","h3",{"class":"text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2"},[],[],[],[["e","span",{"class":"w-6 h-6 flex items-center justify-center bg-indigo-600/20 text-indigo-600 dark:text-indigo-400 rounded-full text-xs"},[],[],[],[["t","۲"]]],["t"," استفاده از سرویس‌های Signal و دایرکتیوها "]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","serviceSnippet"]],[],[],[]]]],["e","div",{"class":"bg-slate-50 dark:bg-[#18181b]/40 border border-slate-200 dark:border-[#27272A]/70 rounded-2xl p-6 space-y-4"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5 pb-2 border-b border-slate-200 dark:border-[#27272A]/40"},[],[],[],[["e","span",{"class":"material-icons text-indigo-500 dark:text-indigo-400 text-sm"},[],[],[],[["t","tune"]]],["t"," گزینه‌های ZenithProviderConfig "]]],["e","div",{"class":"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs"},[],[],[],[["e","div",{"class":"p-4 bg-white dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl space-y-1"},[],[],[],[["e","span",{"class":"block font-bold text-indigo-600 dark:text-indigo-400 font-mono"},[],[],[],[["t","rtl / locale / theme"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400 leading-relaxed text-[11px]"},[],[],[],[["t","کنترل جهت سند، زبان و همگام‌سازی تم روشن و تاریک از طریق "],["e","code",{"class":"font-mono"},[],[],[],[["t","zenCore"]]],["t","."]]]]],["e","div",{"class":"p-4 bg-white dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl space-y-1"},[],[],[],[["e","span",{"class":"block font-bold text-indigo-600 dark:text-indigo-400 font-mono"},[],[],[],[["t","keyboard / safeArea / backHandler"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400 leading-relaxed text-[11px]"},[],[],[],[["t","فعال‌سازی خودکار مدیریت کیبورد مجازی، فضای امن نمایشگر و دکمه بازگشت اندروید."]]]]],["e","div",{"class":"p-4 bg-white dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl space-y-1"},[],[],[],[["e","span",{"class":"block font-bold text-indigo-600 dark:text-indigo-400 font-mono"},[],[],[],[["t","pwaServiceWorkerUrl / devPanel"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400 leading-relaxed text-[11px]"},[],[],[],[["t","ثبت سرویس‌ورکر واقعی ("],["e","code",{"class":"font-mono"},[],[],[],[["t","/sw.js"]]],["t",") و فعال‌سازی اختیاری پنل توسعه."]]]]]]]]]]],["e","zen-doc-notes",{"ssrNote":"provideZenith() داخل محیط سرور با ایمنی کامل از اجرای DOM خودداری کرده و تنها در مرورگر registerZenithComponents() را اجرا می‌کند.","a11yNote":"فعال‌سازی backHandler و keyboard در سطح برنامه ناوبری موبایل و تمرکز کیبورد در شیت‌ها را یکپارچه می‌سازد.","edgeNote":"ثبت تکراری provideZenith() ایمن است و تگ‌های سفارشی از قبل ثبت‌شده را بازتعریف نمی‌کند."},[],[],[],[]]]]];
ZenAngularInstallConfig.__zenStyles = [];
