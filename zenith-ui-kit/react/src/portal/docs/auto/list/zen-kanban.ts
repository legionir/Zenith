// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/list/zen-kanban.ts by react/scripts/generate-docs.mjs — do not edit.
import { isPlatformBrowser } from "@portal-docs/runtime";
import { inject, PLATFORM_ID, signal } from "@portal-docs/runtime";
export class ZenKanbanDoc {
    constructor() {
        this.platformId = inject(PLATFORM_ID);
        this.lastMove = signal('منتظر جابجایی کارت');
        this.codeExample = `<zen-kanban id="project-board" drag-enabled></zen-kanban>

<script type="module">
  const kanban = document.getElementById('project-board');
  kanban.columns = [
    { id: 'todo', title: 'باید انجام شود', color: 'gray' },
    { id: 'doing', title: 'در حال انجام', color: 'blue' },
    { id: 'done', title: 'انجام شد', color: 'green' }
  ];
  kanban.cards = [
    { id: '1', title: 'طراحی صفحه اصلی', column: 'done', assignee: 'علی', priority: 'high' }
  ];
  kanban.addEventListener('zen-card-move', (e) => {
    console.log(e.detail.cardId, e.detail.fromColumn, e.detail.toColumn);
  });
</script>`;
        this.apiRows = [
            { name: 'drag-enabled', kind: 'Attribute', type: 'boolean attribute', defaultValue: 'false', description: 'فعال‌سازی جابجایی کشیدنی کارت‌ها بین ستون‌ها.' },
            { name: 'columns', kind: 'Property', type: 'ZenKanbanColumn[]', defaultValue: '[]', description: 'آرایه ستون‌های بورد شامل id، title و color.' },
            { name: 'cards', kind: 'Property', type: 'ZenKanbanCard[]', defaultValue: '[]', description: 'آرایه کارت‌های وظایف با شناسه ستون، مسئول و اولویت.' },
            { name: 'zen-card-move', kind: 'Event', type: 'CustomEvent<{ cardId, fromColumn, toColumn }>', defaultValue: '-', description: 'هنگام انتقال موفق یک کارت به ستون جدید صادر می‌شود.' },
        ];
    }
    ngAfterViewInit() {
        if (!isPlatformBrowser(this.platformId))
            return;
        window.setTimeout(() => {
            const kanban = document.getElementById('interactive-kanban');
            if (kanban) {
                kanban.columns = [
                    { id: 'todo', title: 'باید انجام شود', color: 'gray' },
                    { id: 'doing', title: 'در حال انجام', color: 'blue' },
                    { id: 'review', title: 'بازبینی', color: 'yellow' },
                    { id: 'done', title: 'انجام شده', color: 'green' },
                ];
                kanban.cards = [
                    { id: '1', title: 'بهینه‌سازی کدهای هسته اصلی Zenith', column: 'done', assignee: 'سارا رضایی', priority: 'high' },
                    { id: '2', title: 'طراحی قالب جدید برای بورد کانبان', column: 'doing', assignee: 'امیر علوی', priority: 'urgent' },
                    { id: '3', title: 'افزودن تست‌های اتوماتیک درختی', column: 'todo', assignee: 'رضا کریمی', priority: 'medium' },
                    { id: '4', title: 'بازبینی اسناد و کدهای نمونه جدید', column: 'review', assignee: 'مینا امینی', priority: 'low' },
                ];
                kanban.addEventListener('zen-card-move', (e) => {
                    const customEvent = e;
                    if (customEvent.detail) {
                        this.lastMove.set(`${customEvent.detail.cardId}: ${customEvent.detail.fromColumn} -> ${customEvent.detail.toColumn}`);
                    }
                });
            }
        }, 100);
    }
}

ZenKanbanDoc.__zenTemplate = [["e","div",{"class":"space-y-8 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","بورد کانبان (zen-kanban)"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","سازماندهی وظایف در ستون‌های متعدد با قابلیت Drag & Drop و نشانگر اولویت"]]]]],["e","section",{"class":"w-full space-y-3"},[],[],[],[["e","div",{"class":"flex flex-wrap items-center justify-between gap-2"},[],[],[],[["e","h2",{"class":"text-base font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","پیش‌نمایش تعاملی (کارت‌ها را بکشید و رها کنید)"]]],["e","span",{"class":"text-xs font-mono text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["b",["","lastMove()",""]]]]]],["e","zen-kanban",{"id":"interactive-kanban","drag-enabled":""},[],[],[],[]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال استفاده"]]],["e","zen-code-block",{"language":"html"},[[0,"code","codeExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"مقداردهی ستون‌ها و کارت‌ها از طریق خواص DOM و پس از اتصال در مرورگر انجام می‌شود.","a11yNote":"برای دسترسی‌پذیری بدون ماوس، دکمه تغییر ستون کارت در منوی جزئیات پیشنهاد می‌شود.","edgeNote":"محتوای کارت‌ها در برابر تزریق HTML با escapeHtml ایمن شده و در صفحه موبایل ستون‌ها با اسکرول افقی چیده می‌شوند."},[],[],[],[]]]]];
ZenKanbanDoc.__zenStyles = [];
