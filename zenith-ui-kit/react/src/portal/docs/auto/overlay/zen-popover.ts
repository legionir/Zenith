// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/overlay/zen-popover.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenPopoverDoc {
    constructor() {
        this.popoverExample = `
<!-- دکمه مرجع با شناسه دلخواه -->
<button id="more-options" class="p-2 border rounded hover:bg-slate-105">
  <span class="material-icons">dots-vertical</span>
</button>

<!-- منوی شناور که به شناسه بالا متصل است -->
<zen-popover target="more-options" position="bottom-end" width="180px">
  <div class="py-1">
    <button class="w-full text-right px-4 py-2 text-xs hover:bg-indigo-600 hover:text-white">
      ویرایش
    </button>
    <button class="w-full text-right px-4 py-2 text-xs hover:bg-indigo-600 hover:text-white">
      کپی پیوند
    </button>
    <hr class="border-gray-200 dark:border-gray-800 my-1"/>
    <button class="w-full text-right px-4 py-2 text-xs text-red-500 hover:bg-red-600 hover:text-white">
      حذف پرونده
    </button>
  </div>
</zen-popover>
`;
    }
}

ZenPopoverDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2"},[],[],[],[["t","منوی دکمه‌ای شناور (Popover)"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","یک منوی پیشرفته شناور که به صورت کاملاً خودکار موقعیت دکمه‌ی مرجع را تشخیص داده و نسبت به آن تراز می‌شود."]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-200 mb-4 text-right"},[],[],[],[["t","پیش‌نمایش تعاملی پاپ‌اور"]]],["e","p",{"class":"text-xs text-slate-500 mb-4 text-right"},[],[],[],[["t","با زدن بر روی دکمه سه‌نقطه زیر، پاپ‌اور متصل شده به آن بلافاصله در مکان تراز شده باز خواهد شد."]]],["e","div",{"class":"flex items-center justify-center py-6"},[],[],[],[["e","button",{"id":"more-options-btn","type":"button","aria-label":"گزینه‌های بیشتر","class":"w-10 h-10 rounded-full hover:bg-slate-100 dark:hover:bg-[#27272A] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-[#27272A] flex items-center justify-center transition-colors"},[],[],[],[["e","span",{"class":"material-icons text-xl"},[],[],[],[["t","more_vert"]]]]],["e","zen-popover",{"target":"more-options-btn","position":"bottom-end","width":"180px"},[],[],[],[["e","div",{"class":"py-1 flex flex-col"},[],[],[],[["e","button",{"type":"button","class":"w-full text-right px-4 py-2 text-xs text-slate-300 hover:bg-indigo-600 hover:text-white transition-colors flex items-center gap-2"},[],[],[],[["e","span",{"class":"material-icons text-sm"},[],[],[],[["t","edit"]]],["e","span",null,[],[],[],[["t","ویرایش پرونده"]]]]],["e","button",{"type":"button","class":"w-full text-right px-4 py-2 text-xs text-slate-300 hover:bg-indigo-600 hover:text-white transition-colors flex items-center gap-2"},[],[],[],[["e","span",{"class":"material-icons text-sm"},[],[],[],[["t","content_copy"]]],["e","span",null,[],[],[],[["t","کپی مشخصات"]]]]],["e","hr",{"class":"border-[#27272A] my-1"},[],[],[],[]],["e","button",{"type":"button","class":"w-full text-right px-4 py-2 text-xs text-rose-400 hover:bg-rose-600 hover:text-white transition-colors flex items-center gap-2"},[],[],[],[["e","span",{"class":"material-icons text-sm"},[],[],[],[["t","delete"]]],["e","span",null,[],[],[],[["t","حذف دائمی"]]]]]]]]]]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-8 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","کد نمونه منوی پاپ‌اور"]]],["e","zen-code-block",{"language":"html"},[[0,"code","popoverExample"]],[],[],[]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 mt-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-250 mb-3 text-right"},[],[],[],[["t","ویژگی‌ها و صفت‌ها (Attributes)"]]],["e","div",{"class":"overflow-x-auto text-sm","dir":"rtl"},[],[],[],[["e","table",{"class":"w-full text-right border-collapse"},[],[],[],[["e","thead",null,[],[],[],[["e","tr",{"class":"border-b border-slate-200 dark:border-[#27272A] text-slate-400 text-xs"},[],[],[],[["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","صفت"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","توضیحات"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","مقدار پیش‌فرض"]]]]]]],["e","tbody",{"class":"divide-y divide-slate-200 dark:divide-[#27272A] text-slate-300"},[],[],[],[["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","target"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","شناسه‌ی یکتای آیدی (ID) دکمه یا المان مرجع برای ردیابی و هم‌ترازی."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","\"\""]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","position"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","جهت هم‌ترازی: bottom, bottom-start, bottom-end, top, top-start, top-end, left, right"]]],["e","td",{"class":"py-2.5 text-xs text-indigo-400 font-mono"},[],[],[],[["t","bottom-end"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","width"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","عرض بخش منوی شناور ظاهر شده (مانند 180px یا 220px)."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","180px"]]]]]]]]]]]]],["e","zen-doc-notes",{"ssrNote":"اتصال به المان هدف (target) و محاسبه مختصات نمایش در مرورگر انجام و شنونده‌های document هنگام حذف پاک می‌شوند.","a11yNote":"بستن پاپ‌اور با کلید Escape، کلیک بیرون و ثبت در پشته ZenBackHandler به‌صورت خودکار پشتیبانی می‌شود.","edgeNote":"هنگام نزدیک بودن دکمه مرجع به لبه‌های viewport، جایگذاری منو نسبت به فضای موجود تنظیم می‌گردد."},[],[],[],[]]]]];
ZenPopoverDoc.__zenStyles = [];
