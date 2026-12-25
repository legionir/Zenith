// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/layout/zen-page.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenPageDoc {
    constructor() {
        this.safeArea = signal(true);
        this.htmlExample = `<zen-page padding="2rem" safe-area pull-guard title="داشبورد">
  <h1>نمای کلی</h1>
</zen-page>`;
        this.apiRows = [
            { name: 'padding', kind: 'Attribute', type: 'CSS length', defaultValue: "'1rem'", description: 'فاصله داخلی محتوای صفحه.' },
            { name: 'safe-area', kind: 'Attribute', type: 'boolean attribute', defaultValue: 'false', description: 'اعمال حاشیه امن سیستم‌عامل (ناچ موبایل و نوار وضعیت).' },
            { name: 'pull-guard', kind: 'Attribute', type: 'boolean attribute', defaultValue: 'false', description: 'جلوگیری از کشیده شدن ناخواسته صفحه به پایین (Pull-to-Refresh).' },
            { name: 'zen-orientation', kind: 'Attribute', type: "'portrait' | 'landscape'", defaultValue: 'undefined', description: 'درخواست قفل جهت نمایشگر در مرورگرهای پشتیبانی‌کننده.' },
            { name: 'layout / title', kind: 'Attribute', type: 'string', defaultValue: "''", description: 'تنظیم چیدمان صفحه و عنوان هدر داخلی در صورت استفاده از layout.' },
            { name: 'navbarActions', kind: 'Property', type: 'ZenPageNavbarAction[]', defaultValue: '[]', description: 'تنظیم دکمه‌های عملیات نوار بالای صفحه.' },
        ];
    }
}

ZenPageDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-page"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","کانتینر صفحه با پشتیبانی از Safe Area، قفل جهت و محافظت از Pull-to-Refresh"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," کامپوننت "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","<zen-page>"]]],["t"," چارچوب استاندارد هر صفحه در روتینگ بوده و امکاناتی مانند فاصله داخلی، نوار عنوان و کنترل رفتار موبایل را ارائه می‌دهد. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","div",{"class":"flex flex-wrap items-center justify-between gap-2"},[],[],[],[["e","h2",{"class":"text-base font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","پیش‌نمایش کانتینر صفحه"]]],["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg text-xs bg-indigo-600 hover:bg-indigo-700 text-white"},[],[["click","safeArea.set((!safeArea()))"]],[],[["b",[" Safe Area: ","(safeArea() ? \"فعال\" : \"غیرفعال\")"," "]]]]]],["e","zen-page",{"padding":"1.25rem","class":"block rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181B]"},[[1,"safe-area","(safeArea() ? \"\" : null)"]],[],[],[["e","p",{"class":"text-xs text-slate-700 dark:text-slate-300"},[],[],[],[["b",["محتوای داخل کامپوننت zen-page با حاشیه امن ","(safeArea() ? \"فعال\" : \"عادی\")","."]]]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال استفاده"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"در SSR قفل جهت (Screen Orientation) یا fullscreen اجرا نمی‌شوند و تمام APIهای مرورگر با گارد ایمن محافظت شده‌اند.","a11yNote":"برای عنوان اصلی صفحه داخل محتوا یک تگ <h1> یکتا قرار دهید.","edgeNote":"ویژگی safe-area به‌طور خودکار از env(safe-area-inset-*) در نمایشگرهای ناچ‌دار موبایل بهره می‌برد."},[],[],[],[]]]]];
ZenPageDoc.__zenStyles = [];
