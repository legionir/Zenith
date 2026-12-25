// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/i18n/zen-i18n.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal, computed, effect } from "@portal-docs/runtime";
import { ZenI18n } from "@portal-docs/zen-shim";
export class ZenI18nDoc {
    constructor() {
        this.currentLang = signal('fa');
        this.userName = signal('پویا');
        this.itemQuantity = signal(3);
        this.textWelcome = computed(() => {
            this.currentLang();
            return ZenI18n.t('welcome');
        });
        this.textGreeting = computed(() => {
            this.currentLang();
            return ZenI18n.t('user.greeting', { name: this.userName() });
        });
        this.textCartItems = computed(() => {
            this.currentLang();
            return ZenI18n.t('cart.items', { count: this.itemQuantity() });
        });
        this.apiRows = [
            { name: 'ZenI18n.init(config)', kind: 'Method', type: 'Promise<void>', defaultValue: '-', description: 'مقداردهی اولیه زبان فعال و زبان جایگزین' },
            { name: 'ZenI18n.load(locale, dict)', kind: 'Method', type: 'void', defaultValue: '-', description: 'ثبت دیکشنری کلید-مقدار برای یک زبان مشخص' },
            { name: 'ZenI18n.setLocale(locale)', kind: 'Method', type: 'void', defaultValue: "'fa'", description: 'تغییر زبان فعال در زمان اجرا' },
            { name: 'ZenI18n.t(key, params?)', kind: 'Method', type: 'string', defaultValue: 'key', description: 'ترجمه کلید همراه با جایگذاری پارامترها و پشتیبانی جمع' },
            { name: '[zen-t]', kind: 'API', type: 'Angular Directive', defaultValue: '-', description: 'دایرکتیو مستقیم انگولار برای بایند خودکار متن ترجمه در قالب' }
        ];
        this.initCode = `import { ZenI18n } from '@zenith/index';

await ZenI18n.init({ locale: 'fa', fallback: 'en', lazy: true });

ZenI18n.load('fa', {
  'welcome': 'خوش آمدید',
  'user.greeting': 'سلام {{name}} عزیز',
  'cart.items': 'شما {{count}} آیتم دارید'
});`;
        this.angularHtmlCode = `<span zen-t="welcome"></span>
<span zen-t="user.greeting" [zen-t-name]="userName()"></span>`;
        effect(() => {
            ZenI18n.setLocale(this.currentLang());
        });
    }
    ngOnInit() {
        ZenI18n.load('fa', {
            'welcome': 'خوش آمدید',
            'user.greeting': 'سلام {{name}} عزیز',
            'cart.items': 'شما {{count}} آیتم دارید',
            'cart.items_plural': 'شما {{count}} آیتم در سبد دارید'
        });
        ZenI18n.load('en', {
            'welcome': 'Welcome',
            'user.greeting': 'Hello dear {{name}}',
            'cart.items': 'You have {{count}} item',
            'cart.items_plural': 'You have {{count}} items in cart'
        });
    }
    switchLang(lang) {
        this.currentLang.set(lang);
    }
    updateName(event) {
        const value = event.target.value;
        this.userName.set(value || 'پویا');
    }
    updateQuantity(event) {
        const value = parseInt(event.target.value, 10);
        this.itemQuantity.set(isNaN(value) ? 3 : value);
    }
}
export default ZenI18nDoc;

ZenI18nDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl","id":"zen-i18n-doc-container"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2 font-sans"},[],[],[],[["t","سیستم ترجمه و محلی‌سازی (ZenI18n)"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400 font-sans"},[],[],[],[["t","مدیریت ترجمه‌ها همراه با جایگذاری متغیرها، جمع خودکار و همگام‌سازی واکنشی"]]]]],["e","div",{"class":"grid grid-cols-1 lg:grid-cols-2 gap-6 font-sans"},[],[],[],[["e","div",{"class":"bg-white dark:bg-[#18181b]/40 border border-slate-200 dark:border-[#27272A] rounded-2xl p-6 space-y-6"},[],[],[],[["e","div",{"class":"flex items-center gap-2 pb-3 border-b border-slate-200 dark:border-[#27272A] justify-between"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5"},[],[],[],[["e","span",{"class":"material-icons text-sm"},[],[],[],[["t","translate"]]],["t"," پنل تعاملی زبان و ویژگی‌ها "]]],["e","div",{"class":"flex items-center bg-slate-900 rounded-lg p-0.5 border border-slate-800"},[],[],[],[["e","button",{"type":"button","class":"px-3 py-1 rounded text-xs transition-colors"},[[4,"class","((currentLang() === \"fa\") ? \"bg-indigo-600 text-white font-bold\" : \"text-slate-400 hover:text-slate-100\")"]],[["click","switchLang(\"fa\")"]],[],[["t","فارسی"]]],["e","button",{"type":"button","class":"px-3 py-1 rounded text-xs transition-colors"},[[4,"class","((currentLang() === \"en\") ? \"bg-indigo-600 text-white font-bold\" : \"text-slate-400 hover:text-slate-100\")"]],[["click","switchLang(\"en\")"]],[],[["t","English"]]]]]]],["e","div",{"class":"space-y-2"},[],[],[],[["e","label",{"for":"i18n-name","class":"block text-xs text-slate-600 dark:text-slate-400 font-medium"},[],[],[],[["t","نام کاربر جهت خوش‌آمدگویی (Interpolation):"]]],["e","input",{"id":"i18n-name","type":"text","placeholder":"مثلاً پویا","class":"w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 font-mono text-left","dir":"ltr"},[[0,"value","userName()"]],[["input","updateName($event)"]],[],[]]]],["e","div",{"class":"space-y-2"},[],[],[],[["e","div",{"class":"flex justify-between items-center text-xs"},[],[],[],[["e","label",{"for":"i18n-qty","class":"text-slate-600 dark:text-slate-400 font-medium"},[],[],[],[["t","تعداد آیتم‌ها (Pluralization):"]]],["e","span",{"class":"text-indigo-600 dark:text-indigo-400 font-bold font-mono"},[],[],[],[["b",["","itemQuantity()",""]]]]]],["e","input",{"id":"i18n-qty","type":"range","min":"0","max":"15","class":"w-full accent-indigo-500"},[[0,"value","itemQuantity()"]],[["input","updateQuantity($event)"]],[],[]]]],["e","div",{"class":"space-y-3 pt-4 border-t border-slate-200 dark:border-[#27272A]"},[],[],[],[["e","h4",{"class":"text-xs font-bold text-slate-700 dark:text-slate-300"},[],[],[],[["t","خروجی زنده متد ZenI18n.t:"]]],["e","div",{"class":"p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-3"},[],[],[],[["e","div",{"class":"flex justify-between items-center text-xs text-slate-400"},[],[],[],[["e","span",null,[],[],[],[["t","ترجمه ساده (welcome):"]]],["e","span",{"class":"text-slate-100 font-medium"},[],[],[],[["b",["","textWelcome()",""]]]]]],["e","div",{"class":"flex justify-between items-center text-xs text-slate-400"},[],[],[],[["e","span",null,[],[],[],[["t","جایگذاری نام (user.greeting):"]]],["e","span",{"class":"text-indigo-400 font-medium"},[],[],[],[["b",["","textGreeting()",""]]]]]],["e","div",{"class":"flex justify-between items-center text-xs text-slate-400"},[],[],[],[["e","span",null,[],[],[],[["t","ترجمه جمع (cart.items):"]]],["e","span",{"class":"text-emerald-400 font-medium"},[],[],[],[["b",["","textCartItems()",""]]]]]]]]]],["e","div",{"class":"space-y-3 pt-4 border-t border-slate-200 dark:border-[#27272A]"},[],[],[],[["e","h4",{"class":"text-xs font-bold text-slate-700 dark:text-slate-300"},[],[],[],[["t","استفاده مستقیم در HTML با Directive:"]]],["e","div",{"class":"p-4 bg-indigo-50 dark:bg-indigo-950/20 rounded-xl border border-indigo-200 dark:border-indigo-500/10 space-y-2 text-right"},[],[],[],[["e","div",{"class":"text-sm font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["e","span",{"zen-t":"welcome"},[],[],[],[]]]],["e","div",{"class":"text-sm font-semibold text-indigo-700 dark:text-indigo-400"},[],[],[],[["e","span",{"zen-t":"user.greeting"},[[0,"zen-t-name","userName()"]],[],[],[]]]]]]]]]],["e","div",{"class":"space-y-6"},[],[],[],[["e","div",{"class":"bg-white dark:bg-[#18181b]/40 border border-slate-200 dark:border-[#27272A] rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-slate-900 dark:text-slate-200 mb-4 flex items-center gap-1.5 border-b border-slate-200 dark:border-[#27272A] pb-3"},[],[],[],[["e","span",{"class":"material-icons text-sm text-indigo-500 dark:text-indigo-400"},[],[],[],[["t","code"]]],["t"," راهنمای استفاده و راه‌اندازی (ZenI18n) "]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","initCode"]],[],[],[]]]],["e","div",{"class":"bg-white dark:bg-[#18181b]/40 border border-slate-200 dark:border-[#27272A] rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-slate-900 dark:text-slate-200 mb-4 flex items-center gap-1.5 border-b border-slate-200 dark:border-[#27272A] pb-3"},[],[],[],[["e","span",{"class":"material-icons text-sm text-indigo-500 dark:text-indigo-400"},[],[],[],[["t","integration_instructions"]]],["t"," کدهای الگو در کامپوننت انگولار "]]],["e","zen-code-block",{"language":"html"},[[0,"code","angularHtmlCode"]],[],[],[]]]]]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"در اجرای SSR حتماً فرهنگ پیش‌فرض (locale) و دیکشنری‌ها را پیش از رندر بارگذاری کنید تا متن اولیه در HTML خروجی قرار گیرد.","edgeNote":"برای کلیدهای مفقود، مقدار fallback و یا خود کلید بازگردانده می‌شود تا رابط کاربری هرگز خالی نماند."},[],[],[],[]]]]];
ZenI18nDoc.__zenStyles = [];
