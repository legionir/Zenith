// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/interactive/zen-scroll-spy.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenScrollSpyDoc {
    constructor() {
        this.activeSection = signal('معرفی');
        this.htmlExample = `<a zen-scroll-spy="section-about" zen-spy-class="text-indigo-500 font-semibold">
  درباره ما
</a>
<section id="section-about">...</section>

<script type="module">
  import { ZenScrollSpy } from '@zenith/ui-elements/directives/zen-scroll-spy';
  ZenScrollSpy.apply(document.body);
</script>`;
        this.apiRows = [
            { name: 'zen-scroll-spy', kind: 'Attribute', type: 'string (element ID)', defaultValue: "''", description: 'شناسه (id) بخش هدف که دیده شدن آن بررسی می‌شود.' },
            { name: 'zen-spy-class', kind: 'Attribute', type: 'string (CSS classes)', defaultValue: "'zen-spy-active'", description: 'نام کلاس یا کلاس‌های اضافه‌شده هنگام فعال بودن بخش هدف.' },
            { name: 'ZenScrollSpy.apply(root)', kind: 'Method', type: '(root: HTMLElement) => void', defaultValue: '-', description: 'راه‌اندازی ناظر برای تمام لینک‌های [zen-scroll-spy] داخل root.' },
        ];
    }
}

ZenScrollSpyDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-scroll-spy"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","ردیابی بخش فعال صفحه هنگام اسکرول و علامت‌گذاری لینک ناوبری"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," دایرکتیو "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","zen-scroll-spy"]]],["t"," بخش هدف با آیدی مشخص را از طریق "],["e","code",{"class":"font-mono","dir":"ltr"},[],[],[],[["t","IntersectionObserver"]]],["t"," پایش کرده و کلاس فعال را به لینک اضافه می‌کند. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","h2",{"class":"text-base font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","شبیه‌سازی بخش فعال"]]],["e","div",{"class":"flex flex-wrap gap-2"},[],[],[],[["for","sec","[\"معرفی\", \"ویژگی‌ها\", \"مرجع API\"]","sec",[["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg text-xs border transition-colors"},[[2,"bg-indigo-600","(activeSection() === sec)"],[2,"text-white","(activeSection() === sec)"],[2,"border-indigo-600","(activeSection() === sec)"],[2,"border-slate-300","(activeSection() !== sec)"],[2,"dark:border-[#27272A]","(activeSection() !== sec)"]],[["click","activeSection.set(sec)"]],[],[["b",[" ","sec"," "]]]]],null]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال کاربردی"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"پس از اجرای apply در مرورگر و بررسی IntersectionObserver فعال می‌شود.","a11yNote":"برای لینک فعال ناوبری در کنار کلاس ظاهری، بروزرسانی aria-current='location' توصیه می‌شود.","edgeNote":"محدوده ردیابی با rootMargin: '-50% 0px -50% 0px' تنظیم شده تا بخش مرکزی viewport فعال شناخته شود."},[],[],[],[]]]]];
ZenScrollSpyDoc.__zenStyles = [];
