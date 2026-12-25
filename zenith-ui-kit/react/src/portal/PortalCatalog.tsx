import { useMemo, useState } from 'react';
import { ZenCard } from '../components';
import { CATALOG, type CatalogEntry } from './catalog';

function CatalogCard({ entry }: { entry: CatalogEntry }) {
  const Component = entry.Component;
  return (
    <ZenCard title={entry.tag} className="portal-eq-cell">
      <div className="flex flex-col gap-3 h-full">
        <div className="flex min-h-16 items-center justify-center rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950/60 p-3">
          {Component ? (
            <Component {...entry.props}>{entry.children}</Component>
          ) : (
            <span className="demo-muted text-xs">بدون مثال زنده</span>
          )}
        </div>
        <pre className="portal-code mt-auto">{entry.code}</pre>
        <span className="text-[11px] text-slate-500 dark:text-zinc-500">{entry.category}</span>
      </div>
    </ZenCard>
  );
}

/** Catalog page: same search/filter behavior, in the Angular-style page column. */
export function PortalCatalog() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  const categories = useMemo(() => ['all', ...new Set(CATALOG.map((e) => e.category))], []);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATALOG.filter((e) => {
      if (category !== 'all' && e.category !== category) return false;
      if (!q) return true;
      return e.tag.includes(q) || e.category.toLowerCase().includes(q);
    });
  }, [query, category]);

  return (
    <div className="space-y-6 text-right" dir="rtl">
      <div className="border-b border-slate-200 dark:border-[#27272A] pb-4 mb-6">
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2">
          کاتالوگ کامپوننت‌ها
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          <span className="demo-num">{filtered.length.toLocaleString('fa-IR')}</span> نمونهٔ زنده از{' '}
          <span className="demo-num">{CATALOG.length}</span> نمونه — هر ۱۰۲ تگ زیر با wrapper React
          در دسترس است.
        </p>
      </div>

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

      <div className="portal-eq-grid portal-eq-grid--catalog">
        {filtered.map((entry, i) => (
          <CatalogCard key={`${entry.tag}-${i}`} entry={entry} />
        ))}
      </div>
      {filtered.length === 0 ? <p className="demo-empty">موردی پیدا نشد.</p> : null}
    </div>
  );
}
