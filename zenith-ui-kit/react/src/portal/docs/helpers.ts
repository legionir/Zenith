/**
 * Light-DOM custom elements replicating the three shared Angular helper
 * components used across the docs:
 *   - `zen-code-block`    (Prism highlighting, wrap toggle, copy button)
 *   - `zen-doc-api-table` (API reference table)
 *   - `zen-doc-notes`     (SSR / a11y / edge / browser notes card)
 *
 * Registering these before any doc is mounted mirrors the Angular components,
 * so the ported doc templates keep their exact markup and styling.
 */
import Prism from 'prismjs';
import 'prismjs/components/prism-markup';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-css';
import { markHelpersRegistered } from './runtime';
import type { ZenDocApiRow } from './doc-shared-shim';

function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/* ------------------------------------------------------------------ */
/* zen-code-block                                                       */
/* ------------------------------------------------------------------ */

const CODE_BLOCK_TEMPLATE = `
  <div class="hidden" data-ref="source"></div>
  <div dir="ltr" class="rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-900 dark:bg-[#121214] mb-6 overflow-hidden flex flex-col w-full relative max-w-full min-w-0 text-left shadow-sm">
    <div class="flex items-center justify-between px-4 py-2 border-b border-slate-800 dark:border-[#27272A] bg-slate-950/90 dark:bg-[#18181B] rounded-t-xl">
      <div class="flex items-center gap-2">
        <span class="text-xs font-mono text-slate-400 uppercase" data-ref="lang"></span>
      </div>
      <div class="flex items-center gap-3">
        <button type="button" data-ref="wrapBtn" class="text-slate-400 hover:text-slate-100 transition-colors focus:outline-none focus:ring-1 focus:ring-indigo-500 rounded p-0.5 cursor-pointer">
          <span class="material-icons text-[18px] leading-none block" data-ref="wrapIcon"></span>
        </button>
        <button type="button" data-ref="copyBtn" class="text-slate-400 hover:text-slate-100 transition-colors focus:outline-none focus:ring-1 focus:ring-indigo-500 rounded p-0.5 flex items-center justify-center relative w-5 h-5 cursor-pointer" aria-label="Copy code" title="Copy code">
          <span class="material-icons text-[18px] leading-none transition-opacity duration-200 absolute" data-ref="copyIcon">content_copy</span>
          <span class="material-icons text-[18px] leading-none text-emerald-400 transition-opacity duration-200 absolute opacity-0" data-ref="checkIcon">check</span>
        </button>
      </div>
    </div>
    <div class="overflow-x-auto w-full max-w-full min-w-0" dir="ltr">
      <pre dir="ltr" data-ref="pre" class="m-0 p-4 font-mono text-[13px] leading-relaxed text-left text-slate-100 max-w-full whitespace-pre"><code dir="ltr" data-ref="code"></code></pre>
    </div>
  </div>
`;

const WARN_ICON_BASE = 'material-icons text-amber-600 dark:text-amber-400 text-[16px]';

class ZenCodeBlockElement extends HTMLElement {
  static get observedAttributes(): string[] {
    return ['language'];
  }

  private initialized = false;
  private copyTimer: ReturnType<typeof setTimeout> | null = null;
  private _language = 'typescript';
  private languageAttrSeen = false;

  private _code?: string;
  private rawCode = '';
  private highlightedCode = '';
  private isWrapped = false;
  private isCopied = false;

  private refs: Record<string, HTMLElement> = {};

  constructor() {
    super();
  }

  get language(): string {
    return this._language;
  }
  set language(val: string) {
    this._language = val || 'typescript';
    this.apply();
  }

  get code(): string | undefined {
    return this._code;
  }
  set code(val: string | undefined) {
    this._code = val;
    if (val !== undefined) {
      this.rawCode = val.trim();
      this.highlight();
    }
  }

  attributeChangedCallback(name: string, _old: string | null, value: string | null): void {
    if (name === 'language') {
      this._language = value || 'typescript';
      this.languageAttrSeen = true;
      this.apply();
    }
  }

  connectedCallback(): void {
    if (this.initialized) return;
    this.initialized = true;

    // Mirror Angular's ZenCodeBlock.ngAfterViewInit: if no [code] input was
    // supplied, read the projected light-DOM source before replacing the DOM.
    let projectedHtml = '';
    if (this._code === undefined) {
      projectedHtml = this.innerHTML;
    }

    this.innerHTML = CODE_BLOCK_TEMPLATE;
    const find = (name: string): HTMLElement =>
      this.querySelector(`[data-ref="${name}"]`) as HTMLElement;
    this.refs = {
      lang: find('lang'),
      wrapBtn: find('wrapBtn'),
      wrapIcon: find('wrapIcon'),
      copyBtn: find('copyBtn'),
      copyIcon: find('copyIcon'),
      checkIcon: find('checkIcon'),
      pre: find('pre'),
      code: find('code'),
    };

    this.refs.wrapBtn.addEventListener('click', () => this.toggleWrap());
    this.refs.copyBtn.addEventListener('click', () => this.copyCode());

    if (this._code === undefined && projectedHtml) {
      const text = projectedHtml
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&')
        .replace(/<br\s*\/?>/g, '\n')
        .replace(/&nbsp;/g, ' ');
      this.rawCode = text.trim();
      this.highlight();
    }
    this.apply();
  }

  disconnectedCallback(): void {
    if (this.copyTimer) {
      clearTimeout(this.copyTimer);
      this.copyTimer = null;
    }
  }

  private highlight(): void {
    try {
      const grammar = Prism.languages[this._language] || Prism.languages['markup'];
      if (!grammar) {
        this.highlightedCode = escapeHtml(this.rawCode);
      } else {
        this.highlightedCode = Prism.highlight(this.rawCode, grammar, this._language);
      }
    } catch {
      this.highlightedCode = escapeHtml(this.rawCode);
    }
    this.apply();
  }

  private toggleWrap(): void {
    this.isWrapped = !this.isWrapped;
    this.apply();
  }

  private copyCode(): void {
    const onSuccess = () => {
      this.isCopied = true;
      if (this.copyTimer) clearTimeout(this.copyTimer);
      this.copyTimer = setTimeout(() => {
        this.isCopied = false;
        this.copyTimer = null;
        this.apply();
      }, 2000);
      this.apply();
    };

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(this.rawCode)
        .then(onSuccess)
        .catch(() => this.fallbackCopy(onSuccess));
    } else {
      this.fallbackCopy(onSuccess);
    }
  }

  private fallbackCopy(onSuccess: () => void): void {
    if (typeof document === 'undefined') return;
    const area = document.createElement('textarea');
    area.value = this.rawCode;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand('copy');
      onSuccess();
    } catch {
      /* Clipboard blocked in sandboxed environment */
    } finally {
      area.remove();
    }
  }

  private apply(): void {
    if (!this.initialized) return;
    const r = this.refs;
    const lang = this._language || 'typescript';
    if (r.lang.textContent !== lang) r.lang.textContent = lang;

    const wrapLabel = this.isWrapped ? 'Disable line wrap' : 'Enable line wrap';
    if (r.wrapBtn.getAttribute('aria-label') !== wrapLabel) {
      r.wrapBtn.setAttribute('aria-label', wrapLabel);
      r.wrapBtn.setAttribute('title', wrapLabel);
    }
    const icon = this.isWrapped ? 'wrap_text' : 'segment';
    if (r.wrapIcon.textContent !== icon) r.wrapIcon.textContent = icon;

    r.copyIcon.className =
      'material-icons text-[18px] leading-none transition-opacity duration-200 absolute' +
      (this.isCopied ? ' opacity-0' : ' opacity-100');
    r.checkIcon.className =
      'material-icons text-[18px] leading-none text-emerald-400 transition-opacity duration-200 absolute' +
      (this.isCopied ? ' opacity-100' : ' opacity-0');

    r.pre.className =
      'm-0 p-4 font-mono text-[13px] leading-relaxed text-left text-slate-100 max-w-full ' +
      (this.isWrapped ? 'whitespace-pre-wrap break-words' : 'whitespace-pre');

    const codeClass = 'language-' + lang;
    if (r.code.className !== codeClass) r.code.className = codeClass;
    if (r.code.innerHTML !== this.highlightedCode) r.code.innerHTML = this.highlightedCode;
  }
}

/* ------------------------------------------------------------------ */
/* zen-doc-api-table                                                    */
/* ------------------------------------------------------------------ */

const DEFAULT_API_TITLE = 'مرجع کامل API (Attributes, Events & Methods)';

class ZenDocApiTableElement extends HTMLElement {
  private initialized = false;
  private _title: string | undefined;
  private _rows: readonly ZenDocApiRow[] = [];
  private titleEl: HTMLElement | null = null;
  private countEl: HTMLElement | null = null;
  private tbodyEl: HTMLElement | null = null;

  override get title(): string {
    return this._title ?? DEFAULT_API_TITLE;
  }
  override set title(val: string) {
    this._title = val;
    this.renderTitle();
  }

  get rows(): readonly ZenDocApiRow[] {
    return this._rows;
  }
  set rows(val: readonly ZenDocApiRow[]) {
    this._rows = Array.isArray(val) ? val : [];
    this.renderRows();
  }

  connectedCallback(): void {
    if (this.initialized) return;
    this.initialized = true;
    if (this._title === undefined) {
      const attr = this.getAttribute('title');
      if (attr !== null) this._title = attr;
    }

    this.innerHTML = `
      <section class="my-8 space-y-3" dir="rtl" aria-label="مرجع API">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-lg font-semibold text-slate-900 dark:text-slate-100" data-ref="title"></h2>
          <span class="text-xs font-mono text-slate-500 dark:text-slate-400" dir="ltr" data-ref="count"></span>
        </div>
        <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#121214] shadow-xs">
          <table class="w-full text-right text-sm border-collapse">
            <thead class="bg-slate-50 dark:bg-[#18181B] text-slate-700 dark:text-slate-300 border-b border-slate-200 dark:border-[#27272A]">
              <tr>
                <th scope="col" class="p-3 font-semibold whitespace-nowrap">نام / شناسه</th>
                <th scope="col" class="p-3 font-semibold whitespace-nowrap">نوع عضو</th>
                <th scope="col" class="p-3 font-semibold whitespace-nowrap">نوع داده</th>
                <th scope="col" class="p-3 font-semibold whitespace-nowrap">پیش‌فرض</th>
                <th scope="col" class="p-3 font-semibold min-w-[220px]">توضیحات</th>
              </tr>
            </thead>
            <tbody class="text-slate-700 dark:text-slate-300 divide-y divide-slate-200 dark:divide-[#27272A]" data-ref="tbody"></tbody>
          </table>
        </div>
      </section>
    `;
    this.titleEl = this.querySelector('[data-ref="title"]');
    this.countEl = this.querySelector('[data-ref="count"]');
    this.tbodyEl = this.querySelector('[data-ref="tbody"]');
    this.renderTitle();
    this.renderRows();
  }

  private renderTitle(): void {
    if (!this.initialized || !this.titleEl) return;
    const t = this.title;
    if (this.titleEl.textContent !== t) this.titleEl.textContent = t;
  }

  private renderRows(): void {
    if (!this.initialized || !this.tbodyEl || !this.countEl) return;
    const rows = this._rows;
    this.countEl.textContent = `${rows.length} entries`;
    const tbody = this.tbodyEl;
    tbody.textContent = '';
    for (const row of rows) {
      const tr = document.createElement('tr');
      tr.className = 'hover:bg-slate-50/70 dark:hover:bg-[#18181B]/60 transition-colors';

      const tdName = document.createElement('td');
      tdName.className =
        'p-3 font-mono text-xs text-rose-600 dark:text-rose-400 font-semibold whitespace-nowrap';
      tdName.setAttribute('dir', 'ltr');
      tdName.textContent = String(row.name ?? '');

      const tdKind = document.createElement('td');
      tdKind.className = 'p-3 whitespace-nowrap';
      const kindSpan = document.createElement('span');
      kindSpan.className =
        'inline-block px-2 py-0.5 rounded-md text-[11px] font-mono bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-500/20';
      kindSpan.setAttribute('dir', 'ltr');
      kindSpan.textContent = String(row.kind ?? '');
      tdKind.appendChild(kindSpan);

      const tdType = document.createElement('td');
      tdType.className = 'p-3 font-mono text-xs text-emerald-700 dark:text-emerald-400';
      tdType.setAttribute('dir', 'ltr');
      tdType.textContent = String(row.type ?? '');

      const tdDefault = document.createElement('td');
      tdDefault.className =
        'p-3 font-mono text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap';
      tdDefault.setAttribute('dir', 'ltr');
      tdDefault.textContent = String(row.defaultValue ?? '');

      const tdDesc = document.createElement('td');
      tdDesc.className = 'p-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400';
      tdDesc.textContent = String(row.description ?? '');

      tr.append(tdName, tdKind, tdType, tdDefault, tdDesc);
      tbody.appendChild(tr);
    }
  }
}

/* ------------------------------------------------------------------ */
/* zen-doc-notes                                                        */
/* ------------------------------------------------------------------ */

const DEFAULT_NOTES = {
  heading: 'نکات مهندسی، SSR، دسترسی‌پذیری و پشتیبانی مرورگر',
  ssrNote:
    'ایمن برای اجرای SSR و Prerender در Angular؛ دستکاری DOM تنها در سمت مرورگر و پس از اتصال المان انجام می‌شود.',
  a11yNote:
    'پشتیبانی کامل از ناوبری کیبورد، برچسب‌های ARIA و جهت‌دهی استاندارد RTL برای فارسی در کنار ایزوله‌سازی LTR برای داده‌های فنی.',
  edgeNote:
    'تمام ورودی‌ها در برابر مقادیر خالی، تغییر اندازه موبایل (375px) و نشت حافظه هنگام حذف از DOM محافظت شده‌اند.',
  browserSupport:
    'Chrome 90+, Edge 90+, Firefox 90+, Safari 15+, iOS Safari & Android WebView (مبتنی بر Custom Elements v1).',
};

const NOTES_TEMPLATE = `
  <section class="my-8 rounded-2xl border border-slate-200 dark:border-[#27272A] bg-slate-50/80 dark:bg-[#121214] p-5 space-y-4" dir="rtl" aria-label="نکات فنی، دسترسی‌پذیری و SSR">
    <div class="flex items-center gap-2 border-b border-slate-200 dark:border-[#27272A] pb-3">
      <span class="material-icons text-indigo-600 dark:text-indigo-400 text-[20px]">verified_user</span>
      <h2 class="text-base font-semibold text-slate-900 dark:text-slate-100" data-ref="heading"></h2>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
      <div class="p-3.5 rounded-xl bg-white dark:bg-[#18181B] border border-slate-200/80 dark:border-[#27272A] space-y-1">
        <div class="font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
          <span class="material-icons text-emerald-600 dark:text-emerald-400 text-[16px]">dns</span>
          <span>سازگاری SSR و محیط سرور</span>
        </div>
        <p class="text-slate-600 dark:text-slate-400" data-ref="ssrNote"></p>
      </div>
      <div class="p-3.5 rounded-xl bg-white dark:bg-[#18181B] border border-slate-200/80 dark:border-[#27272A] space-y-1">
        <div class="font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
          <span class="material-icons text-sky-600 dark:text-sky-400 text-[16px]">accessibility_new</span>
          <span>دسترسی‌پذیری (A11y) و کیبورد</span>
        </div>
        <p class="text-slate-600 dark:text-slate-400" data-ref="a11yNote"></p>
      </div>
      <div class="p-3.5 rounded-xl bg-white dark:bg-[#18181B] border border-slate-200/80 dark:border-[#27272A] space-y-1">
        <div class="font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
          <span class="${WARN_ICON_BASE}">warning_amber</span>
          <span>حالت‌های مرزی (Edge Cases) و موبایل</span>
        </div>
        <p class="text-slate-600 dark:text-slate-400" data-ref="edgeNote"></p>
      </div>
      <div class="p-3.5 rounded-xl bg-white dark:bg-[#18181B] border border-slate-200/80 dark:border-[#27272A] space-y-1">
        <div class="font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
          <span class="material-icons text-purple-600 dark:text-purple-400 text-[16px]">devices</span>
          <span>پشتیبانی مرورگرها</span>
        </div>
        <p class="text-slate-600 dark:text-slate-400" data-ref="browserSupport"></p>
      </div>
    </div>
  </section>
`;

class ZenDocNotesElement extends HTMLElement {
  private initialized = false;

  connectedCallback(): void {
    if (this.initialized) return;
    this.initialized = true;
    const read = (name: string, fallback: string): string => {
      const v = this.getAttribute(name);
      return v === null || v === '' ? fallback : v;
    };
    const values: Record<string, string> = {
      heading: read('heading', DEFAULT_NOTES.heading),
      ssrNote: read('ssrNote', DEFAULT_NOTES.ssrNote),
      a11yNote: read('a11yNote', DEFAULT_NOTES.a11yNote),
      edgeNote: read('edgeNote', DEFAULT_NOTES.edgeNote),
      browserSupport: read('browserSupport', DEFAULT_NOTES.browserSupport),
    };
    this.innerHTML = NOTES_TEMPLATE;
    for (const key of Object.keys(values)) {
      const el = this.querySelector(`[data-ref="${key}"]`);
      if (el) el.textContent = values[key];
    }
  }
}

/* ------------------------------------------------------------------ */
/* Registration                                                         */
/* ------------------------------------------------------------------ */

if (typeof customElements !== 'undefined') {
  if (!customElements.get('zen-code-block')) customElements.define('zen-code-block', ZenCodeBlockElement);
  if (!customElements.get('zen-doc-api-table'))
    customElements.define('zen-doc-api-table', ZenDocApiTableElement);
  if (!customElements.get('zen-doc-notes')) customElements.define('zen-doc-notes', ZenDocNotesElement);
}

markHelpersRegistered();
