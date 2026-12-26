import { Component, CUSTOM_ELEMENTS_SCHEMA, signal } from '@angular/core';
import { ZenCodeBlock } from '../shared/zen-code-block';

@Component({
  selector: 'app-zen-otp-input-doc',
  standalone: true,
  imports: [ZenCodeBlock],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <div class="space-y-6">
      <div class="border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8">
        <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2">&lt;zen-otp-input&gt;</h1>
        <p class="text-slate-600 dark:text-slate-400">فیلد تخصصی ورود کدهای یکبارمصرف دسترسی (OTP) با تفکیک کاملا خودکار نویسه‌ها، انتقال پیوسته فوکوس مربی و فرمان‌پذیری هوشمند رویداد تکمیل (Complete)</p>
      </div>

      <!-- Live Interactive Demo -->
      <div class="rounded-xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] overflow-hidden">
        <div class="px-4 py-3 border-b border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181B] flex items-center justify-between">
          <span class="text-xs font-semibold text-slate-600 dark:text-slate-400">پیش‌نمایش زنده درگاه ورود پیامکی</span>
          <span class="text-xs text-slate-500">موبایل‌محور RTL</span>
        </div>
        <div class="p-6 bg-white dark:bg-[#09090b] grid grid-cols-1 md:grid-cols-2 gap-8 items-center justify-center">
          
          <!-- Sample Interactive Frame -->
          <div class="w-full max-w-sm border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] rounded-lg p-5 space-y-5 text-center">
            <span class="material-icons text-indigo-500 text-3xl">sms</span>
            <div class="space-y-1">
              <h4 class="text-xs font-semibold text-slate-800 dark:text-slate-200">کد اعتبارسنجی را وارد نمایید</h4>
              <p class="text-[10px] text-slate-500">یک بارکد ۴ رقمی از طریق پیامک به شماره تلفن همراه شما ارسال شد.</p>
            </div>

            <!-- OTP input box -->
            <div class="py-2">
              <zen-otp-input 
                id="sh-otp" 
                length="4" 
                [attr.value]="otpValue()"
                (input)="onOtpInput($event)"
                (zen-complete)="onOtpComplete($event)"
              ></zen-otp-input>
            </div>

            <div class="flex items-center justify-between text-[11px] pt-2 border-t border-slate-200/50 dark:border-[#27272A]/50">
              <button 
                (click)="resetOtp()" 
                class="text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors cursor-pointer">
                پاکسازی مجدد فیلد
              </button>
              <span class="text-indigo-600 dark:text-indigo-400 cursor-pointer hover:underline">ارسال مجدد کد دسترسی (۶۰ ثانیه)</span>
            </div>
          </div>

          <!-- Event Log Monitor -->
          <div class="w-full max-w-sm bg-white/60 dark:bg-[#121214]/60 border border-slate-200 dark:border-[#27272A] rounded-lg p-5 min-h-[170px] space-y-4">
            <h4 class="text-xs font-semibold text-slate-600 dark:text-slate-400 flex items-center justify-between select-none">
              <span>دیده‌بان رویدادهای تکمیل</span>
              <span class="px-2 py-0.5 rounded text-[10px] bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-mono">Listener</span>
            </h4>

            <div class="bg-white dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] rounded p-4 font-mono text-xs space-y-2">
              <p class="text-slate-600 dark:text-slate-400">Current Code: <span class="text-[#10B981]">"{{ otpValue() }}"</span></p>
              <p class="text-slate-600 dark:text-slate-400">Status: 
                @if (isComplete()) {
                  <span class="text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-50/40 dark:bg-emerald-950/40 px-2 py-0.5 rounded">تکمیل شده</span>
                } @else {
                  <span class="text-amber-600 dark:text-amber-400 bg-amber-50/40 dark:bg-amber-950/40 px-2 py-0.5 rounded">در حال نوشتن...</span>
                }
              </p>
              
              @if (isComplete()) {
                <p class="text-emerald-600 dark:text-emerald-400 text-[10px] leading-relaxed border-t border-slate-200 dark:border-[#27272A] pt-2 mt-2">
                  ✓ رویداد <code class="bg-slate-50 dark:bg-[#18181B] px-1 py-0.5 rounded text-[#F43F5E]">zen-complete</code> همراه با داده صادر گردید.
                </p>
              }
            </div>
          </div>

        </div>
      </div>

      <!-- Attributes documentation -->
      <div class="my-8">
        <h2 class="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">ویژگی‌های ورودی (zen-otp-input Attributes)</h2>
        <div class="overflow-x-auto rounded-lg border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214]">
          <table class="w-full text-right text-sm">
            <thead class="bg-slate-50 dark:bg-[#18181B] text-slate-700 dark:text-slate-300 border-b border-slate-200 dark:border-[#27272A]">
              <tr>
                <th class="p-3">ویژگی</th>
                <th class="p-3">نوع داده‌ای</th>
                <th class="p-3">مقدار پیش‌فرض</th>
                <th class="p-3 max-w-[300px]">توضیح</th>
              </tr>
            </thead>
            <tbody class="text-slate-600 dark:text-slate-400 divide-y divide-slate-200 dark:divide-[#27272A]">
              <tr>
                <td class="p-3 font-mono text-[#F43F5E] select-all">length</td>
                <td class="p-3">number | string</td>
                <td class="p-3">4</td>
                <td class="p-3">تعداد فیلدهای ورودی تفکیک‌شده (خانه‌های مربع‌وار پین‌کد)</td>
              </tr>
              <tr>
                <td class="p-3 font-mono text-[#F43F5E] select-all">value</td>
                <td class="p-3">string</td>
                <td class="p-3">''</td>
                <td class="p-3">رشته کاراکترهای تا به این لحظه تایپ‌شده توسط کاربر</td>
              </tr>
              <tr>
                <td class="p-3 font-mono text-[#F43F5E] select-all">disabled</td>
                <td class="p-3">boolean</td>
                <td class="p-3">false</td>
                <td class="p-3">قفل موقت تمامی مربع‌های پین‌کد به صورت سراسری هماهنگ شده</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Events -->
      <div class="my-8">
        <h2 class="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">رویدادها (Events)</h2>
        <div class="p-4 border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] rounded-lg space-y-4 text-sm">
          <div>
            <p class="text-slate-800 dark:text-slate-200 font-semibold font-mono text-[#10B981]">zen-complete</p>
            <p class="text-slate-600 dark:text-slate-400 mt-1">به محض تکمیل شدن رقم آخر رمز عبور ترشح و اطلاعات کاربر را صادر می‌نماید:</p>
            <pre class="bg-slate-50 dark:bg-[#18181B] p-2.5 rounded text-xs text-slate-700 dark:text-slate-300 font-mono mt-1 select-all">event.detail = &#123; value: '4921' &#125;</pre>
          </div>
        </div>
      </div>

      <div class="prose dark:prose-invert prose-slate max-w-none">
        <h2 class="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">الگوی راه‌اندازی اعلانی (HTML)</h2>
        <zen-code-block [snippets]="zenOtpInputSnippets" />
      </div>
    </div>
  `
})
export class ZenOtpInputDoc {
  otpValue = signal('');
  isComplete = signal(false);

  onOtpInput(event: Event) {
    const target = event.target as HTMLInputElement | null;
    this.otpValue.set(target?.value || '');
    this.isComplete.set(false);
  }

  onOtpComplete(event: Event) {
    const detail = (event as CustomEvent<{ value?: string }>).detail;
    this.otpValue.set(detail?.value || '');
    this.isComplete.set(true);
  }

  resetOtp() {
    this.otpValue.set('');
    this.isComplete.set(false);
    
    const element = document.getElementById('sh-otp') as (HTMLElement & { reset?: () => void }) | null;
    element?.reset?.();
  }

  readonly zenOtpInputSnippets = {
    angular: {
      language: 'html',
      code: `<zen-otp-input length="5" (zen-complete)="yourHandler($event)"></zen-otp-input>`,
    },
    react: {
      language: 'tsx',
      code: `import { ZenOtpInput } from '@zenith/ui-react';

export function OtpExample() {
  return (
    <ZenOtpInput
      length="5"
      onZenComplete={(event) => console.log('OTP complete', event)}
    />
  );
}`,
    },
    vue: {
      language: 'vue',
      code: `<script setup lang="ts">
function yourHandler(event: Event) {
  console.log('OTP complete', event);
}
</script>

<template>
  <zen-otp-input length="5" @zen-complete="yourHandler"></zen-otp-input>
</template>`,
    },
    vanilla: {
      language: 'html',
      code: `<zen-otp-input id="otp" length="5"></zen-otp-input>

<script type="module">
  document.getElementById('otp')?.addEventListener('zen-complete', (event) => {
    console.log('OTP complete', event.detail);
  });
</script>`,
    },
  };
}
