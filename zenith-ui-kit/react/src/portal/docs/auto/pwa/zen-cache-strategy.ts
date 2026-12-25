// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/pwa/zen-cache-strategy.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenCacheStrategyDoc {
    constructor() {
        this.isOnline = true;
        this.isSpeedFast = true;
        this.cachedAssets = [];
        this.terminalLogs = [];
        this.routeMap = {
            '/api/products': {
                strategy: 'stale-while-revalidate',
                cacheName: 'api-products',
                description: 'ابتدا پاسخ کش شده به کاربر تحویل می‌شود و همزمان یک درخواست در پس‌زمینه برای آپدیت کش به سرور فرستاده می‌شود.'
            },
            '/static/bundle.css': {
                strategy: 'cache-first',
                cacheName: 'static-assets',
                description: 'اگر فایل در کش باشد فوراً بازمی‌گردد و هیچ ترافیک شبکه‌ای مصرف نمی‌شود. فقط در صورت عدم وجود کش، شبکه صدا زده می‌شود.'
            },
            '/api/user-profile': {
                strategy: 'network-first',
                cacheName: 'user-profile',
                description: 'ابتدا به شبکه مراجعه می‌کند تا داده تازه دریافت کند. در صورت قطع شبکه یا کندی بیش از ۲ ثانیه، کش محلی معلق لود می‌شود.'
            },
            '/api/live-status': {
                strategy: 'network-only',
                cacheName: 'none',
                description: 'هرگز از کش استفاده نمی‌کند. فقط شبکه صدا زده می‌شود. در وب‌سایت‌های زنده و بیدرنگ مانند چت کاربرد دارد.'
            },
            '/api/local-dictionary': {
                strategy: 'cache-only',
                cacheName: 'offline-dictionaries',
                description: 'صرفاً از کش اقدام به بارگذاری منابع می‌کند. برای کاربردهای کاملاً آفلاین و داده‌های همزمان نصب شده به کار می‌رود.'
            }
        };
        this.currentRoute = '/api/products';
        this.currentStrategy = {
            name: 'stale-while-revalidate',
            cacheName: 'api-products',
            description: this.routeMap['/api/products'].description
        };
        this.swTsCode = `
// در فایل Service Worker (sw.ts)
import { ZenCacheStrategy } from '@zenith/pwa/sw';

ZenCacheStrategy.register([
  {
    match: /\\/api\\/products/,
    strategy: 'stale-while-revalidate',
    cacheName: 'api-products',
    maxAge: 3600 // یک ساعت کش‌پذیری مجاز
  },
  {
    match: /\\.(js|css|woff2)$/,
    strategy: 'cache-first',
    cacheName: 'static-assets',
    maxAge: 604800 // یک هفته
  },
  {
    match: /\\/api\\/user-profile/,
    strategy: 'network-first',
    cacheName: 'user-profile',
    timeout: 2000 // فالبک به کش اگر پاسخ شبکه بیشتر از ۲ ثانیه زمان برد
  },
  {
    match: /\\/api\\/live-status/,
    strategy: 'network-only',
    cacheName: 'none'
  },
  {
    match: /\\/api\\/local-dictionary/,
    strategy: 'cache-only',
    cacheName: 'offline-dictionaries'
  }
]);
`;
    }
    ngOnInit() {
        this.addLog('SYS', 'سیستم مدیریت استراتژی‌های کش Zenith با موفقیت لود گردید.');
        this.prepopulateCache();
    }
    prepopulateCache() {
        this.cachedAssets = [
            { key: '/static/bundle.css', strategy: 'cache-first', cachedAt: '12:05:10', size: '42 KB' },
            { key: '/api/products', strategy: 'stale-while-revalidate', cachedAt: '12:08:24', size: '128 KB' }
        ];
    }
    addLog(type, message) {
        const now = new Date();
        const timeStr = now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0');
        this.terminalLogs.unshift({ time: timeStr, type, message });
        if (this.terminalLogs.length > 50) {
            this.terminalLogs.pop();
        }
    }
    getLogColorClass(type) {
        switch (type) {
            case 'HIT': return 'text-emerald-400 font-bold';
            case 'MISS': return 'text-amber-400 font-bold';
            case 'NET': return 'text-indigo-400 font-bold';
            case 'TIMEOUT': return 'text-rose-400 font-bold';
            case 'BG-FETCH': return 'text-cyan-400 font-semibold';
            case 'ERROR': return 'text-rose-500 font-bold';
            default: return 'text-slate-500 font-medium';
        }
    }
    toggleNetwork() {
        this.isOnline = !this.isOnline;
        this.addLog('SYS', `شبکه شبیه‌ساز به حالت [ ${this.isOnline ? 'آنلاین / فرکانس کامل' : 'آفلاین / قطع اتصال کامل'} ] تغییر یافت.`);
    }
    toggleSpeed() {
        this.isSpeedFast = !this.isSpeedFast;
        this.addLog('SYS', `سرعت پاسخ سرور مجازی به حالت [ ${this.isSpeedFast ? 'سریع (بدون تاخیر)' : 'کند (تاخیر ۲ ثانیه)'} ] بروز شد.`);
    }
    onRouteChanged(value) {
        this.currentRoute = value;
        const config = this.routeMap[value];
        if (config) {
            this.currentStrategy = {
                name: config.strategy,
                cacheName: config.cacheName,
                description: config.description
            };
            this.addLog('SYS', `مسیر هدف به "${value}" سوئیچ شد.`);
        }
    }
    async simulateRequest() {
        const route = this.currentRoute;
        const config = this.routeMap[route];
        this.addLog('FETCH', `رویداد fetch در Service Worker برای آدرس "${route}" لیسن شد.`);
        this.addLog('SYS', `الگوی تطبیق یافته با قانون: strategy = "${config.strategy}"`);
        const hasCache = this.cachedAssets.some(item => item.key === route);
        switch (config.strategy) {
            case 'cache-first':
                if (hasCache) {
                    this.addLog('HIT', `منبع در کش "static-assets" یافت شد. برگرداندن سریع بدون تعامل شبکه.`);
                }
                else {
                    this.addLog('MISS', `منبع در کش یافت نشد. ارسال درخواست به شبکه...`);
                    await this.performNetworkMock(route, config.cacheName);
                }
                break;
            case 'stale-while-revalidate':
                if (hasCache) {
                    this.addLog('HIT', `تحویل داده‌ی گذشته (Stale) از کش "api-products" به کاربر جهت لود آنی.`);
                    this.addLog('BG-FETCH', `تغییر پس‌زمینه (Background revalidation) آغاز گشت. لود در بک‌گراند...`);
                    await this.performNetworkMock(route, config.cacheName, true);
                }
                else {
                    this.addLog('MISS', `منبع در کش لود کلا نبود. نیاز به لود از شبکه است.`);
                    await this.performNetworkMock(route, config.cacheName);
                }
                break;
            case 'network-first':
                if (this.isOnline) {
                    if (!this.isSpeedFast) {
                        this.addLog('NET', `ارتباط شبکه کند است. راه‌اندازی سنسور تایم‌اوت خودکار (۲ ثانیه)...`);
                        this.addLog('TIMEOUT', `مدت زمان لود شبکه از ۲ ثانیه تجاوز کرد! فالبک به منابع کش...`);
                        if (hasCache) {
                            this.addLog('HIT', `موفق: لود دیتای قدیمی از کش محلی "user-profile".`);
                        }
                        else {
                            this.addLog('ERROR', `خطا: کش خالی بود و لود شبکه هم تایم‌اوت شد.`);
                        }
                    }
                    else {
                        this.addLog('NET', `دریافت هوشمند نسخه تازه از شبکه...`);
                        await this.performNetworkMock(route, config.cacheName);
                    }
                }
                else {
                    this.addLog('NET', `شبکه قطع است. مراجعه فوری به کش...`);
                    if (hasCache) {
                        this.addLog('HIT', `داده قدیمی با پایش موفقیت‌آمیز از کش تحویل شد.`);
                    }
                    else {
                        this.addLog('ERROR', `پاسخ فیلر شد! کش خالی است و در حالت آفلاین هستید.`);
                    }
                }
                break;
            case 'network-only':
                if (this.isOnline) {
                    this.addLog('NET', `درخواست مستقیماً به هاست ارسال شد.`);
                    await this.performNetworkMock(route, 'none', false, true);
                }
                else {
                    this.addLog('ERROR', `خطای اتصال! به کارگیری کش برای این آدرس ممنوع است.`);
                }
                break;
            case 'cache-only':
                if (hasCache) {
                    this.addLog('HIT', `تحویل فایل کش شده اختصاصی "offline-dictionaries" بدون هرگونه تعامل با رم شبکه.`);
                }
                else {
                    this.addLog('ERROR', `آیتم در کش سنکرون موجود نبود و مراجعه به شبکه به دستور Cache-Only ممنوع است.`);
                }
                break;
        }
    }
    async performNetworkMock(key, cacheName, isBg = false, isPureNet = false) {
        if (!this.isOnline) {
            if (isBg) {
                this.addLog('BG-FETCH', `همگام‌ساز پس‌زمینه با شکست روبرو شد: کاربر آفلاین است.`);
            }
            else {
                this.addLog('ERROR', `اتصال با شبکه برقرار نیست! سرویس شبکه از دسترس خارج است.`);
            }
            return;
        }
        if (!this.isSpeedFast) {
            this.addLog('NET', `سرور مجازی پاسخ را با ۲ ثانیه تاخیر ارسال می‌کند...`);
            await new Promise(resolve => setTimeout(resolve, 2000));
        }
        this.addLog('NET', `پاسخ شبکه دریافت شد: [HTTP Code 200 OK]`);
        if (!isPureNet) {
            this.addLog('SYS', `ذخیره/بروزرسانی داده‌ی تازه شبکه در کش اختصاصی "${cacheName}"...`);
            const now = new Date();
            const timeStr = now.toTimeString().split(' ')[0];
            const existsIdx = this.cachedAssets.findIndex(item => item.key === key);
            const sizeStr = Math.floor(Math.random() * 80 + 10) + ' KB';
            const newCachedItem = {
                key,
                strategy: this.routeMap[key].strategy,
                cachedAt: timeStr,
                size: sizeStr
            };
            if (existsIdx > -1) {
                this.cachedAssets[existsIdx] = newCachedItem;
            }
            else {
                this.cachedAssets.push(newCachedItem);
            }
        }
    }
    evictCache(key) {
        this.cachedAssets = this.cachedAssets.filter(item => item.key !== key);
        this.addLog('SYS', `مسیر "${key}" با موفقیت از کش شبیه‌ساز حذف (Evict) گشت.`);
    }
    clearCacheStore() {
        this.cachedAssets = [];
        this.addLog('SYS', `کل کش شبیه‌ساز با دستور مستقیم کاربر تخلیه گشت.`);
    }
}

ZenCacheStrategyDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl","id":"zen-cache-doc-container"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2 font-sans"},[],[],[],[["t","مکانیزم‌های نوین استراتژی کش (ZenCacheStrategy)"]]],["e","p",{"class":"text-slate-400 font-sans"},[],[],[],[["t","کنترل پیشرفته حافظه نهان (Caching Strategy) جهت پیاده‌سازی دسترسی فوق‌سریع به محتوا، کاهش نرخ رفت‌وبرگشت شبکه و لود آفلاین منابع با رویکردهایی نظیر استیل-ریولیدیت، کش-فرست و نتورک-فرست همراه با هندلینگ تایم‌اوت هوشمند."]]]]],["e","div",{"class":"grid grid-cols-1 lg:grid-cols-2 gap-6"},[],[],[],[["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 flex flex-col justify-between"},[],[],[],[["e","div",{"class":"space-y-4"},[],[],[],[["e","div",{"class":"flex items-center justify-between"},[],[],[],[["e","span",{"class":"text-xs uppercase tracking-wider text-indigo-400 font-bold font-sans"},[],[],[],[["t","پنل تست استراتژی‌های کش"]]],["e","div",{"class":"flex items-center gap-2"},[],[],[],[["e","button",{"class":"flex items-center gap-1 px-3 py-1 text-xs font-bold border rounded-full transition-all active:scale-95 font-sans"},[[4,"class","(isOnline ? \"bg-emerald-500/10 text-emerald-400 border-emerald-500/30\" : \"bg-rose-500/10 text-rose-400 border-rose-500/30\")"]],[["click","toggleNetwork()"]],[],[["e","span",{"class":"material-icons text-[12px] h-3 w-3 flex items-center justify-center"},[],[],[],[["b",["","(isOnline ? \"wifi\" : \"wifi_off\")",""]]]],["e","span",null,[],[],[],[["b",["","(isOnline ? \"آنلاین (Online)\" : \"آفلاین (Offline)\")",""]]]]]],["e","button",{"class":"flex items-center gap-1 px-3 py-1 text-xs font-bold border rounded-full transition-all active:scale-95 font-sans"},[[4,"class","(isSpeedFast ? \"bg-indigo-500/10 text-indigo-400 border-indigo-500/30\" : \"bg-amber-500/10 text-amber-400 border-amber-500/30\")"]],[["click","toggleSpeed()"]],[],[["e","span",{"class":"material-icons text-[12px] h-3 w-3 flex items-center justify-center"},[],[],[],[["b",["","(isSpeedFast ? \"speed\" : \"hourglass_empty\")",""]]]],["e","span",null,[],[],[],[["b",["","(isSpeedFast ? \"شبکه سریع\" : \"شبکه کند (۲ ثانیه تاخیر)\")",""]]]]]]]]]],["e","h3",{"class":"text-base font-semibold text-slate-200 font-sans"},[],[],[],[["t","شبیه‌ساز هوش سرور Service Worker"]]],["e","p",{"class":"text-xs text-slate-400 leading-relaxed font-sans"},[],[],[],[["t"," یک مسیر (Endpoint) و استراتژی متناسب با آن را برگزینید. سناریو را اجرا کنید و ببینید سرویس‌ورکر Zenith چطور فرآیند کش، نتورک و درگاه‌های انقضا را هندل می‌کند. "]]],["e","div",{"class":"bg-slate-900/60 border border-slate-800 rounded-2xl p-4 space-y-3 font-sans"},[],[],[],[["e","div",null,[],[],[],[["e","span",{"class":"block text-xs text-slate-400 mb-1 font-bold"},[],[],[],[["t","مسیر فرضی درخواست:"]]],["e","select",{"class":"w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none focus:border-indigo-500 transition-colors"},[],[["change","onRouteChanged(routeSelect.value)"]],["routeSelect"],[["e","option",{"value":"/api/products"},[],[],[],[["t","/api/products — محصول‌ها (Stale-While-Revalidate)"]]],["e","option",{"value":"/static/bundle.css"},[],[],[],[["t","/static/bundle.css — فایل‌های استاتیک (Cache-First)"]]],["e","option",{"value":"/api/user-profile"},[],[],[],[["t","/api/user-profile — حساب کاربری (Network-First معلق)"]]],["e","option",{"value":"/api/live-status"},[],[],[],[["t","/api/live-status — مانیتور زنده (Network-Only)"]]],["e","option",{"value":"/api/local-dictionary"},[],[],[],[["t","/api/local-dictionary — دیکشنری محلی (Cache-Only)"]]]]]]],["e","div",{"class":"p-3 bg-slate-950/60 rounded-xl border border-slate-800/80 space-y-2 text-xs"},[],[],[],[["e","div",{"class":"flex justify-between"},[],[],[],[["e","span",{"class":"text-slate-400"},[],[],[],[["t","استراتژی مچ شده:"]]],["e","span",{"class":"font-mono text-indigo-400 font-bold uppercase"},[],[],[],[["b",["","currentStrategy.name",""]]]]]],["e","div",{"class":"flex justify-between"},[],[],[],[["e","span",{"class":"text-slate-400"},[],[],[],[["t","کش هدف (Cache Name):"]]],["e","span",{"class":"font-mono text-slate-300"},[],[],[],[["b",["","currentStrategy.cacheName",""]]]]]],["e","p",{"class":"text-[10px] text-slate-500 font-sans pr-1"},[],[],[],[["b",[" ","currentStrategy.description"," "]]]]]],["e","div",{"class":"flex gap-2 pt-2"},[],[],[],[["e","button",{"class":"flex-1 flex items-center justify-center gap-1 bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 px-4 rounded-xl text-xs font-bold transition-all active:scale-95"},[],[["click","simulateRequest()"]],[],[["e","span",{"class":"material-icons text-sm"},[],[],[],[["t","send"]]],["e","span",null,[],[],[],[["t","شبیه‌سازی ارسال درخواست HTTP"]]]]]]]]],["e","div",{"class":"space-y-2 mt-4 font-sans"},[],[],[],[["e","div",{"class":"flex justify-between items-center bg-slate-900 p-3 rounded-xl border border-slate-800"},[],[],[],[["e","span",{"class":"text-xs text-slate-300 font-bold flex items-center gap-1"},[],[],[],[["e","span",{"class":"material-icons text-indigo-400 text-sm"},[],[],[],[["t","folder_special"]]],["t"," آیتم‌های ذخیره شده در کش سورس (Simulated Cache) "]]],["e","span",{"class":"px-2 py-0.5 bg-indigo-500/20 text-indigo-400 border border-indigo-500/40 rounded text-[11px] font-bold font-mono"},[],[],[],[["b",[" ","cachedAssets.length"," آیتم "]]]]]],["e","div",{"class":"space-y-1.5 max-h-48 overflow-y-auto"},[],[],[],[["if",[["(cachedAssets.length === 0)",null,[["e","div",{"class":"text-center py-4 bg-slate-900/40 border border-dashed border-slate-850 rounded-xl text-[11px] text-slate-500"},[],[],[],[["t"," هیچ فایلی هنوز کش نشده است. با ارسال درخواست، فایل‌ها در کش ذخیره می‌شوند. "]]]]],[null,null,[["for","item","cachedAssets","item.key",[["e","div",{"class":"p-3 bg-slate-900/60 border border-slate-850 rounded-xl flex items-center justify-between text-xs font-sans"},[],[],[],[["e","div",null,[],[],[],[["e","span",{"class":"font-bold text-slate-300 block text-right font-mono text-[11px]"},[],[],[],[["b",["","item.key",""]]]],["e","span",{"class":"text-[10px] text-slate-500 font-mono block text-right"},[],[],[],[["b",["انقضا: ","item.strategy"," | ذخیره در: ","item.cachedAt",""]]]]]],["e","div",{"class":"flex items-center gap-2"},[],[],[],[["e","span",{"class":"text-[10px] font-mono text-slate-400"},[],[],[],[["b",["","item.size",""]]]],["e","button",{"class":"text-rose-400/80 hover:text-rose-400 hover:bg-rose-500/10 p-1 rounded-lg transition-all","title":"حذف از حافظه کش"},[],[["click","evictCache(item.key)"]],[],[["e","span",{"class":"material-icons text-[15px] h-4 w-4"},[],[],[],[["t","delete_outline"]]]]]]]]]],null]]]]]]]]]]],["e","div",{"class":"flex gap-2 pt-6 font-sans"},[],[],[],[["e","button",{"class":"flex-1 flex items-center justify-center gap-1 bg-rose-950/40 hover:bg-rose-900/50 border border-rose-500/30 text-rose-300 py-2.5 px-4 rounded-xl text-xs font-bold transition-all active:scale-95 disabled:opacity-40"},[[0,"disabled","(cachedAssets.length === 0)"]],[["click","clearCacheStore()"]],[],[["e","span",{"class":"material-icons text-sm"},[],[],[],[["t","delete_sweep"]]],["e","span",null,[],[],[],[["t","خالی کردن کش شبیه‌ساز"]]]]]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 flex flex-col justify-between"},[],[],[],[["e","div",null,[],[],[],[["e","span",{"class":"text-xs uppercase tracking-wider text-slate-400 font-bold font-sans"},[],[],[],[["t","دیباگر رویدادهای کش (SW Logs)"]]],["e","h3",{"class":"text-base font-semibold text-slate-200 font-sans mt-4"},[],[],[],[["t","رصد مانیتور بیدرنگ Service Worker Fetch Event"]]],["e","p",{"class":"text-xs text-slate-400 font-sans mb-3 font-sans"},[],[],[],[["t"," دریافت، مچ شدن الگوها و برگرداندن پاسخ‌ها را به کمک دیباگر اختصاصی زیر به دقت ردیابی کنید. "]]],["e","div",{"class":"bg-slate-950/80 border border-slate-800 rounded-xl p-4 font-mono text-[11px] text-slate-300 space-y-2 h-76 max-h-76 overflow-y-auto text-left","dir":"ltr"},[],[],[],[["if",[["(terminalLogs.length === 0)",null,[["e","span",{"class":"text-slate-600 block italic"},[],[],[],[["t","Waiting for Fetch Simulation requests in terminal..."]]]]],[null,null,[["for","log","terminalLogs","log",[["e","div",null,[],[],[],[["e","span",null,[[4,"class","getLogColorClass(log.type)"]],[],[],[["b",["[","log.time","] [","log.type","]"]]]],["e","span",{"class":"text-slate-300"},[],[],[],[["b",[" ","log.message",""]]]]]]],null]]]]]]]]],["e","div",{"class":"pt-6 font-sans text-xs text-right text-slate-500 leading-normal gap-1 flex items-center justify-end","dir":"rtl"},[],[],[],[["e","span",{"class":"material-icons text-slate-500 text-xs flex items-center justify-center h-3 w-3"},[],[],[],[["t","info"]]],["e","span",null,[],[],[],[["t","این شبیه‌ساز رفتار دقیق کلاس "],["e","code",{"class":"font-mono text-indigo-400"},[],[],[],[["t","ZenCacheStrategy"]]],["t"," در Service Worker را بازنمایی می‌کند."]]]]]]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-8 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","پیاده‌سازی در فایل Service Worker (sw.ts)"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","swTsCode"]],[],[],[]]]]]]];
ZenCacheStrategyDoc.__zenStyles = [];
