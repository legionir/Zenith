import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { ZenCodeBlock } from '../shared/zen-code-block';
import { ZenDocNotes } from '../shared/zen-doc-helpers';

@Component({
  selector: 'app-zen-angular-install-config',
  standalone: true,
  imports: [CommonModule, MatIconModule, ZenCodeBlock, ZenDocNotes],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6 text-right" dir="rtl" id="zen-angular-install-config-container">
      <div class="border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8">
        <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2">نصب و پیکربندی در فریم‌ورک‌ها</h1>
        <p class="text-slate-600 dark:text-slate-400">راه‌اندازی استاندارد در Angular 21 (بدون Zone با provideAppInitializer، سرویس‌های Signal و دایرکتیوهای مستقل) و معادل آن در React، Vue و Web Components.</p>
      </div>

      <div class="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl flex items-start gap-3 text-slate-700 dark:text-slate-300">
        <mat-icon class="text-indigo-500 dark:text-indigo-400 mt-1">info</mat-icon>
        <div class="space-y-1">
          <p class="font-semibold text-sm">یک هسته، چهار حالت اتصال</p>
          <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            در Angular متد <code class="bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 px-1.5 py-0.5 rounded text-[11px] font-mono">provideZenith</code> از <code class="font-mono">provideAppInitializer</code> استفاده می‌کند و در کنار ثبت وب‌کامپوننت‌ها، سرویس‌های موبایل‌محور (<code class="font-mono">ZenKeyboard</code>، <code class="font-mono">ZenSafeArea</code> و <code class="font-mono">ZenBackHandler</code>) را راه‌اندازی می‌کند.
            در React همین نقش را <code class="font-mono">ZenithProvider</code>، در Vue کلاس <code class="font-mono">ZenVueAdapter</code> و در Web Components خالص تابع <code class="font-mono">registerComponents()</code> به همراه <code class="font-mono">Zen.init()</code> ایفا می‌کند.
          </p>
        </div>
      </div>

      <div class="space-y-6">
        <div class="bg-slate-50 dark:bg-[#18181b]/40 border border-slate-200 dark:border-[#27272A]/70 rounded-2xl p-6 space-y-4">
          <h3 class="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <span class="w-6 h-6 flex items-center justify-center bg-indigo-600/20 text-indigo-600 dark:text-indigo-400 rounded-full text-xs">۱</span>
            پیکربندی نقطهٔ شروع برنامه
          </h3>
          <zen-code-block [snippets]="configSnippets" />
        </div>

        <div class="bg-slate-50 dark:bg-[#18181b]/40 border border-slate-200 dark:border-[#27272A]/70 rounded-2xl p-6 space-y-4">
          <h3 class="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <span class="w-6 h-6 flex items-center justify-center bg-indigo-600/20 text-indigo-600 dark:text-indigo-400 rounded-full text-xs">۲</span>
            استفاده از سرویس‌های تم، کیبورد و اعلان
          </h3>
          <zen-code-block [snippets]="serviceSnippets" />
        </div>

        <div class="bg-slate-50 dark:bg-[#18181b]/40 border border-slate-200 dark:border-[#27272A]/70 rounded-2xl p-6 space-y-4">
          <h3 class="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5 pb-2 border-b border-slate-200 dark:border-[#27272A]/40">
            <mat-icon class="text-indigo-500 dark:text-indigo-400 text-sm">tune</mat-icon>
            گزینه‌های پیکربندی (معادل ZenithProviderConfig)
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div class="p-4 bg-white dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl space-y-1">
              <span class="block font-bold text-indigo-600 dark:text-indigo-400 font-mono">rtl / locale / theme</span>
              <p class="text-slate-600 dark:text-slate-400 leading-relaxed text-[11px]">کنترل جهت سند، زبان و همگام‌سازی تم روشن و تاریک از طریق <code class="font-mono">zenCore</code>.</p>
            </div>
            <div class="p-4 bg-white dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl space-y-1">
              <span class="block font-bold text-indigo-600 dark:text-indigo-400 font-mono">keyboard / safeArea / backHandler</span>
              <p class="text-slate-600 dark:text-slate-400 leading-relaxed text-[11px]">فعال‌سازی خودکار مدیریت کیبورد مجازی، فضای امن نمایشگر و دکمه بازگشت اندروید.</p>
            </div>
            <div class="p-4 bg-white dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl space-y-1">
              <span class="block font-bold text-indigo-600 dark:text-indigo-400 font-mono">pwaServiceWorkerUrl / devPanel</span>
              <p class="text-slate-600 dark:text-slate-400 leading-relaxed text-[11px]">ثبت سرویس‌ورکر واقعی (<code class="font-mono">/sw.js</code>) و فعال‌سازی اختیاری پنل توسعه.</p>
            </div>
          </div>
        </div>
      </div>

      <zen-doc-notes
        ssrNote="provideZenith() و ZenithProvider داخل محیط سرور با ایمنی کامل از اجرای DOM خودداری کرده و تنها در مرورگر تگ‌ها را ثبت می‌کنند."
        a11yNote="فعال‌سازی backHandler و keyboard در سطح برنامه ناوبری موبایل و تمرکز کیبورد در شیت‌ها را یکپارچه می‌سازد."
        edgeNote="ثبت تکراری تگ‌ها ایمن است و عناصر سفارشی از قبل ثبت‌شده بازتعریف نمی‌شوند."
      />
    </div>
  `,
})
export class ZenAngularInstallConfig {
  readonly configSnippets = {
    angular: {
      language: 'typescript',
      code: `// app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideZenith } from '@zenith/ui-angular';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideZenith({
      rtl: true,
      locale: 'fa',
      theme: 'dark',
      keyboard: true,
      safeArea: true,
      backHandler: true,
      pwaServiceWorkerUrl: '/sw.js'
    })
  ]
};`,
    },
    react: {
      language: 'tsx',
      code: `// main.tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ZenithProvider } from '@zenith/ui-react';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ZenithProvider
      config={{
        rtl: true,
        locale: 'fa',
        theme: 'dark',
        keyboard: true,
        safeArea: true,
        backHandler: true,
        pwaServiceWorkerUrl: '/sw.js'
      }}
    >
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ZenithProvider>
  </StrictMode>
);`,
    },
    vue: {
      language: 'typescript',
      code: `// main.ts
import { createApp } from 'vue';
import {
  Zen,
  ZenBackHandler,
  ZenKeyboard,
  ZenSafeArea,
} from '@zenith/ui-elements';
import { ZenVueAdapter } from '@zenith/ui-vue';
import App from './App.vue';

const app = createApp(App);
app.use(ZenVueAdapter);

ZenSafeArea.init();
ZenKeyboard.init();
ZenBackHandler.init();
await Zen.init({ rtl: true, locale: 'fa', theme: 'dark' });

app.mount('#app');`,
    },
    vanilla: {
      language: 'html',
      code: `<script type="module">
  import {
    Zen,
    ZenBackHandler,
    ZenKeyboard,
    ZenSafeArea,
  } from '@zenith/ui-elements';
  import { registerComponents } from '@zenith/ui-elements/components';

  registerComponents();
  ZenSafeArea.init();
  ZenKeyboard.init();
  ZenBackHandler.init();
  await Zen.init({ rtl: true, locale: 'fa', theme: 'dark' });
</script>`,
    },
  };

  readonly serviceSnippets = {
    angular: {
      language: 'typescript',
      code: `import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ZenThemeService, ZenKeyboardService, ZenNotificationService } from '@zenith/ui-angular';

@Component({
  selector: 'app-shell',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <button (click)="theme.toggleTheme()">
      {{ theme.isDark() ? 'حالت روشن' : 'حالت تاریک' }}
    </button>
    <p>ارتفاع کیبورد: {{ keyboard.height() }}px</p>
  \`
})
export class ShellComponent {
  readonly theme = inject(ZenThemeService);
  readonly keyboard = inject(ZenKeyboardService);
  readonly notifications = inject(ZenNotificationService);
}`,
    },
    react: {
      language: 'tsx',
      code: `import {
  ZenButton,
  useZenKeyboard,
  useZenNotification,
  useZenTheme,
} from '@zenith/ui-react';

export function Shell() {
  const theme = useZenTheme();
  const keyboard = useZenKeyboard();
  const notifications = useZenNotification();

  return (
    <>
      <ZenButton variant="ghost" onClick={() => theme.toggleTheme()}>
        {theme.isDark ? 'حالت روشن' : 'حالت تاریک'}
      </ZenButton>
      <p>ارتفاع کیبورد: {keyboard.height}px</p>
      <ZenButton
        variant="primary"
        onClick={() => notifications.success('تغییرات ذخیره شد.')}
      >
        نمایش اعلان
      </ZenButton>
    </>
  );
}`,
    },
    vue: {
      language: 'vue',
      code: `<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import {
  Zen,
  ZenKeyboard,
  ZenNotificationManager,
  zenCore,
} from '@zenith/ui-elements';

const isDark = ref(zenCore.resolveTheme() === 'dark');
const keyboardHeight = ref(ZenKeyboard.getState().height);

let offTheme: (() => void) | undefined;
let offKeyboard: (() => void) | undefined;

onMounted(() => {
  ZenKeyboard.init();
  offTheme = zenCore.onThemeChange((resolved) => {
    isDark.value = resolved === 'dark';
  });
  offKeyboard = Zen.on<{ height: number }>('zen:keyboard', (state) => {
    keyboardHeight.value = state.height;
  });
});

onUnmounted(() => {
  offTheme?.();
  offKeyboard?.();
});

function toggleTheme() {
  Zen.setTheme(isDark.value ? 'light' : 'dark');
}

function notify() {
  ZenNotificationManager.show('تغییرات ذخیره شد.', 'success');
}
</script>

<template>
  <button type="button" @click="toggleTheme">
    {{ isDark ? 'حالت روشن' : 'حالت تاریک' }}
  </button>
  <p>ارتفاع کیبورد: {{ keyboardHeight }}px</p>
  <button type="button" @click="notify">نمایش اعلان</button>
</template>`,
    },
    vanilla: {
      language: 'html',
      code: `<button id="theme-btn" type="button">تغییر تم</button>
<p id="keyboard-height">ارتفاع کیبورد: 0px</p>
<button id="notify-btn" type="button">نمایش اعلان</button>

<script type="module">
  import {
    Zen,
    ZenKeyboard,
    ZenNotificationManager,
    zenCore,
  } from '@zenith/ui-elements';

  ZenKeyboard.init();

  const themeBtn = document.getElementById('theme-btn');
  const heightEl = document.getElementById('keyboard-height');
  const notifyBtn = document.getElementById('notify-btn');

  themeBtn?.addEventListener('click', () => {
    const next = zenCore.resolveTheme() === 'dark' ? 'light' : 'dark';
    Zen.setTheme(next);
  });

  Zen.on('zen:keyboard', (state) => {
    if (heightEl && state && typeof state === 'object' && 'height' in state) {
      heightEl.textContent = 'ارتفاع کیبورد: ' + state.height + 'px';
    }
  });

  notifyBtn?.addEventListener('click', () => {
    ZenNotificationManager.show('تغییرات ذخیره شد.', 'success');
  });
</script>`,
    },
  };
}

export default ZenAngularInstallConfig;
