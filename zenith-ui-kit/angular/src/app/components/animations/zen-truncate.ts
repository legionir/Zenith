import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, signal, viewChild } from '@angular/core';
import { ZenTruncate } from '@zenith/directives/zen-truncate';
import { ZenCodeBlock } from '../shared/zen-code-block';
import { ZenDocApiRow, ZenDocApiTable, ZenDocNotes } from '../shared/zen-doc-helpers';

@Component({
  imports: [ZenCodeBlock, ZenDocApiTable, ZenDocNotes],
  selector: 'zen-truncate-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-8" dir="rtl">
      <div class="border-b border-slate-200 dark:border-[#27272A] pb-4">
        <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2">zen-truncate</h1>
        <p class="text-slate-600 dark:text-slate-400">کوتاه‌سازی متن چندخطی با سه‌نقطه (Line Clamp)</p>
      </div>

      <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
        دایرکتیو <code class="font-mono text-rose-600 dark:text-rose-400" dir="ltr">zen-truncate</code> تعداد خطوط نمایش متن را محدود کرده و
        بقیه متن را به‌صورت خودکار با <code class="font-mono" dir="ltr">text-overflow: ellipsis</code> خلاصه می‌کند.
      </p>

      <section #previewRoot class="rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4">
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-medium text-slate-700 dark:text-slate-300">تعداد خطوط:</span>
          @for (count of [1, 2, 3]; track count) {
            <button
              type="button"
              (click)="setLines(count)"
              class="px-3 py-1 rounded-lg text-xs border transition-colors"
              [class.bg-indigo-600]="lines() === count"
              [class.text-white]="lines() === count"
              [class.border-indigo-600]="lines() === count"
              [class.border-slate-300]="lines() !== count"
              [class.dark:border-[#27272A]]="lines() !== count"
            >
              {{ count }} خط
            </button>
          }
        </div>
        <p
          #truncateTarget
          zen-truncate="2"
          class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed rounded-xl bg-slate-50 dark:bg-[#18181B] p-4 border border-slate-200 dark:border-[#27272A] overflow-hidden"
        >
          این یک متن نمونه نسبتا طولانی است که برای نمایش عملکرد کوتاه‌سازی خودکار چندخطی در کارت‌ها، لیست محصولات، پیش‌نمایش مقالات و جداول داده‌ای بدون بهم ریختن چیدمان راست‌چین و چپ‌چین استفاده می‌شود.
        </p>
      </section>

      <section class="space-y-3">
        <h2 class="text-lg font-semibold text-slate-900 dark:text-slate-100">مثال استفاده</h2>
        <zen-code-block [snippets]="htmlSnippets" />
      </section>

      <zen-doc-api-table [rows]="apiRows" />

      <zen-doc-notes
        ssrNote="پس از اجرای apply استایل‌های -webkit-line-clamp به‌صورت مستقیم روی المان اعمال می‌شوند و بدون نیاز به رصد اسکرول عمل می‌کند."
        a11yNote="متن کامل همچنان در DOM باقی می‌ماند و برای صفحه‌خوان‌ها یا ویژگی title قابل دسترس است."
        edgeNote="برای عملکرد صحیح، المان هدف نباید ارتفاع ثابت کوچک‌تر از ارتفاع خطوط داشته باشد."
      />
    </div>
  `,
})
export class ZenTruncateDoc implements AfterViewInit {
  readonly lines = signal(2);
  private readonly previewRoot = viewChild.required<ElementRef<HTMLElement>>('previewRoot');
  private readonly target = viewChild.required<ElementRef<HTMLElement>>('truncateTarget');

  readonly apiRows: readonly ZenDocApiRow[] = [
    { name: 'zen-truncate', kind: 'Attribute', type: 'number (string)', defaultValue: "'1'", description: 'تعداد خطوط مجاز پیش از کوتاه شدن متن.' },
    { name: 'ZenTruncate.apply(root)', kind: 'Method', type: '(root: HTMLElement) => void', defaultValue: '-', description: 'اعمال استایل‌های Line Clamp به تمام المان‌های [zen-truncate] درون root.' },
  ];

  ngAfterViewInit(): void {
    this.setLines(2);
  }

  setLines(count: number): void {
    if (typeof window === 'undefined') return;
    this.lines.set(count);
    const el = this.target().nativeElement;
    el.setAttribute('zen-truncate', String(count));
    ZenTruncate.apply(this.previewRoot().nativeElement);
  }

  readonly htmlSnippets = {
    angular: {
      language: 'html',
      code: `<p zen-truncate="2">
  متن بسیار طولانی که پس از دو خط با سه‌نقطه کوتاه می‌شود.
</p>

<script type="module">
  import { ZenTruncate } from '@zenith/ui-elements';
  ZenTruncate.apply(document.body);
</script>`,
    },
    react: {
      language: 'tsx',
      code: `import { useEffect, useRef } from 'react';
import { ZenTruncate } from '@zenith/ui-elements';

export function TruncateExample() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    ZenTruncate.apply(rootRef.current);
  }, []);

  return (
    <div ref={rootRef}>
      <p zen-truncate="2">متن بسیار طولانی که پس از دو خط با سه‌نقطه کوتاه می‌شود.</p>
    </div>
  );
}`,
    },
    vue: {
      language: 'vue',
      code: `<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { ZenTruncate } from '@zenith/ui-elements';

const root = ref<HTMLElement | null>(null);

onMounted(() => {
  if (!root.value) return;
  ZenTruncate.apply(root.value);
});
</script>

<template>
  <div ref="root">
    <p zen-truncate="2">
      متن بسیار طولانی که پس از دو خط با سه‌نقطه کوتاه می‌شود.
    </p>
  </div>
</template>`,
    },
    vanilla: {
      language: 'html',
      code: `<p zen-truncate="2">
  متن بسیار طولانی که پس از دو خط با سه‌نقطه کوتاه می‌شود.
</p>

<script type="module">
  import { ZenTruncate } from '@zenith/ui-elements';
  ZenTruncate.apply(document.body);
</script>`,
    },
  };
}
