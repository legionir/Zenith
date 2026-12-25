import { useEffect, useState } from 'react';
import { ZenApp } from '../components';
import { useZenTheme } from '../hooks';
import { ClinicDeskDemo } from '../demos/clinic-desk/ClinicDeskDemo';
import { PortalSidebar } from './PortalSidebar';
import { PortalHome } from './PortalHome';
import { PortalCatalog } from './PortalCatalog';
import { PortalDocPage } from './PortalDocPage';

const UI_KIT_VERSION = '0.1.0';

function readSavedTheme(): 'light' | 'dark' {
  try {
    const raw = localStorage.getItem('zen-theme');
    if (raw === 'light' || raw === 'dark') return raw;
  } catch {
    // Storage unavailable in sandboxed iframe
  }
  return 'dark';
}

function routeFromHash(): string {
  if (typeof window === 'undefined') return '';
  const h = window.location.hash.replace(/^#\/?/, '');
  return h;
}

/**
 * Portal shell mirroring angular/src/app/app.html exactly:
 * <zen-app> + flex row, right sidebar (320px, collapsible, mobile backdrop),
 * top header with menu/theme toggle, max-w-4xl scrollable content column.
 */
export function PortalApp() {
  const [currentPath, setCurrentPath] = useState<string>(() => routeFromHash());
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(
    () => typeof window !== 'undefined' && window.innerWidth >= 1024,
  );
  const { theme, toggleTheme } = useZenTheme();

  useEffect(() => {
    const onHash = () => setCurrentPath(routeFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    // Restore saved theme like the Angular app (Zen.setTheme via hook setTheme).
    const saved = readSavedTheme();
    if (saved !== theme) toggleTheme();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const navigate = (path: string) => {
    setCurrentPath(path);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) setIsSidebarOpen(false);
    if (typeof window !== 'undefined') {
      const next = path ? `#${path}` : '#';
      if (window.location.hash !== next) {
        // replaceState avoids a hashchange back into setCurrentPath with stale value
        window.history.replaceState(null, '', next);
      }
    }
    document
      .querySelector('.portal-content-scroll')
      ?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isDark = theme !== 'light';

  return (
    <ZenApp theme={isDark ? 'dark' : 'light'} rtl="true">
      <div className="flex h-screen overflow-hidden text-slate-500 dark:text-slate-400 relative" dir="rtl">
        {isSidebarOpen ? (
          <button
            type="button"
            aria-label="بستن منوی کناری"
            className="fixed inset-0 bg-slate-900/40 dark:bg-black/60 z-40 backdrop-blur-sm lg:hidden transition-opacity"
            onClick={() => setIsSidebarOpen(false)}
          />
        ) : null}

        <aside
          className={`bg-slate-50 dark:bg-[#121214] flex flex-col shrink-0 absolute lg:relative inset-y-0 right-0 z-50 transition-all duration-300 ease-in-out overflow-hidden shadow-2xl lg:shadow-none ${
            isSidebarOpen
              ? 'w-[320px] border-l border-slate-200 dark:border-[#27272A] opacity-100'
              : 'w-0 border-l-0 opacity-0'
          }`}
          aria-hidden={!isSidebarOpen}
          inert={!isSidebarOpen ? (true as unknown as boolean) : undefined}
        >
          <PortalSidebar
            currentPath={currentPath}
            version={UI_KIT_VERSION}
            onNavigate={navigate}
          />
        </aside>

        <main className="flex-1 min-w-0 max-w-full overflow-x-hidden flex flex-col relative bg-white dark:bg-[#09090B] transition-colors duration-300">
          <header className="h-16 md:h-24 border-b border-slate-200 dark:border-[#27272A] px-4 md:px-8 flex flex-col justify-center shrink-0 transition-colors">
            <div className="flex items-center justify-between w-full h-full">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  aria-label="باز و بسته کردن منوی کناری"
                  onClick={() => setIsSidebarOpen((v) => !v)}
                  className="p-2 rounded flex items-center justify-center hover:bg-slate-100 dark:hover:bg-[#1A1A1D] text-slate-600 dark:text-slate-400 transition-colors focus:outline-none focus:ring-1 focus:ring-indigo-500/50"
                >
                  <span className="material-icons text-xl leading-none">☰</span>
                </button>
                <h2 className="text-slate-800 dark:text-slate-100 font-medium text-lg hidden sm:block">
                  پیش‌نمایش اجزای سیستم — React
                </h2>
              </div>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  aria-label={isDark ? 'تغییر به تم روشن' : 'تغییر به تم تیره'}
                  onClick={toggleTheme}
                  className="p-2 mr-2 rounded flex items-center justify-center hover:bg-slate-100 dark:hover:bg-[#1A1A1D] text-slate-600 dark:text-slate-400 transition-colors focus:outline-none"
                >
                  <span className="material-icons text-[22px] leading-none">{isDark ? '☀' : '☾'}</span>
                </button>
                <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  آزمایشی
                </span>
              </div>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-8 relative z-0 portal-content-scroll portal-scroll">
            <div className="max-w-4xl mx-auto w-full">
              {currentPath === 'catalog' ? (
                <PortalCatalog />
              ) : currentPath === 'clinic' ? (
                <ClinicDeskDemo />
              ) : currentPath === '' ? (
                <PortalHome onNavigate={navigate} />
              ) : (
                <PortalDocPage path={currentPath} onNavigate={navigate} />
              )}
            </div>
          </div>
        </main>
      </div>
    </ZenApp>
  );
}
