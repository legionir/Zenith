import { ZenButton, ZenCard, ZenStatCard } from '../components';
import { ZEN_TAGS } from '../tags';
import { CATALOG } from './catalog';

export interface PortalHomeProps {
  readonly onNavigate: (path: string) => void;
}

/** Home page mirroring the Angular portal landing content (max-w-4xl column). */
export function PortalHome({ onNavigate }: PortalHomeProps) {
  return (
    <div className="space-y-6 text-right" dir="rtl">
      <div className="border-b border-slate-200 dark:border-[#27272A] pb-4 mb-6">
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2">
          کیت رابط کاربری زنیث — React
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          همان هستهٔ مشترک <span dir="ltr">@zenith/ui-elements</span> با wrapperهای تایپ‌دار React (
          {ZEN_TAGS.length} تگ <span dir="ltr">zen-*</span>). ساختار پورتال دقیقاً مثل نسخهٔ Angular
          است: منوی کناری راست، هدر بالا و صفحات مستندات.
        </p>
      </div>

      {/* Equal-height stat cards: h-full on the host so every card fills its grid cell. */}
      <div className="portal-eq-grid portal-eq-grid--stats">
        <ZenStatCard
          className="portal-eq-cell"
          label="تگ‌های zen-*"
          value={String(ZEN_TAGS.length)}
          trendLabel="wrapper تایپ‌دار React برای همه"
        />
        <ZenStatCard
          className="portal-eq-cell"
          label="نمونهٔ زنده در کاتالوگ"
          value={String(CATALOG.length)}
          trendLabel="props + children واقعی"
        />
        <ZenStatCard
          className="portal-eq-cell"
          label="دموی پورت‌شده"
          value="۱"
          trendLabel="clinic-desk با @zenith/mock"
        />
      </div>

      <div className="portal-eq-grid portal-eq-grid--cards">
        <ZenCard title="شروع سریع" className="portal-eq-cell">
          <p className="mb-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
            دور اپ‌تان <span dir="ltr">{'<ZenithProvider>'}</span> بگذارید؛{' '}
            <span dir="ltr">{'<ZenButton>'}</span> و بقیهٔ wrapperها آماده‌اند. رویدادها با{' '}
            <span dir="ltr">onZenChange</span> و propsهای پیچیده (مثل{' '}
            <span dir="ltr">columns</span>) به‌صورت property ست می‌شوند.
          </p>
          <div className="flex flex-wrap gap-2">
            <ZenButton variant="primary" onClick={() => onNavigate('catalog')}>
              دیدن کاتالوگ
            </ZenButton>
            <ZenButton variant="ghost" onClick={() => onNavigate('clinic')}>
              اجرای دمو
            </ZenButton>
          </div>
        </ZenCard>

        <ZenCard title="همهٔ تگ‌ها" className="portal-eq-cell">
          <p dir="ltr" className="portal-tag-list">
            {ZEN_TAGS.join(' · ')}
          </p>
        </ZenCard>
      </div>
    </div>
  );
}
