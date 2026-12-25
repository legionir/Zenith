// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/list/zen-swipeout.ts by react/scripts/generate-docs.mjs — do not edit.
import { inject, signal } from "@portal-docs/runtime";
import { ZenNotificationService } from "@portal-docs/ng-services";
export class ZenSwipeoutDoc {
    constructor() {
        this.notifications = inject(ZenNotificationService);
        this.lastAction = signal('هیچ‌کدام');
        this.codeExample = `<zen-list>
  <zen-swipeout>
    <button type="button" class="zen-swipeout-left w-20 bg-red-500 text-white">حذف</button>
    <zen-list-item title="آیتم" icon="swipe"></zen-list-item>
    <button type="button" class="zen-swipeout-right w-20 bg-blue-500 text-white">ذخیره</button>
  </zen-swipeout>
</zen-list>`;
        this.apiRows = [
            { name: '.zen-swipeout-left', kind: 'Slot', type: 'CSS class slot', defaultValue: '-', description: 'کانتینر دکمه‌های اکشن در سمت چپ آیتم.' },
            { name: '.zen-swipeout-right', kind: 'Slot', type: 'CSS class slot', defaultValue: '-', description: 'کانتینر دکمه‌های اکشن در سمت راست آیتم.' },
        ];
    }
    onDelete() {
        this.lastAction.set('حذف');
        this.notifications.error('آیتم حذف شد.');
    }
    onSave() {
        this.lastAction.set('ذخیره');
        this.notifications.success('آیتم ذخیره شد.');
    }
}

ZenSwipeoutDoc.__zenTemplate = [["e","div",{"class":"space-y-8 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","کشیدن آیتم (zen-swipeout)"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","کشیدن آیتم‌های لیست به چپ یا راست برای نمایش اکشن‌های سریع"]]]]],["e","section",{"class":"max-w-md w-full mx-auto space-y-2"},[],[],[],[["e","div",{"class":"flex items-center justify-between text-xs text-slate-600 dark:text-slate-400"},[],[],[],[["e","span",null,[],[],[],[["t","آیتم را بکشید یا دکمه‌ها را امتحان کنید"]]],["e","span",null,[],[],[],[["b",["آخرین عملیات: ","lastAction()",""]]]]]],["e","zen-list",null,[],[],[],[["e","zen-swipeout",null,[],[],[],[["e","button",{"type":"button","class":"zen-swipeout-left bg-red-500 text-white w-20 flex items-center justify-center font-medium cursor-pointer border-0"},[],[["click","onDelete()"]],[],[["t","حذف"]]],["e","zen-list-item",{"title":"آیتم قابل کشیدن","description":"به راست یا چپ بکشید","icon":"swipe"},[],[],[],[]],["e","button",{"type":"button","class":"zen-swipeout-right bg-blue-500 text-white w-20 flex items-center justify-center font-medium cursor-pointer border-0"},[],[["click","onSave()"]],[],[["t","ذخیره"]]]]]]]]],["e","section",{"class":"space-y-3"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100"},[],[],[],[["t","مثال استفاده"]]],["e","zen-code-block",{"language":"html"},[[0,"code","codeExample"]],[],[],[]]]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"شنونده‌های pointer/touch و محاسبات جابجایی پس از اتصال کامپوننت در مرورگر اجرا و در disconnectedCallback آزاد می‌شوند.","a11yNote":"دکمه‌های اکشن چپ و راست از تگ بومی <button type='button'> استفاده می‌کنند تا با کیبورد نیز قابل فعال‌سازی باشند.","edgeNote":"برای عملکرد صحیح، کلاس‌های zen-swipeout-left و zen-swipeout-right باید عرض مشخص (مثلا w-20) داشته باشند."},[],[],[],[]]]]];
ZenSwipeoutDoc.__zenStyles = [];
