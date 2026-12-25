// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/layout/zen-scroll-area.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenScrollAreaDoc {
    constructor() {
        this.hideBar = signal(false);
        this.htmlExample = `<zen-scroll-area height="300px" hide-scrollbar>
  <div>محتوای طولانی...</div>
</zen-scroll-area>`;
        this.apiRows = [
            { name: 'height', kind: 'Attribute', type: 'CSS length', defaultValue: "'100%'", description: 'ارتفاع ناحیه قابل اسکرول.' },
            { name: 'width', kind: 'Attribute', type: 'CSS length', defaultValue: "'100%'", description: 'عرض ناحیه قابل اسکرول.' },
            { name: 'hide-scrollbar', kind: 'Attribute', type: 'boolean attribute', defaultValue: 'false', description: 'مخفی‌سازی ظاهری اسکرول‌بار بدون از کار انداختن اسکرول.' },
        ];
    }
}

ZenScrollAreaDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-scroll-area"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","ناحیه اسکرول کنترل‌شده با امکان مخفی‌سازی نوار اسکرول"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," کامپوننت "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","<zen-scroll-area>"]]],["t"," ارتفاع و عرض کانتینر اسکرول‌شونده را تنظیم کرده و در صورت نیاز نوار اسکرول را در مرورگرهای مدرن مخفی می‌کند. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","div",{"class":"flex flex-wrap items-center justify-between gap-2"},[],[],[],[["e","h2",{"class":"text-base font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","پیش‌نمایش ناحیه اسکرول"]]],["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg text-xs bg-indigo-600 hover:bg-indigo-700 text-white"},[],[["click","hideBar.set((!hideBar()))"]],[],[["b",[" نوار اسکرول: ","(hideBar() ? \"مخفی\" : \"نمایش\")"," "]]]]]],["e","zen-scroll-area",{"height":"140px","class":"block rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181B] p-3"},[[1,"hide-scrollbar","(hideBar() ? \"\" : null)"]],[],[],[["for","line","[1, 2, 3, 4, 5, 6, 7]","line",[["e","div",{"class":"py-1.5 text-xs text-slate-700 dark:text-slate-300 border-b border-slate-200/70 dark:border-[#27272A]/70 last:border-0"},[],[],[],[["b",[" ردیف محتوای شماره ","line"," داخل ناحیه اسکرول "]]]]],null]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال استفاده"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"ابعاد و استایل اسکرول با ویژگی‌های استاندارد CSS اعمال می‌شوند و برای SSR ایمن است.","a11yNote":"برای دسترس‌پذیری کیبورد در صورت نیاز به اسکرول مستقل، tabindex='0' و region label را اضافه کنید.","edgeNote":"مخفی کردن نوار اسکرول (hide-scrollbar) همچنان اسکرول ماوس، تاچ و کیبورد را فعال نگه می‌دارد."},[],[],[],[]]]]];
ZenScrollAreaDoc.__zenStyles = [];
