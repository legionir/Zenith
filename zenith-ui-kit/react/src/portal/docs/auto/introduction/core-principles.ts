// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/introduction/core-principles.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class CorePrinciples {
    constructor() {
        this.activePillar = signal('perf');
        this.pillars = [
            {
                id: 'perf',
                title: 'Zoneless & Web Components',
                icon: 'speed',
                summary: 'کامپوننت‌های زنیث مستقل از Zone.js اجرا می‌شوند و با Signals و Angular 21 SSR هماهنگ هستند.',
                contract: 'registerZenithComponents() + ChangeDetectionStrategy.OnPush',
            },
            {
                id: 'security',
                title: 'XSS Hardening & Cleanup',
                icon: 'security',
                summary: 'تمامی مقادیر ورودی از escapeHtml و sanitizeUrl عبور می‌کنند و لیسنرها در disconnectedCallback پاک می‌شوند.',
                contract: 'ZenBaseElement + escapeHtml() + sanitizeUrl()',
            },
            {
                id: 'rtl',
                title: 'RTL-First & Token Parity',
                icon: 'translate',
                summary: 'پشتیبانی بومی از فارسی، تاریخ جلالی و ارقام فارسی همراه با توکن‌های رنگ برای Light و Dark.',
                contract: ':root & [data-theme="dark"] + dir="ltr" code isolation',
            },
        ];
        this.apiRows = [
            { name: 'ZenBaseElement', kind: 'API', type: 'class', defaultValue: '—', description: 'کلاس پایه مشترک برای تمامی وب‌کامپوننت‌ها با پشتیبانی SSR و متدهای کمکی' },
            { name: 'escapeHtml(str)', kind: 'Method', type: 'string => string', defaultValue: '—', description: 'کدگذاری کاراکترهای خطرناک HTML پیش از درج در DOM' },
            { name: 'sanitizeUrl(url)', kind: 'Method', type: 'string => string', defaultValue: '"#"', description: 'اعتبارسنجی پروتکل لینک و مسدودسازی طرح‌های javascript: و data:' },
            { name: 'registerZenithComponents()', kind: 'Method', type: '() => void', defaultValue: '—', description: 'ثبت ایمن تمامی تگ‌های سفارشی <zen-*> در مرورگر' },
        ];
        this.vanillaSnippet = `<script type="module">
  import { registerZenithComponents } from '@zenith/components';
  registerZenithComponents();
</script>
<zen-card title="سلام زنیث">رابط کاربری استاندارد بدون وابستگی فریم‌ورک</zen-card>`;
        this.angularSnippet = `import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA, signal } from '@angular/core';
import { registerZenithComponents } from '@zenith/components';

registerZenithComponents();

@Component({
  selector: 'app-welcome',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`<zen-input [attr.value]="title()" label="عنوان"></zen-input>\`,
})
export class WelcomeComponent {
  readonly title = signal('زنیث ۲۱');
}`;
    }
}

CorePrinciples.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-6"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","اصول بنیادین"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","فلسفه وجودی، اصول طراحی اتمیک، استقلال از فریم‌ورک و استانداردهای کیفیت کیت رابط کاربری زنیث"]]]]],["e","section",{"class":"rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-5 space-y-4"},[],[],[],[["e","div",{"class":"flex flex-wrap items-center justify-between gap-2"},[],[],[],[["e","h2",{"class":"text-sm font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","کاوشگر تعاملی ستون‌های معماری زنیث"]]],["e","div",{"class":"flex flex-wrap gap-2"},[],[],[],[["for","pillar","pillars","pillar.id",[["e","button",{"type":"button","class":"px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer"},[[4,"class","((activePillar() === pillar.id) ? \"bg-indigo-600 text-white\" : \"bg-slate-100 dark:bg-[#18181B] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#27272A]\")"]],[["click","activePillar.set(pillar.id)"]],[],[["b",[" ","pillar.title"," "]]]]],null]]]]],["for","pillar","pillars","pillar.id",[["if",[["(activePillar() === pillar.id)",null,[["e","div",{"class":"rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#09090B] p-4 space-y-2"},[],[],[],[["e","div",{"class":"flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-semibold text-sm"},[],[],[],[["e","span",{"class":"material-icons text-[18px]"},[],[],[],[["b",["","pillar.icon",""]]]],["e","span",null,[],[],[],[["b",["","pillar.title",""]]]]]],["e","p",{"class":"text-xs text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["b",["","pillar.summary",""]]]],["e","div",{"class":"text-[11px] font-mono text-emerald-700 dark:text-emerald-400 pt-1","dir":"ltr"},[],[],[],[["b",[" Contract: ","pillar.contract"," "]]]]]]]]]]],null]]],["e","div",{"class":"grid gap-6"},[],[],[],[["e","div",{"class":"bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#27272A] rounded-xl p-6"},[],[],[],[["e","div",{"class":"flex items-center gap-3 mb-4"},[],[],[],[["e","div",{"class":"w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400"},[],[],[],[["e","span",{"class":"material-icons"},[],[],[],[["t","speed"]]]]],["e","h3",{"class":"text-lg font-medium text-slate-900 dark:text-slate-200"},[],[],[],[["t","عملکرد در بالاترین سطح (Zoneless + Native DOM)"]]]]],["e","p",{"class":"text-slate-600 dark:text-slate-400 text-sm leading-relaxed"},[],[],[],[["t"," زنیث با استفاده از Web Components بومی و عدم وابستگی به Zone.js در انگولار، بالاترین نرخ فریم و کمترین سربار پردازشی را برای برنامه‌های مدرن و رندر سمت سرور (SSR) به ارمغان می‌آورد. "]]]]],["e","div",{"class":"bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#27272A] rounded-xl p-6"},[],[],[],[["e","div",{"class":"flex items-center gap-3 mb-4"},[],[],[],[["e","div",{"class":"w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400"},[],[],[],[["e","span",{"class":"material-icons"},[],[],[],[["t","architecture"]]]]],["e","h3",{"class":"text-lg font-medium text-slate-900 dark:text-slate-200"},[],[],[],[["t","معماری ماژولار و امن"]]]]],["e","p",{"class":"text-slate-600 dark:text-slate-400 text-sm leading-relaxed"},[],[],[],[["t"," استفاده از رویکرد اتمیک در مدیریت وضعیت، ارث‌بری یکپارچه از "],["e","code",{"dir":"ltr"},[],[],[],[["t","ZenBaseElement"]]],["t"," و پاکسازی خودکار لیسنرها در "],["e","code",{"dir":"ltr"},[],[],[],[["t","disconnectedCallback()"]]],["t"," تضمین‌کننده پایداری در برنامه‌های تک‌صفحه‌ای است. "]]]]],["e","div",{"class":"bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#27272A] rounded-xl p-6"},[],[],[],[["e","div",{"class":"flex items-center gap-3 mb-4"},[],[],[],[["e","div",{"class":"w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400"},[],[],[],[["e","span",{"class":"material-icons"},[],[],[],[["t","palette"]]]]],["e","h3",{"class":"text-lg font-medium text-slate-900 dark:text-slate-200"},[],[],[],[["t","طراحی منسجم RTL + Dual Theme"]]]]],["e","p",{"class":"text-slate-600 dark:text-slate-400 text-sm leading-relaxed"},[],[],[],[["t"," استفاده از توکن‌های طراحی یکپارچه CSS، پشتیبانی هم‌زمان از حالت روشن و تاریک و جداسازی جهت "],["e","code",{"dir":"ltr"},[],[],[],[["t","LTR"]]],["t"," برای بلوک‌های کد و داده‌های عددی در کنار رابط کاربری راست‌چین فارسی. "]]]]]]],["e","zen-doc-api-table",{"title":"قراردادهای پایه و توکن‌های هسته"},[[0,"rows","apiRows"]],[],[],[]],["e","div",{"class":"space-y-4"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","نمونه پیاده‌سازی در Angular Standalone و HTML بومی"]]],["e","zen-code-block",{"language":"html"},[[0,"code","vanillaSnippet"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","angularSnippet"]],[],[],[]]]],["e","zen-doc-notes",{"ssrNote":"تمامی کلاس‌های Custom Element پیش از تعریف بررسی SSR دارند (ZenBaseElement) تا در Node.js خطای HTMLElement/window ایجاد نشود.","a11yNote":"المان‌های تعاملی دارای نقش ARIA، مدیریت فوکوس بازگشتی و کلید Escape استاندارد هستند.","edgeNote":"ثبت المان‌ها از طریق registerZenithComponents() از خطای ثبت تکراری جلوگیری می‌کند (idempotent)."},[],[],[],[]]]]];
CorePrinciples.__zenStyles = [];
