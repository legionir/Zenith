// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/animations/zen-highlight.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenHighlightDoc {
    constructor() {
        this.keyword = signal('زنیث');
        this.text = 'زنیث';
        this.htmlExample = `<div zen-highlight="زنیث" data-zen-color="#fbbf24">فریمورک زنیث بسیار زیباست</div>

<script type="module">
  import { ZenHighlight } from '@zenith/ui-elements/directives/zen-highlight';
  ZenHighlight.apply(document.body);
</script>`;
        this.apiRows = [
            { name: 'zen-highlight', kind: 'Attribute', type: 'string', defaultValue: "''", description: 'کلمه یا عبارت کلیدی برای برجسته‌سازی در گره‌های متنی.' },
            { name: 'data-zen-color', kind: 'Attribute', type: 'CSS color', defaultValue: "'#fbbf24'", description: 'رنگ پس‌زمینه تگ <mark> (پس از اعتبارسنجی فرمت رنگ).' },
            { name: 'ZenHighlight.apply(root)', kind: 'Method', type: '(root: HTMLElement) => void', defaultValue: '-', description: 'جستجو و برجسته‌سازی ایمن کلمات درون المان‌های [zen-highlight].' },
        ];
    }
    onKeywordInput(event) {
        const target = event.target;
        this.keyword.set(target?.value ?? '');
    }
}

ZenHighlightDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-highlight"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","برجسته‌سازی ایمن کلمات کلیدی در متن بدون ریسک XSS"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," دایرکتیو "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","zen-highlight"]]],["t"," با پیمایش "],["e","code",{"class":"font-mono","dir":"ltr"},[],[],[],[["t","TreeWalker"]]],["t"," روی گره‌های متنی، کلیدواژه‌ها را داخل تگ ایمن "],["e","code",{"class":"font-mono","dir":"ltr"},[],[],[],[["t","<mark>"]]],["t"," قرار می‌دهد. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","div",{"class":"flex flex-wrap items-center gap-3"},[],[],[],[["e","label",{"for":"highlight-kw","class":"text-xs font-medium text-slate-700 dark:text-slate-300"},[],[],[],[["t","کلیدواژه:"]]],["e","input",{"id":"highlight-kw","type":"text","class":"px-3 py-1.5 rounded-lg border border-slate-300 dark:border-[#27272A] bg-white dark:bg-[#18181B] text-slate-900 dark:text-slate-100 text-xs"},[[0,"value","keyword()"]],[["input","onKeywordInput($event)"]],[],[]]]],["e","p",{"class":"text-sm text-slate-700 dark:text-slate-300 leading-relaxed rounded-xl bg-slate-50 dark:bg-[#18181B] p-4 border border-slate-200 dark:border-[#27272A]"},[],[],[],[["t"," فریمورک "],["if",[["(keyword().trim() && text.includes(keyword().trim()))",null,[["e","mark",{"class":"bg-amber-300 text-slate-950 rounded px-1"},[],[],[],[["b",["","keyword().trim()",""]]]]]]]],["t"," برای ساخت رابط‌های کاربری سریع و امن طراحی شده است. "]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال استفاده"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"در متد apply شرط typeof document === 'undefined' بررسی می‌شود و در SSR خطایی ایجاد نمی‌کند.","a11yNote":"از تگ استاندارد HTML <mark> همراه با کنتراست بالای متن تیره (#09090b) استفاده می‌شود.","edgeNote":"رنگ ورودی توسط RegExp اعتبارسنجی می‌شود و از تزریق innerHTML جلوگیری می‌گردد."},[],[],[],[]]]]];
ZenHighlightDoc.__zenStyles = [];
