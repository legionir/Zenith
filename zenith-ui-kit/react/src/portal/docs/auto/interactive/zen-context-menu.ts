// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/interactive/zen-context-menu.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenContextMenuDoc {
    constructor() {
        this.lastCoords = signal('هنوز راست‌کلیک انجام نشده است');
        this.htmlExample = `<div zen-context-menu="openMenu">راست‌کلیک کنید</div>

<script type="module">
  import { ZenContextMenu } from '@zenith/ui-elements/directives/zen-context-menu';
  const ctx = {
    openMenu: ({ x, y }) => console.log('Right-clicked at:', x, y),
  };
  ZenContextMenu.apply(document.body, ctx);
</script>`;
        this.apiRows = [
            { name: 'zen-context-menu', kind: 'Attribute', type: 'string (method key)', defaultValue: "''", description: 'نام متد درون آبجکت context که هنگام contextmenu فراخوانی می‌شود.' },
            { name: 'ZenContextMenu.apply(root, context)', kind: 'Method', type: '(root: HTMLElement, context: Record<string, unknown>) => void', defaultValue: '-', description: 'اتصال رویداد contextmenu و ارسال { originalEvent, x, y } به متد هدف.' },
        ];
    }
    onContextMenu(event) {
        event.preventDefault();
        this.lastCoords.set(`x=${event.clientX}, y=${event.clientY}`);
    }
}

ZenContextMenuDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-context-menu"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","مدیریت کلیک‌راست سفارشی و دریافت مختصات مکان‌نما"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," دایرکتیو "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","zen-context-menu"]]],["t"," از منوی پیش‌فرض مرورگر جلوگیری کرده و مختصات "],["e","code",{"class":"font-mono","dir":"ltr"},[],[],[],[["t","(x, y)"]]],["t"," را به متد مشخص‌شده ارسال می‌کند. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","h2",{"class":"text-base font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","ناحیه تست تعاملی"]]],["e","div",{"class":"rounded-xl border border-dashed border-slate-300 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181B] p-6 text-center text-sm text-slate-700 dark:text-slate-300 select-none"},[],[["contextmenu","onContextMenu($event)"]],[],[["t"," روی این کادر راست‌کلیک کنید "],["e","div",{"class":"mt-2 font-mono text-xs text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["b",["","lastCoords()",""]]]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال کاربردی"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"شنونده contextmenu تنها در سمت مرورگر و پس از فراخوانی apply ثبت می‌شود.","a11yNote":"برای دسترسی‌پذیری کیبورد (کلید Shift+F10 یا Menu)، باز شدن منو را با کیبورد نیز پشتیبانی کنید.","edgeNote":"در صورت باز شدن در نزدیکی لبه‌های صفحه یا موبایل، مختصات منو را نسبت به عرض و ارتفاع viewport محدود کنید."},[],[],[],[]]]]];
ZenContextMenuDoc.__zenStyles = [];
