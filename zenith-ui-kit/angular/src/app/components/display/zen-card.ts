import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ZenCodeBlock } from '../shared/zen-code-block';

@Component({
  selector: 'app-zen-card-doc',
  standalone: true,
  imports: [CommonModule, ZenCodeBlock],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <div class="space-y-6 text-right" dir="rtl">
      <!-- Header section -->
      <div class="border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8">
        <h1 class="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 mb-2">کارت — Card Component</h1>
        <p class="text-slate-600 dark:text-slate-400">یک کانتینر انعطاف‌پذیر با پشتیبانی از هدر، محتوا و فوتر اختصاصی به همراه طراحی مدرن و شیک.</p>
      </div>

      <!-- Feature Description & API -->
      <div class="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#27272A] rounded-xl p-6 mb-8">
        <h2 class="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">ویژگی‌های کلیدی و اسلات‌ها</h2>
        <ul class="list-disc list-inside space-y-2 text-[13px] text-slate-600 dark:text-slate-400 mr-2">
          <li>پشتیبانی از اسلات هدر <code class="font-mono text-indigo-600 dark:text-indigo-400">slot="header"</code> جهت نمایش عنوان، آیکون‌ها و عملگرهای بالای کارت.</li>
          <li>پشتیبانی از اسلات بدنه <code class="font-mono text-indigo-600 dark:text-indigo-400">slot="content"</code> یا نوشتن مستقیم محتوا درون کارت.</li>
          <li>پشتیبانی از اسلات فوتر <code class="font-mono text-indigo-600 dark:text-indigo-400">slot="footer"</code> جهت قرار دادن دکمه‌های تایید و انصراف یا سایر المان‌های پایینی کارت.</li>
          <li>طراحی تیره هماهنگ با استانداردهای تم Zenith و حاشیه‌های ظریف به همراه چینش واکنش‌گرا و انعطاف‌پذیر.</li>
        </ul>
      </div>

      <!-- Live Preview & Playgrounds -->
      <div class="space-y-4">
        <h2 class="text-lg font-semibold text-slate-900 dark:text-slate-100">نمایش زنده و نمونه‌ها</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6">
          <!-- Card Sample 1: Standard Card -->
          <div class="space-y-2">
            <h3 class="text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">کارت ساده همراه با هدر و فوتر</h3>
            <zen-card>
              <div slot="header">وضعیت پروژه</div>
              <div slot="content">
                <p class="text-sm leading-relaxed mb-4">پروژه پیاده‌سازی هسته Zenith با موفقیت به فاز انتشار اولیه رسید. در این فاز تمامی وب‌کامپوننت‌های پایه‌ای و ساختار داده‌ها آماده شده‌اند.</p>
                <div class="flex items-center gap-2">
                  <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span class="text-xs text-slate-700 dark:text-slate-300">در حال اجرا — به‌روزرسانی شده</span>
                </div>
              </div>
              <div slot="footer" class="w-full flex items-center justify-end gap-2">
                <button class="px-3 py-1.5 rounded bg-slate-200 dark:bg-[#27272A] hover:bg-slate-200 dark:hover:bg-[#3F3F46] text-slate-800 dark:text-slate-200 text-xs transition-colors">بستن</button>
                <button class="px-3 py-1.5 rounded bg-indigo-600 hover:bg-indigo-500 text-white text-xs transition-colors">بیشتر بدانید</button>
              </div>
            </zen-card>
          </div>

          <!-- Card Sample 2: Text Card without header/footer -->
          <div class="space-y-2">
            <h3 class="text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">کارت تمام محتوا (بدون اسلات هدر و فوتر)</h3>
            <zen-card>
              <div class="flex flex-col gap-3">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-lg bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 flex items-center justify-center">
                    <span class="material-icons">architecture</span>
                  </div>
                  <div>
                    <h4 class="text-sm font-semibold text-white">معماری ماژولار</h4>
                    <span class="text-[11px] text-slate-500">طراحی شده برای پروژه‌های بزرگ</span>
                  </div>
                </div>
                <p class="text-xs leading-relaxed text-slate-600 dark:text-slate-400">هسته Zenith به صورت کاملاً ایزوله طراحی شده است و کینگ‌پین‌ها و ماژول‌های مستقل آن پایداری بی‌نظیری را عاید توسعه‌دهندگان می‌سازند.</p>
              </div>
            </zen-card>
          </div>
        </div>
      </div>

      <!-- Code Block Section -->
      <div class="space-y-4 shadow-inner">
        <h2 class="text-lg font-semibold text-slate-900 dark:text-slate-100">نحوه استفاده درون کد</h2>
        
        <zen-code-block [snippets]="zenCardSnippets" />
      </div>
    </div>
  `
})
export class ZenCardDoc {

  readonly zenCardSnippets = {
    angular: {
      language: 'html',
      code: `<!-- نمونه کارت کامل با تمامی اسلات‌ها -->
<zen-card>
  <div slot="header">
    <span>عنوان کارت جدید</span>
  </div>

  <div slot="content">
    <p>محتوای داخلی کارت در اینجا قرار می‌گیرد.</p>
  </div>

  <div slot="footer">
    <button>عملیات</button>
  </div>
</zen-card>

<!-- نمونه کارت ساده بدون هدر/فوتر -->
<zen-card>
  <p>محتوای متنی معمولی بدون اسلات بندی</p>
</zen-card>`,
    },
    react: {
      language: 'tsx',
      code: `import { ZenCard } from '@zenith/ui-react';

export function CardExample() {
  return (
    <>
      {/*  نمونه کارت کامل با تمامی اسلات‌ها  */}
      <ZenCard>
        <div slot="header">
          <span>عنوان کارت جدید</span>
        </div>
        <div slot="content">
          <p>محتوای داخلی کارت در اینجا قرار می‌گیرد.</p>
        </div>
        <div slot="footer">
          <button>عملیات</button>
        </div>
      </ZenCard>
      {/*  نمونه کارت ساده بدون هدر/فوتر  */}
      <ZenCard>
        <p>محتوای متنی معمولی بدون اسلات بندی</p>
      </ZenCard>
    </>
  );
}`,
    },
    vue: {
      language: 'vue',
      code: `<!-- نمونه کارت کامل با تمامی اسلات‌ها -->
<zen-card>
  <div slot="header">
    <span>عنوان کارت جدید</span>
  </div>

  <div slot="content">
    <p>محتوای داخلی کارت در اینجا قرار می‌گیرد.</p>
  </div>

  <div slot="footer">
    <button>عملیات</button>
  </div>
</zen-card>

<!-- نمونه کارت ساده بدون هدر/فوتر -->
<zen-card>
  <p>محتوای متنی معمولی بدون اسلات بندی</p>
</zen-card>`,
    },
    vanilla: {
      language: 'html',
      code: `<!-- نمونه کارت کامل با تمامی اسلات‌ها -->
<zen-card>
  <div slot="header">
    <span>عنوان کارت جدید</span>
  </div>

  <div slot="content">
    <p>محتوای داخلی کارت در اینجا قرار می‌گیرد.</p>
  </div>

  <div slot="footer">
    <button>عملیات</button>
  </div>
</zen-card>

<!-- نمونه کارت ساده بدون هدر/فوتر -->
<zen-card>
  <p>محتوای متنی معمولی بدون اسلات بندی</p>
</zen-card>`,
    },
  };
}
