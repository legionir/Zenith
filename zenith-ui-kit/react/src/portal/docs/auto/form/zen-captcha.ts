// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/form/zen-captcha.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenCaptchaDoc {
    constructor() {
        this.htmlSnippet = `<zen-captcha
  label="تاییدیه هویت انسانی"
  placeholder="پاسخ را اینجا بنویسید..."
  required>
</zen-captcha>`;
        this.captchaValue = signal('');
        this.targetCode = signal('');
        this.validationStatus = signal('idle');
    }
    onChange(e) {
        const detail = e.detail;
        this.captchaValue.set(detail?.value || '');
        this.targetCode.set(detail?.code || '');
    }
    verifyCode() {
        const el = document.getElementById('playground-captcha');
        if (el?.validate) {
            const isValid = el.validate();
            if (isValid) {
                this.validationStatus.set('success');
            }
            else {
                this.validationStatus.set('error');
                // Clear status after some seconds
                setTimeout(() => {
                    this.validationStatus.set('idle');
                }, 3000);
            }
        }
    }
    resetPlayground() {
        this.validationStatus.set('idle');
        this.captchaValue.set('');
        this.targetCode.set('');
        const el = document.getElementById('playground-captcha');
        el?.reset?.();
    }
}

ZenCaptchaDoc.__zenTemplate = [["e","div",{"class":"space-y-6"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2"},[],[],[],[["t","<zen-captcha>"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","فیلد اعتبارسنجی کد امنیتی کلاینت-ساید (Client-side Security Verification Captcha) برای دفع ربات‌ها و اسپم‌ها همراه با رندر سریع بوم با نویز‌های پیکسلی، خمیدگی کلمات و دکمه بازتولید بر پایه قالب بومی"]]]]],["e","div",{"class":"rounded-xl border border-[#27272A] bg-[#121214] overflow-hidden"},[],[],[],[["e","div",{"class":"px-4 py-3 border-b border-[#27272A] bg-[#18181B] flex items-center justify-between"},[],[],[],[["e","span",{"class":"text-xs font-semibold text-slate-400"},[],[],[],[["t","تنه گرافیکی دریافت توکن امنیتی سیستم ثبت‌نام"]]],["e","span",{"class":"text-xs text-slate-500 font-mono"},[],[],[],[["t","Anti-SPAM Vector Captcha Box"]]]]],["e","div",{"class":"p-6 bg-[#09090b] grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch justify-center"},[],[],[],[["e","div",{"class":"w-full max-w-sm border border-[#27272A] bg-[#121214] rounded-lg p-5 space-y-4 flex flex-col justify-between"},[],[],[],[["e","div",null,[],[],[],[["e","h3",{"class":"text-xs font-semibold text-slate-400 mb-4 font-sans text-right"},[],[],[],[["t","درگاه امنیتی ورود"]]],["e","zen-captcha",{"id":"playground-captcha","label":"کد تایید زیر را عینا تایپ کنید","placeholder":"کد تصویر مقابل...","required":""},[],[["change","onChange($event)"]],[],[]]]],["e","div",{"class":"flex items-center gap-2 pt-4 justify-end"},[],[],[],[["e","button",{"type":"button","class":"px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-slate-100 rounded text-xs transition-colors cursor-pointer select-none font-sans font-medium flex items-center gap-1"},[],[["click","verifyCode()"]],[],[["e","span",null,[],[],[],[["t","بررسی صحت کد"]]],["e","span",{"class":"material-icons text-xs"},[],[],[],[["t","verified_user"]]]]],["e","button",{"type":"button","class":"px-3 py-1.5 border border-[#27272A] text-slate-500 hover:text-slate-200 rounded text-xs transition-colors cursor-pointer select-none"},[],[["click","resetPlayground()"]],[],[["t"," تغییر کد تصویری "]]]]]]],["e","div",{"class":"w-full max-w-sm bg-[#121214]/60 border border-[#27272A] rounded-lg p-5 flex flex-col justify-between space-y-4 min-h-[220px]"},[],[],[],[["e","div",{"class":"space-y-4"},[],[],[],[["e","h4",{"class":"text-xs font-semibold text-slate-400 flex items-center justify-between select-none mb-3"},[],[],[],[["e","span",null,[],[],[],[["t","نتیجه اعتبارسنجی کلاینت (Validation Monitor)"]]],["e","span",{"class":"px-2 py-0.5 rounded text-[10px] bg-indigo-950 text-indigo-400 font-mono"},[],[],[],[["t","Captcha State"]]]]],["e","div",{"class":"bg-[#09090B] border border-[#27272A] rounded p-4 font-mono text-xs flex flex-col items-center justify-center min-h-[120px] relative text-center"},[],[],[],[["if",[["(validationStatus() === \"success\")",null,[["e","span",{"class":"material-icons text-emerald-500 text-3xl mb-2 animate-bounce"},[],[],[],[["t","check_circle"]]],["e","p",{"class":"text-emerald-400 font-sans text-xs leading-relaxed"},[],[],[],[["t","کد امنیتی صحیح می‌باشد! اجازه ورود صادر گردید."]]]]],["(validationStatus() === \"error\")",null,[["e","span",{"class":"material-icons text-rose-500 text-3xl mb-2 animate-pulse"},[],[],[],[["t","error"]]],["e","p",{"class":"text-rose-400 font-sans text-xs leading-relaxed"},[],[],[],[["t","کد امنیتی اشتباه است. تصویر مجدد بارگذاری شد، امتحان کنید."]]]]],[null,null,[["e","span",{"class":"material-icons text-slate-600 text-3xl mb-2"},[],[],[],[["t","lock"]]],["e","p",{"class":"text-slate-500 font-sans text-xs leading-relaxed"},[],[],[],[["t","کاراکترهای تصادفی بالا را وارد کرده و بر روی کلید \"بررسی صحت کد\" کلیک نمایید."]]]]]]]]]]],["if",[["captchaValue()",null,[["e","div",{"class":"border-t border-[#27272A]/80 pt-2 flex items-center justify-between text-[11px] text-slate-500 font-mono"},[],[],[],[["e","span",null,[],[],[],[["b",["نوشته کاربر: \"","captchaValue()","\""]]]],["e","span",null,[],[],[],[["b",["کد هدف: \"","targetCode()","\""]]]]]]]]]]]]]]]],["e","div",{"class":"my-8"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-100 mb-4 font-sans"},[],[],[],[["t","جدول ویژگی‌های کانتینر تصویر (zen-captcha Attributes)"]]],["e","div",{"class":"overflow-x-auto rounded-lg border border-[#27272A] bg-[#121214]"},[],[],[],[["e","table",{"class":"w-full text-right text-sm"},[],[],[],[["e","thead",{"class":"bg-[#18181B] text-slate-300 border-b border-[#27272A]"},[],[],[],[["e","tr",null,[],[],[],[["e","th",{"class":"p-3"},[],[],[],[["t","ویژگی"]]],["e","th",{"class":"p-3"},[],[],[],[["t","نوع کاراکتر"]]],["e","th",{"class":"p-3"},[],[],[],[["t","پیش‌فرض"]]],["e","th",{"class":"p-3 max-w-[300px]"},[],[],[],[["t","توضیحات تکمیلی کامپوننت"]]]]]]],["e","tbody",{"class":"text-slate-400 divide-y divide-[#27272A]"},[],[],[],[["e","tr",null,[],[],[],[["e","td",{"class":"p-3 font-mono text-[#F43F5E] select-all"},[],[],[],[["t","label"]]],["e","td",{"class":"p-3"},[],[],[],[["t","string"]]],["e","td",{"class":"p-3"},[],[],[],[["t","'کد امنیتی'"]]],["e","td",{"class":"p-3"},[],[],[],[["t","برچسب متنی اصلی نمایش داده شده بالای کانتینر چپتر"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"p-3 font-mono text-[#F43F5E] select-all"},[],[],[],[["t","placeholder"]]],["e","td",{"class":"p-3"},[],[],[],[["t","string"]]],["e","td",{"class":"p-3"},[],[],[],[["t","'کد بالا را وارد کنید...'"]]],["e","td",{"class":"p-3"},[],[],[],[["t","متن راهنمای کمرنگ دور فیلد متنی"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"p-3 font-mono text-[#F43F5E] select-all"},[],[],[],[["t","value"]]],["e","td",{"class":"p-3"},[],[],[],[["t","string"]]],["e","td",{"class":"p-3"},[],[],[],[["t","''"]]],["e","td",{"class":"p-3"},[],[],[],[["t","رشته کاراکترهای پاسخ فعلی وارد شده توسط کاربر کلاینت"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"p-3 font-mono text-[#F43F5E] select-all"},[],[],[],[["t","disabled"]]],["e","td",{"class":"p-3"},[],[],[],[["t","boolean"]]],["e","td",{"class":"p-3"},[],[],[],[["t","false"]]],["e","td",{"class":"p-3"},[],[],[],[["t","غیرفعال‌سازی ورودی متنی و دکمه رفرش بوم طرح"]]]]]]]]]]]]],["e","div",{"class":"my-8 space-y-4"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-100 mb-2"},[],[],[],[["t","طرز قرار دادن تگ امنیتی درون Zenith"]]],["e","div",{"class":"p-4 bg-[#121214] border border-[#27272A] rounded-lg"},[],[],[],[["e","zen-code-block",{"language":"html"},[[0,"code","htmlSnippet"]],[],[],[]]]]]],["e","zen-doc-notes",{"ssrNote":"رندر تصویر کپچا روی عنصر <canvas> تنها پس از اتصال در مرورگر انجام می‌شود.","a11yNote":"دکمه بازتولید کد تصویری دارای aria-label و عنوان واضح برای کنترل با کیبورد است؛ برای عملیات حیاتی سرور، اعتبارسنجی سم‌سایت سرور نیز الزامی است.","edgeNote":"این کپچای کلاینت-ساید جهت جلوگیری از اسپم فرم‌های ساده طراحی شده و متد validate() صحت مقدار فعلی را برمی‌گرداند."},[],[],[],[]]]]];
ZenCaptchaDoc.__zenStyles = [];
