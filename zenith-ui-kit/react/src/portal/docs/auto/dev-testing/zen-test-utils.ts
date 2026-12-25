// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/dev-testing/zen-test-utils.ts by react/scripts/generate-docs.mjs — do not edit.
import { signal } from "@portal-docs/runtime";
import { ZenTestUtils } from "@portal-docs/zen-shim";
export class ZenTestUtilsDoc {
    constructor() {
        this.results = signal([]);
        this.testUtilsSnippet = `import { ZenTestUtils } from '@zenith/test';

describe('Zenith Button component tests', () => {
  it('should click correct button and log action', async () => {
    // 1. Render element
    const btn = await ZenTestUtils.render('<button class="active">کلیک کنید</button>');

    // 2. Assertions
    expect(ZenTestUtils.hasClass(btn, 'active')).toBe(true);

    // 3. Simulated Events
    await ZenTestUtils.click(btn);
    expect(ZenTestUtils.hasFiredEvent(btn, 'click')).toBe(true);

    // 4. Cleanup
    ZenTestUtils.cleanup();
  });
});`;
    }
    async runSuite() {
        const list = [];
        // Test 1: Class Check
        try {
            const el = await ZenTestUtils.render('<button class="btn btn-primary bg-indigo-600">زنیت</button>');
            const hasClass = ZenTestUtils.hasClass(el, 'btn-primary');
            list.push({
                title: 'بررسی کلاس استایل دکمه (hasClass)',
                success: hasClass,
                error: hasClass ? undefined : 'کلاس btn-primary روی عنصر یافت نشد'
            });
            ZenTestUtils.cleanup();
        }
        catch (e) {
            list.push({ title: 'بررسی کلاس استایل دکمه (hasClass)', success: false, error: e instanceof Error ? e.message : String(e) });
        }
        // Test 2: Click Simulation
        try {
            const el = await ZenTestUtils.render('<button>ثبت نام جدید</button>');
            await ZenTestUtils.click(el);
            const clicked = ZenTestUtils.hasFiredEvent(el, 'click');
            list.push({
                title: 'شبیه‌ساز و ارزیاب کلید در سیستم (click event verification)',
                success: clicked,
                error: clicked ? undefined : 'رویداد کلیک در شنودگر ثبت نگردید'
            });
            ZenTestUtils.cleanup();
        }
        catch (e) {
            list.push({ title: 'شبیه‌ساز و ارزیاب کلید در سیستم (click event verification)', success: false, error: e instanceof Error ? e.message : String(e) });
        }
        // Test 3: Fill/Inputs Validation
        try {
            const el = await ZenTestUtils.render('<input type="text" value="" id="txt-username" />');
            await ZenTestUtils.fill(el, 'amir_zenith');
            const valCorrect = el.value === 'amir_zenith';
            list.push({
                title: 'ارزیابی خودکار پرکردن فیلد ورودی متن (fill input assertion)',
                success: valCorrect,
                error: valCorrect ? undefined : 'مقدار ورودی مچ نشده است'
            });
            ZenTestUtils.cleanup();
        }
        catch (e) {
            list.push({ title: 'ارزیابی خودکار پرکردن فیلد ورودی متن (fill input assertion)', success: false, error: e instanceof Error ? e.message : String(e) });
        }
        // Test 4: Accessibility Failure Test Case (Critical issue missing alt)
        try {
            const el = await ZenTestUtils.render('<img src="avatar.jpg" />'); // Fail on alt
            const accessible = await ZenTestUtils.toBeAccessible(el);
            list.push({
                title: 'ارزیاب دسترسی‌پذیری - تصویر بدون alt (a11y validation fail check)',
                success: !accessible, // It's expected to be not accessible! So success=true if is NOT accessible.
                error: accessible ? 'تصویر فاقد صفت alt تایید شد درحالی که خطا دارد!' : undefined
            });
            ZenTestUtils.cleanup();
        }
        catch (e) {
            list.push({ title: 'ارزیاب دسترسی‌پذیری - تصویر بدون alt', success: false, error: e instanceof Error ? e.message : String(e) });
        }
        this.results.set(list);
    }
}
export default ZenTestUtilsDoc;

ZenTestUtilsDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2 font-sans font-medium"},[],[],[],[["t","ابزارهای تست (ZenTestUtils)"]]],["e","p",{"class":"text-slate-400 font-sans"},[],[],[],[["t","تسهیل نوشتن واحدهای آزمون و سناریوهای تستی برای اعتبارسنجی DOM، دسترسی‌پذیری عالی (A11y) و وضعیت سیگنال‌ها."]]]]],["e","div",{"class":"grid grid-cols-1 lg:grid-cols-2 gap-6 font-sans"},[],[],[],[["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 space-y-6"},[],[],[],[["e","div",{"class":"flex items-center justify-between border-b border-slate-200/10 dark:border-[#27272A]/40 pb-3"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-emerald-400 flex items-center gap-1.5"},[],[],[],[["e","span",{"class":"material-icons text-sm"},[],[],[],[["t","flaky"]]],["t"," آزمون‌گر زنده مرورگر (In-Browser Test Runner) "]]],["e","button",{"class":"px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition-all active:scale-95 flex items-center gap-1"},[],[["click","runSuite()"]],[],[["e","span",{"class":"material-icons text-xs"},[],[],[],[["t","play_arrow"]]],["t"," اجرای سناریوهای تست "]]]]],["e","p",{"class":"text-xs text-slate-400 leading-relaxed"},[],[],[],[["t"," کلیک روی دکمه فوق، کدهایی را به کمک متد "],["e","code",{"class":"text-pink-400 font-mono text-[11px]"},[],[],[],[["t","ZenTestUtils.render()"]]],["t"," رندر کرده و ادعاهای تستی را ارزیابی می‌کند: "]]],["e","div",{"class":"space-y-3"},[],[],[],[["if",[["(results().length === 0)",null,[["e","div",{"class":"text-center py-8 border border-dashed border-slate-800 rounded-xl text-slate-500 text-xs"},[],[],[],[["t"," جهت ممیزی و ارزیابی ادعاهای تست، دکمه بالا را کلیک کنید. "]]]]],[null,null,[["for","res","results()","res.title",[["e","div",{"class":"flex items-start gap-2.5 p-3.5 border rounded-xl text-xs transition-opacity duration-300"},[[4,"class","(res.success ? \"bg-emerald-950/20 border-emerald-500/20 text-emerald-300\" : \"bg-rose-950/20 border-rose-500/20 text-rose-300\")"]],[],[],[["e","span",{"class":"material-icons mt-0.5"},[[4,"class","(res.success ? \"text-emerald-400\" : \"text-rose-400\")"]],[],[],[["b",[" ","(res.success ? \"check_circle\" : \"cancel\")"," "]]]],["e","div",{"class":"space-y-1 flex-1"},[],[],[],[["e","p",{"class":"font-bold text-slate-200"},[],[],[],[["b",["","res.title",""]]]],["e","p",{"class":"text-[11px] text-slate-400"},[],[],[],[["b",["نتیجه ادعا: ","(res.success ? \"عبور موفقیت‌آمیز (PASSED)\" : \"شکست ادعا (FAILED)\")",""]]]],["if",[["res.error",null,[["e","pre",{"class":"bg-black/40 p-2 rounded text-[10px] text-rose-400 font-mono text-left overflow-x-auto mt-1","dir":"ltr"},[],[],[],[["b",["","res.error",""]]]]]]]]]]]]],null]]]]]]]]],["e","div",{"class":"space-y-6"},[],[],[],[["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-slate-200 mb-4 flex items-center gap-1.5 border-b border-slate-200/10 dark:border-[#27272A]/40 pb-3"},[],[],[],[["e","span",{"class":"material-icons text-sm text-indigo-400"},[],[],[],[["t","code"]]],["t"," مثال استفاده از ابزار تست Zenith "]]],["e","p",{"class":"text-xs text-slate-400 leading-relaxed mb-4"},[],[],[],[["t"," نمونه‌ای از نوشتن آزمون‌های واحد سبک برای دکمه‌ها و فرم‌ها بدون نیاز به راه‌اندازی‌های سنگین: "]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","testUtilsSnippet"]],[],[],[]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-sm font-bold text-slate-200 mb-4 flex items-center gap-1.5 border-b border-slate-200/10 dark:border-[#27272A]/40 pb-3"},[],[],[],[["e","span",{"class":"material-icons text-sm text-indigo-400"},[],[],[],[["t","verified"]]],["t"," لیست کامل متدهای ادعا (Assertions) "]]],["e","ul",{"class":"text-xs text-slate-400 space-y-2 leading-relaxed"},[],[],[],[["e","li",null,[],[],[],[["e","code",{"class":"text-pink-400 font-mono"},[],[],[],[["t","ZenTestUtils.render(html)"]]],["t",": رندرگیری ایمن در سند مجاز مجازی."]]],["e","li",null,[],[],[],[["e","code",{"class":"text-pink-400 font-mono"},[],[],[],[["t","ZenTestUtils.click(element)"]]],["t",": شبیه‌سازی کلیک واقعی با پشتیبانی کامل از Event propagation."]]],["e","li",null,[],[],[],[["e","code",{"class":"text-pink-400 font-mono"},[],[],[],[["t","ZenTestUtils.fill(element, val)"]]],["t",": تکمیل فیلدهای ورودی و تحریک رویدادهای input/change."]]],["e","li",null,[],[],[],[["e","code",{"class":"text-pink-400 font-mono"},[],[],[],[["t","ZenTestUtils.toBeAccessible(element)"]]],["t",": ادعای تضمین عدم وجود ارورهای دسترسی کدهای کاربر."]]],["e","li",null,[],[],[],[["e","code",{"class":"text-pink-400 font-mono"},[],[],[],[["t","ZenTestUtils.hasFiredEvent(el, name)"]]],["t",": رصد دریافت پیام یا ثبت رویداد مشخص."]]]]]]]]]]]]]];
ZenTestUtilsDoc.__zenStyles = [];
