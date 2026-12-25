// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/overlay/zen-toast.ts by react/scripts/generate-docs.mjs — do not edit.
import { ZenNotificationManager } from "@portal-docs/zen-shim";
export class ZenToastDoc {
    constructor() {
        this.tsExample = `
import { ToastManager } from '@zenith/core';

// متدهای آسان و سریع
ToastManager.success('تغییرات شما با موفقیت ذخیره شد.');
ToastManager.error('بروز خطا در برقراری ارتباط با بانک اطلاعاتی.');
ToastManager.warning('سرعت اینترنت شما برای ادامه عملیات کم است.');

// فراخوانی دستی همراه با کلید عملیات
ToastManager.show({
  type: 'success',
  message: 'فایل با موفقیت حذف شد',
  duration: 5000,
  position: 'bottom-start',
  action: {
    text: 'بازگردانی',
    handler: () => {
      console.log('فایل با موفقیت بازگردانده شد.');
    }
  }
});
`;
        this.htmlExample = `
<!-- حالت تعریف تگ اعلامی در پرونده های بافت صفحه کامپوننت -->
<zen-toast 
  id="system-toast" 
  type="warning" 
  message="به روزرسانی جدید سیستم آماده نصب است."
  duration="6000"
  show-progress
  closable>
</zen-toast>
`;
    }
    triggerToast(type) {
        const defaultMessages = {
            success: 'اطلاعات با موفقیت ذخیره و همگام‌سازی شد.',
            error: 'خطا: امکان بارگذاری خدمات به وجود نیامد.',
            warning: 'دسترسی شما محدود است، لطفا مجدد ثبت‌نام کنید.',
            info: 'آرشیو اطلاعاتی جدید در سیستم بارگذاری شد.'
        };
        const globalWindow = window;
        if (globalWindow.ToastManager) {
            globalWindow.ToastManager.show({
                type: type,
                message: defaultMessages[type],
                duration: 4000,
                position: 'top-start'
            });
        }
    }
    triggerActionToast() {
        const globalWindow = window;
        if (globalWindow.ToastManager) {
            globalWindow.ToastManager.show({
                type: 'success',
                message: 'پیش‌نویس جدید ایمیل ذخیره شد.',
                duration: 6000,
                position: 'bottom-start',
                action: {
                    text: 'ویرایش',
                    handler: () => {
                        ZenNotificationManager.show('دکمه ویرایش فشرده شد!', 'info');
                    }
                }
            });
        }
    }
}

ZenToastDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2"},[],[],[],[["t","اعلان توست شناور (Toast Notification)"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","یک کادر پیام متحرک و شناور با نوار عمر فرآیندی پویا، قابلیت فشرده شدن دکمه‌های کنشی و بستن با کلیک"]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-200 mb-3 text-right"},[],[],[],[["t","اجرای آزمایشی انواع توست‌ها"]]],["e","p",{"class":"text-xs text-slate-500 mb-4 text-right"},[],[],[],[["t","با زدن هرکدام از کلیدهای نمونه زیر، توست مربوطه در گوشه‌ها ظاهر می‌شود. اگر ماوس را روی توست نگه دارید، تایمر به طور خودکار متوقف (Pause) می‌شود."]]],["e","div",{"class":"flex flex-wrap gap-2.5"},[],[],[],[["e","button",{"class":"px-3.5 py-2 text-xs font-semibold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 rounded-xl transition-all"},[],[["click","triggerToast(\"success\")"]],[],[["t"," توست موفقیت (Success) "]]],["e","button",{"class":"px-3.5 py-2 text-xs font-semibold bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 rounded-xl transition-all"},[],[["click","triggerToast(\"error\")"]],[],[["t"," توست خطا (Error) "]]],["e","button",{"class":"px-3.5 py-2 text-xs font-semibold bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 rounded-xl transition-all"},[],[["click","triggerToast(\"warning\")"]],[],[["t"," توست هشدار (Warning) "]]],["e","button",{"class":"px-3.5 py-2 text-xs font-semibold bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/20 rounded-xl transition-all"},[],[["click","triggerToast(\"info\")"]],[],[["t"," توست راهنما (Info) "]]],["e","button",{"class":"px-3.5 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all shadow-sm"},[],[["click","triggerActionToast()"]],[],[["t"," توست دارای عملیات (Action) "]]]]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","کد نمونه فراخوانی برنامه‌نویسی شده (Programmatic)"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsExample"]],[],[],[]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","روش تعریف تگ اعلامی (Declarative HTML)"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 mt-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-250 mb-3 text-right"},[],[],[],[["t","ویژگی‌ها و صفت‌ها (Attributes)"]]],["e","div",{"class":"overflow-x-auto text-sm","dir":"rtl"},[],[],[],[["e","table",{"class":"w-full text-right border-collapse"},[],[],[],[["e","thead",null,[],[],[],[["e","tr",{"class":"border-b border-slate-200 dark:border-[#27272A] text-slate-400 text-xs"},[],[],[],[["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","صفت"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","توضیحات"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","مقدار پیش‌فرض"]]]]]]],["e","tbody",{"class":"divide-y divide-slate-200 dark:divide-[#27272A] text-slate-300"},[],[],[],[["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","type"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","نوع نمایش قالب اعلان: success, error, warning, info"]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","info"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","message"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","متن پیام یا اطلاعات اعلان که به کاربر نمایش داده می‌شود."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","\"\""]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","duration"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","طول زمان عمر باقی‌مانده اعلان به واحد میلی‌ثانیه قبل از بستن خودکار."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","4000"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","position"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","مکان قرارگیری: top, bottom, top-start, top-end, bottom-start, bottom-end"]]],["e","td",{"class":"py-2.5 text-xs font-mono"},[],[],[],[["t","bottom"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","show-progress"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","فعال کردن نوار درصدی عمر زمان سنج که در پایین کادر کم می‌شود."]]],["e","td",{"class":"py-2.5 text-xs font-mono"},[],[],[],[["t","true"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","closable"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","نمایش دکمه دایره با آیکون بستن برای حذف مستقیم توسط کاربر."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","true"]]]]]]]]]]]]]]]];
ZenToastDoc.__zenStyles = [];
