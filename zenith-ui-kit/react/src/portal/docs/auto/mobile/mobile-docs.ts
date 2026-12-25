// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/mobile/mobile-docs.ts by react/scripts/generate-docs.mjs — do not edit.
import { inject, signal } from "@portal-docs/runtime";
import { ZenBackHandler, ZenKeyboard, ZenOrientationManager, ZenPullGuard, ZenSafeArea, } from "@portal-docs/zen-shim";
import { ZenKeyboardService, ZenNotificationService } from "@portal-docs/ng-services";
export class ZenKeyboardDoc {
    constructor() {
        this.keyboard = inject(ZenKeyboardService);
        this.apiRows = [
            { name: 'ZenKeyboard.init()', kind: 'Method', type: '() => void', defaultValue: '—', description: 'شروع پایش visualViewport و به‌روزرسانی متغیرهای ریشه CSS' },
            { name: '--zen-keyboard-height', kind: 'CSS Token', type: 'length (px)', defaultValue: '0px', description: 'ارتفاع تخمینی کیبورد مجازی' },
            { name: '[keyboard-open]', kind: 'Attribute', type: 'boolean', defaultValue: 'false', description: 'صفت افزوده‌شده به تگ <html> هنگام باز بودن کیبورد' },
        ];
        this.snippet = `import { ZenKeyboard } from '@zenith/mobile';

ZenKeyboard.init();
// --zen-keyboard-height, --zen-viewport-height, html[keyboard-open]`;
        ZenKeyboard.init();
    }
}
export class ZenSafeAreaDoc {
    constructor() {
        this.insets = signal([]);
        this.apiRows = [
            { name: 'ZenSafeArea.init()', kind: 'Method', type: '() => void', defaultValue: '—', description: 'خواندن ابعاد safe-area و ثبت متغیرهای CSS' },
            { name: 'ZenSafeArea.getInsets()', kind: 'Method', type: '{ top, right, bottom, left }', defaultValue: '0', description: 'بازگرداندن مقادیر عددی حاشیه امن به پیکسل' },
        ];
        this.snippet = `import { ZenSafeArea } from '@zenith/mobile';

ZenSafeArea.init();
const current = ZenSafeArea.getInsets();`;
        this.refresh();
    }
    refresh() {
        ZenSafeArea.init();
        const values = ZenSafeArea.getInsets();
        this.insets.set([
            { label: '--zen-safe-top', value: values.top },
            { label: '--zen-safe-right', value: values.right },
            { label: '--zen-safe-bottom', value: values.bottom },
            { label: '--zen-safe-left', value: values.left },
        ]);
    }
}
export class ZenPullGuardDoc {
    constructor() {
        this.active = signal(false);
        this.unguard = null;
        this.apiRows = [
            { name: 'ZenPullGuard.guard(el, opts)', kind: 'Method', type: '(el, opts) => () => void', defaultValue: '—', description: 'مسدودسازی کشش بیش از حد در لبه بالا/پایین و بازگرداندن تابع پاکسازی' },
        ];
        this.snippet = `import { ZenPullGuard } from '@zenith/mobile';

const unguard = ZenPullGuard.guard(element, { blockTop: true, blockBottom: false });
unguard();`;
    }
    toggleGuard() {
        if (this.active()) {
            this.unguard?.();
            this.unguard = null;
            this.active.set(false);
            return;
        }
        this.unguard = ZenPullGuard.guard(document.body, { blockTop: true, blockBottom: false });
        this.active.set(true);
    }
    ngOnDestroy() {
        this.unguard?.();
    }
}
export class ZenBackHandlerDoc {
    constructor() {
        this.notifications = inject(ZenNotificationService);
        this.cleanups = [];
        this.count = signal(0);
        this.apiRows = [
            { name: 'ZenBackHandler.init()', kind: 'Method', type: '() => void', defaultValue: '—', description: 'فعال‌سازی شنونده popstate و پشته بازگشت' },
            { name: 'ZenBackHandler.register(cb)', kind: 'Method', type: '(() => boolean) => () => void', defaultValue: '—', description: 'ثبت هندلر LIFO و بازگرداندن تابع لغو ثبت' },
            { name: 'ZenBackHandler.destroy()', kind: 'Method', type: '() => void', defaultValue: '—', description: 'پاکسازی کامل شنونده و پشته' },
        ];
        this.snippet = `import { ZenBackHandler } from '@zenith/mobile';

ZenBackHandler.init();
const dispose = ZenBackHandler.register(() => {
  if (sheetIsOpen) {
    closeSheet();
    return true;
  }
  return false;
});`;
    }
    registerHandler() {
        ZenBackHandler.init();
        const dispose = ZenBackHandler.register(() => {
            this.notifications.info('رویداد دکمه بازگشت توسط ZenBackHandler مدیریت شد.');
            return true;
        });
        this.cleanups.push(dispose);
        this.count.set(this.cleanups.length);
    }
    unregisterAll() {
        while (this.cleanups.length > 0) {
            this.cleanups.pop()?.();
        }
        this.count.set(0);
    }
    ngOnDestroy() {
        this.unregisterAll();
    }
}
export class ZenOrientationManagerDoc {
    constructor() {
        this.status = signal(ZenOrientationManager.current);
        this.apiRows = [
            { name: 'ZenOrientationManager.current', kind: 'Property', type: "'portrait' | 'landscape'", defaultValue: "'portrait'", description: 'تشخیص جهت فعلی نمایشگر' },
            { name: 'ZenOrientationManager.lock(type)', kind: 'Method', type: 'Promise<boolean>', defaultValue: 'false', description: 'درخواست قفل جهت صفحه به شکل غیرهمزمان' },
            { name: 'ZenOrientationManager.unlock()', kind: 'Method', type: 'Promise<void>', defaultValue: '—', description: 'آزادسازی قفل جهت صفحه' },
        ];
        this.snippet = `import { ZenOrientationManager } from '@zenith/mobile';

await ZenOrientationManager.lock('landscape');
await ZenOrientationManager.unlock();`;
    }
    async lock(orientation) {
        const ok = await ZenOrientationManager.lock(orientation);
        this.status.set(ok ? `locked:${orientation}` : 'unsupported-or-denied');
    }
    async unlock() {
        await ZenOrientationManager.unlock();
        this.status.set(ZenOrientationManager.current);
    }
}

ZenKeyboardDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","ZenKeyboard — مدیریت کیبورد مجازی"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","تشخیص دقیق باز/بسته شدن کیبورد مجازی با Visual Viewport API و همگام‌سازی متغیرهای زنده CSS."]]]]],["e","div",{"class":"grid grid-cols-1 md:grid-cols-3 gap-4"},[],[],[],[["e","div",{"class":"p-4 rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181b]/50"},[],[],[],[["e","div",{"class":"text-xs text-slate-500 mb-1"},[],[],[],[["t","وضعیت کیبورد"]]],["e","div",{"class":"text-lg font-bold text-slate-900 dark:text-slate-100"},[],[],[],[["b",["","(keyboard.isOpen() ? \"باز\" : \"بسته\")",""]]]]]],["e","div",{"class":"p-4 rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181b]/50"},[],[],[],[["e","div",{"class":"text-xs text-slate-500 mb-1"},[],[],[],[["t","ارتفاع زنده"]]],["e","div",{"class":"text-lg font-bold font-mono text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["b",["","keyboard.height()","px"]]]]]],["e","div",{"class":"p-4 rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181b]/50"},[],[],[],[["e","div",{"class":"text-xs text-slate-500 mb-1"},[],[],[],[["t","ارتفاع Viewport"]]],["e","div",{"class":"text-lg font-bold font-mono text-slate-900 dark:text-slate-100","dir":"ltr"},[],[],[],[["b",["","keyboard.viewportHeight()","px"]]]]]]]],["e","div",{"class":"p-4 rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181b]/40 space-y-3"},[],[],[],[["e","label",{"for":"kbd-test","class":"block text-sm font-medium text-slate-800 dark:text-slate-200"},[],[],[],[["t","فیلد آزمایشی روی موبایل:"]]],["e","input",{"id":"kbd-test","type":"text","placeholder":"برای تست تغییر متغیر --zen-keyboard-height اینجا کلیک کنید...","class":"w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-[#27272A] bg-white dark:bg-[#09090B] text-slate-900 dark:text-slate-100 text-sm outline-none focus:border-indigo-500"},[],[],[],[]]]],["e","zen-doc-api-table",{"title":"جدول API سرویس ZenKeyboard"},[[0,"rows","apiRows"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","snippet"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"در SSR بدون visualViewport به شکل ایمن مقادیر پیش‌فرض صفر برگردانده می‌شود و شنونده تنها در مرورگر ثبت می‌گردد.","a11yNote":"مخفی شدن خودکار bottom-nav هنگام باز شدن کیبورد مانع پوشانده شدن فیلد فوکوس‌شده می‌شود.","browserSupport":"iOS Safari 13+, Chrome Android 62+, Desktop Browsers (بدون خطا)"},[],[],[],[]]]]];
ZenKeyboardDoc.__zenStyles = [];
ZenSafeAreaDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","ZenSafeArea — محاسبه فضای امن نمایشگر"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","تبدیل داینامیک env(safe-area-inset-*) به متغیرهای CSS قابل استفاده در تمامی کامپوننت‌ها."]]]]],["e","div",{"class":"grid grid-cols-2 md:grid-cols-4 gap-4"},[],[],[],[["for","item","insets()","item.label",[["e","div",{"class":"p-4 rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#18181b]/50"},[],[],[],[["e","div",{"class":"text-xs text-slate-500 mb-1 font-mono","dir":"ltr"},[],[],[],[["b",["","item.label",""]]]],["e","div",{"class":"text-lg font-bold font-mono text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["b",["","item.value","px"]]]]]]],null]]],["e","button",{"type":"button","class":"px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors cursor-pointer"},[],[["click","refresh()"]],[],[["t"," به‌روزرسانی مقادیر "]]],["e","zen-doc-api-table",{"title":"جدول API ماژول ZenSafeArea"},[[0,"rows","apiRows"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","snippet"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"در محیط Node/SSR بدون دسترسی به document، خروجی { top: 0, right: 0, bottom: 0, left: 0 } بازگردانده می‌شود.","edgeNote":"برای اعمال واقعی ناچ در iOS حتماً viewport-fit=cover را در متای viewport قرار دهید."},[],[],[],[]]]]];
ZenSafeAreaDoc.__zenStyles = [];
ZenPullGuardDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","ZenPullGuard — کنترل Pull-Down و Overscroll"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","جلوگیری از Pull-to-Refresh ناخواسته و کنترل دقیق رفتار کشش در مرزهای اسکرول."]]]]],["e","div",{"class":"flex items-center gap-3"},[],[],[],[["e","button",{"type":"button","class":"px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors cursor-pointer"},[],[["click","toggleGuard()"]],[],[["b",[" ","(active() ? \"غیرفعال‌سازی محافظ\" : \"فعال‌سازی محافظ\")"," "]]]],["e","span",{"class":"text-sm text-slate-600 dark:text-slate-400"},[],[],[],[["b",["وضعیت: ","(active() ? \"فعال\" : \"غیرفعال\")",""]]]]]],["e","zen-doc-api-table",{"title":"جدول API ماژول ZenPullGuard"},[[0,"rows","apiRows"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","snippet"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"در سرور از دستکاری touchstart/touchmove خودداری شده و تابع cleanup خالی بازمی‌گردد.","edgeNote":"فراخوانی تابع بازگشتی cleanup در ngOnDestroy برای آزادسازی شنونده‌های لمسی ضروری است."},[],[],[],[]]]]];
ZenPullGuardDoc.__zenStyles = [];
ZenBackHandlerDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","ZenBackHandler — مدیریت دکمه بازگشت اندروید"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","ثبت پشته LIFO برای intercept کردن دکمه بازگشت فیزیکی در موبایل و بستن امن دیالوگ‌ها و شیت‌ها."]]]]],["e","div",{"class":"flex flex-wrap items-center gap-3"},[],[],[],[["e","button",{"type":"button","class":"px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors cursor-pointer"},[],[["click","registerHandler()"]],[],[["t"," ثبت هندلر تست "]]],["e","button",{"type":"button","class":"px-4 py-2 rounded-lg border border-slate-300 dark:border-[#27272A] text-slate-800 dark:text-slate-200 text-sm font-medium cursor-pointer"},[],[["click","unregisterAll()"]],[],[["t"," پاک‌سازی هندلر "]]],["e","span",{"class":"text-xs text-slate-500"},[],[],[],[["b",["تعداد هندلر فعال: ","count()",""]]]]]],["e","zen-doc-api-table",{"title":"جدول API ماژول ZenBackHandler"},[[0,"rows","apiRows"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","snippet"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"رویداد popstate و کلید تاریخچه مرورگر تنها در محیط مرورگر فعال می‌شود.","a11yNote":"بستن مودال با دکمه بازگشت فیزیکی همانند Escape فوکوس را مدیریت کرده و مانع خروج ناخواسته از مسیر می‌شود.","edgeNote":"ثبت هندلرها به ترتیب LIFO اجرا می‌شود؛ همیشه تابع dispose را در زمان بستن لایه فراخوانی کنید."},[],[],[],[]]]]];
ZenBackHandlerDoc.__zenStyles = [];
ZenOrientationManagerDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","ZenOrientationManager — مدیریت جهت صفحه"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","قفل‌گذاری و آزادسازی ایمن جهت نمایشگر (Portrait/Landscape) همراه با یکپارچگی تمام‌صفحه در ویدیوپلیر."]]]]],["e","div",{"class":"flex flex-wrap gap-3"},[],[],[],[["e","button",{"type":"button","class":"px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium cursor-pointer"},[],[["click","lock(\"landscape\")"]],[],[["t"," قفل افقی (Landscape) "]]],["e","button",{"type":"button","class":"px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-sm font-medium cursor-pointer"},[],[["click","lock(\"portrait\")"]],[],[["t"," قفل عمودی (Portrait) "]]],["e","button",{"type":"button","class":"px-4 py-2 rounded-lg border border-slate-300 dark:border-[#27272A] text-slate-800 dark:text-slate-200 text-sm font-medium cursor-pointer"},[],[["click","unlock()"]],[],[["t"," آزادسازی قفل "]]]]],["e","div",{"class":"text-sm text-slate-600 dark:text-slate-400"},[],[],[],[["t"," وضعیت: "],["e","strong",{"class":"font-mono text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["b",["","status()",""]]]]]],["e","zen-doc-api-table",{"title":"جدول API ماژول ZenOrientationManager"},[[0,"rows","apiRows"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","snippet"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"در سرور مقدار پیش‌فرض portrait برگردانده می‌شود و متدهای قفل با true/false صادقانه پاسخ می‌دهند.","edgeNote":"API استاندارد screen.orientation.lock در اغلب مرورگرهای دسکتاپ یا خارج از حالت تمام‌صفحه مقدار false برمی‌گرداند.","browserSupport":"Chrome Android & Installed PWAs (Fullscreen API required for orientation lock)"},[],[],[],[]]]]];
ZenOrientationManagerDoc.__zenStyles = [];
