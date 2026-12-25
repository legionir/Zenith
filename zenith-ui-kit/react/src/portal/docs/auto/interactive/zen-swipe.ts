// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/interactive/zen-swipe.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenSwipeDoc {
    constructor() {
        this.direction = signal('none');
        this.htmlExample = `<div zen-swipe="handleSwipe">روی این کارت سوایپ کنید</div>

<script type="module">
  import { ZenSwipe } from '@zenith/ui-elements/directives/zen-swipe';
  ZenSwipe.apply(document.body, {
    handleSwipe: ({ direction }) => console.log('Swipe direction:', direction),
  });
</script>`;
        this.apiRows = [
            { name: 'zen-swipe', kind: 'Attribute', type: 'string (method key)', defaultValue: "''", description: 'نام متد داخل context جهت دریافت { direction, originalEvent } با یکی از مقادیر left/right/up/down.' },
            { name: 'ZenSwipe.apply(root, context)', kind: 'Method', type: '(root: HTMLElement, context: Record<string, unknown>) => void', defaultValue: '-', description: 'اتصال تشخیص سوایپ به تمام المان‌های [zen-swipe] داخل root.' },
        ];
    }
}

ZenSwipeDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-swipe"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","تشخیص چهار جهت حرکت سوایپ روی دستگاه‌های لمسی"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," دایرکتیو "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","zen-swipe"]]],["t"," جابجایی بیش از ۳۰ پیکسل بین "],["e","code",{"class":"font-mono","dir":"ltr"},[],[],[],[["t","touchstart"]]],["t"," و "],["e","code",{"class":"font-mono","dir":"ltr"},[],[],[],[["t","touchend"]]],["t"," را به جهات چهارگانه تبدیل می‌کند. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","h2",{"class":"text-base font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","شبیه‌سازی جهت"]]],["e","div",{"class":"flex flex-wrap items-center gap-2"},[],[],[],[["for","dir","[\"left\", \"right\", \"up\", \"down\"]","dir",[["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg text-xs border border-slate-300 dark:border-[#27272A] hover:border-indigo-500"},[],[["click","direction.set(dir)"]],[],[["b",[" ","dir"," "]]]]],null],["e","span",{"class":"text-xs font-mono text-indigo-600 dark:text-indigo-400 ms-2","dir":"ltr"},[],[],[],[["b",["direction = ","direction()",""]]]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال کاربردی"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"شنونده touchstart با passive: true و touchend تنها در مرورگر ثبت می‌شوند.","a11yNote":"برای ژست‌های سوایپ موبایل حتماً جایگزین دکمه‌ای در دسکتاپ و دسترس‌پذیری قرار دهید.","edgeNote":"آستانه تشخیص حداقل ۳۰ پیکسل است تا کلیک یا لمس تصادفی به‌عنوان سوایپ ثبت نشود."},[],[],[],[]]]]];
ZenSwipeDoc.__zenStyles = [];
