// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/dx/dx-docs.ts by react/scripts/generate-docs.mjs — do not edit.
import { inject, signal } from "@portal-docs/runtime";
import { ZenNotificationService } from "@portal-docs/ng-services";
import { validateZenField } from "@portal-docs/zen-shim";
export class ZenPageStateDoc {
    constructor() {
        this.notifications = inject(ZenNotificationService);
        this.states = ['loading', 'loaded', 'empty', 'error'];
        this.state = signal('loaded');
        this.apiRows = [
            { name: 'state', kind: 'Attribute', type: "'loading' | 'loaded' | 'empty' | 'error'", defaultValue: "'loaded'", description: 'وضعیت کنونی صفحه برای نمایش اسکلت، محتوا، خالی یا خطا' },
            { name: 'empty-title / empty-subtitle', kind: 'Attribute', type: 'string', defaultValue: '—', description: 'متن عنوان و زیرعنوان در حالت empty' },
            { name: 'error-title', kind: 'Attribute', type: 'string', defaultValue: '—', description: 'عنوان خطا در حالت error' },
            { name: 'zen-retry', kind: 'Event', type: 'CustomEvent<void>', defaultValue: '—', description: 'انتشار هنگام کلیک روی دکمه تلاش مجدد' },
        ];
        this.snippet = `<zen-page-state
  state="error"
  error-title="خطا در بارگذاری"
  (zen-retry)="reload()">
  <div>محتوای اصلی</div>
</zen-page-state>`;
    }
    onRetry() {
        this.state.set('loading');
        this.notifications.info('در حال تلاش مجدد...');
        setTimeout(() => this.state.set('loaded'), 600);
    }
}
export class ZenDxOverviewDoc {
    constructor() {
        this.sampleEmail = signal('');
        this.validationError = signal(null);
        this.apiRows = [
            { name: 'validateZenField(val, rules)', kind: 'Method', type: 'string | null', defaultValue: 'null', description: 'ارزیابی قوانین required، minLength، maxLength و pattern' },
            { name: 'scorePasswordStrength(pwd)', kind: 'Method', type: '{ score: number; label: string }', defaultValue: '—', description: 'امتیازدهی ۰ تا ۴ برای قدرت گذرواژه' },
            { name: 'ZenLayoutEngine / ZenThemeProvider', kind: 'API', type: 'DX Helper', defaultValue: '—', description: 'ساخت شِل چیدمان و مدیریت متغیرهای تم در زمان اجرا' },
            { name: 'ZenFormFactory / ZenListFactory / ZenModalSystem', kind: 'API', type: 'Factory', defaultValue: '—', description: 'تولید سریع فرم، لیست قابل فیلتر و مودال‌های تایید' },
        ];
        this.snippet = `import {
  ZenLayoutEngine,
  ZenModalSystem,
  ZenThemeProvider,
  ZenFormFactory,
  ZenListFactory
} from '@zenith/dx';`;
    }
    onInput(event) {
        const value = event.target.value;
        this.sampleEmail.set(value);
        const err = validateZenField(value, 'required|pattern:^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$');
        this.validationError.set(err);
    }
}

ZenPageStateDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","<zen-page-state> — مدیریت وضعیت صفحه"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","نمایش یکپارچه حالت‌های loading، loaded، empty و error همراه با رویداد تلاش مجدد."]]]]],["e","div",{"class":"flex flex-wrap gap-2"},[],[],[],[["for","s","states","s",[["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg text-xs font-mono cursor-pointer"},[[4,"class","((state() === s) ? \"bg-indigo-600 text-white\" : \"bg-slate-200 dark:bg-[#27272A] text-slate-800 dark:text-slate-200\")"]],[["click","state.set(s)"]],[],[["b",[" ","s"," "]]]]],null]]],["e","zen-page-state",{"empty-title":"داده‌ای برای نمایش وجود ندارد","empty-subtitle":"فیلترهای جستجو را تغییر دهید.","error-title":"خطا در دریافت اطلاعات از سرور"},[[1,"state","state()"]],[["zen-retry","onRetry()"]],[],[["e","div",{"class":"p-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-sm"},[],[],[],[["t"," محتوای اصلی صفحه با موفقیت بارگذاری شده است. "]]]]],["e","zen-doc-api-table",{"title":"جدول API کامپوننت zen-page-state"},[[0,"rows","apiRows"]],[],[],[]],["e","zen-code-block",{"language":"html"},[[0,"code","snippet"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"اسلات محتوای اصلی و وضعیت اولیه در SSR رندر می‌شوند و تغییر وضعیت با سیگنال یا صفت state بدون فلش رخ می‌دهد.","a11yNote":"وضعیت بارگذاری و خطا با متن توصیفی خوانا و دکمه تلاش مجدد استاندارد رندر می‌شود.","edgeNote":"هنگام جابه‌جایی به حالت error و کلیک روی تلاش مجدد، شنونده قبلی تکرار نشده و حافظه حفظ می‌شود."},[],[],[],[]]]]];
ZenPageStateDoc.__zenStyles = [];
ZenDxOverviewDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","ابزارهای توسعه‌دهنده (Zenith DX)"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","مجموعه ابزارهای ساخت فرم، لیست قابل جستجو، مودال‌های Promise-based، چیدمان و سفارشی‌سازی تم."]]]]],["e","div",{"class":"p-4 rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181b]/40 space-y-3"},[],[],[],[["e","div",{"class":"text-sm font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","تست زنده اعتبارسنجی validateZenField"]]],["e","div",{"class":"flex flex-wrap gap-2 items-center"},[],[],[],[["e","input",{"type":"text","placeholder":"example@domain.com","dir":"ltr","aria-label":"ایمیل آزمایشی","class":"px-3 py-2 rounded-lg border border-slate-300 dark:border-[#27272A] bg-white dark:bg-[#09090B] text-slate-900 dark:text-slate-100 text-sm outline-none focus:border-indigo-500"},[[0,"value","sampleEmail()"]],[["input","onInput($event)"]],[],[]],["e","span",{"class":"text-xs"},[[4,"class","(validationError() ? \"text-rose-500\" : \"text-emerald-600 dark:text-emerald-400\")"]],[],[],[["b",[" ","(validationError() || \"معتبر است\")"," "]]]]]]]],["e","zen-doc-api-table",{"title":"جدول API بسته @zenith/dx"},[[0,"rows","apiRows"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","snippet"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"توابع validateZenField و scorePasswordStrength کاملاً خالص هستند و موتورهای DOM تنها هنگام اجرا در مرورگر گره می‌سازند.","a11yNote":"مودال‌های ساخته شده با ZenModalSystem دارای کلید Escape و پاکسازی شنونده هنگام بستن هستند.","edgeNote":"اعتبارسنجی الگوها (pattern:) با try/catch محافظت شده است تا در صورت regex نامعتبر برنامه کرش نکند."},[],[],[],[]]]]];
ZenDxOverviewDoc.__zenStyles = [];
