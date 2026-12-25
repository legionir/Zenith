// @ts-nocheck
// AUTO-GENERATED from angular/src/app/components/media/zen-image-gallery.ts by react/scripts/generate-docs.mjs — do not edit.
export class ZenImageGalleryDoc {
    constructor() {
        this.htmlExample = `
<!-- تعریف گالری با قابلیت‌های کامل لایت‌باکس و دانلود -->
<zen-image-gallery
  id="product-gallery"
  columns="3"
  lightbox
  zoom
  download>
</zen-image-gallery>
`;
        this.tsExample = `
import { AfterViewInit, Component } from '@angular/core';

interface ZenImageGalleryElement extends HTMLElement {
  images: Array<{ src: string; thumbnail?: string; alt?: string }>;
}

@Component({ selector: 'app-gallery-demo', standalone: true, template: '<zen-image-gallery id="product-gallery"></zen-image-gallery>' })
export class MyComponent implements AfterViewInit {
  ngAfterViewInit(): void {
    if (typeof document === 'undefined') return;
    const gallery = document.getElementById('product-gallery') as ZenImageGalleryElement | null;
    if (gallery) {
      gallery.images = [
        { src: 'https://picsum.photos/id/10/800/600', thumbnail: 'https://picsum.photos/id/10/300/300', alt: 'نمای جنگل پاییزی' },
        { src: 'https://picsum.photos/id/20/800/600', thumbnail: 'https://picsum.photos/id/20/300/300', alt: 'غروب کوهستان سرسبز' },
        { src: 'https://picsum.photos/id/30/800/600', thumbnail: 'https://picsum.photos/id/30/300/300', alt: 'کار پشت لپ‌تاپ' }
      ];
    }
  }
}
`;
    }
    ngAfterViewInit() {
        if (typeof document === 'undefined')
            return;
        setTimeout(() => {
            if (typeof document === 'undefined')
                return;
            const gallery = document.getElementById('demo-product-gallery');
            if (gallery) {
                gallery.images = [
                    { src: 'https://picsum.photos/seed/gallery1/1200/900', thumbnail: 'https://picsum.photos/seed/gallery1/400/400', alt: 'طلوع خورشید مابین دره‌ها' },
                    { src: 'https://picsum.photos/seed/gallery2/1200/900', thumbnail: 'https://picsum.photos/seed/gallery2/400/400', alt: 'سازه‌های معماری ارگانیک قرن ۲۱' },
                    { src: 'https://picsum.photos/seed/gallery3/1200/900', thumbnail: 'https://picsum.photos/seed/gallery3/400/400', alt: 'قهوه داغ همراه با موکاپ ایده پردازی' },
                    { src: 'https://picsum.photos/seed/gallery4/1200/900', thumbnail: 'https://picsum.photos/seed/gallery4/400/400', alt: 'برگ‌های کوچک مرطوب پاییزی' },
                    { src: 'https://picsum.photos/seed/gallery5/1200/900', thumbnail: 'https://picsum.photos/seed/gallery5/400/400', alt: 'نورهای رنگی نئون شهری در شب' },
                    { src: 'https://picsum.photos/seed/gallery6/1200/900', thumbnail: 'https://picsum.photos/seed/gallery6/400/400', alt: 'امواج خروشان و کف آلود اقیانوس آرام' }
                ];
            }
        }, 100);
    }
}

ZenImageGalleryDoc.__zenTemplate = [["e","div",{"class":"space-y-6 text-right","dir":"rtl"},[],[],[],[["e","div",{"class":"border-b border-[#27272A] pb-4 mb-8"},[],[],[],[["e","h1",{"class":"text-2xl font-semibold text-slate-100 mb-2"},[],[],[],[["t","گالری تصاویر (Image Gallery)"]]],["e","p",{"class":"text-slate-400"},[],[],[],[["t","یک آلبوم و گالری تصاویر مدرن و تعاملی با کنترل تعداد ستون‌های پاسخ‌گو در نمایشگرها، پشتیبانی از لایت‌باکس تمام صفحه، زوم لمسی/موس، ناوبری کیبورد و دانلود عکس."]]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-200 mb-2 text-right"},[],[],[],[["t","پیش‌نمایش تعاملی گالری زنیث"]]],["e","p",{"class":"text-xs text-slate-500 mb-6 text-right"},[],[],[],[["t","روی هریک از عکس‌ها کلیک کنید تا لایت باکس باز شده و امکان پیمایش، زوم و دانلود را امتحان نمایید."]]],["e","zen-image-gallery",{"id":"demo-product-gallery","columns":"3","lightbox":"","zoom":"","download":""},[],[],[],[]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-8 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","کد نمونه اعلامی (HTML)"]]],["e","zen-code-block",{"language":"html"},[[0,"code","htmlExample"]],[],[],[]]]],["e","div",{"class":"prose prose-invert prose-slate max-w-none mt-8 text-left"},[],[],[],[["e","h3",{"class":"text-lg font-semibold text-slate-200 text-right mb-2 font-sans"},[],[],[],[["t","کد نمونه برنامه‌نویسی (TypeScript)"]]],["e","zen-code-block",{"language":"typescript"},[[0,"code","tsExample"]],[],[],[]]]],["e","div",{"class":"bg-slate-50/50 dark:bg-[#18181b]/30 border border-slate-200/50 dark:border-[#27272A]/70 rounded-2xl p-6 mt-6"},[],[],[],[["e","h3",{"class":"text-base font-semibold text-slate-250 mb-3 text-right"},[],[],[],[["t","ویژگی‌ها و صفت‌ها (Attributes)"]]],["e","div",{"class":"overflow-x-auto text-sm","dir":"rtl"},[],[],[],[["e","table",{"class":"w-full text-right border-collapse"},[],[],[],[["e","thead",null,[],[],[],[["e","tr",{"class":"border-b border-slate-200 dark:border-[#27272A] text-slate-400 text-xs"},[],[],[],[["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","صفت"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","توضیحات"]]],["e","th",{"class":"pb-2 font-semibold"},[],[],[],[["t","مقدار پیش‌فرض"]]]]]]],["e","tbody",{"class":"divide-y divide-slate-200 dark:divide-[#27272A] text-slate-300"},[],[],[],[["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","columns"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","تعداد ستون‌های گالری در عریض‌ترین حالت (۱ تا ۴ ستون را به صورت پاسخگو سازماندهی می‌کند)."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","3"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","lightbox"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","فعال کردن مدال لایت باکس تمام‌صفحه تیره به همراه انیمیشن ورود و زوم مایل هنگام کلیک بر روی عکس‌ها."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","نبود اثر"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","zoom"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","در صورت تنظیم، کلیک مجدد روی عکس باز شده در لایت باکس، افکت زوم بزرگنمایی ۱۵۰٪ را روشن می‌کند."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","نبود اثر"]]]]],["e","tr",null,[],[],[],[["e","td",{"class":"py-2.5 font-mono text-xs text-indigo-400"},[],[],[],[["t","download"]]],["e","td",{"class":"py-2.5"},[],[],[],[["t","اضافه کردن دکمه و کلید دریافت فایل مستقیم تصویر در لایت باکس و هاور کارت‌ها."]]],["e","td",{"class":"py-2.5 text-xs"},[],[],[],[["t","نبود اثر"]]]]]]]]]]]]]]]];
ZenImageGalleryDoc.__zenStyles = [];
