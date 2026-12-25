// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/layout/zen-divider.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenDividerDoc {
    constructor() {
        this.vertical = signal(false);
        this.htmlExample = `<div>بخش اول</div>
<zen-divider spacing="2rem"></zen-divider>
<div>بخش دوم</div>

<div style="display: flex; height: 24px;">
  <span>عنوان</span>
  <zen-divider vertical spacing="1rem"></zen-divider>
  <span>توضیح</span>
</div>`;
        this.apiRows = [
            { name: 'vertical', kind: 'Attribute', type: 'boolean attribute', defaultValue: 'false', description: 'در صورت وجود، خط جداکننده به‌صورت عمودی نمایش داده می‌شود.' },
            { name: 'spacing', kind: 'Attribute', type: 'CSS length', defaultValue: "'1rem'", description: 'فاصله حاشیه (margin) بالا/پایین یا چپ/راست اطراف جداکننده.' },
        ];
    }
}

ZenDividerDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-divider"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","خط جداکننده افقی و عمودی با کنترل فاصله"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," کامپوننت "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","<zen-divider>"]]],["t"," برای تفکیک بخش‌های محتوایی و آیتم‌های منو به‌صورت افقی یا عمودی طراحی شده است. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","div",{"class":"flex flex-wrap items-center justify-between gap-2"},[],[],[],[["e","h2",{"class":"text-base font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","پیش‌نمایش تعاملی"]]],["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg text-xs bg-indigo-600 hover:bg-indigo-700 text-white"},[],[["click","vertical.set((!vertical()))"]],[],[["b",[" جهت: ","(vertical() ? \"عمودی (vertical)\" : \"افقی (horizontal)\")"," "]]]]]],["e","div",{"class":"rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181B] p-4 flex items-center justify-center min-h-24"},[[2,"flex-col","(!vertical())"]],[],[],[["e","span",{"class":"text-xs text-slate-700 dark:text-slate-300"},[],[],[],[["t","بخش اول"]]],["e","zen-divider",{"spacing":"1rem","class":"h-6"},[[1,"vertical","(vertical() ? \"\" : null)"]],[],[],[]],["e","span",{"class":"text-xs text-slate-700 dark:text-slate-300"},[],[],[],[["t","بخش دوم"]]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال استفاده"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"کامپوننت فاقد وابستگی سنگین به DOM مرورگر بوده و در بازگشت به کلاینت سریعا سبک‌دهی می‌شود.","a11yNote":"برای جداکننده‌های معنادار، قرار دادن role='separator' و aria-orientation توصیه می‌شود.","edgeNote":"در حالت عمودی، کانتینر والد باید display: flex و ارتفاع مشخص داشته باشد تا خط عمودی دیده شود."},[],[],[],[]]]]];
ZenDividerDoc.__zenStyles = [];
