import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ZenCodeBlock } from '../shared/zen-code-block';
import { ZenDocApiRow, ZenDocApiTable, ZenDocNotes } from '../shared/zen-doc-helpers';

@Component({
  standalone: true,
  imports: [ZenCodeBlock, ZenDocApiTable, ZenDocNotes],
  selector: 'zen-angular-setup',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6 text-right" dir="rtl">
      <div class="border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8">
        <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2">راه‌اندازی در فریم‌ورک‌ها</h1>
        <p class="text-slate-600 dark:text-slate-400">نحوهٔ اتصال و ثبت کامپوننت‌های زنیث در Angular، React، Vue و Web Components</p>
      </div>
      <div class="space-y-4">
        <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          از آنجا که کامپوننت‌های زنیث بر پایهٔ استاندارد Web Components ساخته شده‌اند، در همهٔ فریم‌ورک‌ها یکسان استفاده می‌شوند و تنها روش ثبت و اتصال اولیه متفاوت است.
          در Angular افزودن
          <code class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 font-mono text-xs" dir="ltr">CUSTOM_ELEMENTS_SCHEMA</code>
          به Angular اجازه می‌دهد تگ‌های سفارشی
          <code class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 font-mono text-xs" dir="ltr">&lt;zen-*&gt;</code>
          را بدون خطای کامپایل بپذیرد. در React و Vue نیز تگ‌ها پس از نصب <code class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono text-xs" dir="ltr">&#64;zenith/ui-react</code> یا <code class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono text-xs" dir="ltr">&#64;zenith/ui-vue</code> به‌صورت خودکار در دسترس‌اند.
        </p>
        <zen-code-block [snippets]="setupSnippets" />
        <zen-doc-api-table [rows]="apiRows" />
        <zen-doc-notes
          ssrNote="ثبت تگ‌ها را در app.config.ts، main.tsx یا main.ts انجام دهید تا رندر سمت سرور با خطا مواجه نشود؛ توابع ثبت وجود customElements را بررسی می‌کنند."
          edgeNote="برای بایندینگ ویژگی‌های غیررشته‌ای (آرایه‌ها و آبجکت‌ها) در Angular از [prop]، در React از پراپ‌های wrapper و در Vue از :prop استفاده کنید."
        />
      </div>
    </div>
  `
})
export class AngularSetup {
  readonly setupSnippets = {
    angular: {
      language: 'typescript',
      code: `import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { provideZenith } from '@zenith/ui-angular';

export const appConfig = {
  providers: [provideZenith({ theme: 'dark', rtl: true })],
};

@Component({
  selector: 'app-root',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: '<zen-button variant="primary">ذخیره</zen-button>',
})
export class AppComponent {}`,
    },
    react: {
      language: 'tsx',
      code: `import { ZenApp, ZenButton } from '@zenith/ui-react';

// در main.tsx برنامه را داخل <ZenithProvider> قرار دهید.
export function App() {
  return (
    <ZenApp theme="dark" rtl="true">
      <ZenButton variant="primary">ذخیره</ZenButton>
    </ZenApp>
  );
}`,
    },
    vue: {
      language: 'vue',
      code: `<script setup lang="ts">
// ZenVueAdapter.install(app) در main.ts تگ‌های <zen-*> را به‌عنوان Custom Element ثبت می‌کند.
</script>

<template>
  <zen-app theme="dark" rtl="true">
    <zen-button variant="primary">ذخیره</zen-button>
  </zen-app>
</template>`,
    },
    vanilla: {
      language: 'html',
      code: `<zen-app theme="dark" rtl="true">
  <zen-button variant="primary">ذخیره</zen-button>
</zen-app>

<script type="module">
  import { registerComponents } from '@zenith/ui-elements/components';
  registerComponents();
</script>`,
    },
  };

  readonly apiRows: readonly ZenDocApiRow[] = [
    { name: 'provideZenith(config)', kind: 'API', type: 'EnvironmentProviders', defaultValue: '-', description: 'ثبت تگ‌ها و راه‌اندازی سرویس‌های زنیث در برنامهٔ Angular' },
    { name: 'CUSTOM_ELEMENTS_SCHEMA', kind: 'API', type: 'SchemaMetadata', defaultValue: '-', description: 'اجازه استفاده از تگ‌های Custom Element در قالب Angular' },
    { name: 'ZenithProvider', kind: 'API', type: 'React Component', defaultValue: '-', description: 'پوشش‌دهندهٔ برنامهٔ React برای ثبت تگ‌ها و پیکربندی اولیه' },
    { name: 'ZenVueAdapter.install(app)', kind: 'API', type: 'Vue Plugin', defaultValue: '-', description: 'ثبت تگ‌ها به‌عنوان Custom Element و افزودن ZenVueAdapter به برنامهٔ Vue' },
    { name: 'registerComponents()', kind: 'Method', type: 'void', defaultValue: '-', description: 'ثبت کامل تگ‌های زنیث در customElements.define مرورگر' },
    { name: 'Zen.config(options)', kind: 'Method', type: 'void', defaultValue: '-', description: 'پیکربندی تم، جهت RTL و تنظیمات سراسری کیت' }
  ];
}
export default AngularSetup;
