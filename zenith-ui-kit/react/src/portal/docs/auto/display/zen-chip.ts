// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/display/zen-chip.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal, computed } from "@portal-docs/runtime";
import { ZenNotificationManager } from "@portal-docs/zen-shim";
export class ZenChipDoc {
    constructor() {
        // Playground state signals
        this.playLabel = signal('مباحث پیشرفته انگولار');
        this.playVariant = signal('primary');
        this.playIcon = signal('school');
        this.playAvatar = signal('');
        this.playDisabled = signal(false);
        this.playSelected = signal(false);
        this.playRemovable = signal(true);
        this.generatedCode = computed(() => {
            let code = `<zen-chip`;
            code += `\n  variant="${this.playVariant()}"`;
            if (this.playIcon()) {
                code += `\n  icon="${this.playIcon()}"`;
            }
            if (this.playAvatar()) {
                code += `\n  avatar="${this.playAvatar()}"`;
            }
            if (this.playSelected()) {
                code += `\n  selected`;
            }
            if (this.playDisabled()) {
                code += `\n  disabled`;
            }
            if (this.playRemovable()) {
                code += `\n  removable`;
            }
            code += `>\n  ${this.playLabel()}\n</zen-chip>`;
            return code;
        });
        // Tags filter demo state
        this.dynamicTags = signal([
            { id: 1, name: 'توسعه وب', variant: 'primary', selected: true, removable: false, icon: 'web' },
            { id: 2, name: 'طراحی سیستم', variant: 'info', selected: false, removable: true },
            { id: 3, name: 'امنیت داده', variant: 'destructive', selected: false, removable: true, icon: 'security' },
            { id: 4, name: 'اتوماسیون', variant: 'success', selected: true, removable: true, icon: 'bolt' },
            { id: 5, name: 'جلسه توسعه', variant: 'warning', selected: false, removable: false }
        ]);
    }
    onChipRemoved() {
        ZenNotificationManager.show('رویداد حذف (remove) برای وب‌کامپوننت چیپ صادر شد!', 'info');
    }
    // Playground handlers
    onLabelInput(event) {
        this.playLabel.set(event.target.value);
    }
    onVariantChange(event) {
        this.playVariant.set(event.target.value);
    }
    onIconInput(event) {
        this.playIcon.set(event.target.value);
    }
    onAvatarInput(event) {
        this.playAvatar.set(event.target.value);
    }
    toggleDisabled() {
        this.playDisabled.update(v => !v);
    }
    toggleSelected() {
        this.playSelected.update(v => !v);
    }
    toggleRemovable() {
        this.playRemovable.update(v => !v);
    }
    toggleTag(id) {
        this.dynamicTags.update(tags => tags.map(tag => {
            if (tag.id === id) {
                return { ...tag, selected: !tag.selected };
            }
            return tag;
        }));
    }
    removeTag(id) {
        this.dynamicTags.update(tags => tags.filter(tag => tag.id !== id));
    }
    resetTags() {
        this.dynamicTags.set([
            { id: 1, name: 'توسعه وب', variant: 'primary', selected: true, removable: false, icon: 'web' },
            { id: 2, name: 'طراحی سیستم', variant: 'info', selected: false, removable: true },
            { id: 3, name: 'امنیت داده', variant: 'destructive', selected: false, removable: true, icon: 'security' },
            { id: 4, name: 'اتوماسیون', variant: 'success', selected: true, removable: true, icon: 'bolt' },
            { id: 5, name: 'جلسه توسعه', variant: 'warning', selected: false, removable: false }
        ]);
    }
}

ZenChipDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-bold tracking-tight text-slate-100 mb-2"},[],[],[],[["t","تگ هوشمند و چیپ — Chip Component"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","یک جزء کوچک پویا برای دسته‌بندی موضوعی، انتخاب برچسب‌ها، فیلترهای چندگانه و نمایش آیتم‌های قابل حذف با پشتیبانی از آیکون و تصویر آواتار."]]]]],["e","div",{"class":"grid grid-cols-1 lg:grid-cols-3 gap-8 items-start mb-8"},[],[],[],[["e","div",{"class":"lg:col-span-1 space-y-4"},[],[],[],[["e","h2",{"class":"text-sm font-semibold text-slate-350"},[],[],[],[["t","پیش‌نمایش زنده وب‌کامپوننت"]]],["e","div",{"class":"bg-[#121214]/40 border border-[#27272A] p-6 rounded-xl flex items-center justify-center min-h-[175px] relative overflow-hidden"},[],[],[],[["e","zen-chip",null,[[1,"variant","playVariant()"],[1,"icon","(playIcon() || null)"],[1,"avatar","(playAvatar() || null)"],[1,"disabled","(playDisabled() ? \"\" : null)"],[1,"selected","(playSelected() ? \"\" : null)"],[1,"removable","(playRemovable() ? \"\" : null)"]],[["remove","onChipRemoved()"]],[],[["b",[" ","playLabel()"," "]]]]]],["e","div",{"class":"bg-[#18181B] border border-[#27272A]/50 rounded-lg p-4"},[],[],[],[["e","h3",{"class":"text-xs font-semibold text-slate-400 mb-2"},[],[],[],[["t","کد تولید شده"]]],["e","pre",{"class":"bg-[#09090B] p-3 rounded font-mono text-xs text-indigo-350 overflow-x-auto text-left","dir":"ltr"},[],[],[],[["b",["","generatedCode()",""]]]]]]]],["e","div",{"class":"lg:col-span-2 bg-[#121214]/60 border border-[#27272A] rounded-xl p-6 space-y-4"},[],[],[],[["e","h2",{"class":"text-sm font-semibold text-slate-100 mb-4 flex items-center gap-2"},[],[],[],[["e","span",{"class":"material-icons text-indigo-400"},[],[],[],[["t","tune"]]],["t"," تنظیمات شخصی‌سازی چیپ "]]],["e","div",{"class":"grid grid-cols-1 md:grid-cols-2 gap-4"},[],[],[],[["e","div",{"class":"space-y-1.5 md:col-span-2"},[],[],[],[["e","label",{"for":"chip-play-label","class":"text-xs font-bold text-slate-400"},[],[],[],[["t","نوشته داخل چیپ (Label)"]]],["e","input",{"id":"chip-play-label","type":"text","placeholder":"مثلا: رابط کاربری","class":"w-full px-3 py-2 text-xs rounded border border-[#27272A] bg-[#18181B] text-slate-100 outline-none focus:border-indigo-500 transition-colors"},[[0,"value","playLabel()"]],[["input","onLabelInput($event)"]],[],[]]]],["e","div",{"class":"space-y-1.5"},[],[],[],[["e","label",{"for":"chip-play-variant","class":"text-xs font-bold text-slate-400"},[],[],[],[["t","تم رنگ‌بندی (Variant)"]]],["e","select",{"id":"chip-play-variant","class":"w-full px-3 py-2 text-xs rounded border border-[#27272A] bg-[#18181B] text-slate-100 outline-none focus:border-indigo-500 transition-colors"},[[0,"value","playVariant()"]],[["change","onVariantChange($event)"]],[],[["e","option",{"value":"default"},[],[],[],[["t","معمولی / خاکستری (default)"]]],["e","option",{"value":"primary"},[],[],[],[["t","رنگ اصلی بنفش (primary)"]]],["e","option",{"value":"success"},[],[],[],[["t","سبز موفقیت (success)"]]],["e","option",{"value":"warning"},[],[],[],[["t","نارنجی هشدار (warning)"]]],["e","option",{"value":"destructive"},[],[],[],[["t","قرمز مخرب (destructive)"]]],["e","option",{"value":"info"},[],[],[],[["t","آبی کارهای اطلاعاتی (info)"]]]]]]],["e","div",{"class":"space-y-1.5"},[],[],[],[["e","label",{"for":"chip-play-icon","class":"text-xs font-bold text-slate-400"},[],[],[],[["t","آیکون متریال (Icon — اختیاری)"]]],["e","input",{"id":"chip-play-icon","type":"text","placeholder":"کدهای متریال مانند: label, local_offer, tag","class":"w-full px-3 py-2 text-xs rounded border border-[#27272A] bg-[#18181B] text-slate-100 outline-none focus:border-indigo-500 transition-colors","dir":"ltr"},[[0,"value","playIcon()"]],[["input","onIconInput($event)"]],[],[]]]],["e","div",{"class":"space-y-1.5 md:col-span-2"},[],[],[],[["e","label",{"for":"chip-play-avatar","class":"text-xs font-bold text-slate-400"},[],[],[],[["t","عکس آواتار پروفرایل (Avatar URL — اختیاری)"]]],["e","input",{"id":"chip-play-avatar","type":"text","placeholder":"آدرس تصویر جهت نمایش در سمت راست نوشته","class":"w-full px-3 py-2 text-xs rounded border border-[#27272A] bg-[#18181B] text-slate-100 outline-none focus:border-indigo-500 transition-colors","dir":"ltr"},[[0,"value","playAvatar()"]],[["input","onAvatarInput($event)"]],[],[]]]],["e","div",{"class":"space-y-2 pt-2 md:col-span-2"},[],[],[],[["e","span",{"class":"text-xs font-bold text-slate-400 block mb-1"},[],[],[],[["t","ویژگی‌های رفتاری (Attributes)"]]],["e","div",{"class":"grid grid-cols-1 sm:grid-cols-3 gap-3"},[],[],[],[["e","label",{"class":"flex items-center gap-2 bg-[#18181B] p-2.5 rounded border border-[#27272A] hover:bg-[#202024] cursor-pointer transition-colors"},[],[],[],[["e","input",{"type":"checkbox","class":"rounded border-slate-700 bg-[#121214] text-indigo-600 focus:ring-0"},[[0,"checked","playRemovable()"]],[["change","toggleRemovable()"]],[],[]],["e","span",{"class":"text-xs font-medium text-slate-300 select-none"},[],[],[],[["t","قابل حذف (removable)"]]]]],["e","label",{"class":"flex items-center gap-2 bg-[#18181B] p-2.5 rounded border border-[#27272A] hover:bg-[#202024] cursor-pointer transition-colors"},[],[],[],[["e","input",{"type":"checkbox","class":"rounded border-slate-700 bg-[#121214] text-indigo-600 focus:ring-0"},[[0,"checked","playSelected()"]],[["change","toggleSelected()"]],[],[]],["e","span",{"class":"text-xs font-medium text-slate-300 select-none"},[],[],[],[["t","انتخاب شده (selected)"]]]]],["e","label",{"class":"flex items-center gap-2 bg-[#18181B] p-2.5 rounded border border-[#27272A] hover:bg-[#202024] cursor-pointer transition-colors"},[],[],[],[["e","input",{"type":"checkbox","class":"rounded border-slate-700 bg-[#121214] text-indigo-600 focus:ring-0"},[[0,"checked","playDisabled()"]],[["change","toggleDisabled()"]],[],[]],["e","span",{"class":"text-xs font-medium text-slate-300 select-none"},[],[],[],[["t","غیرفعال (disabled)"]]]]]]]]]]]]]]],["e","div",{"class":"bg-[#121214] border border-[#27272A] rounded-xl p-6 mb-8"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-100 mb-4 flex items-center gap-2"},[],[],[],[["e","span",{"class":"material-icons text-indigo-400"},[],[],[],[["t","filter_alt"]]],["t"," نمونه تعاملی: فیلترینگ و انتخاب تگ‌ها "]]],["e","p",{"class":"text-xs text-slate-405 mb-4 leading-relaxed"},[],[],[],[["t","روی تگ‌های زیر کلیک کنید تا انتخاب شوند. همچنین می‌توانید مواردی که علامت ضربدر دارند را حذف کنید."]]],["e","div",{"class":"flex flex-wrap items-center gap-2.5 p-4 rounded-lg bg-[#09090B] border border-[#27272A]/50"},[],[],[],[["for","tag","dynamicTags()","tag.id",[["e","zen-chip",null,[[1,"variant","tag.variant"],[1,"selected","(tag.selected ? \"\" : null)"],[1,"removable","(tag.removable ? \"\" : null)"],[1,"icon","(tag.icon || null)"]],[["click","toggleTag(tag.id)"],["remove","removeTag(tag.id)"]],[],[["b",[" ","tag.name"," "]]]]],[["e","div",{"class":"text-xs text-slate-500 w-full text-center py-2"},[],[],[],[["t","همه برچسب‌ها حذف شدند. "],["e","button",{"class":"text-indigo-400 hover:underline"},[],[["click","resetTags()"]],[],[["t","بازنشانی تگ‌ها"]]]]]]]]]]],["e","div",{"class":"space-y-4 mb-8"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-100 flex items-center gap-2"},[],[],[],[["e","span",{"class":"material-icons text-indigo-400"},[],[],[],[["t","grid_view"]]],["t"," نمونه‌های آماده طرح‌بندی (Use Cases) "]]],["e","div",{"class":"grid grid-cols-1 md:grid-cols-2 gap-6 pt-2"},[],[],[],[["e","div",{"class":"bg-[#121214]/50 border border-[#27272A] rounded-xl p-5 space-y-4"},[],[],[],[["e","h3",{"class":"text-sm font-semibold text-slate-300 border-b border-[#27272A] pb-2"},[],[],[],[["t","لیست اعضای تیم (User Chips)"]]],["e","p",{"class":"text-xs text-slate-450 leading-relaxed mb-4"},[],[],[],[["t","مناسب برای نمایش اعضای پروژه، تخصیص کار یا فیلد گیرندگان در نامه‌ها."]]],["e","div",{"class":"flex items-center gap-2 flex-wrap"},[],[],[],[["e","zen-chip",{"avatar":"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=128&q=80"},[],[],[],[["t","مریم اسدی"]]],["e","zen-chip",{"avatar":"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=128&q=80","removable":""},[],[],[],[["t","رضا علوی"]]],["e","zen-chip",{"avatar":"https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=128&q=80"},[],[],[],[["t","سارا راد"]]]]]]],["e","div",{"class":"bg-[#121214]/50 border border-[#27272A] rounded-xl p-5 space-y-4"},[],[],[],[["e","h3",{"class":"text-sm font-semibold text-slate-300 border-b border-[#27272A] pb-2"},[],[],[],[["t","دسته‌بندی‌های فنی (Tags & Topics)"]]],["e","p",{"class":"text-xs text-slate-450 leading-relaxed mb-4"},[],[],[],[["t","آیکون‌های شخصی‌سازی شده برای نمایش پشته فناوری یا ویژگی‌های مقاله."]]],["e","div",{"class":"flex items-center gap-2 flex-wrap"},[],[],[],[["e","zen-chip",{"variant":"primary","icon":"code"},[],[],[],[["t","Angular"]]],["e","zen-chip",{"variant":"success","icon":"electric_bolt"},[],[],[],[["t","Reactive"]]],["e","zen-chip",{"variant":"warning","icon":"palette"},[],[],[],[["t","Tailwind CSS"]]],["e","zen-chip",{"variant":"info","icon":"cloud"},[],[],[],[["t","Cloud Run"]]]]]]]]]]],["e","div",{"class":"bg-[#121214] border border-[#27272A] rounded-xl p-6 mb-8"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-100 mb-4"},[],[],[],[["t","جدول مرجع مشخصات (API Reference)"]]],["e","div",{"class":"overflow-x-auto","dir":"ltr"},[],[],[],[["e","table",{"class":"w-full text-left font-mono text-xs border-collapse"},[],[],[],[["e","thead",null,[],[],[],[["e","tr",{"class":"border-b border-[#27272A] text-slate-400 text-left"},[],[],[],[["e","th",{"class":"py-3 px-4 font-bold text-right text-slate-100 font-sans"},[],[],[],[["t","Attribute / Event"]]],["e","th",{"class":"py-3 px-4"},[],[],[],[["t","Type"]]],["e","th",{"class":"py-3 px-4"},[],[],[],[["t","Default"]]],["e","th",{"class":"py-3 px-4 font-sans text-right text-slate-100"},[],[],[],[["t","کاربرد در توسعه"]]]]]]],["e","tbody",{"class":"divide-y divide-[#27272A]/50 text-slate-400 text-left"},[],[],[],[["e","tr",null,[],[],[],[["e","td",{"class":"py-3 px-4 font-semibold text-indigo-400 text-right font-mono"},[],[],[],[["t","label"]]],["e","td",{"class":"py-3 px-4 text-emerald-400"},[],[],[],[["t","string"]]],["e","td",{"class":"py-3 px-4"},[],[],[],[["t","''"]]],["e","td",{"class":"py-3 px-4 font-sans text-right"},[],[],[],[["t","عنوان نوشته شده در چیپ؛ در صورت نبودن، نوشته درونی خوانده می‌شود."]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-3 px-4 font-semibold text-indigo-400 text-right font-mono"},[],[],[],[["t","variant"]]],["e","td",{"class":"py-3 px-4 text-slate-300"},[],[],[],[["t","'default' | 'primary' | 'success' | 'warning' | 'destructive' | 'info'"]]],["e","td",{"class":"py-3 px-4"},[],[],[],[["t","'default'"]]],["e","td",{"class":"py-3 px-4 font-sans text-right"},[],[],[],[["t","رنگ تم و استایل اصلی چیپ."]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-3 px-4 font-semibold text-indigo-400 text-right font-mono"},[],[],[],[["t","icon"]]],["e","td",{"class":"py-3 px-4 text-emerald-400"},[],[],[],[["t","string"]]],["e","td",{"class":"py-3 px-4"},[],[],[],[["t","''"]]],["e","td",{"class":"py-3 px-4 font-sans text-right"},[],[],[],[["t","نام آیکون متریال کادربندی برای نمایش جلوی متن."]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-3 px-4 font-semibold text-indigo-400 text-right font-mono"},[],[],[],[["t","avatar"]]],["e","td",{"class":"py-3 px-4 text-emerald-400"},[],[],[],[["t","string"]]],["e","td",{"class":"py-3 px-4"},[],[],[],[["t","''"]]],["e","td",{"class":"py-3 px-4 font-sans text-right"},[],[],[],[["t","آدرس عکس کوچکی که در بدنه چیپ قبل از متن نمایش داده می‌شود."]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-3 px-4 font-semibold text-indigo-400 text-right font-mono"},[],[],[],[["t","removable"]]],["e","td",{"class":"py-3 px-4 text-slate-300"},[],[],[],[["t","boolean (attribute)"]]],["e","td",{"class":"py-3 px-4"},[],[],[],[["t","false"]]],["e","td",{"class":"py-3 px-4 font-sans text-right"},[],[],[],[["t","فعال‌سازی دکمه ضربدر برای لغو یا حذف تگ."]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-3 px-4 font-semibold text-indigo-400 text-right font-mono"},[],[],[],[["t","selected"]]],["e","td",{"class":"py-3 px-4 text-slate-300"},[],[],[],[["t","boolean (attribute)"]]],["e","td",{"class":"py-3 px-4"},[],[],[],[["t","false"]]],["e","td",{"class":"py-3 px-4 font-sans text-right"},[],[],[],[["t","تنظیم تگ روی حالت تایید یا فعال (با تغییر رنگ پس‌زمینه خیره‌کننده)."]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-3 px-4 font-semibold text-indigo-400 text-right font-mono"},[],[],[],[["t","disabled"]]],["e","td",{"class":"py-3 px-4 text-slate-300"},[],[],[],[["t","boolean (attribute)"]]],["e","td",{"class":"py-3 px-4"},[],[],[],[["t","false"]]],["e","td",{"class":"py-3 px-4 font-sans text-right"},[],[],[],[["t","غیرفعال‌سازی کلیکی و تغییر رنگ به طیف فاقد کنتراست."]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-3 px-4 font-semibold text-indigo-400 text-right font-mono"},[],[],[],[["t","(remove)"]]],["e","td",{"class":"py-3 px-4 text-orange-400"},[],[],[],[["t","Event Class"]]],["e","td",{"class":"py-3 px-4"},[],[],[],[["t","-"]]],["e","td",{"class":"py-3 px-4 font-sans text-right"},[],[],[],[["t","رویداد ارسالی هنگام فشرده شدن دکمه ضربدر حذف (removable)."]]]]]]]]]]]]],["e","div",{"class":"space-y-4 shadow-inner"},[],[],[],[["e","h2",{"class":"text-lg font-semibold text-slate-100"},[],[],[],[["t","راهنمای به کارگیری در HTML"]]],["e","zen-code-block",{"language":"html"},[],[],[],[["t","\n<!-- تگ کپسولی بنفش رنگ همراه با آیکون و ضربدر لغو -->\n<zen-chip variant=\"primary\" icon=\"label\" removable (remove)=\"handleRemove($event)\"> رابط کاربری\n</zen-chip> <!-- تگ پروفایل کاربر انتخاب شده -->\n<zen-chip avatar=\"https://picsum.photos/32\" selected> آریا امینی\n</zen-chip> <!-- چیپ غیرقابل ویرایش خاکستری -->\n<zen-chip variant=\"default\" disabled> بایگانی شده\n</zen-chip> "]]]]]]]];
ZenChipDoc.__zenStyles = [];
