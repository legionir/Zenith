// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/overlay/zen-popup.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenPopupDoc {
    constructor() {
        this.copiedCode = '';
        this.htmlExample = `
<zen-popup id="promo-popup" close-on-backdrop width="360px">
  <div class="p-6 text-center">
    <span class="material-icons text-indigo-500 text-4xl">gift</span>
    <h2 class="text-xl font-bold mt-3">کد تخفیف ویژه!</h2>
    <p class="text-slate-400 mt-2 text-sm">با کد <strong>ZEN20</strong> ۲۰٪ تخفیف بگیرید</p>
    
    <button class="mt-4 w-full py-2 bg-indigo-600 text-white rounded-xl"
            zen-action="copy" data-text="ZEN20">
      کپی کد تخفیف
    </button>
    <button zen-action="modal-close" class="mt-2 text-sm text-slate-500">نه ممنون</button>
  </div>
</zen-popup>

<script>
// نمایش پاپ آپ
document.getElementById('promo-popup').show();

// بستن پاپ آپ
document.getElementById('promo-popup').close();
</script>
`;
    }
    openPopup() {
        const popup = document.getElementById('doc-promo-popup');
        if (popup) {
            popup.show();
        }
    }
    onCopied(event) {
        const customEvent = event;
        if (customEvent.detail) {
            this.copiedCode = customEvent.detail.text;
            setTimeout(() => {
                this.copiedCode = '';
            }, 3500);
        }
    }
}

ZenPopupDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2"},[],[],[],[["t","پنجره پاپ‌آپ تعاملی (Interactive Popup)"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","یک پنجره شناور سبک برای نمایش کدهای تخفیف، بنرهای تبلیغاتی، و اعلان‌های سریع با کنترل کامل صفت بک‌دراپ"]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-200 mb-2 text-right"},[],[],[],[["t","پیش‌نمایش زنده پاپ‌آپ"]]],["e","p",{"class":"text-xs text-slate-500 mb-4 text-right"},[],[],[],[["t","با زدن دکمه زیر، پاپ‌آپ کوپن تخفیف نمونه پدیدار می‌شود که صفت بستن با کلیک روی پس‌زمینه (close-on-backdrop) روی آن فعال است."]]],["e","div",{"class":"flex flex-wrap gap-2"},[],[],[],[["e","button",{"type":"button","class":"px-4 py-2 text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all shadow-md shadow-indigo-500/10"},[],[["click","openPopup()"]],[],[["t"," نمایش پاپ‌آپ تخفیف ویژه "]]]]]]],["e","zen-popup",{"id":"doc-promo-popup","close-on-backdrop":"","width":"360px"},[],[["zen-copied","onCopied($event)"]],[],[["e","div",{"class":"p-6 text-center"},[],[],[],[["e","div",{"class":"w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center mx-auto mb-3"},[],[],[],[["e","span",{"class":"material-icons text-indigo-500 text-2xl"},[],[],[],[["t","card_giftcard"]]]]],["e","h2",{"class":"text-xl font-bold text-slate-800 dark:text-slate-100"},[],[],[],[["t","کد تخفیف ویژه!"]]],["e","p",{"class":"text-slate-500 dark:text-slate-400 text-sm mt-2"},[],[],[],[["t","با کد زیر برای خریدهای اول خود "],["e","strong",null,[],[],[],[["t","۲۰٪ تخفیف"]]],["t"," دریافت کنید."]]],["e","div",{"class":"my-4 p-2.5 bg-slate-50 dark:bg-[#18181b] border border-slate-155 dark:border-[#27272A] rounded-xl font-mono text-base font-bold text-indigo-600 dark:text-indigo-400"},[],[],[],[["t"," ZEN20 "]]],["e","button",{"type":"button","class":"mt-2 w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl transition-all","zen-action":"copy","data-text":"ZEN20"},[],[],[],[["t"," کپی کردن کد تخفیف "]]],["e","button",{"type":"button","class":"mt-3.5 text-xs text-slate-400 hover:text-slate-350","zen-action":"modal-close"},[],[],[],[["t","نه ممنون، بعداً"]]]]]]],["if",[["copiedCode",null,[["e","div",{"class":"p-3 bg-emerald-500/10 border border-emerald-555/20 text-emerald-400 rounded-xl text-xs font-medium text-center"},[],[],[],[["t"," رویداد کپی دریافت شد! کد تخفیف کپی شده: "],["e","strong",null,[],[],[],[["b",["","copiedCode",""]]]]]]]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-8 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","کد نمونه تگ اچ‌تی‌ام‌ال"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 mt-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-250 mb-3 text-right"},[],[],[],[["t","ویژگی‌ها و صفت‌ها (Attributes)"]]],["e","div",{"class":"overflow-x-auto text-sm","dir":"rtl"},[],[],[],[["e","table",{"class":"w-full text-right border-collapse"},[],[],[],[["e","thead",null,[],[],[],[["e","tr",{"class":"border-b border-slate-200 dark:border-[#27272A] text-slate-400 text-xs text-right"},[],[],[],[["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","صفت"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","توضیحات"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","مقدار پیش‌فرض"]]]]]]],["e","tbody",{"class":"divide-y divide-slate-200 dark:divide-[#27272A] text-slate-300"},[],[],[],[["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","close-on-backdrop"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","در صورت تنظیم، کلیک بر روی ناحیه تیره پس‌زمینه باعث بستن پاپ‌آپ می‌شود."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","false"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","width"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","عرض حداکثر پنجره پاپ‌آپ را معین می‌کند (مانند 360px یا 400px)."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","auto"]]]]]]]]]]]]],["e","zen-doc-notes",{"ssrNote":"نمایش، مدیریت کلیک بک‌دراپ و انتقال فوکوس تنها در محیط مرورگر و با متد show() فعال می‌شوند.","a11yNote":"بستن سریع با کلید Escape و کنترل بازگشت با ZenBackHandler به‌طور داخلی پشتیبانی می‌شود.","edgeNote":"برای جلوگیری از بیرون‌زدگی در موبایل (375px)، عرض پنجره به حداکثر 92vw محدود می‌شود."},[],[],[],[]]]]];
ZenPopupDoc.__zenStyles = [];
