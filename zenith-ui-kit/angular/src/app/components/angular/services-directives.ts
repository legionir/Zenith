import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ZenCodeBlock } from '../shared/zen-code-block';
import { ZenDocApiRow, ZenDocApiTable, ZenDocNotes } from '../shared/zen-doc-helpers';
import {
  ZenKeyboardService,
  ZenNotificationService,
  ZenPullGuardDirective,
  ZenSafeAreaDirective,
  ZenThemeService,
} from '@zenith/angular';

@Component({
  selector: 'app-zen-angular-services-directives',
  standalone: true,
  imports: [CommonModule, ZenCodeBlock, ZenPullGuardDirective, ZenSafeAreaDirective, ZenDocApiTable, ZenDocNotes],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6 text-right" dir="rtl" zenPullGuard zenSafeArea="horizontal">
      <div class="border-b border-slate-200 dark:border-[#27272A] pb-4">
        <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2">سرویس‌ها و دایرکتیوها در فریم‌ورک‌ها</h1>
        <p class="text-slate-600 dark:text-slate-400">سرویس‌های تزریق‌پذیر مبتنی بر Signal و دایرکتیوهای مستقل در Angular 21، به همراه معادل‌های React، Vue و Web Components.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="p-4 rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181b]/40 space-y-2">
          <div class="font-bold text-sm text-slate-900 dark:text-slate-100">ZenThemeService</div>
          <p class="text-xs text-slate-600 dark:text-slate-400">تم فعلی: <span class="font-mono">{{ theme.theme() }}</span></p>
          <button type="button" (click)="theme.toggleTheme()" class="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-medium cursor-pointer">
            تغییر تم
          </button>
        </div>
        <div class="p-4 rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181b]/40 space-y-2">
          <div class="font-bold text-sm text-slate-900 dark:text-slate-100">ZenNotificationService</div>
          <p class="text-xs text-slate-600 dark:text-slate-400">ارتفاع کیبورد: <span class="font-mono">{{ keyboard.height() }}px</span></p>
          <button type="button" (click)="notify()" class="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-medium cursor-pointer">
            نمایش اعلان
          </button>
        </div>
      </div>

      <zen-doc-api-table title="سرویس‌ها و دایرکتیوهای رسمی" [rows]="apiRows" />

      <zen-code-block [snippets]="snippets" />

      <zen-doc-notes
        ssrNote="تمامی سرویس‌های Angular از Signal بهره می‌برند و در سرور هنگام تزریق خطای window ایجاد نمی‌کنند."
        a11yNote="دایرکتیو ZenValueAccessorDirective کنترل‌های بومی <zen-*> را مستقیماً به Reactive Forms و برچسب‌های خطا متصل می‌کند."
        edgeNote="دایرکتیوهای ZenPullGuardDirective و ZenSafeAreaDirective هنگام تخریب کامپوننت به صورت خودکار پاک‌سازی می‌شوند."
      />
    </div>
  `,
})
export class ZenAngularServicesDirectivesDoc {
  readonly theme = inject(ZenThemeService);
  readonly keyboard = inject(ZenKeyboardService);
  private readonly notifications = inject(ZenNotificationService);

  readonly apiRows: readonly ZenDocApiRow[] = [
    { name: 'ZenThemeService / useZenTheme()', kind: 'API', type: 'Angular Injectable / React Hook', defaultValue: 'dark/light', description: 'مدیریت تم با سیگنال‌های theme()، isDark() و متد toggleTheme()' },
    { name: 'ZenKeyboardService / useZenKeyboard()', kind: 'API', type: 'Angular Injectable / React Hook', defaultValue: '0px', description: 'رصد زنده ارتفاع کیبورد مجازی و وضعیت باز/بسته' },
    { name: 'ZenNotificationService / useZenNotification()', kind: 'API', type: 'Angular Injectable / React Hook', defaultValue: '—', description: 'نمایش Toast/Notification به جای alert مرورگر' },
    { name: 'ZenModalService / useZenModal()', kind: 'API', type: 'Angular Injectable / React Hook', defaultValue: '—', description: 'نمایش Promise-محور دیالوگ‌ها و شیت‌ها' },
    { name: 'ZenValueAccessorDirective', kind: 'API', type: 'ControlValueAccessor', defaultValue: '—', description: 'پل استاندارد Reactive Forms برای تمامی کامپوننت‌های ورودی <zen-*>' },
    { name: 'ZenPullGuardDirective / ZenSafeAreaDirective', kind: 'API', type: 'Angular Directive', defaultValue: '—', description: 'کنترل Pull-to-Refresh و فاصله امن موبایل روی المان میزبان' },
    { name: 'ZenKeyboard / ZenNotificationManager / zenCore', kind: 'API', type: 'Shared Core', defaultValue: '—', description: 'معادل‌های هستهٔ مشترک برای Vue و Web Components خالص' },
  ];

  readonly snippets = {
    angular: {
      language: 'typescript',
      code: `import {
  ZenThemeService,
  ZenKeyboardService,
  ZenModalService,
  ZenNotificationService,
  ZenPullGuardDirective,
  ZenSafeAreaDirective,
  ZenValueAccessorDirective
} from '@zenith/ui-angular';

import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [ZenPullGuardDirective, ZenSafeAreaDirective, ZenValueAccessorDirective],
  template: '<section zenPullGuard zenSafeArea="horizontal">...</section>',
})
export class ShellComponent {
  readonly theme = inject(ZenThemeService);
  readonly keyboard = inject(ZenKeyboardService);
  readonly modal = inject(ZenModalService);
  readonly notifications = inject(ZenNotificationService);
}`,
    },
    react: {
      language: 'tsx',
      code: `import {
  ZenButton,
  useZenKeyboard,
  useZenModal,
  useZenNotification,
  useZenTheme,
} from '@zenith/ui-react';

export function ServicesDemo() {
  const theme = useZenTheme();
  const keyboard = useZenKeyboard();
  const modal = useZenModal();
  const notifications = useZenNotification();

  return (
    <>
      <ZenButton variant="ghost" onClick={() => theme.toggleTheme()}>
        تغییر تم
      </ZenButton>
      <ZenButton
        variant="primary"
        onClick={() => notifications.success('سرویس اعلان فراخوانی شد.')}
      >
        نمایش اعلان
      </ZenButton>
      <p>ارتفاع کیبورد: {keyboard.height}px</p>
      <p>دیالوگ‌های باز: {modal.openIds.length}</p>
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
import { useZenSignal } from '@zenith/ui-vue';
import { atom } from '@zenith/ui-elements';

const isDark = ref(zenCore.resolveTheme() === 'dark');
const keyboardHeight = ref(ZenKeyboard.getState().height);
const counter = atom(0);
const count = useZenSignal(counter);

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
  ZenNotificationManager.show('سرویس اعلان فراخوانی شد.', 'success');
}
</script>

<template>
  <zen-button variant="ghost" @click="toggleTheme">تغییر تم</zen-button>
  <zen-button variant="primary" @click="notify">نمایش اعلان</zen-button>
  <p>ارتفاع کیبورد: {{ keyboardHeight }}px</p>
  <p>شمارنده: {{ count }}</p>
</template>`,
    },
    vanilla: {
      language: 'html',
      code: `<zen-button id="theme-btn" variant="ghost">تغییر تم</zen-button>
<zen-button id="notify-btn" variant="primary">نمایش اعلان</zen-button>
<p id="keyboard-height">ارتفاع کیبورد: 0px</p>

<script type="module">
  import {
    Zen,
    ZenKeyboard,
    ZenNotificationManager,
    zenCore,
  } from '@zenith/ui-elements';

  ZenKeyboard.init();

  document.getElementById('theme-btn')?.addEventListener('click', () => {
    Zen.setTheme(zenCore.resolveTheme() === 'dark' ? 'light' : 'dark');
  });

  document.getElementById('notify-btn')?.addEventListener('click', () => {
    ZenNotificationManager.show('سرویس اعلان فراخوانی شد.', 'success');
  });

  Zen.on('zen:keyboard', (state) => {
    const el = document.getElementById('keyboard-height');
    if (el && state && typeof state === 'object' && 'height' in state) {
      el.textContent = 'ارتفاع کیبورد: ' + state.height + 'px';
    }
  });
</script>`,
    },
  };

  notify(): void {
    this.notifications.success('سرویس ZenNotificationService با موفقیت فراخوانی شد.');
  }
}

export default ZenAngularServicesDirectivesDoc;
