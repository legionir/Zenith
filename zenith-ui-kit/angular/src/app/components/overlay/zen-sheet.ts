import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ZenCodeBlock } from '../shared/zen-code-block';

@Component({
  selector: 'app-zen-sheet-doc',
  standalone: true,
  imports: [ZenCodeBlock],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <div class="space-y-6 text-right" dir="rtl">
      <div class="border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8">
        <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2">کشوی سقفی و افقی (Bottom Sheet)</h1>
        <p class="text-slate-600 dark:text-slate-400">یک منوی کشویی مدرن با قابلیت تنظیم ارتفاع چندمرحله‌ای (Snap points)، دستگیره کشش و جابجایی پاسخگو</p>
      </div>

      <!-- Live interactive Preview -->
      <div class="bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6">
        <h3 class="text-base font-semibold text-slate-800 dark:text-slate-200 mb-2 text-right">پیش‌نمایش تعاملی کشو</h3>
        <p class="text-xs text-slate-500 mb-4 text-right">هم زمان با دکمه زیر، کشوی پایین صفحه ظاهر خواهد شد. می‌توانید دستگیره کشو را بکشید یا دابل کلیک کنید تا اندازه آن بین نقاط ایستگاه (Snap Points) تغییر کند.</p>
        
        <div class="flex flex-wrap gap-2">
          <button (click)="openSheet()" class="px-4 py-2 text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all shadow-md shadow-indigo-500/10">
            باز کردن Bottom Sheet (۴۰٪، ۸۰٪، ۱۰۰٪)
          </button>
        </div>
      </div>

      <!-- Standard ZenSheet element -->
      <zen-sheet id="demo-doc-sheet" snap-points='["35%","75%","100%"]' handle>
        <div class="p-6">
          <div class="flex items-center justify-between mb-4 pb-2 border-b border-slate-100 dark:border-[#27272A]">
            <h3 class="text-base font-bold text-slate-800 dark:text-slate-100">فیلترهای پیشرفته جستجو</h3>
            <span class="text-xs text-slate-600 dark:text-slate-400 font-sans">تعداد نتایج: ۱۴۲ کالا</span>
          </div>

          <div class="space-y-4">
            <div>
              <label class="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5" for="category-select">انتخاب دسته‌بندی اصلی</label>
              <select id="category-select" class="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-[#18181B] border border-slate-200 dark:border-[#27272A] rounded-xl text-slate-800 dark:text-slate-200 focus:border-indigo-500 outline-none">
                <option>کالاهای دیجیتال و الکترونیک</option>
                <option>مد و پوشاک اسپورت</option>
                <option>لوازم آشپزخانه و دکوراسیون</option>
              </select>
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5" for="max-price-input">بازه قیمت مورد نظر (تومان)</label>
              <div class="grid grid-cols-2 gap-2 font-sans" dir="ltr">
                <input id="max-price-input" type="text" placeholder="حداکثر" class="w-full px-3 py-1.5 text-sm bg-slate-50 dark:bg-[#18181B] border border-slate-300 dark:border-[#27272A] rounded-lg text-slate-800 dark:text-slate-200 outline-none" />
                <input aria-label="حداقل قیمت" type="text" placeholder="حداقل" class="w-full px-3 py-1.5 text-sm bg-slate-50 dark:bg-[#18181B] border border-slate-300 dark:border-[#27272A] rounded-lg text-slate-800 dark:text-slate-200 outline-none" />
              </div>
            </div>
          </div>

          <div class="flex gap-2.5 mt-6 w-full">
            <button class="flex-1 py-2 text-sm font-semibold rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#27272A] dark:hover:bg-[#3F3F46] text-slate-700 dark:text-slate-200 transition-colors" zen-action="modal-close">
              انصراف
            </button>
            <button class="flex-1 py-2 text-sm font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition-colors shadow-sm" zen-action="modal-close">
              اعمال فیلتر و خروج
            </button>
          </div>
        </div>
      </zen-sheet>

      <!-- Code Documentation -->
      <div class="prose dark:prose-invert prose-slate max-w-none mt-8 text-left">
        <h3 class="text-lg font-semibold text-slate-800 dark:text-slate-200 text-right mb-2 font-sans">کد نمونه</h3>
        <zen-code-block [snippets]="codeSnippets" />
      </div>
    </div>
  `
})
export class ZenSheetDoc {

  openSheet() {
    const sheet = document.getElementById('demo-doc-sheet') as unknown as { show: () => void };
    if (sheet) {
      sheet.show();
    }
  }

  readonly codeSnippets = {
    angular: {
      language: 'html',
      code: `<!-- تعریف یک Bottom Sheet همراه با نقاط ایستگاهی و دستگیره درگ -->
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

<script type="module">
  const sheet = document.getElementById('filter-sheet');

  // متد باز کردن
  sheet.show();

  // متد بستن
  sheet.close();
</script>`,
    },
    react: {
      language: 'tsx',
      code: `import { useRef } from 'react';
import { ZenButton, ZenSheet } from '@zenith/ui-react';

type SheetElement = HTMLElement & { show(): void; close(): void };

export function FilterSheetExample() {
  const sheetRef = useRef<SheetElement>(null);

  return (
    <>
      <ZenButton variant="primary" onClick={() => sheetRef.current?.show()}>
        فیلترها
      </ZenButton>
      <ZenSheet ref={sheetRef} id="filter-sheet" snapPoints={['40%', '85%', '100%']} handle>
        <div className="p-6 text-right">
          <h3 className="text-lg font-bold mb-4">فیلترهای کالا</h3>

          <div className="space-y-4">
            {/* محتوای سفارشی درون کشو */}
            <p className="text-sm text-slate-300">محدوده تعیین فیلترها در این بخش قرار می‌گیرد.</p>
          </div>

          {/* دکمه‌ها برای مدیریت بستن به کمک صفت zen-action */}
          <div className="flex gap-2 mt-6">
            <ZenButton className="flex-1" variant="ghost" zen-action="modal-close">
              لغو
            </ZenButton>
            <ZenButton className="flex-1" variant="primary" zen-action="modal-close">
              تایید
            </ZenButton>
          </div>
        </div>
      </ZenSheet>
    </>
  );
}`,
    },
    vue: {
      language: 'vue',
      code: `<script setup lang="ts">
import { ref } from 'vue';

type SheetElement = HTMLElement & { show(): void; close(): void };
const sheet = ref<SheetElement | null>(null);
</script>

<template>
  <zen-button variant="primary" @click="sheet?.show()">فیلترها</zen-button>
  <!-- تعریف یک Bottom Sheet همراه با نقاط ایستگاهی و دستگیره درگ -->
  <zen-sheet ref="sheet" id="filter-sheet" :snap-points="['40%', '85%', '100%']" handle>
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
</template>`,
    },
    vanilla: {
      language: 'html',
      code: `<!-- تعریف یک Bottom Sheet همراه با نقاط ایستگاهی و دستگیره درگ -->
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

<script type="module">
  const sheet = document.getElementById('filter-sheet');

  // متد باز کردن
  sheet.show();

  // متد بستن
  sheet.close();
</script>`,
    },
  };
}
