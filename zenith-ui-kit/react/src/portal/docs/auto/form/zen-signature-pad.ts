// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/form/zen-signature-pad.ts by react/scripts/generate-docs.mjs — do not edit.
import { isPlatformBrowser } from "@portal-docs/runtime";
import { inject, PLATFORM_ID, signal } from "@portal-docs/runtime";
export class ZenSignaturePadDoc {
    constructor() {
        this.platformId = inject(PLATFORM_ID);
        this.htmlSnippet = `<zen-signature-pad
  label="امضای خریدار"
  color="#10B981"
  linewidth="4"
  required>
</zen-signature-pad>`;
        this.signatureValue = signal('');
        this.brushColor = signal('#6366f1');
    }
    ngAfterViewInit() {
        this.updateElementOptions();
    }
    onChange(e) {
        const detail = e.detail;
        this.signatureValue.set(detail?.value || '');
    }
    toggleColor() {
        const nextCol = this.brushColor() === '#6366f1' ? '#10b981' : '#6366f1';
        this.brushColor.set(nextCol);
        this.updateElementOptions();
    }
    updateElementOptions() {
        if (!isPlatformBrowser(this.platformId))
            return;
        const el = document.getElementById('playground-signature');
        if (el) {
            el.setAttribute('color', this.brushColor());
        }
    }
    resetPlayground() {
        this.signatureValue.set('');
        const el = document.getElementById('playground-signature');
        el?.reset?.();
    }
}

ZenSignaturePadDoc.__zenTemplate = [["e","div",{"class":"space-y-6"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2"},[],[],[],[["t","<zen-signature-pad>"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","فیلد امضای دیجیتال لمسی تعاملی (HTML5 Interactive Canvas Signature Pad) سازگار با صفحات لمسی و دسکتاپ، خروجی آنلاین فرمت تصویر پایه Base64، مدیریت پهنا و رنگ قلم امضا، به همرا کالیبراسیون رزولوشن بر مبنای ResizeObserver جهت چلوگیری از کشیدگی تصاویر"]]]]],["e","div",{"class":"rounded-xl border border-[#27272A] bg-[#121214] overflow-hidden"},[],[],[],[["e","div",{"class":"px-4 py-3 border-b border-[#27272A] bg-[#18181B] flex items-center justify-between"},[],[],[],[["e","span",{"class":"text-xs font-semibold text-slate-400"},[],[],[],[["t","امضای دیجیتال پیوست اسناد مالیاتی یا قرارداد تسویه"]]],["e","span",{"class":"text-xs text-slate-500 font-mono"},[],[],[],[["t","Interactive Vector Signature Canvas"]]]]],["e","div",{"class":"p-6 bg-[#09090b] grid grid-cols-1 md:grid-cols-2 gap-8 items-center justify-center"},[],[],[],[["e","div",{"class":"w-full max-w-sm border border-[#27272A] bg-[#121214] rounded-lg p-5 space-y-4"},[],[],[],[["e","h3",{"class":"text-xs font-semibold text-slate-400 mb-2"},[],[],[],[["t","امضا‌کننده مجاز حقوقی"]]],["e","zen-signature-pad",{"id":"playground-signature","label":"تایید نهایی و امضای دیجیتال","color":"#6366f1","linewidth":"3","required":""},[[1,"value","signatureValue()"]],[["change","onChange($event)"]],[],[]],["e","div",{"class":"flex items-center gap-2 pt-2 justify-end"},[],[],[],[["e","button",{"type":"button","class":"px-3 py-1.5 rounded text-xs transition-colors cursor-pointer select-none border border-[#27272A] text-slate-300 hover:text-white"},[],[["click","toggleColor()"]],[],[["t"," تغییر رنگ قلم: "],["e","span",{"class":"font-bold"},[[3,"color","brushColor()"]],[],[],[["b",["","((brushColor() === \"#6366f1\") ? \"یاسی\" : \"سبز\")",""]]]]]],["e","button",{"type":"button","class":"px-3 py-1.5 border border-[#27272A] text-slate-500 hover:text-slate-200 rounded text-xs transition-colors cursor-pointer select-none"},[],[["click","resetPlayground()"]],[],[["t"," پاکسازی بوم "]]]]]]],["e","div",{"class":"w-full max-w-sm bg-[#121214]/60 border border-[#27272A] rounded-lg p-5 min-h-[170px] flex flex-col justify-between space-y-4"},[],[],[],[["e","div",null,[],[],[],[["e","h4",{"class":"text-xs font-semibold text-slate-400 flex items-center justify-between select-none mb-3"},[],[],[],[["e","span",null,[],[],[],[["t","نمای پیش‌نمایش تصویر خروجی (PNG Base64 Output)"]]],["e","span",{"class":"px-2 py-0.5 rounded text-[10px] bg-indigo-950 text-indigo-400 font-mono"},[],[],[],[["t","Image Preview"]]]]],["e","div",{"class":"bg-[#09090B] border border-[#27272A] rounded p-4 font-mono text-xs flex flex-col items-center justify-center min-h-[140px] relative"},[],[],[],[["if",[["signatureValue()",null,[["e","img",{"alt":"امضای دیجیتال","class":"max-w-full max-h-[110px] object-contain border border-[#27272A] rounded bg-[#18181b]/40 p-2","referrerpolicy":"no-referrer"},[[0,"src","signatureValue()"]],[],[],[]],["e","p",{"class":"text-[9px] text-slate-500 font-mono mt-2 truncate w-full text-center"},[],[],[],[["b",["","signatureValue().substring(0, 45)","..."]]]]]],[null,null,[["e","span",{"class":"text-slate-600 text-center text-xs"},[],[],[],[["t","روی کادر مقابل با ماوس یا انگشت امضا درج کنید تا پیش‌نمایش آنی صادر شود."]]]]]]]]]]]]]]]]],["e","div",{"class":"my-8"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-100 mb-4 font-sans"},[],[],[],[["t","ویژگی‌های المان امضا (zen-signature-pad Attributes)"]]],["e","div",{"class":"overflow-x-auto rounded-lg border border-[#27272A] bg-[#121214]"},[],[],[],[["e","table",{"class":"w-full text-right text-sm"},[],[],[],[["e","thead",{"class":"bg-[#18181B] text-slate-300 border-b border-[#27272A]"},[],[],[],[["e","tr",null,[],[],[],[["e","th",{"class":"p-3"},[],[],[],[["t","ویژگی"]]],["e","th",{"class":"p-3"},[],[],[],[["t","نوع کاراکتر"]]],["e","th",{"class":"p-3"},[],[],[],[["t","پیش‌فرض"]]],["e","th",{"class":"p-3 max-w-[300px]"},[],[],[],[["t","توضیح"]]]]]]],["e","tbody",{"class":"text-slate-400 divide-y divide-[#27272A]"},[],[],[],[["e","tr",null,[],[],[],[["e","td",{"class":"p-3 font-mono text-[#F43F5E] select-all"},[],[],[],[["t","label"]]],["e","td",{"class":"p-3"},[],[],[],[["t","string"]]],["e","td",{"class":"p-3"},[],[],[],[["t","'امضای الکترونیکی'"]]],["e","td",{"class":"p-3"},[],[],[],[["t","برچسب متنی زیبای نمایش داده شده بالای کلاف امضا"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"p-3 font-mono text-[#F43F5E] select-all"},[],[],[],[["t","color"]]],["e","td",{"class":"p-3"},[],[],[],[["t","string"]]],["e","td",{"class":"p-3"},[],[],[],[["t","'#ffffff'"]]],["e","td",{"class":"p-3"},[],[],[],[["t","کد رنگی هگزادسیمال متناظر با قلم حرکت ترسیم (Stroke Style)"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"p-3 font-mono text-[#F43F5E] select-all"},[],[],[],[["t","linewidth"]]],["e","td",{"class":"p-3"},[],[],[],[["t","number | string"]]],["e","td",{"class":"p-3"},[],[],[],[["t","2"]]],["e","td",{"class":"p-3"},[],[],[],[["t","میزان پهنا یا ضخامت خط امضای کشیده شده روی بوم پیکسل"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"p-3 font-mono text-[#F43F5E] select-all"},[],[],[],[["t","value"]]],["e","td",{"class":"p-3"},[],[],[],[["t","string"]]],["e","td",{"class":"p-3"},[],[],[],[["t","''"]]],["e","td",{"class":"p-3"},[],[],[],[["t","مقدار خروجی رشته تصویر پایه Base64 به محض پایان فرآیند حرکت قلم"]]]]]]]]]]]]],["e","div",{"class":"my-8 space-y-4"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-100 mb-2"},[],[],[],[["t","نمونه کد تعاملی به کارگیری مستقیم"]]],["e","div",{"class":"p-4 bg-[#121214] border border-[#27272A] rounded-lg"},[],[],[],[["e","zen-code-block",{"language":"html"},[[0,"code","htmlSnippet"]],[],[],[]]]]]],["e","zen-doc-notes",{"ssrNote":"ابعاد بوم رسم با ResizeObserver تنها در مرورگر تنظیم شده و در disconnectedCallback آزاد می‌شود.","a11yNote":"دکمه پاکسازی بوم امضا و برچسب توصیفی دارای پشتیبانی کامل از کیبورد و صفحه‌خوان هستند.","edgeNote":"برای جلوگیری از محو شدن امضا در تم روشن، رنگ قلم متضاد با پس‌زمینه انتخاب کنید."},[],[],[],[]]]]];
ZenSignaturePadDoc.__zenStyles = [];
