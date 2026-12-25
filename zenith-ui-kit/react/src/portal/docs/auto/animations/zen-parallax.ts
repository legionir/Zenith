// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/animations/zen-parallax.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenParallaxDoc {
    constructor() {
        this.speed = signal(0.4);
        this.htmlExample = `<div zen-parallax="0.5" class="hero-layer">محتوای پس‌زمینه</div>

<script type="module">
  import { ZenParallax } from '@zenith/ui-elements/directives/zen-parallax';
  ZenParallax.apply(document.body);
</script>`;
        this.apiRows = [
            { name: 'zen-parallax', kind: 'Attribute', type: 'number (string)', defaultValue: "'0.5'", description: 'ضریب نسبت سرعت جابجایی عمودی المان به اسکرول صفحه.' },
            { name: 'ZenParallax.apply(root)', kind: 'Method', type: '(root: HTMLElement) => void', defaultValue: '-', description: 'ثبت شنونده اسکرول بهینه‌شده برای المان‌های [zen-parallax] درون root.' },
        ];
    }
    onSpeedInput(event) {
        const input = event.target;
        if (input) {
            this.speed.set(parseFloat(input.value) || 0.5);
        }
    }
}

ZenParallaxDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-parallax"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","ایجاد افکت اختلاف منظر (Parallax) بر اساس اسکرول صفحه"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," دایرکتیو "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","zen-parallax"]]],["t"," با محاسبه ضریب سرعت نسبت به "],["e","code",{"class":"font-mono","dir":"ltr"},[],[],[],[["t","window.scrollY"]]],["t"," عمق بصری لایه‌ای ایجاد می‌کند. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","div",{"class":"flex flex-wrap items-center justify-between gap-2"},[],[],[],[["e","h2",{"class":"text-base font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","تست ضریب جابجایی"]]],["e","span",{"class":"text-xs font-mono text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["b",["speed = ","speed()",""]]]]]],["e","input",{"type":"range","min":"0.1","max":"1","step":"0.1","aria-label":"ضریب سرعت پارالاکس","class":"w-full accent-indigo-600"},[[0,"value","speed()"]],[["input","onSpeedInput($event)"]],[],[]],["e","div",{"class":"h-24 overflow-hidden rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181B] flex items-center justify-center"},[],[],[],[["e","div",{"class":"px-4 py-2 rounded-lg bg-indigo-600 text-white text-xs font-medium transition-transform"},[[3,"transform","((\"translateY(\" + (((-speed()) * 18))) + \"px)\")"]],[],[],[["b",[" لایه پارالاکس (جابجایی ","(((-speed()) * 18)).toFixed(1)","px) "]]]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال استفاده"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"شنونده scroll با گزینه passive: true تنها پس از فراخوانی apply در سمت مرورگر ثبت می‌شود.","a11yNote":"برای جلوگیری از سرگیجه کاربران دارای اختلال حرکتی، ضریب پارالاکس را ملایم (بین 0.1 تا 0.5) انتخاب کنید.","edgeNote":"از ویژگی GPU-friendly یعنی transform: translateY استفاده می‌شود تا Layout Thrashing رخ ندهد."},[],[],[],[]]]]];
ZenParallaxDoc.__zenStyles = [];
