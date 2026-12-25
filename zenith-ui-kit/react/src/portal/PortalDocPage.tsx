import { ZenCard } from '../components';
import { DOC_META } from './doc-meta';
import { PORTAL_NAV } from './nav';

export interface PortalDocPageProps {
  readonly path: string;
  readonly onNavigate: (path: string) => void;
}

/**
 * Doc page mirroring the Angular page structure: titled header + a card saying
 * this page is not ported yet, with a link to the Angular source of truth.
 * The React kit itself (wrapper/component) is fully available — only the
 * long-form documentation page is pending.
 */
export function PortalDocPage({ path, onNavigate }: PortalDocPageProps) {
  const meta = DOC_META[path];
  const section = PORTAL_NAV.find((s) => s.links.some((l) => l.path === path));
  const label = section?.links.find((l) => l.path === path)?.label ?? path;
  const title = meta?.title ?? label;
  const description = meta?.description ?? '';
  const segment = path.split('/').pop() ?? path;

  return (
    <div className="space-y-6 text-right" dir="rtl">
      <div className="border-b border-slate-200 dark:border-[#27272A] pb-4 mb-6">
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-2">{title}</h1>
        {description ? (
          <p className="text-slate-600 dark:text-slate-400">{description}</p>
        ) : null}
      </div>

      <ZenCard title="وضعیت پورت مستندات">
        <div className="space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
          <p>
            صفحهٔ مستندات این بخش هنوز به React پورت نشده است؛ نسخهٔ مرجع آن در پورتال Angular
            موجود است. خودِ کامپوننت/سرویس در کیت React آماده است و از{' '}
            <span dir="ltr">@zenith/ui-react</span> قابل استفاده است.
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400" dir="ltr">
            angular/src/app/components/{path}.ts
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="portal-doc-btn portal-doc-btn--primary"
            >
              دیدن نمونهٔ زندهٔ {segment}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('')}
              className="portal-doc-btn"
            >
              بازگشت به خانه
            </button>
          </div>
        </div>
      </ZenCard>
    </div>
  );
}
