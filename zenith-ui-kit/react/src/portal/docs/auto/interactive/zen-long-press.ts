// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/interactive/zen-long-press.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenLongPressDoc {
    constructor() {
        this.triggerCount = signal(0);
        this.htmlExample = `<div zen-long-press="showMenu" data-zen-delay="800">
  برای باز شدن منو نگه دارید
</div>

<script type="module">
  import { ZenLongPress } from '@zenith/ui-elements/directives/zen-long-press';
  const cleanup = ZenLongPress.apply(document.body, {
    showMenu: () => console.log('Long press detected!'),
  });
</script>`;
        this.apiRows = [
            { name: 'zen-long-press', kind: 'Attribute', type: 'string (method key)', defaultValue: "''", description: 'نام متد داخل context که پس از پایان تاخیر با رویداد اصلی فراخوانی می‌شود.' },
            { name: 'data-zen-delay', kind: 'Attribute', type: 'string (ms)', defaultValue: "'500'", description: 'مدت زمان نگه داشتن مورد نیاز بر حسب میلی‌ثانیه.' },
            { name: 'ZenLongPress.apply(root, context)', kind: 'Method', type: '(root: HTMLElement, context: Record<string, unknown>) => () => void', defaultValue: '-', description: 'اتصال دایرکتیو و بازگرداندن تابع cleanup برای حذف شنونده‌ها و تایمرها.' },
        ];
    }
}

ZenLongPressDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-long-press"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","تشخیص نگه داشتن طولانی کلیک یا لمس با پاک‌سازی کامل"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," دایرکتیو "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","zen-long-press"]]],["t"," با پایش رویدادهای ماوس و تاچ، در صورت نگه داشتن بیش از مدت "],["e","code",{"class":"font-mono","dir":"ltr"},[],[],[],[["t","data-zen-delay"]]],["t"," متد هدف را صدا می‌زند و تابع cleanup برمی‌گرداند. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","h2",{"class":"text-base font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","پیش‌نمایش وضعیت"]]],["e","div",{"class":"flex flex-wrap items-center gap-3"},[],[],[],[["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-700 text-white"},[],[["click","triggerCount.set((triggerCount() + 1))"]],[],[["t"," شبیه‌سازی فراخوانی Long Press "]]],["e","span",{"class":"text-xs font-mono text-slate-700 dark:text-slate-300","dir":"ltr"},[],[],[],[["b",["triggered: ","triggerCount()",""]]]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال کاربردی"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"شنونده‌های لمس و ماوس تنها در مرورگر متصل می‌شوند و با فراخوانی تابع بازگشتی () => void قابل پاک‌سازی هستند.","a11yNote":"از آنجا که long press روی کیبورد معادل مستقیمی ندارد، برای کاربران کیبورد کلید میانبر یا دکمه صریح نیز قرار دهید.","edgeNote":"با رها شدن ماوس یا خروج نشانگر (mouseleave/touchend) تایمر فورا clearTimeout می‌شود."},[],[],[],[]]]]];
ZenLongPressDoc.__zenStyles = [];
