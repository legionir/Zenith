// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/extras/media-extras-docs.ts by react/scripts/generate-docs.mjs — do not edit.
import { inject, PLATFORM_ID, viewChild, } from "@portal-docs/runtime";
import { isPlatformBrowser } from "@portal-docs/runtime";
export class ZenAvatarGroupDoc {
    constructor() {
        this.platformId = inject(PLATFORM_ID);
        this.groupRef = viewChild('groupEl');
        this.apiRows = [
            { name: 'max', kind: 'Attribute', type: 'number', defaultValue: '4', description: 'حداکثر آواتار قابل نمایش قبل از شمارنده +N' },
            { name: 'size', kind: 'Attribute', type: 'number', defaultValue: '36', description: 'قطر هر دایره آواتار به پیکسل' },
            { name: 'members', kind: 'Property', type: 'ZenAvatarGroupMember[]', defaultValue: '[]', description: 'آرایه اعضا شامل name و اختیاری src' },
        ];
        this.snippet = `<zen-avatar-group max="4" size="40"></zen-avatar-group>`;
    }
    ngAfterViewInit() {
        if (!isPlatformBrowser(this.platformId))
            return;
        const el = this.groupRef()?.nativeElement;
        if (el) {
            el.members = [
                { name: 'سارا محمدی' },
                { name: 'علی رضایی' },
                { name: 'نگار کریمی' },
                { name: 'مهدی احمدی' },
                { name: 'مینا کاظمی' },
                { name: 'رضا نوری' },
            ];
        }
    }
}
export class ZenPanoramaDoc {
    constructor() {
        this.apiRows = [
            { name: 'src', kind: 'Attribute', type: 'string', defaultValue: "''", description: 'آدرس تصویر عریض ۳۶۰ درجه' },
            { name: 'height', kind: 'Attribute', type: 'string', defaultValue: "'300px'", description: 'ارتفاع قاب نمایشگر پانوراما' },
            { name: 'alt', kind: 'Attribute', type: 'string', defaultValue: "''", description: 'متن جایگزین دسترس‌پذیر تصویر' },
        ];
        this.snippet = `<zen-panorama src="https://example.com/pano.jpg" height="320px" alt="تور مجازی"></zen-panorama>`;
    }
}

ZenAvatarGroupDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","<zen-avatar-group> — گروه آواتار"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","نمایش هم‌پوشان اعضای تیم با شمارنده مازاد "],["e","code",{"dir":"ltr"},[],[],[],[["t","+N"]]],["t"," و نام هر کاربر."]]]]],["e","div",{"class":"p-6 rounded-xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] flex items-center gap-4"},[],[],[],[["e","zen-avatar-group",{"max":"4","size":"40"},[],[],["groupEl"],[]],["e","span",{"class":"text-xs text-slate-500 dark:text-slate-400"},[],[],[],[["t","۶ عضو (نمایش ۴ نفر اول)"]]]]],["e","zen-doc-api-table",{"title":"جدول API کامپوننت zen-avatar-group"},[[0,"rows","apiRows"]],[],[],[]],["e","zen-code-block",{"language":"html"},[[0,"code","snippet"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"المان در SSR بدون وابستگی به DOM کلاینت رندر شده و آرایه members پس از اتصال مقداردهی می‌شود.","a11yNote":"هر آواتار دارای متن جایگزین یا عنوان نام عضو بوده و شمارنده مازاد تعداد نفرات باقی‌مانده را نمایش می‌دهد.","edgeNote":"اگر آدرس عکس عضو معتبر نباشد، حروف اول نام به عنوان آواتار متنی امن با escapeHtml نمایش داده می‌شود."},[],[],[],[]]]]];
ZenAvatarGroupDoc.__zenStyles = [];
ZenPanoramaDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","<zen-panorama> — نمایشگر پانوراما ۳۶۰ درجه"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","امکان چرخش با درگ اشاره‌گر، کلیدهای جهت‌دار و بزرگ‌نمایی با اسکرول ماوس."]]]]],["e","zen-panorama",{"height":"260px","alt":"نمای آزمایشی پانوراما"},[],[],[],[]],["e","zen-doc-api-table",{"title":"جدول API کامپوننت zen-panorama"},[[0,"rows","apiRows"]],[],[],[]],["e","zen-code-block",{"language":"html"},[[0,"code","snippet"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"ابعاد قاب در SSR تنظیم شده و رویدادهای درگ/چرخ ماوس تنها در مرورگر متصل می‌شوند.","a11yNote":"کلیدهای جهت‌دار چپ/راست زاویه دید را تغییر می‌دهند و صفت alt برای متن جایگزین تصویر تنظیم می‌شود.","edgeNote":"مسیر تصویر پیش از اعمال از sanitizeUrl عبور می‌کند و در نبود src نمای پیش‌نمایش شبکه‌ای ایمن نمایش داده می‌شود."},[],[],[],[]]]]];
ZenPanoramaDoc.__zenStyles = [];
