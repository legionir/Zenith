// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/list/zen-treeview.ts by react/scripts/generate-docs.mjs — do not edit.
import { isPlatformBrowser } from "@portal-docs/runtime";
import { inject, PLATFORM_ID, signal } from "@portal-docs/runtime";
export class ZenTreeviewDoc {
    constructor() {
        this.platformId = inject(PLATFORM_ID);
        this.lastEvent = signal('روی یکی از گره‌ها کلیک کنید');
        this.codeExample = `<zen-treeview checkable selectable>
  <zen-tree-item label="مدیریت محتوا" icon="folder" expanded>
    <zen-tree-item label="مقالات" icon="description" count="24"></zen-tree-item>
    <zen-tree-item label="تصاویر" icon="image" count="156"></zen-tree-item>
  </zen-tree-item>
</zen-treeview>`;
        this.apiRows = [
            { name: 'checkable / selectable (zen-treeview)', kind: 'Attribute', type: 'boolean attribute', defaultValue: 'false', description: 'نمایش چک‌باکس کنار گره‌ها و فعال‌سازی انتخاب گره.' },
            { name: 'label / icon / count (zen-tree-item)', kind: 'Attribute', type: 'string', defaultValue: "''", description: 'عنوان گره، نام آیکون متریال و نشانگر تعداد.' },
            { name: 'expanded / selected / checked', kind: 'Property', type: 'boolean', defaultValue: 'false', description: 'وضعیت باز بودن شاخه، انتخاب یا تیک خوردن گره.' },
            { name: 'zen-tree-select', kind: 'Event', type: 'CustomEvent<{ label, node }>', defaultValue: '-', description: 'هنگام انتخاب یک گره در حالت selectable صادر می‌شود.' },
            { name: 'zen-tree-check-change', kind: 'Event', type: 'CustomEvent<{ label, checked }>', defaultValue: '-', description: 'هنگام تغییر وضعیت چک‌باکس یک گره صادر می‌شود.' },
        ];
    }
    ngAfterViewInit() {
        if (!isPlatformBrowser(this.platformId))
            return;
        window.setTimeout(() => {
            const tree = document.getElementById('demo-treeview');
            if (tree) {
                tree.addEventListener('zen-tree-select', (e) => {
                    const customEvent = e;
                    this.lastEvent.set(`selected: ${customEvent.detail?.label ?? ''}`);
                });
                tree.addEventListener('zen-tree-check-change', (e) => {
                    const customEvent = e;
                    this.lastEvent.set(`checked(${customEvent.detail?.label ?? ''}): ${Boolean(customEvent.detail?.checked)}`);
                });
            }
        }, 100);
    }
}

ZenTreeviewDoc.__zenTemplate = [["e","div",{"class":"space-y-8 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","درخت داده (zen-treeview / zen-tree-item)"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","نمایش داده‌های سلسله‌مراتبی با قابلیت باز/بسته‌شدن، چک‌باکس و انتخاب"]]]]],["e","section",{"class":"max-w-md w-full mx-auto space-y-3"},[],[],[],[["e","div",{"class":"flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400"},[],[],[],[["e","span",null,[],[],[],[["t","پیش‌نمایش تعاملی"]]],["e","span",{"class":"font-mono text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["b",["","lastEvent()",""]]]]]],["e","zen-treeview",{"id":"demo-treeview","checkable":"","selectable":""},[],[],[],[["e","zen-tree-item",{"label":"مدیریت محتوا","icon":"folder","expanded":""},[],[],[],[["e","zen-tree-item",{"label":"مقالات منتشر شده","icon":"description","count":"24"},[],[],[],[]],["e","zen-tree-item",{"label":"فایل‌های رسانه‌ای","icon":"image","count":"156"},[],[],[],[]],["e","zen-tree-item",{"label":"پیشنویس‌ها","icon":"edit","count":"7"},[],[],[],[]]]],["e","zen-tree-item",{"label":"تنظیمات سیستم","icon":"settings"},[],[],[],[["e","zen-tree-item",{"label":"مدیریت کاربران","icon":"people"},[],[],[],[]],["e","zen-tree-item",{"label":"سطوح دسترسی","icon":"security"},[],[],[],[]]]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال استفاده"]]],["e","zen-code-block",{"language":"html"},[[0,"code","codeExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"اتصال رویدادهای درختی تنها در محیط مرورگر و پس از mounted شدن کامپوننت اجرا می‌شود.","a11yNote":"از کلیدهای Tab و Enter می‌توان برای پیمایش بین گره‌ها و تغییر وضعیت انتخاب یا چک‌باکس استفاده کرد.","edgeNote":"برای گره‌های تودرتو، تگ <zen-tree-item> می‌تواند به‌صورت بازگشتی درون خودش قرار گیرد."},[],[],[],[]]]]];
ZenTreeviewDoc.__zenStyles = [];
