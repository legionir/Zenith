// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/tokens/zen-theme.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
import { ThemeRegistry, Zen, ToastManager } from "@portal-docs/zen-shim";
export class ZenThemeDoc {
    constructor() {
        this.userPrimary500 = signal('#eab308');
        this.userPrimary600 = signal('#ca8a04');
        this.userSurface = signal('#09090b');
        this.userRadius = signal('8px');
        this.brandPresets = [
            { id: 'gold', name: 'قالب برند طلا (Gold Lux)', primary500: '#d97706', primary600: '#b45309', surface: '#0a0a0a', radius: '4px' },
            { id: 'nature', name: 'قالب سبز (Nature Clean)', primary500: '#10b981', primary600: '#059669', surface: '#060f0e', radius: '16px' },
            { id: 'crimson', name: 'قالب سرخ (Crimson Core)', primary500: '#dc2626', primary600: '#b91c1c', surface: '#0f0505', radius: '8px' }
        ];
        this.apiRows = [
            { name: 'ThemeRegistry.register(name, config)', kind: 'Method', type: 'void', defaultValue: '-', description: 'ثبت یک تم جدید با پالت رنگ، شعاع گوشه و فونت اختصاصی در زمان اجرا' },
            { name: 'ThemeRegistry.apply(name)', kind: 'Method', type: 'boolean', defaultValue: 'false', description: 'اعمال تم ثبت‌شده روی ریشه سند (document.documentElement)' },
            { name: 'Zen.config({ theme })', kind: 'API', type: 'ZenConfig', defaultValue: '-', description: 'تنظیم و فعال‌سازی سراسری تم در کل اپلیکیشن Zenith' },
            { name: '[data-theme="dark"]', kind: 'CSS Token', type: 'selector', defaultValue: 'auto', description: 'انتخابگر استاندارد حالت تاریک در DOM' }
        ];
        this.snippet = `import { ThemeRegistry, Zen, ToastManager } from '@zenith/index';

ThemeRegistry.register('brand-gold', {
  colors: {
    primary: { 500: '#d97706', 600: '#b45309' },
    surface: '#0a0a0a',
    text: '#f5f0e8'
  },
  radius: { md: '4px', lg: '8px' },
  fonts: { sans: "'Vazirmatn', sans-serif" }
});

Zen.config({ theme: 'brand-gold' });
ToastManager.success('تم اختصاصی با موفقیت بارگذاری شد!');`;
    }
    applyPreset(preset) {
        this.userPrimary500.set(preset.primary500);
        this.userPrimary600.set(preset.primary600);
        this.userSurface.set(preset.surface);
        this.userRadius.set(preset.radius);
        this.applyCustomTheme();
    }
    onColorChange(event, shade) {
        const target = event.target;
        if (shade === '500')
            this.userPrimary500.set(target.value);
        if (shade === '600')
            this.userPrimary600.set(target.value);
        if (shade === 'surface')
            this.userSurface.set(target.value);
    }
    onTextChange(event, shade) {
        const target = event.target;
        if (shade === '500')
            this.userPrimary500.set(target.value);
        if (shade === '600')
            this.userPrimary600.set(target.value);
        if (shade === 'surface')
            this.userSurface.set(target.value);
    }
    onRadiusChange(event) {
        const target = event.target;
        this.userRadius.set(target.value);
    }
    applyCustomTheme() {
        ThemeRegistry.register('custom-playground-theme', {
            colors: {
                primary: {
                    500: this.userPrimary500(),
                    600: this.userPrimary600()
                },
                surface: this.userSurface(),
                text: '#f8fafc'
            },
            radius: {
                md: this.userRadius(),
                lg: this.userRadius()
            }
        });
        Zen.config({ theme: 'custom-playground-theme' });
        ToastManager.success('تم ویژه با موفقیت تولید و اعمال گشت');
    }
}
export default ZenThemeDoc;

ZenThemeDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl","id":"zen-theme-doc-container"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8 font-sans"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","سفارشی‌سازی تم (Theme Customization)"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","راهنما و ابزار کنترل ایجاد، پیکربندی و اعمال تم اختصاصی برند به صورت زنده در سیستم Zenith"]]]]],["e","div",{"class":"p-4 bg-indigo-50/70 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-500/15 rounded-2xl flex items-start gap-3 text-slate-700 dark:text-slate-300 font-sans"},[],[],[],[["e","span",{"class":"material-icons text-indigo-600 dark:text-indigo-400 mt-1"},[],[],[],[["t","palette"]]],["e","div",{"class":"space-y-1"},[],[],[],[["e","p",{"class":"font-semibold text-sm text-slate-900 dark:text-slate-100"},[],[],[],[["t","ثبت هوشمند به صورت Runtime (Dynamic Registration)"]]],["e","p",{"class":"text-xs text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," با استفاده از کلاس "],["e","code",{"class":"bg-indigo-900/20 text-indigo-700 dark:text-indigo-400 px-1 rounded text-[10px] font-mono","dir":"ltr"},[],[],[],[["t","ThemeRegistry"]]],["t"," می‌توانید در زمان اجرا تم‌های برند را ثبت و روی تمام وب‌کامپوننت‌ها اعمال کنید. "]]]]]]],["e","div",{"class":"grid grid-cols-1 lg:grid-cols-2 gap-6 font-sans"},[],[],[],[["e","div",{"class":"bg-white dark:bg-[#18181b]/40 border border-slate-200 dark:border-[#27272A] rounded-2xl p-6 space-y-4"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-slate-900 dark:text-slate-200 border-b border-slate-200 dark:border-[#27272A] pb-2 flex items-center gap-1.5"},[],[],[],[["e","span",{"class":"material-icons text-indigo-500 dark:text-indigo-400 text-sm"},[],[],[],[["t","settings_suggest"]]],["t"," کارگاه ساخت زنده تم شخصی برند (Custom Theme Factory) "]]],["e","p",{"class":"text-xs text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," کدهای رنگ زیر را تغییر دهید و دکمه اعمال تم را بزنید: "]]],["e","div",{"class":"bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-4"},[],[],[],[["e","div",{"class":"space-y-2"},[],[],[],[["e","span",{"class":"block text-[11px] text-slate-400"},[],[],[],[["t","قالب‌های از پیش‌آماده (Presets):"]]],["e","div",{"class":"flex flex-wrap gap-2"},[],[],[],[["for","preset","brandPresets","preset.name",[["e","button",{"type":"button","class":"bg-slate-900 hover:bg-slate-800/80 border border-slate-800 text-slate-300 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all"},[],[["click","applyPreset(preset)"]],[],[["e","span",{"class":"w-2.5 h-2.5 rounded-full"},[[3,"backgroundColor","preset.primary500"]],[],[],[]],["b",[" ","preset.name"," "]]]]],null]]]]],["e","hr",{"class":"border-slate-800"},[],[],[],[]],["e","div",{"class":"grid grid-cols-2 gap-4"},[],[],[],[["e","div",null,[],[],[],[["e","label",{"for":"color-500-input","class":"block text-[10px] text-slate-400 mb-1"},[],[],[],[["t","رنگ ۵۰۰ اصلی (پایه برند):"]]],["e","div",{"class":"flex gap-1"},[],[],[],[["e","input",{"id":"color-500-picker","aria-label":"انتخاب‌گر رنگ ۵۰۰","type":"color","class":"w-8 h-8 rounded border-none cursor-pointer bg-transparent shrink-0"},[[0,"value","userPrimary500()"]],[["input","onColorChange($event, \"500\")"]],[],[]],["e","input",{"id":"color-500-input","type":"text","class":"w-full bg-slate-900 border border-slate-800 rounded px-2 text-xs text-slate-200 text-left font-mono","dir":"ltr"},[[0,"value","userPrimary500()"]],[["input","onTextChange($event, \"500\")"]],[],[]]]]]],["e","div",null,[],[],[],[["e","label",{"for":"color-600-input","class":"block text-[10px] text-slate-400 mb-1"},[],[],[],[["t","رنگ ۶۰۰ اصلی (پررنگ):"]]],["e","div",{"class":"flex gap-1"},[],[],[],[["e","input",{"id":"color-600-picker","aria-label":"انتخاب‌گر رنگ ۶۰۰","type":"color","class":"w-8 h-8 rounded border-none cursor-pointer bg-transparent shrink-0"},[[0,"value","userPrimary600()"]],[["input","onColorChange($event, \"600\")"]],[],[]],["e","input",{"id":"color-600-input","type":"text","class":"w-full bg-slate-900 border border-slate-800 rounded px-2 text-xs text-slate-200 text-left font-mono","dir":"ltr"},[[0,"value","userPrimary600()"]],[["input","onTextChange($event, \"600\")"]],[],[]]]]]]]],["e","div",{"class":"grid grid-cols-2 gap-4"},[],[],[],[["e","div",null,[],[],[],[["e","label",{"for":"surface-input","class":"block text-[10px] text-slate-400 mb-1"},[],[],[],[["t","پس‌زمینه سطح (Surface):"]]],["e","div",{"class":"flex gap-1"},[],[],[],[["e","input",{"id":"surface-picker","aria-label":"انتخاب‌گر رنگ سطح","type":"color","class":"w-8 h-8 rounded border-none cursor-pointer bg-transparent shrink-0"},[[0,"value","userSurface()"]],[["input","onColorChange($event, \"surface\")"]],[],[]],["e","input",{"id":"surface-input","type":"text","class":"w-full bg-slate-900 border border-slate-800 rounded px-2 text-xs text-slate-200 text-left font-mono","dir":"ltr"},[[0,"value","userSurface()"]],[["input","onTextChange($event, \"surface\")"]],[],[]]]]]],["e","div",null,[],[],[],[["e","label",{"for":"radius-select","class":"block text-[10px] text-slate-400 mb-1"},[],[],[],[["t","شعاع گوشه متوسط (MD):"]]],["e","select",{"id":"radius-select","class":"w-full bg-slate-900 border border-slate-800 rounded p-1.5 text-xs text-slate-200 outline-none"},[[0,"value","userRadius()"]],[["change","onRadiusChange($event)"]],[],[["e","option",{"value":"0px"},[],[],[],[["t","۰ پیکسل (کاملاً تخت و زاویه‌دار)"]]],["e","option",{"value":"4px"},[],[],[],[["t","۴ پیکسل (لوکس تیز)"]]],["e","option",{"value":"8px"},[],[],[],[["t","۸ پیکسل (استاندارد)"]]],["e","option",{"value":"16px"},[],[],[],[["t","۱۶ پیکسل (خمیده فانتزی)"]]]]]]]]],["e","div",{"class":"pt-2"},[],[],[],[["e","button",{"type":"button","class":"w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl py-2.5 transition-all shadow-md shadow-indigo-600/10 flex items-center justify-center gap-1.5"},[],[["click","applyCustomTheme()"]],[],[["e","span",{"class":"material-icons text-sm"},[],[],[],[["t","auto_awesome"]]],["t"," ثبت و اعمال تم شخصی برند در Zenith "]]]]]]]]],["e","div",{"class":"bg-white dark:bg-[#18181b]/40 border border-slate-200 dark:border-[#27272A] rounded-2xl p-6 space-y-4"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-slate-900 dark:text-slate-200 border-b border-slate-200 dark:border-[#27272A] pb-2"},[],[],[],[["t","سند خمش و رنگ‌های فعال شما"]]],["e","p",{"class":"text-xs text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," المان‌های آزمایشی زیر از متغیرهای ریشه Zenith ارجاع می‌گیرند و فوراً نسبت به تم انتخابی شما واکنش می‌دهند: "]]],["e","div",{"class":"p-6 rounded-2xl border border-slate-300 dark:border-slate-800 space-y-4 transition-all","style":"background-color: var(--zen-surface)"},[],[],[],[["e","div",{"class":"space-y-1"},[],[],[],[["e","h4",{"class":"text-sm font-bold text-right","style":"color: var(--zen-text)"},[],[],[],[["t","کارت بومی ارجاعی زنیث"]]],["e","p",{"class":"text-[11px]","style":"color: var(--zen-text-muted)"},[],[],[],[["t","خمیدگی‌های لبه و پس‌زمینه کارت تماماً از متغیر تأمین می‌شود."]]]]],["e","div",{"class":"flex gap-2"},[],[],[],[["e","button",{"type":"button","class":"text-white text-xs font-bold px-4 py-2 hover:opacity-90 transition-all flex items-center gap-1 shadow-md","style":"background-color: var(--zen-primary-500); border-radius: var(--zen-radius-md)"},[],[],[],[["e","span",{"class":"material-icons text-xs w-auto h-auto leading-none"},[],[],[],[["t","star"]]],["t"," رنگ ۵۰۰ "]]],["e","button",{"type":"button","class":"text-white text-xs font-bold px-4 py-2 hover:opacity-90 transition-all","style":"background-color: var(--zen-primary-600); border-radius: var(--zen-radius-md)"},[],[],[],[["t"," رنگ ۶۰۰ "]]]]],["e","div",{"class":"text-[10px] text-left font-mono border-t border-slate-700/20 pt-3","style":"color: var(--zen-text-subtle)","dir":"ltr"},[],[],[],[["t"," Active Variables Connected Successfully "]]]]]]]]],["e","div",{"class":"bg-white dark:bg-[#18181b]/40 border border-slate-200 dark:border-[#27272A] rounded-2xl p-6 font-sans"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-slate-900 dark:text-slate-200 mb-3 flex items-center gap-1.5 border-b border-slate-200 dark:border-[#27272A] pb-3"},[],[],[],[["e","span",{"class":"material-icons text-sm text-indigo-500 dark:text-indigo-400"},[],[],[],[["t","code"]]],["t"," نمونه کد ثبت و اعمال تم "]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","snippet"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"متدهای ThemeRegistry.register و Zen.config از typeof document محافظت شده‌اند و در SSR خطایی ایجاد نمی‌کنند.","edgeNote":"هنگام اعمال تم سفارشی، حتماً تضاد رنگ متن (--zen-text) و پس‌زمینه (--zen-surface) را برای خوانایی حفظ کنید."},[],[],[],[]]]]];
ZenThemeDoc.__zenStyles = [];
