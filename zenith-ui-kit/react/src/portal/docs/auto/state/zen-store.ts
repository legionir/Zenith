// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/state/zen-store.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenStoreDoc {
    constructor() {
        this.storeSnippet = `import { createStore } from '@zenith/index';

const userStore = createStore({
  id: 1,
  name: 'Ali',
  theme: 'dark'
});

const unsub = userStore.subscribe((newState) => {
  console.log('Store updated:', newState);
});

userStore.set({ theme: 'light' });
userStore.set((state) => ({ name: state.name + ' Rezaei' }));
unsub();`;
        this.apiRows = [
            { name: 'createStore<T>(initialState, options?)', kind: 'Method', type: 'ZenStore<T>', defaultValue: '-', description: 'ایجاد استور شیءمحور با قابلیت به‌روزرسانی مقطعی' },
            { name: 'store.get()', kind: 'Method', type: 'T', defaultValue: '-', description: 'دریافت وضعیت فعلی استور' },
            { name: 'store.set(partialOrUpdater)', kind: 'Method', type: 'void', defaultValue: '-', description: 'به‌روزرسانی بخشی از فیلدهای استور با آبجکت یا تابع' },
            { name: 'store.subscribe(listener)', kind: 'Method', type: '() => void', defaultValue: '-', description: 'ثبت شنونده تغییرات استور' }
        ];
    }
}
export default ZenStoreDoc;

ZenStoreDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-slate-200 dark:border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2"},[],[],[],[["t","ZenStore — استور پیشرفته"]]],["e","p",{"class":"text-slate-600 dark:text-slate-400"},[],[],[],[["t","مدیریت وضعیت‌های چندبخشی و ساختاریافته با به‌روزرسانی‌های جزئی"]]]]],["e","div",{"class":"space-y-4"},[],[],[],[["e","p",{"class":"text-sm text-slate-600 dark:text-slate-400 leading-relaxed"},[],[],[],[["t"," ابزار "],["e","code",{"class":"font-mono text-indigo-600 dark:text-indigo-400","dir":"ltr"},[],[],[],[["t","createStore"]]],["t"," برای نگهداری آبجکت‌های وضعیت پیچیده (مانند اطلاعات کاربر، فرم‌ها یا سبد خرید) همراه با پشتیبانی از آپدیت مقطعی و بررسی تساوی ساخته شده است. "]]],["e","h3",{"class":"text-lg font-medium text-slate-900 dark:text-slate-200 mt-6 mb-3"},[],[],[],[["t","نمونه کد عملیاتی"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","storeSnippet"]],[],[],[]],["e","zen-doc-api-table",null,[[0,"rows","apiRows"]],[],[],[]],["e","zen-doc-notes",{"ssrNote":"استورها را برای هر درخواست SSR به صورت مستقل بسازید یا پس از اتمام عملیات ریست کنید تا داده بین کاربران نشت نکند.","edgeNote":"آپدیت مقطعی با مقایسه کلیدها از اعلان تغییرات غیرضروری جلوگیری می‌کند."},[],[],[],[]]]]]]];
ZenStoreDoc.__zenStyles = [];
