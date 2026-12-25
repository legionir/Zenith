// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/media/zen-map-view.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenMapViewDoc {
    constructor() {
        this.htmlExample = `
<zen-map-view
  id="store-map"
  lat="35.6892"
  lng="51.3890"
  zoom="14"
  provider="cartodb-light"
  height="400px"
  rtl>
</zen-map-view>
`;
        this.tsExample = `
interface ZenMapElement extends HTMLElement {
  addMarker(options: { lat: number; lng: number; title?: string; icon?: string; popup?: string }): void;
}

const map = document.getElementById('store-map') as ZenMapElement | null;

// افزودن نشانگر پس از لود
if (map) {
  setTimeout(() => {
    map.addMarker({
      lat: 35.6892,
      lng: 51.3890,
      title: 'فروشگاه مرکزی',
      icon: 'store',
      popup: '<strong>فروشگاه مرکزی</strong><br>خیابان ولیعصر'
    });
  }, 1000);

  // کنترل رویداد کلیک
  map.addEventListener('zen-map-click', (e: Event) => {
    const detail = (e as CustomEvent<{ lat: number; lng: number }>).detail;
    console.log('مختصات کلیک کاربر:', detail.lat, detail.lng);
  });
}
`;
    }
    ngAfterViewInit() {
        if (typeof document === 'undefined')
            return;
        const map = document.getElementById('store-map-demo');
        if (map && typeof map.addMarker === 'function') {
            setTimeout(() => {
                map.addMarker({
                    lat: 35.6892,
                    lng: 51.3890,
                    title: 'فروشگاه مرکزی زنیت',
                    icon: 'home',
                    popup: '<div class="text-right text-indigo-600 font-bold mb-1">دفتر مرکزی</div><div class="text-xs text-slate-600">خیابان ولیعصر</div>'
                });
            }, 1500);
        }
    }
}

ZenMapViewDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2"},[],[],[],[["t","نمایشگر نقشه (Map View)"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","یک کامپوننت سبک، قدرتمند و زیبا برای نمایش توکار نقشه‌های تعاملی با استفاده از برگه‌های Leaflet. کاملاً مستقل و تنظیم شده برای زبان فارسی و پشتیبانی از نشانگرهای سازمانی."]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-200 mb-2 text-right"},[],[],[],[["t","نقشه تعاملی با پوسته پیش‌فرض و نشانگر"]]],["e","div",{"class":"w-full h-[400px] mt-6"},[],[],[],[["e","zen-map-view",{"id":"store-map-demo","lat":"35.6892","lng":"51.3890","zoom":"14","provider":"openstreetmap","height":"100%","rtl":""},[],[],[],[]]]],["e","p",{"class":"text-[11px] text-slate-500 text-center leading-relaxed mt-3"},[],[],[],[["t","روی نقشه کلیک کنید و جا به جا شوید."]]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-8 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","پیاده‌سازی نقشه و مختصات اولیه (HTML)"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-6 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","افزودن نشانگرها با جاوا اسکریپت (TS/JS)"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsExample"]],[],[],[]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 mt-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-250 mb-3 text-right"},[],[],[],[["t","ویژگی‌ها و صفت‌ها (Attributes)"]]],["e","div",{"class":"overflow-x-auto text-sm","dir":"rtl"},[],[],[],[["e","table",{"class":"w-full text-right border-collapse"},[],[],[],[["e","thead",null,[],[],[],[["e","tr",{"class":"border-b border-slate-200 dark:border-[#27272A] text-slate-400 text-xs"},[],[],[],[["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","صفت"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","توضیحات"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","مقدار پیش‌فرض"]]]]]]],["e","tbody",{"class":"divide-y divide-slate-200 dark:divide-[#27272A] text-slate-300"},[],[],[],[["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","lat"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","عرض جغرافیایی (Latitude) نقطه مرکزی پیش‌فرض."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","\"35.6892\""]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","lng"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","طول جغرافیایی (Longitude) نقطه مرکزی پیش‌فرض."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","\"51.3890\""]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","zoom"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","سطح بزرگ‌نمایی آغازین نقشه مقداری بین 1 تا 19."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","\"14\""]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","provider"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","ارائه‌دهنده تایل‌های نقشه: \"openstreetmap\" | \"cartodb-light\" | ..."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","\"openstreetmap\""]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","rtl"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","قرار دادن کنترل‌های زوم و ناوبری در سمت چپ برای محیط‌های راست‌چین."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","نبود اثر"]]]]]]]]]]]]]]]];
ZenMapViewDoc.__zenStyles = [];
