import { useEffect, useRef, useState } from 'react';
import { DOC_REGISTRY } from './docs/registry';
import { mountDoc, type MountedDoc } from './docs/runtime';
// Registers the light-DOM helper elements used by the ported docs
// (zen-code-block, zen-doc-api-table, zen-doc-notes).
import './docs/helpers';
import { DOC_META } from './doc-meta';
import { PORTAL_NAV } from './nav';

export interface PortalDocPageProps {
  readonly path: string;
  readonly onNavigate?: (path: string) => void;
}

type LoadState =
  | { readonly status: 'loading' }
  | { readonly status: 'ready' }
  | { readonly status: 'missing' }
  | { readonly status: 'error'; readonly message: string };

/**
 * Renders the React port of an Angular documentation page.
 *
 * Every Angular doc component (template + class + styles) was generated into
 * `./docs/auto/**` and is registered in `./docs/registry.ts`. The template is
 * mounted into a host element by the shared runtime (`mountDoc`) and torn down
 * when the route changes.
 */
export function PortalDocPage({ path, onNavigate }: PortalDocPageProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<LoadState>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;
    let mounted: MountedDoc | null = null;
    const host = hostRef.current;
    const loader = DOC_REGISTRY[path];

    if (host) host.innerHTML = '';

    if (!loader) {
      setState({ status: 'missing' });
      return () => {
        cancelled = true;
      };
    }

    setState({ status: 'loading' });

    loader()
      .then((Cls) => {
        if (cancelled) return;
        const target = hostRef.current;
        if (!target) return;
        target.innerHTML = '';
        try {
          mounted = mountDoc(Cls, target);
          setState({ status: 'ready' });
        } catch (err) {
          console.error(`[zen-doc] failed to mount ${path}:`, err);
          setState({
            status: 'error',
            message: err instanceof Error ? err.message : String(err),
          });
        }
      })
      .catch((err) => {
        if (cancelled) return;
        console.error(`[zen-doc] failed to load ${path}:`, err);
        setState({
          status: 'error',
          message: err instanceof Error ? err.message : String(err),
        });
      });

    return () => {
      cancelled = true;
      if (mounted) {
        try {
          mounted.destroy();
        } catch (err) {
          console.error(`[zen-doc] failed to destroy ${path}:`, err);
        }
        mounted = null;
      }
      if (hostRef.current) hostRef.current.innerHTML = '';
    };
  }, [path]);

  const meta = DOC_META[path];
  const section = PORTAL_NAV.find((s) => s.links.some((l) => l.path === path));
  const label = section?.links.find((l) => l.path === path)?.label ?? path;
  const title = meta?.title ?? label;

  return (
    <>
      <div ref={hostRef} className="zen-doc-host" data-doc-path={path} />
      {state.status === 'loading' ? (
        <div className="zen-doc-status" dir="rtl">
          در حال بارگذاری مستندات…
        </div>
      ) : null}
      {state.status === 'missing' ? (
        <div className="zen-doc-status zen-doc-status--error space-y-3" dir="rtl">
          <p className="font-semibold">صفحهٔ مستندات پیدا نشد: {title}</p>
          <p className="text-xs opacity-80" dir="ltr">
            {path}
          </p>
          {onNavigate ? (
            <button
              type="button"
              className="portal-doc-btn portal-doc-btn--primary"
              onClick={() => onNavigate('demos/basic')}
            >
              رفتن به دموی پایه‌ای
            </button>
          ) : null}
        </div>
      ) : null}
      {state.status === 'error' ? (
        <div className="zen-doc-status zen-doc-status--error space-y-3" dir="rtl">
          <p className="font-semibold">بارگذاری مستندات «{title}» ناموفق بود.</p>
          <pre className="text-xs whitespace-pre-wrap" dir="ltr">
            {state.message}
          </pre>
        </div>
      ) : null}
    </>
  );
}
