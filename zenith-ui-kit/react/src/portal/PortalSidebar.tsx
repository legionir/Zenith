import { PORTAL_NAV, type PortalNavSection } from './nav';

const LINK_CLS =
  'flex items-center gap-2 px-2 py-1.5 text-[13px] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-[#27272A]/50 transition-colors cursor-pointer rounded outline-none block';
const SECTION_TITLE_CLS =
  'flex items-center gap-2 px-3 py-2 hover:text-slate-900 dark:hover:text-slate-200 transition-colors text-sm cursor-pointer rounded hover:bg-slate-200/70 dark:hover:bg-[#27272A] font-medium text-slate-700 dark:text-slate-300';

function SectionTitle({ section }: { section: PortalNavSection }) {
  if (section.highlight) {
    return (
      <div className="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer rounded bg-emerald-500/10 dark:bg-[#27272A]/40 font-semibold text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
        <span className="material-icons portal-icon-green">▶</span>
        {section.title}
      </div>
    );
  }
  return <div className={SECTION_TITLE_CLS}>{section.title}</div>;
}

export interface PortalSidebarProps {
  readonly currentPath: string;
  readonly version: string;
  readonly onNavigate: (path: string) => void;
}

/** Right sidebar mirroring angular/src/app/app.html: 320px, numbered sections. */
export function PortalSidebar({ currentPath, version, onNavigate }: PortalSidebarProps) {
  return (
    <div className="w-[320px] flex flex-col h-full">
      <div className="p-6 flex items-center gap-3 border-b border-slate-200 dark:border-[#27272A] shrink-0">
        <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded flex items-center justify-center text-white font-bold text-lg">
          Z
        </div>
        <span className="text-slate-900 dark:text-slate-100 font-semibold tracking-tight text-lg">
          کیت رابط کاربری زنیث — React
        </span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto portal-scroll">
        <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold px-2 mb-3 mt-1">
          فهرست مطالب
        </div>

        <button
          type="button"
          onClick={() => onNavigate('')}
          aria-current={currentPath === '' ? 'page' : undefined}
          className={`${LINK_CLS} w-full text-right ${currentPath === '' ? 'active-link' : ''}`}
        >
          خانه
        </button>
        <button
          type="button"
          onClick={() => onNavigate('catalog')}
          aria-current={currentPath === 'catalog' ? 'page' : undefined}
          className={`${LINK_CLS} w-full text-right ${currentPath === 'catalog' ? 'active-link' : ''}`}
        >
          کاتالوگ کامپوننت‌ها
        </button>
        <button
          type="button"
          onClick={() => onNavigate('clinic')}
          aria-current={currentPath === 'clinic' ? 'page' : undefined}
          className={`${LINK_CLS} w-full text-right ${currentPath === 'clinic' ? 'active-link' : ''}`}
        >
          دمو: سامانهٔ کلینیک
        </button>

        {PORTAL_NAV.map((section) => (
          <div key={section.title} className="flex flex-col mt-2">
            <SectionTitle section={section} />
            <div className="mr-4 border-r border-slate-200 dark:border-[#27272A] space-y-1 mt-1 pr-3">
              {section.links.map((link) => (
                <button
                  key={link.path}
                  type="button"
                  onClick={() => onNavigate(link.path)}
                  aria-current={currentPath === link.path ? 'page' : undefined}
                  className={`${LINK_CLS} w-full text-right ${currentPath === link.path ? 'active-link' : ''}`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-200 dark:border-[#27272A] mt-auto text-center shrink-0">
        <div className="text-[10px] text-slate-500 dark:text-slate-600 tracking-widest uppercase">
          Zenith UI Kit — React · {version}
        </div>
      </div>
    </div>
  );
}
