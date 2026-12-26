import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ZenCodeBlock } from '../shared/zen-code-block';
import { ZenDocApiRow, ZenDocApiTable, ZenDocNotes } from '../shared/zen-doc-helpers';

@Component({
  standalone: true,
  imports: [ZenCodeBlock, ZenDocApiTable, ZenDocNotes],
  selector: 'zen-tree-shaking',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6 text-right" dir="rtl">
      <div class="border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8">
        <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2">نصب انتخابی (Tree-Shaking)</h1>
        <p class="text-slate-600 dark:text-slate-400">وارد کردن اختصاصی ماژول‌ها برای کاهش حجم باندل نهایی در همهٔ حالت‌ها</p>
      </div>
      <div class="space-y-4">
        <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          به جای ثبت یکپارچهٔ تمام کامپوننت‌ها، می‌توانید فقط کامپوننت‌ها و ابزارهای مورد نیاز خود را ایمپورت و ثبت کنید تا باندلر کدهای استفاده‌نشده را حذف کند.
        </p>
        <zen-code-block [snippets]="treeShakeSnippets" />
        <zen-doc-api-table [rows]="apiRows" />
        <zen-doc-notes
          ssrNote="ایمپورت انتخابی کامپوننت‌ها حجم باندل سرور و کلاینت را به حداقل می‌رساند و زمان بوت SSR را کاهش می‌دهد."
          edgeNote="در ساختار ES Modules، فقط فایل‌هایی که در برنامه ارجاع داده شوند در خروجی نهایی esbuild/Vite باقی می‌مانند."
        />
      </div>
    </div>
  `
})
export class TreeShaking {
  readonly treeShakeSnippets = {
    angular: {
      language: 'typescript',
      code: `import { ZenButton } from '@zenith/ui-elements/components';
import { atom } from '@zenith/ui-elements';

if (typeof customElements !== 'undefined' && !customElements.get('zen-button')) {
  customElements.define('zen-button', ZenButton);
}

const counterAtom = atom(0);
console.log(counterAtom.get());`,
    },
    react: {
      language: 'tsx',
      code: `import { ZenButton } from '@zenith/ui-react';
import { atom } from '@zenith/ui-elements';

const counterAtom = atom(0);

export function CounterButton() {
  return (
    <ZenButton variant="primary" onClick={() => counterAtom.update((v) => v + 1)}>
      شمارنده: {counterAtom.get()}
    </ZenButton>
  );
}`,
    },
    vue: {
      language: 'vue',
      code: `<script setup lang="ts">
import { atom } from '@zenith/ui-elements';
import { useZenSignal } from '@zenith/ui-vue';

const counterAtom = atom(0);
const counter = useZenSignal(counterAtom);

function increment() {
  counterAtom.update((v) => v + 1);
}
</script>

<template>
  <zen-button variant="primary" @click="increment">
    شمارنده: {{ counter }}
  </zen-button>
</template>`,
    },
    vanilla: {
      language: 'html',
      code: `<zen-button id="counter-btn" variant="primary">شمارنده: 0</zen-button>

<script type="module">
  import { ZenButton } from '@zenith/ui-elements/components';
  import { atom } from '@zenith/ui-elements';

  if (!customElements.get('zen-button')) {
    customElements.define('zen-button', ZenButton);
  }

  const counterAtom = atom(0);
  const button = document.getElementById('counter-btn');

  button?.addEventListener('click', () => {
    counterAtom.update((v) => v + 1);
    button.textContent = 'شمارنده: ' + counterAtom.get();
  });
</script>`,
    },
  };

  readonly apiRows: readonly ZenDocApiRow[] = [
    { name: '@zenith/ui-elements/components', kind: 'API', type: 'Tree-shakable ESM', defaultValue: '-', description: 'صادرات بدون سایدافکت کامپوننت‌ها برای حذف خودکار ماژول‌های استفاده‌نشده' },
    { name: 'ZenButton / registerComponents / atom', kind: 'API', type: 'Named Exports', defaultValue: '-', description: 'ایمپورت مستقیم کامپوننت، تابع ثبت یا اتم وضعیت به صورت مجزا' },
    { name: '@zenith/ui-react', kind: 'API', type: 'React Wrappers', defaultValue: '-', description: 'کامپوننت‌های wrapper سبک که هر کدام فقط Custom Element متناظر را می‌سازند' }
  ];
}
export default TreeShaking;
