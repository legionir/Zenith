// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/list/zen-virtual-list.ts by react/scripts/generate-docs.mjs — do not edit.
import { isPlatformBrowser } from "@portal-docs/runtime";
import { inject, PLATFORM_ID, signal } from "@portal-docs/runtime";
export class ZenVirtualListDoc {
    constructor() {
        this.platformId = inject(PLATFORM_ID);
        this.count = signal(5000);
        this.codeExample = `<zen-virtual-list id="transactions-list" item-height="72" height="400px"></zen-virtual-list>

<script type="module">
  const list = document.getElementById('transactions-list');
  list.renderItem = (item) => \`
    <zen-list-item title="\${item.title}" description="\${item.time}" icon="receipt"></zen-list-item>
  \`;
  list.items = Array.from({ length: 10000 }).map((_, i) => ({
    title: \`تراکنش شماره \${i + 1}\`,
    time: new Date().toLocaleTimeString('fa-IR')
  }));
</script>`;
        this.apiRows = [
            { name: 'item-height', kind: 'Attribute', type: 'number (px)', defaultValue: "'64'", description: 'ارتفاع ثابت هر ردیف بر حسب پیکسل جهت محاسبه پنجره رندر.' },
            { name: 'height', kind: 'Attribute', type: 'CSS length', defaultValue: "'400px'", description: 'ارتفاع کانتینر قابل اسکرول لیست مجازی.' },
            { name: 'items', kind: 'Property', type: 'T[]', defaultValue: '[]', description: 'آرایه کل داده‌های لیست بدون محدودیت تعداد.' },
            { name: 'renderItem', kind: 'Property', type: '(item: T, index: number) => string', defaultValue: '-', description: 'تابع سازنده HTML برای هر ردیف قابل مشاهده.' },
        ];
    }
    ngAfterViewInit() {
        if (!isPlatformBrowser(this.platformId))
            return;
        window.setTimeout(() => {
            const list = document.getElementById('transactions-list');
            if (list) {
                list.renderItem = (item) => `
          <zen-list-item
            title="${item.title}"
            description="${item.time}"
            icon="receipt">
          </zen-list-item>
        `;
                list.items = Array.from({ length: 5000 }).map((_, i) => ({
                    title: `تراکنش شماره ${i + 1}`,
                    time: new Date().toLocaleTimeString('fa-IR') || '',
                }));
            }
        }, 100);
    }
}

ZenVirtualListDoc.__zenTemplate = [["e","div",{"class":"space-y-8 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","لیست مجازی (zen-virtual-list)"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","رندر بهینه هزاران ردیف داده با ایجاد تنها آیتم‌های قابل مشاهده در کادر"]]]]],["e","section",{"class":"max-w-md w-full mx-auto space-y-2"},[],[],[],[["e","div",{"class":"flex items-center justify-between text-xs text-slate-600 dark:text-slate-400"},[],[],[],[["e","span",null,[],[],[],[["t","۵,۰۰۰ ردیف تراکنش مجازی"]]],["e","span",{"class":"font-mono","dir":"ltr"},[],[],[],[["b",["items: ","count()",""]]]]]],["e","div",{"class":"bg-white dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] rounded-xl overflow-hidden"},[],[],[],[["e","zen-virtual-list",{"id":"transactions-list","item-height":"72","height":"320px"},[],[],[],[]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال استفاده"]]],["e","zen-code-block",{"language":"html"},[[0,"code","codeExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"تزریق items و renderItem در مرورگر و پس از اتصال DOM انجام می‌شود تا بار رندر سمت سرور ثابت بماند.","a11yNote":"برای ثبات ارتفاع محاسبات مجازی، مقدار دقیق item-height را متناسب با ارتفاع واقعی هر ردیف قرار دهید.","edgeNote":"از قرار دادن تصاویر بدون ابعاد مشخص در renderItem خودداری کنید تا پرش اسکرول ایجاد نشود."},[],[],[],[]]]]];
ZenVirtualListDoc.__zenStyles = [];
