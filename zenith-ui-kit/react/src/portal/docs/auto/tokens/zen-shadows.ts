// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/tokens/zen-shadows.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenShadowsDoc {
    constructor() {
        this.shadows = [
            { name: '--zen-shadow-sm', label: 'سایه ملایم (Small)', desc: 'برای لایه‌های هم‌سطح نظیر دکمه‌ها و کنترل‌های کوچک فرم.' },
            { name: '--zen-shadow-md', label: 'سایه متوسط (Medium)', desc: 'برای کارت‌های محصولات، ورودی‌های جستجو و منوهای کشویی کوچک.' },
            { name: '--zen-shadow-lg', label: 'سایه عمیق (Large)', desc: 'ایده‌آل برای دراورها، پاپ‌اورها و پنل‌های شناور.' },
            { name: '--zen-shadow-xl', label: 'سایه کلان (Extra Large)', desc: 'برای دیالوگ‌های اصلی و هشدارهای سطح بالا.' },
            { name: '--zen-shadow-glass', label: 'سایه شیشه‌ای (Glassmorphism)', desc: 'ترکیب لایه شیشه و سایه‌افکنی رنگی برای کارت‌های ویژه.' }
        ];
        this.apiRows = [
            { name: '--zen-shadow-sm', kind: 'CSS Token', type: 'box-shadow', defaultValue: '0 1px 2px rgb(0 0 0 / 0.05)', description: 'سایه ظریف برای سطح اول' },
            { name: '--zen-shadow-md', kind: 'CSS Token', type: 'box-shadow', defaultValue: '0 4px 6px ...', description: 'سایه استاندارد کارت‌ها و منوها' },
            { name: '--zen-shadow-lg', kind: 'CSS Token', type: 'box-shadow', defaultValue: '0 10px 15px ...', description: 'سایه عمق متوسط برای منوهای شناور' },
            { name: '--zen-shadow-xl', kind: 'CSS Token', type: 'box-shadow', defaultValue: '0 20px 25px ...', description: 'سایه عمق بالا برای مودال و دراور' },
            { name: '--zen-shadow-glass', kind: 'CSS Token', type: 'box-shadow', defaultValue: '0 8px 32px ...', description: 'سایه اختصاصی کارت‌های شیشه‌ای' }
        ];
        this.snippet = `:root {
  --zen-shadow-sm:  0 1px 2px 0 rgb(0 0 0 / 0.05);
  --zen-shadow-md:  0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --zen-shadow-lg:  0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  --zen-shadow-xl:  0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
  --zen-shadow-glass: 0 8px 32px 0 rgba(31, 38, 135, 0.1);
}`;
    }
}
export default ZenShadowsDoc;

ZenShadowsDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl","id":"zen-shadows-doc-container"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8 font-sans"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","سایه‌ها (Shadow Tokens)"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","توکن‌های کنترل عمق بصری و فواصل لایه‌های رابط کاربری از طریق سایه‌های بهینه"]]]]],["e","div",{"class":"p-4 bg-indigo-50/70 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-500/15 rounded-2xl flex items-start gap-3 text-slate-700 dark:text-slate-300 font-sans"},[],[],[],[["e","span",{"class":"material-icons text-indigo-600 dark:text-indigo-400 mt-1"},[],[],[],[["t","layers"]]],["e","div",{"class":"space-y-1"},[],[],[],[["e","p",{"class":"font-semibold text-sm text-slate-900 dark:text-slate-100"},[],[],[],[["t","سایه شیشه‌ای (Glassmorphism Shadow)"]]],["e","p",{"class":"text-xs text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," با استفاده از "],["e","code",{"class":"bg-indigo-900/20 text-indigo-700 dark:text-indigo-400 px-1 rounded text-[10px] font-mono","dir":"ltr"},[],[],[],[["t","--zen-shadow-glass"]]],["t"," می‌توانید پنل‌های شیشه‌ای نیمه‌شفاف با فیلتر بلور بسازید. "]]]]]]],["e","div",{"class":"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-sans"},[],[],[],[["for","sh","shadows","sh.name",[["e","div",{"class":"bg-white dark:bg-[#18181b]/50 border border-slate-200 dark:border-[#27272A]/60 rounded-2xl p-6 flex flex-col items-center justify-between min-h-[200px] transition-all hover:-translate-y-1"},[[3,"boxShadow","((\"var(\" + sh.name) + \")\")"],[2,"backdrop-blur-md","(sh.name === \"--zen-shadow-glass\")"]],[],[],[["e","span",{"class":"block text-xs font-bold text-slate-700 dark:text-slate-300 font-mono text-left w-full","dir":"ltr"},[],[],[],[["b",["","sh.name",""]]]],["e","div",{"class":"py-4 text-center"},[],[],[],[["e","span",{"class":"text-sm font-bold text-slate-900 dark:text-slate-200"},[],[],[],[["b",["","sh.label",""]]]],["e","p",{"class":"text-[11px] text-slate-600 dark:text-slate-400 mt-1 leading-relaxed"},[],[],[],[["b",["","sh.desc",""]]]]]],["e","span",{"class":"text-[10px] font-mono text-slate-500 w-full text-right leading-none","dir":"ltr"},[],[],[],[["t","Elevation Token"]]]]]],null]]],["e","div",{"class":"bg-white dark:bg-[#18181b]/40 border border-slate-200 dark:border-[#27272A] rounded-2xl p-6 font-sans"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-slate-900 dark:text-slate-200 mb-3 flex items-center gap-1.5 border-b border-slate-200 dark:border-[#27272A] pb-3"},[],[],[],[["e","span",{"class":"material-icons text-sm text-indigo-500 dark:text-indigo-400"},[],[],[],[["t","code"]]],["t"," کدهای متناظر لایه استایل سایه‌ها "]]],["e","zen-code-block",{"language":"css"},[[0,"code","snippet"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"توکن‌های سایه کاملاً در CSS تعریف می‌شوند و بدون وابستگی به جاوااسکریپت روی سرور و مرورگر رندر می‌گردند.","edgeNote":"در صفحات موبایل و دستگاه‌های ضعیف‌تر، از سایه‌های بزرگ روی انیمیشن‌های مکرر پرهیز کنید تا نرخ فریم حفظ شود."},[],[],[],[]]]]];
ZenShadowsDoc.__zenStyles = [];
