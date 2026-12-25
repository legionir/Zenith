// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/native/zen-auth.ts by react/scripts/generate-docs.mjs — do not edit.
import { ZenAuth } from "@portal-docs/zen-shim";
export class ZenAuthDoc {
    constructor() {
        this.authStatus = '';
        this.authSuccess = false;
        this.tsExample = `
import { ZenAuth } from '@zenith/services';

async function performSecureOperation() {
  // ۱. بررسی دسترسی به سخت‌افزار
  if (await ZenAuth.isAvailable()) {
    
    // ۲. شروع فرآیند احراز هویت زیستی
    const result = await ZenAuth.authenticate({
      reason: 'جهت تایید تراکنش انتقال به حساب توسعه‌دهنده به مبلغ ۵۰۰,۰۰۰ تومان',
      fallback: 'pin' // در صورت عدم دسترسی به حسگر، رمز عبور یا PIN دریافت می‌شود
    });

    if (result.success) {
      console.log('احراز هویت با موفقیت انجام شد!');
    } else if (result.error === 'user-cancel') {
      console.warn('کاربر عملیات را لغو کرد.');
    } else {
      console.error('خطای احراز هویت:', result.error);
    }
  }
}
`;
    }
    async triggerAuth() {
        this.authStatus = 'در حال ارتباط با سخت‌افزار...';
        try {
            const result = await ZenAuth.authenticate({
                reason: 'تایید هویت نمونه در کارگاه مستندات فنی',
                fallback: 'pin'
            });
            this.authSuccess = result.success;
            if (result.success) {
                this.authStatus = 'شناسه اثر انگشت تایید شد (success: true)';
            }
            else {
                this.authStatus = `ناموفق یا انصراف کاربر (error: ${result.error})`;
            }
        }
        catch (err) {
            this.authSuccess = false;
            this.authStatus = `وقوع خطا در زیرساخت: ${err instanceof Error ? err.message : String(err)}`;
        }
    }
}

ZenAuthDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2"},[],[],[],[["t","احراز هویت بیومتریک (ZenAuth)"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","یک واسط یکپارچه و امن بیومتریک محلی مبتنی بر استاندارد WebAuthn و سیستم‌های بومی تشخیص اثر انگشت (Touch ID) و تشخیص چهره (Face ID). این سرویس برای استفاده در مرورگرهای دسکتاپ و موبایل طراحی شده و مجهز به سیستم دیالوگ شبیه‌ساز پس‌زمینه در محیط‌های سندباکس و فریم‌هاست."]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-200 mb-2"},[],[],[],[["t","۱. کارگاه تعاملی تایید هویت (Live Demo)"]]],["e","p",{"class":"text-xs text-slate-400 mb-6"},[],[],[],[["t","با کلیک روی دکمه زیر، درخواست احراز هویت بیومتریک را صادر کنید تا دیالوگ امن آن باز شود."]]],["e","div",{"class":"flex flex-col items-center justify-center py-8 bg-slate-950/40 rounded-xl border border-slate-800/80"},[],[],[],[["e","button",{"class":"flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-semibold text-sm transition-all shadow-lg hover:shadow-indigo-500/20 active:scale-95"},[],[["click","triggerAuth()"]],[],[["e","svg",{"xmlns":"http://www.w3.org/2000/svg","width":"18","height":"18","fill":"none","stroke":"currentColor","stroke-width":"2.5","stroke-linecap":"round","stroke-linejoin":"round","viewBox":"0 0 24 24","class":"inline"},[],[],[],[["e","path",{"d":"M12 2a10 10 0 0 0-3.1 19.5"},[],[],[],[],1],["e","path",{"d":"M12 11h.01"},[],[],[],[],1],["e","path",{"d":"M12 7a5 5 0 0 0-4 8"},[],[],[],[],1],["e","path",{"d":"M12 3a9 9 0 0 0-7.3 14"},[],[],[],[],1],["e","path",{"d":"M16 11h.01"},[],[],[],[],1],["e","path",{"d":"M16 15a5 5 0 0 1-4 4"},[],[],[],[],1],["e","path",{"d":"M20 11h.01"},[],[],[],[],1],["e","path",{"d":"M20 15a9 9 0 0 1-7.3 8"},[],[],[],[],1]],1],["t"," شروع احراز هویت زیستی "]]],["if",[["authStatus",null,[["e","div",{"class":"mt-6 p-4 rounded-xl max-w-xs w-full text-center text-xs border transition-all animate-fadeIn"},[[2,"bg-emerald-500/10","authSuccess"],[2,"border-emerald-500/30","authSuccess"],[2,"text-emerald-400","authSuccess"],[2,"bg-rose-500/10","(!authSuccess)"],[2,"border-rose-500/30","(!authSuccess)"],[2,"text-rose-400","(!authSuccess)"]],[],[],[["e","div",{"class":"font-semibold text-sm mb-1"},[],[],[],[["b",[" ","(authSuccess ? \"✓ عملیات با موفقیت تایید شد\" : \"✗ خطا در احراز هویت\")"," "]]]],["e","div",{"class":"font-mono mt-1 text-[10px] text-slate-400"},[],[],[],[["b",[" جزئیات: ","authStatus"," "]]]]]]]]]]]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-8 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","نحوه استفاده از سرویس (TypeScript)"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsExample"]],[],[],[]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 mt-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-250 mb-3 text-right"},[],[],[],[["t","متدها و توابع (API Methods)"]]],["e","div",{"class":"overflow-x-auto text-sm","dir":"rtl"},[],[],[],[["e","table",{"class":"w-full text-right border-collapse"},[],[],[],[["e","thead",null,[],[],[],[["e","tr",{"class":"border-b border-slate-200 dark:border-[#27272A] text-slate-400 text-xs"},[],[],[],[["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","متد / نوع خروجی"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","توضیحات و رفتار شناختی"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","پارامتر ورودی"]]]]]]],["e","tbody",{"class":"divide-y divide-slate-200 dark:divide-[#27272A] text-slate-300"},[],[],[],[["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","ZenAuth.isAvailable() => Promise<boolean>"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","بررسی وجود سیستم امنیتی اثر انگشت/تشخیص‌ چهره بومی روی مرورگر/دستگاه جاری."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","-"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","ZenAuth.authenticate(options) => Promise<AuthenticateResult>"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","تولید هویت محلی؛ در صورت عدم امکان دسترسی مستقیم، دیالوگ کاستوم و فیلتر شده شبیه‌سازی را باز می‌کند."]]],["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-300"},[],[],[],[["b",["","\"{ reason?: string, fallback?: \\\"pin\\\" | \\\"password\\\" }\"",""]]]]]]]]]]]]]]]]];
ZenAuthDoc.__zenStyles = [];
