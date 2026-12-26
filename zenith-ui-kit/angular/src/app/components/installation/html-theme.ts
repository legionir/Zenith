import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ZenCodeBlock } from '../shared/zen-code-block';
import { ZenDocApiRow, ZenDocApiTable, ZenDocNotes } from '../shared/zen-doc-helpers';

@Component({
  standalone: true,
  imports: [ZenCodeBlock, ZenDocApiTable, ZenDocNotes],
  selector: 'zen-html-theme',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6 text-right" dir="rtl">
      <div class="border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8">
        <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2">پیکربندی تم اولیه در HTML</h1>
        <p class="text-slate-600 dark:text-slate-400">مدیریت لایه‌ها، تم، و جهت راست‌چین در سند ریشه HTML برای همهٔ حالت‌ها</p>
      </div>
      <div class="space-y-4">
        <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          برای راه‌اندازی صحیح زنیث، المان ریشه
          <code class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono text-xs" dir="ltr">&lt;html&gt;</code>
          باید صفت
          <code class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono text-xs" dir="ltr">dir="rtl"</code>
          و حالت تم فعال (<code class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono text-xs" dir="ltr">data-theme="dark"</code> یا روشن) را دریافت کند.
        </p>
        <zen-code-block [snippets]="htmlSnippets" />
        <zen-code-block [snippets]="configSnippets" />
        <zen-doc-api-table [rows]="apiRows" />
        <zen-doc-notes
          ssrNote="تنظیم dir='rtl' و تم پیش‌فرض در index.html مانع از پرش ظاهری (FOUC) پیش از لود جاوااسکریپت در SSR می‌شود."
          edgeNote="تغییر کلاس dark و صفت data-theme به صورت هم‌زمان باعث همگام‌سازی کلاس‌های Tailwind و توکن‌های CSS زنیث می‌گردد."
        />
      </div>
    </div>
  `
})
export class HtmlTheme {
  readonly htmlSnippets = {
    angular: {
      language: 'html',
      code: `<!doctype html>
<html lang="fa" dir="rtl" class="dark" data-theme="dark">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>برنامهٔ Angular</title>
  </head>
  <body>
    <app-root></app-root>
  </body>
</html>`,
    },
    react: {
      language: 'html',
      code: `<!doctype html>
<html lang="fa" dir="rtl" class="dark" data-theme="dark">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>برنامهٔ React</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`,
    },
    vue: {
      language: 'html',
      code: `<!doctype html>
<html lang="fa" dir="rtl" class="dark" data-theme="dark">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>برنامهٔ Vue</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>`,
    },
    vanilla: {
      language: 'html',
      code: `<!doctype html>
<html lang="fa" dir="rtl" class="dark" data-theme="dark">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="stylesheet" href="/src/styles.css" />
    <title>Zenith Web Components</title>
  </head>
  <body>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>`,
    },
  };

  readonly configSnippets = {
    angular: {
      language: 'typescript',
      code: `import { Component, inject } from '@angular/core';
import { ZenThemeService } from '@zenith/ui-angular';

@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  template: '<button (click)="theme.toggleTheme()">{{ theme.isDark() ? \\'حالت روشن\\' : \\'حالت تاریک\\' }}</button>',
})
export class ThemeToggleComponent {
  readonly theme = inject(ZenThemeService);
}`,
    },
    react: {
      language: 'tsx',
      code: `import { ZenButton, useZenTheme } from '@zenith/ui-react';

export function ThemeToggle() {
  const { isDark, toggleTheme } = useZenTheme();

  return (
    <ZenButton variant="ghost" onClick={() => toggleTheme()}>
      {isDark ? 'حالت روشن' : 'حالت تاریک'}
    </ZenButton>
  );
}`,
    },
    vue: {
      language: 'vue',
      code: `<script setup lang="ts">
import { useZenSignal } from '@zenith/ui-vue';
import { atom, Zen } from '@zenith/ui-elements';

const theme = atom<'light' | 'dark'>('dark');
const current = useZenSignal(theme);

function toggle() {
  const next = current.value === 'dark' ? 'light' : 'dark';
  theme.set(next);
  Zen.setTheme(next);
}
</script>

<template>
  <button type="button" @click="toggle">
    {{ current === 'dark' ? 'حالت روشن' : 'حالت تاریک' }}
  </button>
</template>`,
    },
    vanilla: {
      language: 'html',
      code: `<zen-button id="theme-toggle" variant="ghost">تغییر تم</zen-button>

<script type="module">
  import { Zen } from '@zenith/ui-elements';

  const button = document.getElementById('theme-toggle');
  button?.addEventListener('click', () => {
    const next = Zen.getTheme() === 'dark' ? 'light' : 'dark';
    Zen.setTheme(next);
    button.textContent = next === 'dark' ? 'حالت روشن' : 'حالت تاریک';
  });
</script>`,
    },
  };

  readonly apiRows: readonly ZenDocApiRow[] = [
    { name: 'dir="rtl" | "ltr"', kind: 'Attribute', type: "'rtl' | 'ltr'", defaultValue: "'rtl'", description: 'تعیین جهت جریان متن و لایوت در ریشه سند' },
    { name: 'data-theme', kind: 'Attribute', type: "'light' | 'dark'", defaultValue: "'dark'", description: 'فعال‌سازی مجموعه توکن‌های روشن یا تاریک در CSS' },
    { name: 'Zen.setTheme(theme) / Zen.config({ theme, rtl })', kind: 'Method', type: 'void', defaultValue: '-', description: 'تغییر پویای تم و جهت در زمان اجرا در همهٔ حالت‌ها' }
  ];
}
export default HtmlTheme;
