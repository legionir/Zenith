// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/native/zen-media.ts by react/scripts/generate-docs.mjs — do not edit.
import { ZenMedia } from "@portal-docs/zen-shim";
import { ZenNotificationManager } from "@portal-docs/zen-shim";
export class ZenMediaDoc {
    constructor() {
        this.cameraActive = false;
        this.facingMode = 'environment';
        this.showFlash = false;
        this.capturedPhoto = null;
        this.cameraStream = null;
        this.recording = false;
        this.recordedAudioUrl = null;
        this.durationSeconds = 0;
        this.durationString = '00:00';
        this.durationInterval = null;
        this.tsExample = `
import { ZenMedia } from '@zenith/services';

// ۱. راه‌اندازی استریم زنده دوربین
async function initLiveFeed() {
  const video = document.querySelector('video')!;
  const stream = await ZenMedia.openCamera(video, 'environment');
}

// ۲. تصویربرداری فوری (Snapshot Capture)
function captureSnapshot() {
  const video = document.querySelector('video')!;
  const base64Uri = ZenMedia.takePhoto(video);
  console.log('تصویر ثبت‌شده:', base64Uri);
}

// ۳. ایجاد و راه‌اندازی ضبط صدای پیشرفته
async function recordVoice() {
  await ZenMedia.startRecording({ quality: 'high', format: 'webm' });
}

// ۴. پایان ضبط و بازیابی فایل صوتی برای ذخیره یا آپلود به سرور
async function saveVoice() {
  const audioBlob = await ZenMedia.stopRecording();
  const fileUrl = URL.createObjectURL(audioBlob);
  console.log('فایل صوتی آماده شد:', fileUrl);
}
`;
    }
    async startCamera(video) {
        try {
            this.capturedPhoto = null;
            this.cameraStream = await ZenMedia.openCamera(video, this.facingMode);
            this.cameraActive = true;
        }
        catch (err) {
            console.error('[ZenMediaDoc] Failed to open camera:', err);
            ZenNotificationManager.show('خطا در دسترسی به دوربین. لطفاً از فعال بودن دوربین مطمئن شوید.', 'error');
        }
    }
    capturePhoto(video) {
        if (!this.cameraActive)
            return;
        this.showFlash = true;
        setTimeout(() => this.showFlash = false, 300);
        try {
            this.capturedPhoto = ZenMedia.takePhoto(video);
        }
        catch (err) {
            console.error('[ZenMediaDoc] Snapshot capture failed:', err);
        }
    }
    toggleCameraFacing(video) {
        this.facingMode = this.facingMode === 'user' ? 'environment' : 'user';
        this.stopCamera();
        setTimeout(() => {
            this.startCamera(video);
        }, 150);
    }
    stopCamera() {
        if (this.cameraStream) {
            ZenMedia.stopStream(this.cameraStream);
            this.cameraStream = null;
        }
        this.cameraActive = false;
    }
    async startAudioRecording() {
        try {
            this.recordedAudioUrl = null;
            await ZenMedia.startRecording({ quality: 'high', format: 'webm' });
            this.recording = true;
            this.durationSeconds = 0;
            this.durationString = '00:00';
            this.durationInterval = setInterval(() => {
                this.durationSeconds++;
                const mins = String(Math.floor(this.durationSeconds / 60)).padStart(2, '0');
                const secs = String(this.durationSeconds % 60).padStart(2, '0');
                this.durationString = `${mins}:${secs}`;
            }, 1000);
        }
        catch (err) {
            console.error('[ZenMediaDoc] Recording activation failure:', err);
            ZenNotificationManager.show('میکروفون در دسترس نیست یا مجوز آن توسط کاربر رد شده است.', 'error');
        }
    }
    async stopAudioRecording() {
        if (this.durationInterval) {
            clearInterval(this.durationInterval);
            this.durationInterval = null;
        }
        try {
            const blob = await ZenMedia.stopRecording();
            this.recordedAudioUrl = URL.createObjectURL(blob);
        }
        catch (err) {
            console.error('[ZenMediaDoc] Recording stop error:', err);
        }
        finally {
            this.recording = false;
        }
    }
    ngOnDestroy() {
        this.stopCamera();
        if (this.durationInterval) {
            clearInterval(this.durationInterval);
        }
    }
}

ZenMediaDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl","id":"zen-media-doc-container"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2"},[],[],[],[["t","دوربین، رسانه و ضبط (ZenMedia)"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","یک سرویس روان و مجتمع جهت دسترسی به رابط‌های دوربین سخت‌افزاری، ثبت تصاویر فوری بومی، و ضبط صدا با کیفیت بالا بدون آلودگی کد یا نیاز به هندلهای پیچیده WebRTC. پاسخ گویی آنی در موبایل و دسکتاپ."]]]]],["e","div",{"class":"grid grid-cols-1 lg:grid-cols-2 gap-6"},[],[],[],[["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 flex flex-col justify-between"},[],[],[],[["e","div",null,[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-200 mb-1"},[],[],[],[["t","۱. گجت دوربین تعاملی (Live Camera Feed)"]]],["e","p",{"class":"text-xs text-slate-400 mb-6 font-sans"},[],[],[],[["t","کنترل دوربین جلو/عقب و عکس‌برداری بیدرنگ از جریان فید ویدیو."]]],["e","div",{"class":"relative rounded-2xl overflow-hidden bg-slate-950 aspect-video border border-slate-800/80 flex items-center justify-center mb-4 shadow-inner"},[],[],[],[["e","video",{"class":"w-full h-full object-cover rounded-2xl transform"},[[2,"scale-x-[-1]","(facingMode === \"user\")"],[2,"hidden","(!cameraActive)"]],[],["videoElement"],[]],["if",[["(!cameraActive)",null,[["e","div",{"class":"text-center p-4"},[],[],[],[["e","div",{"class":"inline-flex p-3 bg-slate-900 rounded-2xl text-slate-500 mb-2 border border-slate-800"},[],[],[],[["e","svg",{"xmlns":"http://www.w3.org/2000/svg","width":"24","height":"24","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},[],[],[],[["e","path",{"d":"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"},[],[],[],[],1],["e","circle",{"cx":"12","cy":"13","r":"3"},[],[],[],[],1]],1]]],["e","div",{"class":"text-xs text-slate-400 font-sans"},[],[],[],[["t","فید دوربین خاموش است"]]]]]]]]],["if",[["showFlash",null,[["e","div",{"class":"absolute inset-0 bg-white/90 z-20 transition-opacity duration-300 pointer-events-none animate-flash"},[],[],[],[]]]]]]]]]],["e","div",{"class":"flex flex-wrap gap-2 pt-2"},[],[],[],[["if",[["(!cameraActive)",null,[["e","button",{"class":"flex-1 min-w-[120px] flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white py-2 px-4 rounded-xl text-xs font-semibold font-sans transition-all active:scale-95"},[],[["click","startCamera(videoElement)"]],[],[["t"," فعال‌سازی دوربین "]]]]],[null,null,[["e","button",{"class":"flex-1 min-w-[120px] flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white py-2 px-4 rounded-xl text-xs font-semibold font-sans transition-all active:scale-95"},[],[["click","capturePhoto(videoElement)"]],[],[["t"," ثبت تصویر فوری "]]],["e","button",{"class":"flex items-center justify-center bg-slate-800 hover:bg-slate-700 text-slate-200 p-2.5 rounded-xl text-xs transition-colors","title":"تغییر دوربین"},[],[["click","toggleCameraFacing(videoElement)"]],[],[["e","svg",{"xmlns":"http://www.w3.org/2000/svg","width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},[],[],[],[["e","path",{"d":"M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"},[],[],[],[],1]],1]]],["e","button",{"class":"flex items-center justify-center bg-rose-950/40 hover:bg-rose-950/60 text-rose-400 px-4 py-2 rounded-xl text-xs font-semibold font-sans transition-all active:scale-95 border border-rose-800/30"},[],[["click","stopCamera()"]],[],[["t"," خاموش کردن "]]]]]]]]],["if",[["capturedPhoto",null,[["e","div",{"class":"mt-6 border-t border-[#27272A]/50 pt-4 animate-fadeIn"},[],[],[],[["e","h4",{"class":"text-xs font-semibold text-slate-300 mb-2"},[],[],[],[["t","تصویر ثبت‌شده:"]]],["e","div",{"class":"relative w-36 rounded-xl overflow-hidden border border-slate-800 group shadow-lg"},[],[],[],[["e","img",{"alt":"Captured","class":"w-full object-cover aspect-video","referrerPolicy":"no-referrer"},[[0,"src","capturedPhoto"]],[],[],[]],["e","a",{"download":"snapshot.jpg","class":"absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-[10px] text-white font-sans font-medium"},[[0,"href","capturedPhoto"]],[],[],[["t"," دانلود تصویر "]]]]]]]]]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 flex flex-col justify-between"},[],[],[],[["e","div",null,[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-200 mb-1"},[],[],[],[["t","۲. ضبط صدای پیشرفته (High-Res Audio Recorder)"]]],["e","p",{"class":"text-xs text-slate-400 mb-6 font-sans"},[],[],[],[["t","ضبط پمپی صدا از میکروفون بومی به فرمت استاندارد فشرده به همراه الگوهای صوتی فعال."]]],["e","div",{"class":"py-10 bg-slate-950 border border-slate-800/80 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden mb-4 shadow-inner"},[],[],[],[["e","div",{"class":"relative w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 z-10"},[[2,"scale-105","recording"],[2,"bg-rose-600","recording"],[2,"bg-slate-900","(!recording)"],[2,"border","(!recording)"],[2,"border-slate-800","(!recording)"]],[],[],[["if",[["recording",null,[["e","div",{"class":"absolute inset-0 rounded-full bg-rose-500/20 animate-ping"},[],[],[],[]],["e","div",{"class":"absolute inset-2 rounded-full bg-rose-500/35 animate-ping delay-150"},[],[],[],[]]]]]],["e","svg",{"xmlns":"http://www.w3.org/2000/svg","width":"28","height":"28","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","class":"transition-colors"},[[2,"text-white","recording"],[2,"text-slate-400","(!recording)"]],[],[],[["e","path",{"d":"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"},[],[],[],[],1],["e","path",{"d":"M19 10v2a7 7 0 0 1-14 0v-2"},[],[],[],[],1],["e","line",{"x1":"12","x2":"12","y1":"19","y2":"22"},[],[],[],[],1]],1]]],["e","div",{"class":"mt-4 text-center z-10"},[],[],[],[["e","div",{"class":"text-xs font-semibold"},[[2,"text-rose-400","recording"],[2,"text-slate-400","(!recording)"]],[],[],[["b",[" ","(recording ? \"در حال ضبط صدا...\" : \"سیستم ضبط صدا آماده است\")"," "]]]],["if",[["recording",null,[["e","div",{"class":"text-sm font-mono text-slate-100 mt-1.5 font-bold tracking-widest"},[],[],[],[["b",["","durationString",""]]]]]]]]]]]]]],["e","div",{"class":"flex gap-2 pt-2"},[],[],[],[["if",[["(!recording)",null,[["e","button",{"class":"flex-1 flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-500 text-white py-2 px-4 rounded-xl text-xs font-semibold font-sans transition-all active:scale-95"},[],[["click","startAudioRecording()"]],[],[["t"," شروع ضبط جدید "]]]]],[null,null,[["e","button",{"class":"flex-1 flex items-center justify-center gap-2 bg-slate-100 hover:bg-white text-slate-950 py-2 px-4 rounded-xl text-xs font-semibold font-sans transition-all active:scale-95 shadow-md"},[],[["click","stopAudioRecording()"]],[],[["t"," توقف و دخیره فایل "]]]]]]]]],["if",[["recordedAudioUrl",null,[["e","div",{"class":"mt-6 border-t border-[#27272A]/50 pt-4 animate-fadeIn"},[],[],[],[["e","h4",{"class":"text-xs font-semibold text-slate-300 mb-2"},[],[],[],[["t","پخش و بازیابی صدای ضبط شده:"]]],["e","audio",{"controls":"","class":"w-full h-9 rounded-lg bg-slate-900 border border-slate-800 text-slate-100"},[[0,"src","recordedAudioUrl"]],[],[],[]],["e","div",{"class":"mt-2 text-left"},[],[],[],[["e","a",{"download":"audio-record.webm","class":"inline-block text-[10px] text-indigo-400 hover:text-indigo-300 font-sans font-medium transition-colors"},[[0,"href","recordedAudioUrl"]],[],[],[["t"," دریافت مستقیم فایل ضبط‌شده "]]]]]]]]]]]]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-8 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","پیاده‌سازی ماژول عکاسی و ضبط صدا (TS)"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsExample"]],[],[],[]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 mt-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-250 mb-3 text-right"},[],[],[],[["t","متدهای ZenMedia"]]],["e","div",{"class":"overflow-x-auto text-sm","dir":"rtl"},[],[],[],[["e","table",{"class":"w-full text-right border-collapse"},[],[],[],[["e","thead",null,[],[],[],[["e","tr",{"class":"border-b border-slate-200 dark:border-[#27272A] text-slate-400 text-xs"},[],[],[],[["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","تعریف متد"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","توضیحات و رفتار شناختی"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","پارامتر ورودی"]]]]]]],["e","tbody",{"class":"divide-y divide-slate-200 dark:divide-[#27272A] text-slate-300"},[],[],[],[["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","ZenMedia.openCamera(video, facingMode)"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","اتصال ویدیو المان مربوطه به جریان مستقیم فید سخت‌افزاری دوربین جلو یا پشت."]]],["e","td",{"class":"py-2.5 font-sans text-xs"},[],[],[],[["t","video Element, \"user\" | \"environment\""]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","ZenMedia.takePhoto(video)"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","ثبت یک فریم تصویر فوری با کیفیت عالی از ویدیو پخش شده و خروجی با فرمت Base64."]]],["e","td",{"class":"py-2.5 font-sans text-xs"},[],[],[],[["t","video Element"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","ZenMedia.startRecording(options)"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","روشن کردن میکروفون و شروع جریان ذخیره‌سازی مکرر فید صوتی در فرمت بسته‌های WebM/Opus."]]],["e","td",{"class":"py-2.5 font-sans text-xs"},[],[],[],[["b",["options: ","\"{\""," quality?: 'low' | 'high'; format?: 'wav' | 'webm' ","\"}\"",""]]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","ZenMedia.stopRecording()"]]],["e","td",{"class":"py-2.5 font-sans"},[],[],[],[["t","خاتمه جریان ضبط و استخراج فایل حاصله به صورت Blob خام جهت آپلود به سرور یا پخش مستقیم."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","-"]]]]]]]]]]]]]]]];
ZenMediaDoc.__zenStyles = [];
