// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/overlay/zen-notification.ts by react/scripts/generate-docs.mjs — do not edit.
import { ZenNotificationManager } from "@portal-docs/zen-shim";
export class ZenNotificationDoc {
    constructor() {
        this.tsExample = `
import { NotificationManager } from '@zenith/core';

// نمایش اعلان همراه با دکمه اقدام
NotificationManager.show({
  title: 'پیام از طرف علی کریمی',
  message: 'سلام، پروژه‌ای که صحبت کردیم آماده بررسی است.',
  avatar: 'https://picsum.photos/seed/user/100/100',
  icon: 'chat',
  duration: 6000,
  position: 'top-right',
  actionText: 'مشاهده گفتگو',
  onAction: () => {
    console.log('انتقال به پیام‌ها...');
  }
});
`;
        this.htmlExample = `
<zen-notification
  id="system-notif"
  title="به‌روزرسانی امنیتی"
  message="سشن کاربری شما رو به پایان است لطفا وارد سیستم شوید."
  icon="security"
  duration="0"
  position="top-left"
  action-text="ورود مجدد">
</zen-notification>
`;
    }
    triggerAvatarNotification() {
        const globalWindow = window;
        if (globalWindow.NotificationManager) {
            globalWindow.NotificationManager.show({
                title: 'پیام جدید از طرف سارا امینی',
                message: 'همکار گرامی، پیش‌نویس طرح پیشنهادی سال جدید در پنل قرار داده شد.',
                avatar: 'https://picsum.photos/seed/sara/100/100',
                icon: 'chat',
                duration: 7000,
                position: 'top-right',
                actionText: 'پاسخ دادن',
                onAction: () => {
                    ZenNotificationManager.show('کادر پاسخگویی سریع باز شد!', 'info');
                }
            });
        }
    }
    triggerSystemNotification() {
        const globalWindow = window;
        if (globalWindow.NotificationManager) {
            globalWindow.NotificationManager.show({
                title: 'هشدار فضای ذخیره‌سازی ابری',
                message: 'فقط ظرفیت کمتر از ۵٪ از سرور کلود شما باقی مانده است، لطفا حجم کاربری را ارتقا دهید.',
                icon: 'cloud_queue',
                duration: 6000,
                position: 'top-left'
            });
        }
    }
}

ZenNotificationDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2"},[],[],[],[["t","اعلان سیستم (Push Notification)"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","یک روش نمایش غنی برای اعلان پیام‌ها و ارجاعات سیستمی با پشتیبانی از آواتار کاربر، دکمه‌های واکنش سریع و جهات چندگانه ورود"]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-200 mb-3 text-right"},[],[],[],[["t","ارسال زنده اطلاعیه سیستمی"]]],["e","p",{"class":"text-xs text-slate-500 mb-4 text-right"},[],[],[],[["t","با زدن کلیدهای زیر، اعلان هوشمندی در گوشه‌ها شبیه‌سازی شده ظاهر می‌شود."]]],["e","div",{"class":"flex flex-wrap gap-2.5"},[],[],[],[["e","button",{"class":"px-4 py-2 text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all shadow-md shadow-indigo-500/10"},[],[["click","triggerAvatarNotification()"]],[],[["t"," دریافت پیام جدید (همراه با عکس) "]]],["e","button",{"class":"px-4 py-2 text-sm font-medium bg-[#27272A] hover:bg-[#3F3F46] text-slate-100 border border-[#3F3F46] rounded-xl transition-all shadow-sm"},[],[["click","triggerSystemNotification()"]],[],[["t"," هشدار سیستمی جدید "]]]]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-8 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","کد فراخوانی برنامه‌نویسی شده (Programmatic)"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsExample"]],[],[],[]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-8 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","کد نمونه اعلامی (HTML Tag)"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 mt-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-250 mb-3 text-right"},[],[],[],[["t","ویژگی‌ها و صفت‌ها (Attributes)"]]],["e","div",{"class":"overflow-x-auto text-sm","dir":"rtl"},[],[],[],[["e","table",{"class":"w-full text-right border-collapse"},[],[],[],[["e","thead",null,[],[],[],[["e","tr",{"class":"border-b border-slate-200 dark:border-[#27272A] text-slate-400 text-xs"},[],[],[],[["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","صفت"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","توضیحات"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","مقدار پیش‌فرض"]]]]]]],["e","tbody",{"class":"divide-y divide-slate-200 dark:divide-[#27272A] text-slate-300"},[],[],[],[["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","title"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","عنوان اصلی اعلان (مانند پیام جدید یا هشدار وب‌سایت)."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","\"\""]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","message"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","بدنه پیام یا جزییات کامل تری که نمایش داده می‌شود."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","\"\""]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","icon"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","آیکون شاخص اعلان (بر مبنای Material-Icons)."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","\"notifications\""]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","avatar"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","آدرس تصویر فرستنده پیام جهت نمایش دایره‌ای آواتار."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","\"\""]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","duration"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","مدت زمان باز بودن کادر اعلان بر حسب میلی‌ثانیه قبل از بستن خودکار (مقدار 0 عدم خروج خودکار را تنظیم می‌کند)."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","6000"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","position"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","مکان تراز بندی: top-right, top-left, bottom-right, bottom-left"]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","\"top-right\""]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","action-text"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","در صورت تنظیم، دکمه اقدام سریع با متن مشخص شده در اعلان قرار می‌گیرد."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","\"\""]]]]]]]]]]]]]]]];
ZenNotificationDoc.__zenStyles = [];
