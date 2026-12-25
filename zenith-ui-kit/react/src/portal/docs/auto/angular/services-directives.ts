// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/angular/services-directives.ts by react/scripts/generate-docs.mjs — do not edit.
import { inject } from "@portal-docs/runtime";
import { ZenKeyboardService, ZenNotificationService, ZenThemeService, } from "@portal-docs/ng-services";
export class ZenAngularServicesDirectivesDoc {
    constructor() {
        this.theme = inject(ZenThemeService);
        this.keyboard = inject(ZenKeyboardService);
        this.notifications = inject(ZenNotificationService);
        this.apiRows = [
            { name: 'ZenThemeService', kind: 'API', type: 'Injectable', defaultValue: 'dark/light', description: 'مدیریت تم با سیگنال‌های theme()، isDark() و متد toggleTheme()' },
            { name: 'ZenKeyboardService', kind: 'API', type: 'Injectable', defaultValue: '0px', description: 'رصد زنده ارتفاع کیبورد مجازی و وضعیت باز/بسته' },
            { name: 'ZenNotificationService / ZenModalService', kind: 'API', type: 'Injectable', defaultValue: '—', description: 'نمایش Toast/Notification و دیالوگ‌های تایید غیرهمزمان' },
            { name: 'ZenValueAccessorDirective', kind: 'API', type: 'ControlValueAccessor', defaultValue: '—', description: 'پل استاندارد Reactive Forms برای تمامی کامپوننت‌های ورودی <zen-*>' },
            { name: 'ZenPullGuardDirective / ZenSafeAreaDirective', kind: 'API', type: 'Directive', defaultValue: '—', description: 'کنترل Pull-to-Refresh و فاصله امن موبایل روی المان میزبان' },
        ];
        this.snippet = `import {
  ZenThemeService,
  ZenKeyboardService,
  ZenModalService,
  ZenNotificationService,
  ZenPullGuardDirective,
  ZenSafeAreaDirective,
  ZenValueAccessorDirective
} from '@zenith/angular';`;
    }
    notify() {
        this.notifications.success('سرویس ZenNotificationService با موفقیت فراخوانی شد.');
    }
}
export default ZenAngularServicesDirectivesDoc;

ZenAngularServicesDirectivesDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl","zenPullGuard":"","zenSafeArea":"horizontal"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","سرویس‌ها و دایرکتیوهای Angular 21"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","سرویس‌های تزریق‌پذیر مبتنی بر Signal و دایرکتیوهای مستقل از جمله ControlValueAccessor برای فرم‌های واکنشی."]]]]],["e","div",{"class":"grid grid-cols-1 md:grid-cols-2 gap-4"},[],[],[],[["e","div",{"class":"p-4 rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181b]/40 space-y-2"},[],[],[],[["e","div",{"class":"font-bold text-sm text-slate-900 dark:text-slate-100"},[],[],[],[["t","ZenThemeService"]]],["e","p",{"class":"text-xs text-slate-600 dark:text-slate-400"},[],[],[],[["t","تم فعلی: "],["e","span",{"class":"font-mono"},[],[],[],[["b",["","theme.theme()",""]]]]]],["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-medium cursor-pointer"},[],[["click","theme.toggleTheme()"]],[],[["t"," تغییر تم "]]]]],["e","div",{"class":"p-4 rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181b]/40 space-y-2"},[],[],[],[["e","div",{"class":"font-bold text-sm text-slate-900 dark:text-slate-100"},[],[],[],[["t","ZenNotificationService"]]],["e","p",{"class":"text-xs text-slate-600 dark:text-slate-400"},[],[],[],[["t","ارتفاع کیبورد: "],["e","span",{"class":"font-mono"},[],[],[],[["b",["","keyboard.height()","px"]]]]]],["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-medium cursor-pointer"},[],[["click","notify()"]],[],[["t"," نمایش اعلان "]]]]]]],["e","zen-doc-api-table",{"title":"سرویس‌ها و دایرکتیوهای رسمی Angular"},[[0,"rows","apiRows"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","snippet"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"تمامی سرویس‌های Angular از Signal بهره می‌برند و در سرور هنگام تزریق خطای window ایجاد نمی‌کنند.","a11yNote":"دایرکتیو ZenValueAccessorDirective کنترل‌های بومی <zen-*> را مستقیماً به Reactive Forms و برچسب‌های خطا متصل می‌کند.","edgeNote":"دایرکتیوهای ZenPullGuardDirective و ZenSafeAreaDirective هنگام تخریب کامپوننت به صورت خودکار پاکسازی می‌شوند."},[],[],[],[]]]]];
ZenAngularServicesDirectivesDoc.__zenStyles = [];
