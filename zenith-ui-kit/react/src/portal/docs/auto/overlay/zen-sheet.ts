// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/overlay/zen-sheet.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenSheetDoc {
    constructor() {
        this.codeExample = `
<!-- تعریف یک Bottom Sheet همراه با نقاط ایستگاهی و دستگیره درگ -->
<zen-sheet id="filter-sheet" snap-points='["40%","85%","100%"]' handle>
  <div class="p-6 text-right">
    <h3 class="text-lg font-bold mb-4">فیلترهای کالا</h3>

    <div class="space-y-4">
      <!-- محتوای سفارشی درون کشو -->
      <p class="text-sm text-slate-300">محدوده تعیین فیلترها در این بخش قرار می‌گیرد.</p>
    </div>

    <!-- دکمه‌ها برای مدیریت بستن به کمک صفت zen-action -->
    <div class="flex gap-2 mt-6">
      <zen-button class="flex-1" variant="ghost" zen-action="modal-close">لغو</zen-button>
      <zen-button class="flex-1" variant="primary" zen-action="modal-close">تایید</zen-button>
    </div>
  </div>
</zen-sheet>

<script>
const sheet = document.getElementById('filter-sheet');

// متد باز کردن
sheet.show();

// متد بستن
sheet.close();
</script>
`;
    }
    openSheet() {
        const sheet = document.getElementById('demo-doc-sheet');
        if (sheet) {
            sheet.show();
        }
    }
}

ZenSheetDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2"},[],[],[],[["t","کشوی سقفی و افقی (Bottom Sheet)"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","یک منوی کشویی مدرن با قابلیت تنظیم ارتفاع چندمرحله‌ای (Snap points)، دستگیره کشش و جابجایی پاسخگو"]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-200 mb-2 text-right"},[],[],[],[["t","پیش‌نمایش تعاملی کشو"]]],["e","p",{"class":"text-xs text-slate-500 mb-4 text-right"},[],[],[],[["t","هم زمان با دکمه زیر، کشوی پایین صفحه ظاهر خواهد شد. می‌توانید دستگیره کشو را بکشید یا دابل کلیک کنید تا اندازه آن بین نقاط ایستگاه (Snap Points) تغییر کند."]]],["e","div",{"class":"flex flex-wrap gap-2"},[],[],[],[["e","button",{"class":"px-4 py-2 text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all shadow-md shadow-indigo-500/10"},[],[["click","openSheet()"]],[],[["t"," باز کردن Bottom Sheet (۴۰٪، ۸۰٪، ۱۰۰٪) "]]]]]]],["e","zen-sheet",{"id":"demo-doc-sheet","snap-points":"[\"35%\",\"75%\",\"100%\"]","handle":""},[],[],[],[["e","div",{"class":"p-6"},[],[],[],[["e","div",{"class":"flex items-center justify-between mb-4 pb-2 border-b border-slate-100 dark:border-[#27272A]"},[],[],[],[["e","h3",{"class":"text-base font-bold text-slate-800 dark:text-slate-100"},[],[],[],[["t","فیلترهای پیشرفته جستجو"]]],["e","span",{"class":"text-xs text-slate-400 font-sans"},[],[],[],[["t","تعداد نتایج: ۱۴۲ کالا"]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","div",null,[],[],[],[["e","label",{"class":"block text-xs font-semibold text-slate-400 mb-1.5","for":"category-select"},[],[],[],[["t","انتخاب دسته‌بندی اصلی"]]],["e","select",{"id":"category-select","class":"w-full px-3 py-2 text-sm bg-slate-50 dark:bg-[#18181B] border border-slate-200 dark:border-[#27272A] rounded-xl text-slate-800 dark:text-slate-200 focus:border-indigo-500 outline-none"},[],[],[],[["e","option",null,[],[],[],[["t","کالاهای دیجیتال و الکترونیک"]]],["e","option",null,[],[],[],[["t","مد و پوشاک اسپورت"]]],["e","option",null,[],[],[],[["t","لوازم آشپزخانه و دکوراسیون"]]]]]]],["e","div",null,[],[],[],[["e","label",{"class":"block text-xs font-semibold text-slate-400 mb-1.5","for":"max-price-input"},[],[],[],[["t","بازه قیمت مورد نظر (تومان)"]]],["e","div",{"class":"grid grid-cols-2 gap-2 font-sans","dir":"ltr"},[],[],[],[["e","input",{"id":"max-price-input","type":"text","placeholder":"حداکثر","class":"w-full px-3 py-1.5 text-sm bg-slate-50 dark:bg-[#18181B] border border-slate-250 dark:border-[#27272A] rounded-lg text-slate-800 dark:text-slate-200 outline-none"},[],[],[],[]],["e","input",{"aria-label":"حداقل قیمت","type":"text","placeholder":"حداقل","class":"w-full px-3 py-1.5 text-sm bg-slate-50 dark:bg-[#18181B] border border-slate-250 dark:border-[#27272A] rounded-lg text-slate-800 dark:text-slate-200 outline-none"},[],[],[],[]]]]]]]],["e","div",{"class":"flex gap-2.5 mt-6 w-full"},[],[],[],[["e","button",{"class":"flex-1 py-2 text-sm font-semibold rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#27272A] dark:hover:bg-[#3F3F46] text-slate-700 dark:text-slate-200 transition-colors","zen-action":"modal-close"},[],[],[],[["t"," انصراف "]]],["e","button",{"class":"flex-1 py-2 text-sm font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition-colors shadow-sm","zen-action":"modal-close"},[],[],[],[["t"," اعمال فیلتر و خروج "]]]]]]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-8 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","کد نمونه"]]],["e","zen-code-block",{"language":"html"},[[0,"code","codeExample"]],[],[],[]]]]]]];
ZenSheetDoc.__zenStyles = [];
