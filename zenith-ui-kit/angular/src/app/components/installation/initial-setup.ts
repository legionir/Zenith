import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ZenCodeBlock } from '../shared/zen-code-block';
import { ZenDocApiRow, ZenDocApiTable, ZenDocNotes } from '../shared/zen-doc-helpers';

@Component({
  standalone: true,
  imports: [ZenCodeBlock, ZenDocApiTable, ZenDocNotes],
  selector: 'zen-initial-setup',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6 text-right" dir="rtl">
      <div class="border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8">
        <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2">راه‌اندازی اولیه</h1>
        <p class="text-slate-600 dark:text-slate-400">انجام تنظیمات پایه‌ای برای شروع کار با Zenith UI Kit در Angular، React، Vue و Web Components</p>
      </div>
      <div class="space-y-4">
        <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          پس از نصب، ابتدا استایل و توکن‌های پایه را در فایل استایل سراسری پروژه اضافه کنید و سپس تگ‌های زنیث را در نقطهٔ شروع برنامه (مثلاً <code class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono text-xs" dir="ltr">main.ts</code> یا <code class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono text-xs" dir="ltr">app.config.ts</code>) ثبت کنید.
        </p>
        <zen-code-block [snippets]="cssSnippets" />
        <zen-code-block [snippets]="setupSnippets" />
        <zen-doc-api-table [rows]="apiRows" />
        <zen-doc-notes
          ssrNote="ثبت عناصر سفارشی در همهٔ حالت‌ها وجود customElements را بررسی می‌کند تا در SSR خطایی رخ ندهد."
          edgeNote="اطمینان حاصل کنید که فایل styles.css پیش از کامپوننت‌های سفارشی لود شده باشد."
        />
      </div>
    </div>
  `
})
export class InitialSetup {
  readonly cssSnippets = {
    angular: {
      language: 'css',
      code: `/* src/styles.css */
@import "@zenith/ui-elements/styles.css";
@import url('https://fonts.googleapis.com/icon?family=Material+Icons');`,
    },
    react: {
      language: 'css',
      code: `/* src/index.css */
@import "@zenith/ui-elements/styles.css";
@import url('https://fonts.googleapis.com/icon?family=Material+Icons');`,
    },
    vue: {
      language: 'css',
      code: `/* src/style.css */
@import "@zenith/ui-elements/styles.css";
@import url('https://fonts.googleapis.com/icon?family=Material+Icons');`,
    },
    vanilla: {
      language: 'css',
      code: `/* src/styles.css */
@import "@zenith/ui-elements/styles.css";
@import url('https://fonts.googleapis.com/icon?family=Material+Icons');`,
    },
  };

  readonly setupSnippets = {
    angular: {
      language: 'typescript',
      code: `// app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideZenith } from '@zenith/ui-angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZenith({ theme: 'dark', rtl: true, locale: 'fa' }),
  ],
};`,
    },
    react: {
      language: 'tsx',
      code: `// main.tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ZenithProvider } from '@zenith/ui-react';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ZenithProvider config={{ theme: 'dark', rtl: true, locale: 'fa' }}>
      <App />
    </ZenithProvider>
  </StrictMode>
);`,
    },
    vue: {
      language: 'typescript',
      code: `// main.ts
import { createApp } from 'vue';
import { Zen } from '@zenith/ui-elements';
import { ZenVueAdapter } from '@zenith/ui-vue';
import App from './App.vue';

const app = createApp(App);
app.use(ZenVueAdapter);
Zen.init({ theme: 'dark', rtl: true, locale: 'fa' });
app.mount('#app');`,
    },
    vanilla: {
      language: 'html',
      code: `<script type="module">
  import { Zen } from '@zenith/ui-elements';
  import { registerComponents } from '@zenith/ui-elements/components';

  registerComponents();
  await Zen.init({ theme: 'dark', rtl: true, locale: 'fa' });
</script>`,
    },
  };

  readonly apiRows: readonly ZenDocApiRow[] = [
    { name: '@zenith/ui-elements/styles.css', kind: 'CSS Token', type: 'stylesheet', defaultValue: '-', description: 'تعریف متغیرهای پایه رنگ، تایپوگرافی، فاصله و سایه‌ها' },
    { name: 'provideZenith(config)', kind: 'Method', type: 'EnvironmentProviders', defaultValue: '-', description: 'ثبت تگ‌ها، راه‌اندازی سرویس‌های موبایل و پیکربندی تم/جهت/لوکال در Angular' },
    { name: 'ZenithProvider', kind: 'API', type: 'React Component', defaultValue: '-', description: 'معادل provideZenith در React که ثبت تگ‌ها و پیکربندی اولیه را انجام می‌دهد' },
    { name: 'ZenVueAdapter.install(app)', kind: 'API', type: 'Vue Plugin', defaultValue: '-', description: 'ثبت تگ‌های زنیث به‌عنوان Custom Element در برنامهٔ Vue' },
    { name: 'registerComponents()', kind: 'Method', type: 'void', defaultValue: '-', description: 'ثبت یکپارچه تمام وب‌کامپوننت‌های زنیث در مرورگر' },
    { name: 'Zen.init(config) / Zen.config(config)', kind: 'Method', type: 'Promise<void> | void', defaultValue: '-', description: 'تنظیم اولیه یا پویای لوکال، جهت صفحه و تم پیش‌فرض' }
  ];
}
export default InitialSetup;
