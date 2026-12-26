import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ZenCodeBlock } from '../shared/zen-code-block';
import { ZenDocApiRow, ZenDocApiTable, ZenDocNotes } from '../shared/zen-doc-helpers';

@Component({
  standalone: true,
  imports: [ZenCodeBlock, ZenDocApiTable, ZenDocNotes],
  selector: 'zen-npm-install',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6 text-right" dir="rtl">
      <div class="border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8">
        <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2">نصب از npm</h1>
        <p class="text-slate-600 dark:text-slate-400">راهنمای نصب Zenith UI Kit برای هر چهار حالت Angular، React، Vue و Web Components</p>
      </div>
      <div class="space-y-4">
        <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          هستهٔ مشترک همهٔ حالت‌ها بستهٔ <code class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono text-xs" dir="ltr">&#64;zenith/ui-elements</code>
          است. بستهٔ مخصوص Angular، React یا Vue را در کنار آن نصب کنید تا تگ‌ها، سرویس‌ها و هوک‌های همان فریم‌ورک در دسترس باشند.
        </p>
        <zen-code-block [snippets]="npmInstallSnippets" />
        <zen-code-block [snippets]="importSnippets" />
        <div class="bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 rounded-xl p-4 text-sm text-indigo-800 dark:text-indigo-300">
          <strong class="font-medium text-indigo-900 dark:text-indigo-200">توجه:</strong> همهٔ حالت‌ها روی هستهٔ مشترک <code class="font-mono text-xs" dir="ltr">&#64;zenith/ui-elements</code> ساخته شده‌اند و می‌توانید در یک پروژه ترکیبی از آن‌ها را کنار هم استفاده کنید.
        </div>
        <zen-doc-api-table [rows]="apiRows" />
        <zen-doc-notes
          ssrNote="هستهٔ @zenith/ui-elements در محیط Node SSR قابل ایمپورت است و ثبت عناصر سفارشی تنها در مرورگر اجرا می‌شود."
          edgeNote="پیشنهاد می‌شود نسخه‌های Node.js 20+ و TypeScript 5+ استفاده شود."
        />
      </div>
    </div>
  `
})
export class NpmInstall {
  readonly npmInstallSnippets = {
    angular: {
      language: 'shell',
      code: `# Angular
npm install @zenith/ui-elements @zenith/ui-angular

# pnpm
pnpm add @zenith/ui-elements @zenith/ui-angular`,
    },
    react: {
      language: 'shell',
      code: `# React
npm install @zenith/ui-elements @zenith/ui-react react react-dom

# pnpm
pnpm add @zenith/ui-elements @zenith/ui-react react react-dom`,
    },
    vue: {
      language: 'shell',
      code: `# Vue
npm install @zenith/ui-elements @zenith/ui-vue vue

# pnpm
pnpm add @zenith/ui-elements @zenith/ui-vue vue`,
    },
    vanilla: {
      language: 'shell',
      code: `# Web Components / Vanilla
npm install @zenith/ui-elements

# pnpm
pnpm add @zenith/ui-elements`,
    },
  };

  readonly importSnippets = {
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
import '@zenith/ui-elements/styles.css';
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
import '@zenith/ui-elements/styles.css';
import App from './App.vue';

const app = createApp(App);
app.use(ZenVueAdapter);
Zen.config({ theme: 'dark', rtl: true, locale: 'fa' });
app.mount('#app');`,
    },
    vanilla: {
      language: 'html',
      code: `<script type="module">
  import { Zen } from '@zenith/ui-elements';
  import { registerComponents } from '@zenith/ui-elements/components';
  import '@zenith/ui-elements/styles.css';

  registerComponents();
  await Zen.init({ theme: 'dark', rtl: true, locale: 'fa' });
</script>`,
    },
  };

  readonly apiRows: readonly ZenDocApiRow[] = [
    { name: '@zenith/ui-elements', kind: 'API', type: 'Core Package', defaultValue: '0.1.0', description: 'هستهٔ مشترک وب‌کامپوننت‌ها، دایرکتیوها، وضعیت، i18n و توکن‌های طراحی' },
    { name: '@zenith/ui-angular', kind: 'API', type: 'Angular 21+', defaultValue: '0.1.0', description: 'provideZenith، سرویس‌های Signal و دایرکتیوهای مستقل Angular' },
    { name: '@zenith/ui-react', kind: 'API', type: 'React 18+', defaultValue: '0.1.0', description: 'ZenithProvider، هوک‌ها و کامپوننت‌های wrapper برای React' },
    { name: '@zenith/ui-vue', kind: 'API', type: 'Vue 3+', defaultValue: '0.1.0', description: 'ZenVueAdapter برای ثبت تگ‌ها و useZenSignal برای اتصال سیگنال‌ها' }
  ];
}
export default NpmInstall;
