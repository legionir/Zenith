// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/animations/zen-marquee.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenMarqueeDoc {
    constructor() {
        this.paused = signal(false);
        this.htmlExample = `<div zen-marquee="12s" data-zen-direction="normal">
  اطلاعیه جدید نسخه ۲.۴ منتشر شد • پشتیبانی کامل از RTL
</div>

<script type="module">
  import { ZenMarquee } from '@zenith/ui-elements/directives/zen-marquee';
  ZenMarquee.apply(document.body);
</script>`;
        this.apiRows = [
            { name: 'zen-marquee', kind: 'Attribute', type: 'CSS duration', defaultValue: "'20s'", description: 'مدت زمان یک چرخه کامل حرکت افقی (مثلاً 10s یا 20s).' },
            { name: 'data-zen-direction', kind: 'Attribute', type: "'normal' | 'reverse' | 'alternate'", defaultValue: "'normal'", description: 'جهت حرکت انیمیشن CSS.' },
            { name: 'ZenMarquee.apply(root)', kind: 'Method', type: '(root: HTMLElement) => void', defaultValue: '-', description: 'راه‌اندازی نوار متحرک روی المان‌های [zen-marquee] داخل root.' },
        ];
    }
}

ZenMarqueeDoc.__zenTemplate = [["e","div",{"class":"space-y-8","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","zen-marquee"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","حرکت پیوسته و نامحدود محتوا به‌صورت افقی"]]]]],["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," دایرکتیو "],["e","code",{"class":"font-mono text-rose-600 dark:text-rose-400","dir":"ltr"},[],[],[],[["t","zen-marquee"]]],["t"," با تزریق استایل کی‌فریم یکتا و تکرار محتوا، نوار اعلان یا خبر متحرک بدون پرش تولید می‌کند. "]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","div",{"class":"flex flex-wrap items-center justify-between gap-2"},[],[],[],[["e","h2",{"class":"text-base font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","پیش‌نمایش وضعیت"]]],["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-700 text-white"},[],[["click","paused.set((!paused()))"]],[],[["b",[" ","(paused() ? \"ادامه حرکت\" : \"توقف موقت\")"," "]]]]]],["e","div",{"class":"overflow-hidden rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181B] px-4 py-3 text-xs text-slate-700 dark:text-slate-300"},[],[],[],[["b",[" وضعیت فعلی نوار اعلان: ","(paused() ? \"متوقف شده (Paused)\" : \"در حال حرکت افقی (Running)\")"," "]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال استفاده"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"تزریق تگ <style id='zen-marquee-styles'> تنها در محیط مرورگر توسط apply انجام می‌شود.","a11yNote":"برای اعلان‌های متحرک، امکان توقف یا احترام به prefers-reduced-motion را در طراحی لحاظ کنید.","edgeNote":"محتوای درون المان به‌صورت دو نسخه پشت‌سرهم تکرار می‌شود تا حلقه بدون شکاف نمایش داده شود."},[],[],[],[]]]]];
ZenMarqueeDoc.__zenStyles = [];
