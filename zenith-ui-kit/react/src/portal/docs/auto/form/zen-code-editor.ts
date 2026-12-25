// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/form/zen-code-editor.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
export class ZenCodeEditorDoc {
    constructor() {
        this.htmlSnippet = `<zen-code-editor
  label="پیکربندی گیت هاب وب هوک"
  language="json"
  height="220px"
  required>
</zen-code-editor>`;
        this.codeValue = signal('');
    }
    onChange(e) {
        const detail = e.detail;
        this.codeValue.set(detail?.value || '');
    }
    loadDemoCode() {
        const demoJson = `{
  "projectName": "Zenith Web Components",
  "version": "4.2.1-beta",
  "active": true,
  "theme": "Dracula Dark OS",
  "features": [
    "Web Components core",
    "Zoneless Angular support",
    "Tailwind V4 integration"
  ]
}`;
        this.codeValue.set(demoJson);
        const el = document.getElementById('playground-codeeditor');
        if (el) {
            el.value = demoJson;
        }
    }
    resetPlayground() {
        this.codeValue.set('');
        const el = document.getElementById('playground-codeeditor');
        el?.reset?.();
    }
}

ZenCodeEditorDoc.__zenTemplate = [["e","div",{"class":"space-y-6"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2"},[],[],[],[["t","<zen-code-editor>"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","یک ادیتور کد فوق پیشرفته و واکنش‌گرا (Interactive Code Editor Component) با مکانیزم شمارش اتوماتیک خطوط، کنترل کلید تب (Indent Capture) و استایل جذاب بومی بر پایه پوسته تیره مونو (Dark Mono Code Theme)"]]]]],["e","div",{"class":"rounded-xl border border-[#27272A] bg-[#121214] overflow-hidden"},[],[],[],[["e","div",{"class":"px-4 py-3 border-b border-[#27272A] bg-[#18181B] flex items-center justify-between"},[],[],[],[["e","span",{"class":"text-xs font-semibold text-slate-400"},[],[],[],[["t","پنل تعاملی ویرایشگر کدهای پیکربندی پروژه"]]],["e","span",{"class":"text-xs text-slate-500 font-mono"},[],[],[],[["t","Real-time Code Playground"]]]]],["e","div",{"class":"p-6 bg-[#09090b] grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch justify-center"},[],[],[],[["e","div",{"class":"w-full border border-[#27272A] bg-[#121214] rounded-lg p-5 space-y-4 flex flex-col justify-between"},[],[],[],[["e","div",null,[],[],[],[["e","h3",{"class":"text-xs font-semibold text-slate-400 mb-2 font-sans text-right"},[],[],[],[["t","آزمایشگاه کدنویسی"]]],["e","zen-code-editor",{"id":"playground-codeeditor","label":"فایل کانفیگ سرویس (JSON)","language":"json","height":"220px","required":""},[[1,"value","codeValue()"]],[["change","onChange($event)"]],[],[]]]],["e","div",{"class":"flex items-center gap-2 pt-2 justify-end"},[],[],[],[["e","button",{"type":"button","class":"px-3 py-1.5 bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 hover:bg-indigo-600/20 rounded text-xs transition-colors cursor-pointer select-none"},[],[["click","loadDemoCode()"]],[],[["t"," بارگذاری نمونه JSON "]]],["e","button",{"type":"button","class":"px-3 py-1.5 border border-[#27272A] text-slate-500 hover:text-slate-200 rounded text-xs transition-colors cursor-pointer select-none"},[],[["click","resetPlayground()"]],[],[["t"," پاکسازی کدهای ویرایشگر "]]]]]]],["e","div",{"class":"w-full bg-[#121214]/60 border border-[#27272A] rounded-lg p-5 flex flex-col justify-between space-y-4"},[],[],[],[["e","div",{"class":"space-y-4 flex flex-col h-full justify-between"},[],[],[],[["e","div",null,[],[],[],[["e","h4",{"class":"text-xs font-semibold text-slate-400 flex items-center justify-between select-none mb-3"},[],[],[],[["e","span",null,[],[],[],[["t","وضعیت آنی کدهای استخراج شده (Live Extracted Value)"]]],["e","span",{"class":"px-2 py-0.5 rounded text-[10px] bg-indigo-950 text-indigo-400 font-mono"},[],[],[],[["t","Editor State"]]]]],["e","div",{"class":"bg-[#09090B] border border-[#27272A] rounded p-4 font-mono text-xs flex flex-col items-start min-h-[220px] relative"},[],[],[],[["if",[["codeValue()",null,[["e","pre",{"class":"text-emerald-400 leading-relaxed text-left w-full h-[180px] overflow-auto whitespace-pre-wrap font-mono text-[11px]"},[],[],[],[["b",["","codeValue()",""]]]]]],[null,null,[["e","div",{"class":"text-slate-600 text-center text-xs leading-relaxed w-full h-full flex items-center justify-center"},[],[],[],[["t","کد های نوشته شده به محض تغییر در این قسمت نمایش داده می شوند."]]]]]]]]]]],["if",[["codeValue()",null,[["e","div",{"class":"border-t border-[#27272A]/80 pt-2 flex items-center justify-between"},[],[],[],[["e","span",{"class":"text-[10px] text-slate-500"},[],[],[],[["b",["حجم محتوا: ","codeValue().length"," کاراکتر"]]]],["e","span",{"class":"text-[10px] text-emerald-400 font-sans flex items-center gap-1"},[],[],[],[["e","span",{"class":"w-1.5 h-1.5 bg-[#10B981] rounded-full animate-ping"},[],[],[],[]],["e","span",null,[],[],[],[["t","همگام سازی شده"]]]]]]]]]]]]]]]]]]],["e","div",{"class":"my-8"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-100 mb-4 font-sans"},[],[],[],[["t","جدول پارامترهای ویرایشگر (zen-code-editor Attributes)"]]],["e","div",{"class":"overflow-x-auto rounded-lg border border-[#27272A] bg-[#121214]"},[],[],[],[["e","table",{"class":"w-full text-right text-sm"},[],[],[],[["e","thead",{"class":"bg-[#18181B] text-slate-300 border-b border-[#27272A]"},[],[],[],[["e","tr",null,[],[],[],[["e","th",{"class":"p-3"},[],[],[],[["t","ویژگی"]]],["e","th",{"class":"p-3"},[],[],[],[["t","نوع دادگانی"]]],["e","th",{"class":"p-3"},[],[],[],[["t","مقدار پیش‌فرض"]]],["e","th",{"class":"p-3 max-w-[300px]"},[],[],[],[["t","توضیحات تکمیلی کامپوننت"]]]]]]],["e","tbody",{"class":"text-slate-400 divide-y divide-[#27272A]"},[],[],[],[["e","tr",null,[],[],[],[["e","td",{"class":"p-3 font-mono text-[#F43F5E] select-all"},[],[],[],[["t","label"]]],["e","td",{"class":"p-3"},[],[],[],[["t","string"]]],["e","td",{"class":"p-3"},[],[],[],[["t","'ویرایشگر کد'"]]],["e","td",{"class":"p-3"},[],[],[],[["t","برچسب متنی اصلی نمایش داده شده بالای کادر ادیتور"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"p-3 font-mono text-[#F43F5E] select-all"},[],[],[],[["t","language"]]],["e","td",{"class":"p-3"},[],[],[],[["t","string"]]],["e","td",{"class":"p-3"},[],[],[],[["t","'javascript'"]]],["e","td",{"class":"p-3"},[],[],[],[["t","شناسه متنی زبان جهت برچسب گوشه راست (مانند typescript، json، HTML)"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"p-3 font-mono text-[#F43F5E] select-all"},[],[],[],[["t","height"]]],["e","td",{"class":"p-3"},[],[],[],[["t","string"]]],["e","td",{"class":"p-3"},[],[],[],[["t","'200px'"]]],["e","td",{"class":"p-3"},[],[],[],[["t","اندازه ارتفاع عمودی کادر ادیتور به صورت پیکسل یا درصد"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"p-3 font-mono text-[#F43F5E] select-all"},[],[],[],[["t","value"]]],["e","td",{"class":"p-3"},[],[],[],[["t","string"]]],["e","td",{"class":"p-3"},[],[],[],[["t","''"]]],["e","td",{"class":"p-3"},[],[],[],[["t","محتوای متنی خام ذخیره شده درون ادیتور کد"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"p-3 font-mono text-[#F43F5E] select-all"},[],[],[],[["t","disabled"]]],["e","td",{"class":"p-3"},[],[],[],[["t","boolean"]]],["e","td",{"class":"p-3"},[],[],[],[["t","false"]]],["e","td",{"class":"p-3"},[],[],[],[["t","غیرفعال ساختن قابلیت تایپ کدهای جدید"]]]]]]]]]]]]],["e","div",{"class":"my-8 space-y-4"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-100 mb-2"},[],[],[],[["t","طرز استفاده درون کامپوننت ها"]]],["e","div",{"class":"p-4 bg-[#121214] border border-[#27272A] rounded-lg"},[],[],[],[["e","zen-code-block",{"language":"html"},[[0,"code","htmlSnippet"]],[],[],[]]]]]],["e","zen-doc-notes",{"ssrNote":"شماره‌گذاری خطوط و مدیریت Tab در مرورگر و پس از mounted شدن textarea داخلی اجرا می‌شوند.","a11yNote":"برای خروج از تله کلید Tab هنگام حرکت با کیبورد، دکمه Escape یا راهنمای خروج از ویرایشگر توصیه می‌شود.","edgeNote":"متن کد همیشه به‌صورت چپ‌به‌راست (LTR) نمایش داده می‌شود تا خوانایی براکت‌ها و تورفتگی‌ها در محیط RTL حفظ شود."},[],[],[],[]]]]];
ZenCodeEditorDoc.__zenStyles = [];
