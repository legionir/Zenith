import { useMemo, useState } from 'react';
import { ZenButton, ZenCard, ZenStatCard } from '../components';
import { ZEN_TAGS } from '../tags';
import { CATALOG, type CatalogEntry } from './catalog';
import { ClinicDeskDemo } from '../demos/clinic-desk/ClinicDeskDemo';

type View = 'home' | 'catalog' | 'clinic';

function CatalogCard({ entry }: { entry: CatalogEntry }) {
  const Component = entry.Component;
  return (
    <ZenCard title={entry.tag} className="flex flex-col gap-3">
      <div className="flex min-h-16 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950/60 p-3">
        {Component ? (
          <Component {...entry.props}>{entry.children}</Component>
        ) : (
          <span className="demo-muted text-xs">بدون مثال زنده</span>
        )}
      </div>
      <pre className="portal-code">{entry.code}</pre>
      <span className="text-[11px] text-zinc-500">{entry.category}</span>
    </ZenCard>
  );
}

export function PortalApp() {
  const [view, setView] = useState<View>('home');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  const categories = useMemo(
    () => ['all', ...new Set(CATALOG.map((e) => e.category))],
    [],
  );
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATALOG.filter((e) => {
      if (category !== 'all' && e.category !== category) return false;
      if (!q) return true;
      return e.tag.includes(q) || e.category.toLowerCase().includes(q);
    });
  }, [query, category]);

  const navBtn = (target: View, label: string) => (
    <button
      type="button"
      className="portal-nav-btn"
      aria-current={view === target ? 'page' : undefined}
      onClick={() => setView(target)}
    >
      {label}
    </button>
  );

  return (
    <div>
      <header className="demo-shell" style={{ paddingBottom: 0 }}>
        <div className="demo-header">
          <div>
            <h1 className="demo-title">Zenith UI Kit — پورتال React</h1>
            <p className="demo-subtitle">
              همان هستهٔ مشترک{' '}
              <span dir="ltr">@zenith/ui-elements</span> با wrapperهای تایپ‌دار React (
              {ZEN_TAGS.length} تگ <span dir="ltr">zen-*</span>). پورتال Angular در{' '}
              <span dir="ltr">angular/src/app</span> جدا نگه داشته شده است.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {navBtn('home', 'خانه')}
            {navBtn('catalog', 'کاتالوگ کامپوننت‌ها')}
            {navBtn('clinic', 'دمو: سامانهٔ کلینیک')}
          </div>
        </div>
      </header>

      {view === 'clinic' ? (
        <ClinicDeskDemo />
      ) : view === 'catalog' ? (
        <main className="demo-shell">
          <div className="demo-card demo-toolbar">
            <input
              className="demo-field demo-field--inline"
              placeholder="جستجو: zen-button …"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="جستجوی کامپوننت"
            />
            <div className="demo-chip-group" role="group" aria-label="دسته‌بندی">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  className="demo-chip-btn"
                  aria-pressed={category === c}
                  onClick={() => setCategory(c)}
                >
                  {c === 'all' ? 'همه' : c}
                </button>
              ))}
            </div>
          </div>
          <p className="demo-muted mb-3 text-xs">
            {filtered.length.toLocaleString('fa-IR')} نمونهٔ زنده از {CATALOG.length} نمونه — هر ۱۰۲
            تگ زیر با wrapper React در دسترس است.
          </p>
          <div className="portal-grid">
            {filtered.map((entry, i) => (
              <CatalogCard key={`${entry.tag}-${i}`} entry={entry} />
            ))}
          </div>
          {filtered.length === 0 ? <p className="demo-empty">موردی پیدا نشد.</p> : null}
        </main>
      ) : (
        <main className="demo-shell">
          <div className="demo-stats" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))' }}>
            <ZenStatCard label="تگ‌های zen-*" value={String(ZEN_TAGS.length)} trendLabel="wrapper تایپ‌دار React برای همه" />
            <ZenStatCard label="نمونهٔ زنده در کاتالوگ" value={String(CATALOG.length)} trendLabel="props + children واقعی" />
            <ZenStatCard label="دموی پورت‌شده" value="۱" trendLabel="clinic-desk با @zenith/mock" />
          </div>
          <div className="portal-grid">
            <ZenCard title="شروع سریع">
              <p className="mb-3 text-sm leading-7 text-zinc-300">
                دور اپ‌تان <span dir="ltr">{'<ZenithProvider>'}</span> بگذارید؛{' '}
                <span dir="ltr">{'<ZenButton>'}</span> و بقیهٔ wrapperها آماده‌اند. events با{' '}
                <span dir="ltr">onZenChange</span> و propsهای پیچیده (مثل{' '}
                <span dir="ltr">columns</span>) به‌صورت property ست می‌شوند.
              </p>
              <ZenButton variant="primary" onClick={() => setView('catalog')}>
                دیدن کاتالوگ
              </ZenButton>{' '}
              <ZenButton variant="ghost" onClick={() => setView('clinic')}>
                اجرای دمو
              </ZenButton>
            </ZenCard>
            <ZenCard title="همهٔ تگ‌ها">
              <p className="demo-mono" style={{ whiteSpace: 'normal', lineHeight: 1.9 }}>
                {ZEN_TAGS.join(' · ')}
              </p>
            </ZenCard>
          </div>
        </main>
      )}
    </div>
  );
}
