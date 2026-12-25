// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/form/zen-tag-input.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenTagInputDoc {
    constructor() {
        this.tagsValue = signal('طراحی,کدنویسی,هاب,پشتیبانی');
        this.tagsCount = signal(4);
        this.htmlSnippet = `<zen-tag-input
  label="مهارت‌ها"
  placeholder="برچسب بنویسید و Enter بزنید..."
  max-tags="5"
  required
  value="Angular,TypeScript">
</zen-tag-input>`;
        this.tsSnippet = `import { Component, CUSTOM_ELEMENTS_SCHEMA, signal } from '@angular/core';

@Component({
  selector: 'app-tags-form',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: \`
    <zen-tag-input
      [attr.value]="tags()"
      max-tags="5"
      (change)="onTagsChange($event)">
    </zen-tag-input>
  \`,
})
export class TagsFormComponent {
  readonly tags = signal('UI,RTL');

  onTagsChange(event: Event): void {
    const detail = (event as CustomEvent<{ value?: string }>).detail;
    this.tags.set(detail?.value ?? '');
  }
}`;
    }
    ngAfterViewInit() {
        this.updateTagsCount();
    }
    onChange(e) {
        const detail = e.detail;
        const val = detail?.value || '';
        this.tagsValue.set(val);
        this.updateTagsCount();
    }
    updateTagsCount() {
        const arr = this.tagsValue() ? this.tagsValue().split(',') : [];
        this.tagsCount.set(arr.length);
    }
    resetPlayground() {
        this.tagsValue.set('');
        this.tagsCount.set(0);
        const el = document.getElementById('playground-taginput');
        el?.reset?.();
    }
}

ZenTagInputDoc.__zenTemplate = [["e","div",{"class":"space-y-6"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2"},[],[],[],[["t","<zen-tag-input>"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","فیلد ورودی برچسب (Custom Tag/Token Input) با ایجاد نشان‌ها به صورت پویا با فشردن کلید Enter یا ویرگول فارسی و انگلیسی، پشتیبانی از پس‌زمینه فکوس، حذف با کیبورد و محدودسازی تعداد برچسب‌ها"]]]]],["e","div",{"class":"rounded-xl border border-[#27272A] bg-[#121214] overflow-hidden"},[],[],[],[["e","div",{"class":"px-4 py-3 border-b border-[#27272A] bg-[#18181B] flex items-center justify-between"},[],[],[],[["e","span",{"class":"text-xs font-semibold text-slate-400"},[],[],[],[["t","ورودی چندگزینه‌ای تگ‌ها یا علاقه‌مندی‌ها"]]],["e","span",{"class":"text-xs text-slate-500 font-mono"},[],[],[],[["t","Dynamic Interactive Tag Input"]]]]],["e","div",{"class":"p-6 bg-[#09090b] grid grid-cols-1 md:grid-cols-2 gap-8 items-center justify-center"},[],[],[],[["e","div",{"class":"w-full max-w-sm border border-[#27272A] bg-[#121214] rounded-lg p-5 space-y-4"},[],[],[],[["e","h3",{"class":"text-xs font-semibold text-slate-400 mb-2"},[],[],[],[["t","برچسب‌های موضوعی مقاله (تا ۵ مورد)"]]],["e","zen-tag-input",{"id":"playground-taginput","label":"برچسب‌ها","placeholder":"برچسب جدید را بنویسید و Enter بزنید...","max-tags":"5","required":""},[[1,"value","tagsValue()"]],[["change","onChange($event)"]],[],[]],["e","div",{"class":"flex items-center gap-2 pt-2 justify-end"},[],[],[],[["e","button",{"class":"px-3 py-1.5 border border-[#27272A] text-slate-500 hover:text-slate-200 rounded text-xs transition-colors cursor-pointer select-none"},[],[["click","resetPlayground()"]],[],[["t"," پاک کردن همه برچسب‌ها "]]]]]]],["e","div",{"class":"w-full max-w-sm bg-[#121214]/60 border border-[#27272A] rounded-lg p-5 min-h-[170px] flex flex-col justify-between space-y-4"},[],[],[],[["e","div",null,[],[],[],[["e","h4",{"class":"text-xs font-semibold text-slate-400 flex items-center justify-between select-none mb-3"},[],[],[],[["e","span",null,[],[],[],[["t","رویداد تغییر برچسب‌ها (Live Tag Array)"]]],["e","span",{"class":"px-2 py-0.5 rounded text-[10px] bg-indigo-950 text-indigo-400 font-mono"},[],[],[],[["t","State View"]]]]],["e","div",{"class":"bg-[#09090B] border border-[#27272A] rounded p-4 font-mono text-xs space-y-3"},[],[],[],[["e","p",{"class":"text-slate-400"},[],[],[],[["t","Comma-separated Value: "],["e","span",{"class":"text-indigo-400 font-bold"},[],[],[],[["b",["\"","tagsValue()","\""]]]]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","Total Count: "],["e","span",{"class":"text-slate-200 font-bold"},[],[],[],[["b",["","tagsCount()"," / ۵"]]]]]],["e","div",{"class":"border-t border-[#27272A] pt-2 mt-2"},[],[],[],[["e","p",{"class":"text-[10px] text-slate-500 leading-relaxed"},[],[],[],[["t"," با افزودن برچسب جدید یا حذف برچسب‌های فعلی، المان رویداد "],["e","code",{"class":"bg-[#18181B] px-1 py-0.5 rounded text-[#10B981]"},[],[],[],[["t","change"]]],["t"," را با مقدار رشته جدا شده به وسیله کاما صادر می‌کند. "]]]]]]]]]]]]]]],["e","div",{"class":"my-8"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4"},[],[],[],[["t","ویژگی‌های المان (zen-tag-input Attributes)"]]],["e","div",{"class":"overflow-x-auto rounded-lg border border-[#27272A] bg-[#121214]"},[],[],[],[["e","table",{"class":"w-full text-right text-sm"},[],[],[],[["e","thead",{"class":"bg-[#18181B] text-slate-300 border-b border-[#27272A]"},[],[],[],[["e","tr",null,[],[],[],[["e","th",{"class":"p-3"},[],[],[],[["t","ویژگی"]]],["e","th",{"class":"p-3"},[],[],[],[["t","نوع کاراکتر"]]],["e","th",{"class":"p-3"},[],[],[],[["t","پیش‌فرض"]]],["e","th",{"class":"p-3 max-w-[300px]"},[],[],[],[["t","توضیح"]]]]]]],["e","tbody",{"class":"text-slate-400 divide-y divide-[#27272A]"},[],[],[],[["e","tr",null,[],[],[],[["e","td",{"class":"p-3 font-mono text-[#F43F5E] select-all"},[],[],[],[["t","label"]]],["e","td",{"class":"p-3"},[],[],[],[["t","string"]]],["e","td",{"class":"p-3"},[],[],[],[["t","''"]]],["e","td",{"class":"p-3"},[],[],[],[["t","برچسب متنی زیبای بالای فیلد ورودی"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"p-3 font-mono text-[#F43F5E] select-all"},[],[],[],[["t","placeholder"]]],["e","td",{"class":"p-3"},[],[],[],[["t","string"]]],["e","td",{"class":"p-3"},[],[],[],[["t","'برچسب وارد کنید...'"]]],["e","td",{"class":"p-3"},[],[],[],[["t","متن راهنمای اینپوت داخل درگاه در زمان خالی بودن فیلد برچسب‌ها"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"p-3 font-mono text-[#F43F5E] select-all"},[],[],[],[["t","max-tags"]]],["e","td",{"class":"p-3"},[],[],[],[["t","number | string"]]],["e","td",{"class":"p-3"},[],[],[],[["t","Infinity"]]],["e","td",{"class":"p-3"},[],[],[],[["t","حداکثر تعداد کلمات/تگ‌های مجاز جهت درج در فیلد"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"p-3 font-mono text-[#F43F5E] select-all"},[],[],[],[["t","value"]]],["e","td",{"class":"p-3"},[],[],[],[["t","string"]]],["e","td",{"class":"p-3"},[],[],[],[["t","''"]]],["e","td",{"class":"p-3"},[],[],[],[["t","تگ‌های درج شده که به صورت رشته ادغام شده از طریق کاما (,) قابل واکشی هستند"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"p-3 font-mono text-[#10B981] select-all"},[],[],[],[["t","change (Event)"]]],["e","td",{"class":"p-3"},[],[],[],[["t","CustomEvent<{ tags: string[]; value: string }>"]]],["e","td",{"class":"p-3"},[],[],[],[["t","—"]]],["e","td",{"class":"p-3"},[],[],[],[["t","هنگام افزودن یا حذف برچسب با جزئیات آرایه و رشته ارسال می‌شود"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"p-3 font-mono text-[#10B981] select-all"},[],[],[],[["t","validate() / reset()"]]],["e","td",{"class":"p-3"},[],[],[],[["t","Method"]]],["e","td",{"class":"p-3"},[],[],[],[["t","—"]]],["e","td",{"class":"p-3"},[],[],[],[["t","اعتبارسنجی وضعیت الزامی و پاکسازی کامل برچسب‌ها و خطاها"]]]]]]]]]]]]],["e","section",{"class":"space-y-4"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-100"},[],[],[],[["t","نمونه کد HTML و Angular Standalone"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlSnippet"]],[],[],[]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsSnippet"]],[],[],[]]]],["e","zen-doc-notes",{"ssrNote":"کامپوننت در SSR ساختار پایه را رندر کرده و مدیریت لیست برچسب‌ها پس از اتصال در مرورگر فعال می‌شود.","a11yNote":"دکمه حذف هر تگ دارای برچسب aria-label اختصاصی است و با کلید Backspace در ورودی خالی آخرین تگ حذف می‌شود.","edgeNote":"افزودن برچسب تکراری نادیده گرفته می‌شود و در صورت رسیدن به max-tags پیام خطای متناسب نمایش داده می‌شود؛ تمامی برچسب‌ها با escapeHtml ایمن‌سازی می‌شوند."},[],[],[],[]]]]];
ZenTagInputDoc.__zenStyles = [];
