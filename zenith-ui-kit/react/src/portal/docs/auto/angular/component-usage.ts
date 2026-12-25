// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/angular/component-usage.ts by react/scripts/generate-docs.mjs — do not edit.
import { computed, inject, signal } from "@portal-docs/runtime";
import { ZenNotificationService, ZenThemeService } from "@portal-docs/ng-services";
export class ZenAngularComponentUsage {
    constructor() {
        this.apiRows = [
            { name: 'CUSTOM_ELEMENTS_SCHEMA', kind: 'API', type: 'SchemaMetadata', defaultValue: '—', description: 'اجازه استفاده مستقیم از تگ‌های <zen-*> در قالب کامپوننت‌های Standalone' },
            { name: 'ZenNotificationService', kind: 'API', type: 'Injectable', defaultValue: '—', description: 'نمایش اعلان‌های غیرمسدودکننده به جای alert مرورگر' },
            { name: 'ZenThemeService', kind: 'API', type: 'Injectable', defaultValue: '—', description: 'دسترسی واکنشی به وضعیت تم روشن/تاریک با سیگنال' },
        ];
        this.notifications = inject(ZenNotificationService);
        this.themeService = inject(ZenThemeService);
        this.searchQuery = signal('');
        this.activeCategory = signal(null);
        this.newProductName = signal('');
        this.newProductPrice = signal('1000000');
        this.products = signal([
            { id: 101, name: 'گوشی موبایل سامسونگ S24', price: 54000000, stock: 12, categoryId: 1 },
            { id: 102, name: 'تی‌شرت نخی اسپرت مردانه', price: 650000, stock: 45, categoryId: 2 },
            { id: 103, name: 'کتری برقی هوشمند شیائومی', price: 2100000, stock: 0, categoryId: 3 },
            { id: 104, name: 'لپ‌تاپ گیمینگ ۱۶ اینچی اسوس', price: 78000000, stock: 4, categoryId: 1 },
        ]);
        this.categories = signal([
            { id: 1, name: 'الکترونیک' },
            { id: 2, name: 'پوشاک' },
            { id: 3, name: 'خانگی' },
        ]);
        this.filteredProducts = computed(() => {
            let list = this.products();
            const query = this.searchQuery().trim().toLowerCase();
            if (query) {
                list = list.filter((p) => p.name.toLowerCase().includes(query));
            }
            const cat = this.activeCategory();
            if (cat !== null) {
                list = list.filter((p) => p.categoryId === cat);
            }
            return list;
        });
        this.snippet = `import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ZenNotificationService, ZenThemeService } from '@zenith/angular';

@Component({
  selector: 'app-product-manager',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`<button (click)="save()">ذخیره</button>\`
})
export class ProductManagerComponent {
  private readonly notifications = inject(ZenNotificationService);
  readonly theme = inject(ZenThemeService);
  readonly items = signal<string[]>([]);

  save(): void {
    this.notifications.success('تغییرات ذخیره شد.');
  }
}`;
    }
    onSearchInput(event) {
        this.searchQuery.set(event.target.value);
    }
    onNewNameInput(event) {
        this.newProductName.set(event.target.value);
    }
    onNewPriceInput(event) {
        this.newProductPrice.set(event.target.value);
    }
    setCategory(id) {
        this.activeCategory.update((current) => (current === id ? null : id));
    }
    deleteProduct(id) {
        this.products.update((list) => list.filter((p) => p.id !== id));
        this.notifications.success('کالا با موفقیت از لیست حذف شد');
    }
    addProduct() {
        const name = this.newProductName().trim();
        if (!name) {
            this.notifications.warning('لطفاً نام محصول را وارد کنید');
            return;
        }
        const price = Math.max(0, parseInt(this.newProductPrice(), 10) || 0);
        const categoryId = this.activeCategory() ?? 1;
        this.products.update((list) => [
            { id: Date.now(), name, price, stock: 10, categoryId },
            ...list,
        ]);
        this.newProductName.set('');
        this.notifications.success(`محصول «${name}» به لیست اضافه شد`);
    }
}
export default ZenAngularComponentUsage;

ZenAngularComponentUsage.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl","id":"zen-angular-component-usage-container"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","استفاده در کامپوننت Angular 21"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","مدیریت واکنش‌پذیر محصولات با Signal، فرم افزودن داخلی و سرویس‌های تزریق‌شده Zenith بدون وابستگی به popup مرورگر."]]]]],["e","div",{"class":"grid grid-cols-1 xl:grid-cols-2 gap-6"},[],[],[],[["e","div",{"class":"bg-slate-50 dark:bg-[#18181b]/40 border border-slate-200 dark:border-[#27272A]/70 rounded-2xl p-6 space-y-4"},[],[],[],[["e","div",{"class":"flex items-center justify-between border-b border-slate-200 dark:border-[#27272A]/40 pb-3"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5"},[],[],[],[["e","span",{"class":"material-icons text-emerald-500 text-sm"},[],[],[],[["t","play_circle_filled"]]],["t"," مدیریت تعاملی محصولات "]]],["e","span",{"class":"text-[11px] font-mono text-slate-500 dark:text-slate-400","dir":"ltr"},[],[],[],[["b",[" theme: ","themeService.theme()"," "]]]]]],["e","div",{"class":"bg-white dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-3"},[],[],[],[["e","input",{"type":"text","placeholder":"جستجو در محصولات...","class":"w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 outline-none text-xs text-slate-900 dark:text-slate-100 rounded-xl px-3 py-2 text-right transition-colors"},[[0,"value","searchQuery()"]],[["input","onSearchInput($event)"]],[],[]],["e","div",{"class":"grid grid-cols-1 sm:grid-cols-[1fr_120px_auto] gap-2"},[],[],[],[["e","input",{"type":"text","placeholder":"نام محصول جدید","class":"bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100 outline-none focus:border-indigo-500"},[[0,"value","newProductName()"]],[["input","onNewNameInput($event)"]],[],[]],["e","input",{"type":"number","min":"0","placeholder":"قیمت (ریال)","dir":"ltr","class":"bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100 outline-none focus:border-indigo-500"},[[0,"value","newProductPrice()"]],[["input","onNewPriceInput($event)"]],[],[]],["e","button",{"type":"button","class":"bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl px-3 py-2 font-bold text-xs flex items-center justify-center gap-1 transition-colors"},[],[["click","addProduct()"]],[],[["e","span",{"class":"material-icons text-[14px] w-auto h-auto leading-none"},[],[],[],[["t","add"]]],["t"," افزودن "]]]]],["e","div",{"class":"flex gap-1.5 overflow-x-auto pb-1"},[],[],[],[["for","cat","categories()","cat.id",[["e","button",{"type":"button","class":"px-3 py-1 text-[10px] rounded-full border transition-all select-none"},[[4,"class","((activeCategory() === cat.id) ? \"bg-indigo-600 text-white border-transparent\" : \"bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-400 border-slate-200 dark:border-slate-800\")"]],[["click","setCategory(cat.id)"]],[],[["b",[" ","cat.name"," "]]]]],null]]],["if",[["(filteredProducts().length === 0)",null,[["e","div",{"class":"text-center py-8 text-slate-500 text-xs"},[],[],[],[["t"," محصولی مطابق با فیلتر یافت نشد. "]]]]],[null,null,[["e","div",{"class":"space-y-2"},[],[],[],[["for","prod","filteredProducts()","prod.id",[["e","div",{"class":"bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/70 p-3 rounded-xl flex justify-between items-center gap-3"},[],[],[],[["e","div",{"class":"min-w-0"},[],[],[],[["e","p",{"class":"text-xs font-bold text-slate-900 dark:text-slate-200 truncate"},[],[],[],[["b",["","prod.name",""]]]],["e","p",{"class":"text-[10px] text-slate-500 dark:text-slate-400 mt-1 font-mono text-left","dir":"ltr"},[],[],[],[["b",["IRT ","__zenPipe(\"number\", prod.price)",""]]]]]],["e","div",{"class":"flex items-center gap-2 shrink-0"},[],[],[],[["e","span",{"class":"px-2 py-0.5 rounded text-[9px] border font-bold"},[[4,"class","((prod.stock > 0) ? \"bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20\" : \"bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/20\")"]],[],[],[["b",[" ","((prod.stock > 0) ? \"موجود\" : \"ناموجود\")"," "]]]],["e","button",{"type":"button","aria-label":"حذف محصول","class":"text-rose-500 hover:bg-rose-500/10 p-1 rounded-lg transition-colors"},[],[["click","deleteProduct(prod.id)"]],[],[["e","span",{"class":"material-icons text-[14px] w-auto h-auto leading-none"},[],[],[],[["t","delete"]]]]]]]]]],null]]]]]]]]]]],["e","div",{"class":"bg-slate-50 dark:bg-[#18181b]/40 border border-slate-200 dark:border-[#27272A]/70 rounded-2xl p-6 min-w-0"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-1.5 border-b border-slate-200 dark:border-[#27272A]/40 pb-3"},[],[],[],[["e","span",{"class":"material-icons text-sm text-indigo-500 dark:text-indigo-400"},[],[],[],[["t","code"]]],["t"," نمای کد پیاده‌سازی در کامپوننت "]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","snippet"]],[],[],[]]]]]],["e","zen-doc-api-table",{"title":"الگوهای استاندارد مصرف در کامپوننت Angular"},[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"با استفاده از signal و computed بدون تغییر مستقیم window/document، رندر اولیه در سرور کامل و بدون عدم‌تطابق (Hydration Mismatch) انجام می‌شود.","a11yNote":"از OnPush و track روی تمام @forها استفاده کنید و از alert/prompt مرورگر پرهیز نمایید.","edgeNote":"برای وب‌کامپوننت‌های سفارشی، CUSTOM_ELEMENTS_SCHEMA را در کامپوننت Standalone تعریف کنید."},[],[],[],[]]]]];
ZenAngularComponentUsage.__zenStyles = [];
