import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, signal, viewChild } from '@angular/core';
import { ZenHighlight } from '@zenith/directives/zen-highlight';
import { ZenCodeBlock } from '../shared/zen-code-block';
import { ZenDocApiRow, ZenDocApiTable, ZenDocNotes } from '../shared/zen-doc-helpers';

@Component({
  imports: [ZenCodeBlock, ZenDocApiTable, ZenDocNotes],
  selector: 'zen-highlight-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-8" dir="rtl">
      <div class="border-b border-slate-200 dark:border-[#27272A] pb-4">
        <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2">zen-highlight</h1>
        <p class="text-slate-600 dark:text-slate-400">برجسته‌سازی ایمن کلمات کلیدی در متن بدون ریسک XSS</p>
      </div>

      <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
        دایرکتیو <code class="font-mono text-rose-600 dark:text-rose-400" dir="ltr">zen-highlight</code> با پیمایش
        <code class="font-mono" dir="ltr">TreeWalker</code> روی گره‌های متنی، کلیدواژه‌ها را داخل تگ ایمن
        <code class="font-mono" dir="ltr">&lt;mark&gt;</code> قرار می‌دهد.
      </p>

      <section #previewRoot class="rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4">
        <div class="flex flex-wrap items-center gap-3">
          <label for="highlight-kw" class="text-xs font-medium text-slate-700 dark:text-slate-300">کلیدواژه:</label>
          <input
            id="highlight-kw"
            type="text"
            [value]="keyword()"
            (input)="onKeywordInput($event)"
            class="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-[#27272A] bg-white dark:bg-[#18181B] text-slate-900 dark:text-slate-100 text-xs"
          />
        </div>
        <p #highlightTarget zen-highlight="زنیث" data-zen-color="#fbbf24" class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed rounded-xl bg-slate-50 dark:bg-[#18181B] p-4 border border-slate-200 dark:border-[#27272A]">فریم‌ورک زنیث برای ساخت رابط‌های کاربری سریع و امن و با کارایی بالا طراحی شده است.</p>
      </section>

      <section class="space-y-3">
        <h2 class="text-lg font-semibold text-slate-900 dark:text-slate-100">مثال استفاده</h2>
        <zen-code-block [snippets]="htmlSnippets" />
      </section>

      <zen-doc-api-table [rows]="apiRows" />

      <zen-doc-notes
        ssrNote="در متد apply شرط typeof document === 'undefined' بررسی می‌شود و در SSR خطایی ایجاد نمی‌کند."
        a11yNote="از تگ استاندارد HTML <mark> همراه با کنتراست بالای متن تیره (#09090b) استفاده می‌شود."
        edgeNote="رنگ ورودی توسط RegExp اعتبارسنجی می‌شود و از تزریق innerHTML جلوگیری می‌گردد."
      />
    </div>
  `,
})
export class ZenHighlightDoc implements AfterViewInit {
  private static readonly SOURCE_TEXT =
    'فریم‌ورک زنیث برای ساخت رابط‌های کاربری سریع و امن و با کارایی بالا طراحی شده است.';

  readonly keyword = signal('زنیث');
  private readonly previewRoot = viewChild.required<ElementRef<HTMLElement>>('previewRoot');
  private readonly highlightTarget = viewChild.required<ElementRef<HTMLElement>>('highlightTarget');

  ngAfterViewInit(): void {
    this.applyHighlight();
  }

  onKeywordInput(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    this.keyword.set(target?.value ?? '');
    this.applyHighlight();
  }

  private applyHighlight(): void {
    if (typeof window === 'undefined') return;
    const el = this.highlightTarget().nativeElement;
    const keyword = this.keyword().trim();
    el.textContent = ZenHighlightDoc.SOURCE_TEXT;
    if (keyword) {
      el.setAttribute('zen-highlight', keyword);
      ZenHighlight.apply(this.previewRoot().nativeElement);
    } else {
      el.removeAttribute('zen-highlight');
    }
  }

  readonly apiRows: readonly ZenDocApiRow[] = [
    { name: 'zen-highlight', kind: 'Attribute', type: 'string', defaultValue: "''", description: 'کلمه یا عبارت کلیدی برای برجسته‌سازی در گره‌های متنی.' },
    { name: 'data-zen-color', kind: 'Attribute', type: 'CSS color', defaultValue: "'#fbbf24'", description: 'رنگ پس‌زمینه تگ <mark> (پس از اعتبارسنجی فرمت رنگ).' },
    { name: 'ZenHighlight.apply(root)', kind: 'Method', type: '(root: HTMLElement) => void', defaultValue: '-', description: 'جستجو و برجسته‌سازی ایمن کلمات درون المان‌های [zen-highlight].' },
  ];

  readonly htmlSnippets = {
    angular: {
      language: 'html',
      code: `<div zen-highlight="زنیث" data-zen-color="#fbbf24">فریمورک زنیث بسیار زیباست</div>

<script type="module">
  import { ZenHighlight } from '@zenith/ui-elements';
  ZenHighlight.apply(document.body);
</script>`,
    },
    react: {
      language: 'tsx',
      code: `import { useEffect, useRef } from 'react';
import { ZenHighlight } from '@zenith/ui-elements';

export function HighlightExample() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    ZenHighlight.apply(rootRef.current);
  }, []);

  return (
    <div ref={rootRef}>
      <div zen-highlight="زنیث" data-zen-color="#fbbf24">فریمورک زنیث بسیار زیباست</div>
    </div>
  );
}`,
    },
    vue: {
      language: 'vue',
      code: `<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { ZenHighlight } from '@zenith/ui-elements';

const root = ref<HTMLElement | null>(null);

onMounted(() => {
  if (!root.value) return;
  ZenHighlight.apply(root.value);
});
</script>

<template>
  <div ref="root">
    <div zen-highlight="زنیث" data-zen-color="#fbbf24">فریمورک زنیث بسیار زیباست</div>
  </div>
</template>`,
    },
    vanilla: {
      language: 'html',
      code: `<div zen-highlight="زنیث" data-zen-color="#fbbf24">فریمورک زنیث بسیار زیباست</div>

<script type="module">
  import { ZenHighlight } from '@zenith/ui-elements';
  ZenHighlight.apply(document.body);
</script>`,
    },
  };
}
