// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/list/zen-infinite-scroll.ts by react/scripts/generate-docs.mjs — do not edit.
import { isPlatformBrowser } from "@portal-docs/runtime";
import { inject, PLATFORM_ID, signal } from "@portal-docs/runtime";
export class ZenInfiniteScrollDoc {
    constructor() {
        this.platformId = inject(PLATFORM_ID);
        this.loadedPage = signal(0);
        this.maxPages = 4;
        this.page = 0;
        this.loading = false;
        this.codeExample = `<zen-list id="products-list"></zen-list>
<zen-infinite-scroll id="products-scroll" threshold="20%">
  <div slot="loading">در حال لود...</div>
</zen-infinite-scroll>

<script type="module">
  const scroller = document.getElementById('products-scroll');
  scroller.addEventListener('zen-infinite', async () => {
    const hasMore = await fetchNextPage();
    if (!hasMore) scroller.complete();
    else scroller.reset();
  });
</script>`;
        this.apiRows = [
            { name: 'threshold', kind: 'Attribute', type: 'string (CSS length/%)', defaultValue: "'10%'", description: 'حاشیه rootMargin پیش از رسیدن به انتهای کانتینر جهت آغاز لود.' },
            { name: 'disabled', kind: 'Attribute', type: 'boolean attribute', defaultValue: 'false', description: 'توقف موقت تشخیص اسکرول و عدم انتشار رویداد zen-infinite.' },
            { name: 'complete()', kind: 'Method', type: '() => void', defaultValue: '-', description: 'علامت‌گذاری پایان لیست و توقف لودهای بعدی.' },
            { name: 'reset()', kind: 'Method', type: '() => void', defaultValue: '-', description: 'بازنشانی وضعیت جهت آماده‌سازی دریافت صفحه بعدی.' },
            { name: 'zen-infinite', kind: 'Event', type: 'CustomEvent', defaultValue: '-', description: 'هنگام دیده شدن انتهای لیست توسط IntersectionObserver منتشر می‌شود.' },
        ];
    }
    ngAfterViewInit() {
        if (!isPlatformBrowser(this.platformId))
            return;
        const list = document.getElementById('products-list');
        const scroller = document.getElementById('products-scroll');
        const loadMore = () => {
            if (this.loading || !list || !scroller || this.page >= this.maxPages)
                return;
            this.loading = true;
            window.setTimeout(() => {
                this.page++;
                this.loadedPage.set(this.page);
                for (let i = 0; i < 6; i++) {
                    const item = document.createElement('zen-list-item');
                    item.setAttribute('title', `محصول شماره ${(this.page - 1) * 6 + i + 1}`);
                    item.setAttribute('description', 'توضیحات کوتاه برای محصول');
                    item.setAttribute('icon', 'inventory_2');
                    list.appendChild(item);
                }
                this.loading = false;
                if (this.page >= this.maxPages) {
                    scroller.complete();
                }
                else {
                    scroller.reset();
                }
            }, 300);
        };
        if (scroller) {
            scroller.addEventListener('zen-infinite', loadMore);
            loadMore();
        }
    }
}

ZenInfiniteScrollDoc.__zenTemplate = [["e","div",{"class":"space-y-8 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","اسکرول بی‌نهایت (zen-infinite-scroll)"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","بارگذاری خودکار صفحات بعدی با رسیدن اسکرول به انتهای لیست"]]]]],["e","section",{"class":"max-w-md w-full mx-auto space-y-2"},[],[],[],[["e","div",{"class":"flex items-center justify-between text-xs text-slate-600 dark:text-slate-400"},[],[],[],[["e","span",null,[],[],[],[["t","اسکرول کنید تا دسته‌های بعدی لود شوند"]]],["e","span",{"class":"font-mono","dir":"ltr"},[],[],[],[["b",["page ","loadedPage()","/","maxPages",""]]]]]],["e","div",{"class":"rounded-xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] p-2","style":"height: 320px; overflow-y: auto;"},[],[],[],[["e","zen-list",{"id":"products-list"},[],[],[],[]],["e","zen-infinite-scroll",{"id":"products-scroll","threshold":"20%"},[],[],[],[]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال استفاده"]]],["e","zen-code-block",{"language":"html"},[[0,"code","codeExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"اتصال IntersectionObserver و صدور رویداد zen-infinite تنها در سمت مرورگر و بعد از اتصال المان اجرا می‌شود.","a11yNote":"برای کاربران صفحه‌خوان قرار دادن پیام وضعیت زنده (aria-live='polite') در حالت اتمام داده یا خطا توصیه می‌شود.","edgeNote":"پس از اتمام صفحات سرور حتماً متد complete() را صدا بزنید تا از درخواست‌های تکراری جلوگیری شود."},[],[],[],[]]]]];
ZenInfiniteScrollDoc.__zenStyles = [];
