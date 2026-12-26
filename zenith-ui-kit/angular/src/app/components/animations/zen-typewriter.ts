import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, viewChild } from '@angular/core';
import { ZenTypewriter } from '@zenith/directives/zen-typewriter';
import { ZenCodeBlock } from '../shared/zen-code-block';
import { ZenDocApiRow, ZenDocApiTable, ZenDocNotes } from '../shared/zen-doc-helpers';

@Component({
  imports: [ZenCodeBlock, ZenDocApiTable, ZenDocNotes],
  selector: 'zen-typewriter-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-8" dir="rtl">
      <div class="border-b border-slate-200 dark:border-[#27272A] pb-4">
        <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2">zen-typewriter</h1>
        <p class="text-slate-600 dark:text-slate-400">نمایش متنی با افکت تایپ ماشین‌تحریر هنگام ورود به صفحه</p>
      </div>

      <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
        دایرکتیو <code class="font-mono text-rose-600 dark:text-rose-400" dir="ltr">zen-typewriter</code> متن تعیین‌شده را کاراکتر به کاراکتر با سرعت قابل تنظیم نمایش می‌دهد.
      </p>

      <section class="rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-base font-semibold text-slate-900 dark:text-slate-100">پیش‌نمایش</h2>
          <button type="button" (click)="restart()" class="px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-700 text-white">تکرار افکت</button>
        </div>
        <div #previewRoot class="rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181B] p-4 font-mono text-sm text-slate-900 dark:text-slate-100 min-h-12" dir="ltr">
          <div #typeTarget class="min-h-6"></div>
        </div>
      </section>

      <section class="space-y-3">
        <h2 class="text-lg font-semibold text-slate-900 dark:text-slate-100">مثال استفاده</h2>
        <zen-code-block [snippets]="htmlSnippets" />
      </section>

      <zen-doc-api-table [rows]="apiRows" />

      <zen-doc-notes
        ssrNote="با بررسی پشتیبانی IntersectionObserver تنها در مرورگر تایپ تدریجی را اجرا می‌کند."
        a11yNote="برای متون طولانی بهتر است متن کامل را در aria-label نگه دارید تا خوانش صفحه‌خوان قطعه‌قطعه نشود."
        edgeNote="اتریبیوت zen-typewriter پس از شروع تایپ حذف می‌شود تا از اجرای تکراری در اسکرول جلوگیری شود."
      />
    </div>
  `,
})
export class ZenTypewriterDoc implements AfterViewInit {
  private readonly previewRoot = viewChild.required<ElementRef<HTMLElement>>('previewRoot');
  private readonly typeTarget = viewChild.required<ElementRef<HTMLElement>>('typeTarget');

  readonly apiRows: readonly ZenDocApiRow[] = [
    { name: 'zen-typewriter', kind: 'Attribute', type: 'string', defaultValue: "''", description: 'متن نهایی که کاراکتر به کاراکتر نمایش داده می‌شود.' },
    { name: 'data-zen-speed', kind: 'Attribute', type: 'string (ms)', defaultValue: "'50'", description: 'فاصله زمانی بین چاپ هر کاراکتر بر حسب میلی‌ثانیه.' },
    { name: 'ZenTypewriter.apply(root)', kind: 'Method', type: '(root: HTMLElement) => void', defaultValue: '-', description: 'اتصال IntersectionObserver به المان‌های تایپ شونده درون root.' },
  ];

  ngAfterViewInit(): void {
    this.restart();
  }

  restart(): void {
    if (typeof window === 'undefined') return;
    const target = this.typeTarget().nativeElement;
    target.textContent = '';
    target.setAttribute('zen-typewriter', 'Welcome to Zenith UI Kit');
    target.setAttribute('data-zen-speed', '45');
    ZenTypewriter.apply(this.previewRoot().nativeElement);
  }

  readonly htmlSnippets = {
    angular: {
      language: 'html',
      code: `<div zen-typewriter="Welcome to Zenith" data-zen-speed="50"></div>

<script type="module">
  import { ZenTypewriter } from '@zenith/ui-elements';
  ZenTypewriter.apply(document.body);
</script>`,
    },
    react: {
      language: 'tsx',
      code: `import { useEffect, useRef } from 'react';
import { ZenTypewriter } from '@zenith/ui-elements';

export function TypewriterExample() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    ZenTypewriter.apply(rootRef.current);
  }, []);

  return (
    <div ref={rootRef}>
      <div zen-typewriter="Welcome to Zenith" data-zen-speed="50"></div>
    </div>
  );
}`,
    },
    vue: {
      language: 'vue',
      code: `<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { ZenTypewriter } from '@zenith/ui-elements';

const root = ref<HTMLElement | null>(null);

onMounted(() => {
  if (!root.value) return;
  ZenTypewriter.apply(root.value);
});
</script>

<template>
  <div ref="root">
    <div zen-typewriter="Welcome to Zenith" data-zen-speed="50"></div>
  </div>
</template>`,
    },
    vanilla: {
      language: 'html',
      code: `<div zen-typewriter="Welcome to Zenith" data-zen-speed="50"></div>

<script type="module">
  import { ZenTypewriter } from '@zenith/ui-elements';
  ZenTypewriter.apply(document.body);
</script>`,
    },
  };
}
