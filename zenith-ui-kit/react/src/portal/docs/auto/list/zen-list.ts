// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/list/zen-list.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenListDoc {
    constructor() {
        this.selectedTitle = signal('هیچ‌کدام');
        this.codeExample = `<zen-list>
  <zen-list-item
    title="پروفایل کاربری"
    description="تنظیمات ناحیه کاربری"
    icon="person">
  </zen-list-item>
</zen-list>`;
        this.apiRows = [
            { name: 'title', kind: 'Attribute', type: 'string', defaultValue: "''", description: 'عنوان اصلی ردیف در zen-list-item.' },
            { name: 'description', kind: 'Attribute', type: 'string', defaultValue: "''", description: 'متن فرعی زیر عنوان.' },
            { name: 'icon', kind: 'Attribute', type: 'Material Icon name', defaultValue: "''", description: 'نام آیکون متریال در ابتدای ردیف.' },
            { name: 'avatar', kind: 'Attribute', type: 'image URL', defaultValue: "''", description: 'نشانی تصویر آواتار (پس از اعتبارسنجی sanitizeUrl).' },
        ];
    }
}

ZenListDoc.__zenTemplate = [["e","div",{"class":"space-y-8 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","لیست (zen-list / zen-list-item)"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","نمایش داده‌ها در قالب لیست همراه با آیکون، آواتار، عنوان و توضیحات"]]]]],["e","section",{"class":"max-w-md w-full mx-auto space-y-3"},[],[],[],[["e","div",{"class":"flex items-center justify-between text-xs text-slate-600 dark:text-slate-400"},[],[],[],[["e","span",null,[],[],[],[["t","روی یک آیتم کلیک کنید"]]],["e","span",null,[],[],[],[["b",["انتخاب فعلی: ","selectedTitle()",""]]]]]],["e","zen-list",null,[],[],[],[["e","zen-list-item",{"title":"پروفایل کاربری","description":"تنظیمات ناحیه کاربری","icon":"person"},[],[["click","selectedTitle.set(\"پروفایل کاربری\")"]],[],[]],["e","zen-list-item",{"title":"امنیت حساب","description":"رمز عبور و تایید دو مرحله‌ای","icon":"security"},[],[["click","selectedTitle.set(\"امنیت حساب\")"]],[],[]],["e","zen-list-item",{"title":"خروج از حساب","description":"پایان نشست فعلی","icon":"logout"},[],[["click","selectedTitle.set(\"خروج از حساب\")"]],[],[]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال استفاده"]]],["e","zen-code-block",{"language":"html"},[[0,"code","codeExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"المان‌ها با escapeHtml روی title، description و URL آواتار رندر شده و در کلاینت تکمیل می‌شوند.","a11yNote":"برای آیتم‌های تعاملی و قابل کلیک، قرار دادن role='button' یا تگ <a> داخل اسلات انتهایی توصیه می‌شود.","edgeNote":"اگر همزمان avatar و icon ارسال شود، آواتار در اولویت نمایش قرار می‌گیرد."},[],[],[],[]]]]];
ZenListDoc.__zenStyles = [];
