import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Input,
  OnDestroy,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import * as Prism from 'prismjs';
import 'prismjs/components/prism-markup';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-bash';

/** Framework modes supported by the docs code blocks (display order). */
export type ZenCodeMode = 'angular' | 'react' | 'vue' | 'vanilla';

export interface ZenCodeSnippet {
  readonly code: string;
  readonly language?: string;
}

/** Per-mode snippets rendered as tabs inside a single code block. */
export type ZenCodeSnippets = Partial<Record<ZenCodeMode, ZenCodeSnippet>>;

interface ZenCodeTab {
  readonly mode: ZenCodeMode | 'single';
  readonly label: string;
  readonly code: string;
  readonly language: string;
}

const MODE_ORDER: readonly ZenCodeMode[] = ['angular', 'react', 'vue', 'vanilla'];

const MODE_LABELS: Record<ZenCodeMode, string> = {
  angular: 'Angular',
  react: 'React',
  vue: 'Vue',
  vanilla: 'Web Components',
};

@Component({
  selector: 'zen-code-block',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  template: `
    <div class="hidden" #sourceCode>
      <ng-content></ng-content>
    </div>
    <div
      dir="ltr"
      class="rounded-xl border border-slate-200 dark:border-[#27272A] bg-slate-900 dark:bg-[#121214] mb-6 overflow-hidden flex flex-col w-full relative max-w-full min-w-0 text-left shadow-sm"
    >
      <!-- Toolbar -->
      <div
        class="flex items-center justify-between gap-2 px-4 py-2 border-b border-slate-800 dark:border-[#27272A] bg-slate-950/90 dark:bg-[#18181B] rounded-t-xl"
      >
        <div class="flex items-center gap-2 min-w-0">
          <span class="text-xs font-mono text-slate-400 uppercase">{{ activeLanguage() }}</span>
        </div>
        <div class="flex items-center gap-3 shrink-0">
          <button
            type="button"
            (click)="toggleWrap()"
            class="text-slate-400 hover:text-slate-100 transition-colors focus:outline-none focus:ring-1 focus:ring-indigo-500 rounded p-0.5 cursor-pointer"
            [attr.aria-label]="isWrapped() ? 'Disable line wrap' : 'Enable line wrap'"
            [title]="isWrapped() ? 'Disable line wrap' : 'Enable line wrap'"
          >
            <span class="material-icons text-[18px] leading-none block">{{ isWrapped() ? 'wrap_text' : 'segment' }}</span>
          </button>
          <button
            type="button"
            (click)="copyCode()"
            class="text-slate-400 hover:text-slate-100 transition-colors focus:outline-none focus:ring-1 focus:ring-indigo-500 rounded p-0.5 flex items-center justify-center relative w-5 h-5 cursor-pointer"
            aria-label="Copy code"
            title="Copy code"
          >
            <span
              class="material-icons text-[18px] leading-none transition-opacity duration-200 absolute"
              [class.opacity-0]="isCopied()"
              [class.opacity-100]="!isCopied()"
              >content_copy</span
            >
            <span
              class="material-icons text-[18px] leading-none text-emerald-400 transition-opacity duration-200 absolute"
              [class.opacity-0]="!isCopied()"
              [class.opacity-100]="isCopied()"
              >check</span
            >
          </button>
        </div>
      </div>

      <!-- Framework mode tabs -->
      @if (tabs().length > 1) {
        <div
          role="tablist"
          aria-label="Framework examples"
          class="flex flex-wrap items-center gap-1 px-3 pt-2 border-b border-slate-800 dark:border-[#27272A] bg-slate-950/60 dark:bg-[#161618]"
        >
          @for (tab of tabs(); track tab.mode; let i = $index) {
            <button
              type="button"
              role="tab"
              [attr.data-zen-code-tab]="tab.mode"
              [attr.aria-selected]="activeMode() === tab.mode"
              [attr.tabindex]="activeMode() === tab.mode ? 0 : -1"
              (click)="selectTab(tab.mode)"
              (keydown)="onTabKeydown($event, i)"
              class="px-3 py-1.5 -mb-px text-xs font-medium rounded-t-lg border border-b-0 transition-colors cursor-pointer focus:outline-none focus:ring-1 focus:ring-indigo-500"
              [class]="
                activeMode() === tab.mode
                  ? 'bg-slate-900 dark:bg-[#121214] text-indigo-400 border-slate-800 dark:border-[#27272A]'
                  : 'bg-transparent text-slate-400 border-transparent hover:text-slate-200'
              "
            >
              {{ tab.label }}
            </button>
          }
        </div>
      }

      @if (showSharedNote()) {
        <div
          dir="rtl"
          class="px-4 py-2 text-[11px] leading-relaxed text-slate-400 bg-slate-900/60 dark:bg-[#161618] border-b border-slate-800 dark:border-[#27272A] text-right"
        >
          این نمونه روی هستهٔ مشترک
          <code class="font-mono text-indigo-400" dir="ltr">&#64;zenith/ui-elements</code>
          است و در همهٔ حالت‌ها یکسان است.
        </div>
      }

      <!-- Code Area (strictly LTR & self-scrolling) -->
      <div class="overflow-x-auto w-full max-w-full min-w-0" dir="ltr">
        <pre
          dir="ltr"
          class="m-0 p-4 font-mono text-[13px] leading-relaxed text-left text-slate-100 max-w-full"
          [class.whitespace-pre-wrap]="isWrapped()"
          [class.break-words]="isWrapped()"
          [class.whitespace-pre]="!isWrapped()"
        ><code dir="ltr" [innerHTML]="highlightedCode()" [class]="'language-' + activeLanguage()"></code></pre>
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        width: 100%;
        max-width: 100%;
        min-width: 0;
        direction: ltr;
      }
    `,
  ],
})
export class ZenCodeBlock implements AfterViewInit, OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);
  private copyTimer: ReturnType<typeof setTimeout> | null = null;

  private _language = 'typescript';
  private _code?: string;
  private _snippets?: ZenCodeSnippets;

  @Input()
  set language(val: string | undefined) {
    this._language = val || 'typescript';
    this.rebuild();
  }
  get language(): string {
    return this._language;
  }

  @Input()
  set code(val: string | undefined) {
    this._code = val;
    this.rebuild();
  }
  get code(): string | undefined {
    return this._code;
  }

  @Input()
  set snippets(val: ZenCodeSnippets | undefined) {
    this._snippets = val;
    this.rebuild();
  }
  get snippets(): ZenCodeSnippets | undefined {
    return this._snippets;
  }

  readonly tabs = signal<readonly ZenCodeTab[]>([]);
  readonly activeMode = signal<ZenCodeTab['mode']>('single');
  readonly activeLanguage = signal<string>('typescript');
  readonly showSharedNote = signal<boolean>(false);
  highlightedCode = signal<string>('');
  isWrapped = signal<boolean>(false);
  isCopied = signal<boolean>(false);
  rawCode = '';

  ngAfterViewInit(): void {
    if (this._snippets || this._code !== undefined) {
      return;
    }
    const sourceEl = this.el.nativeElement.querySelector('.hidden');
    if (sourceEl) {
      let text = sourceEl.innerHTML;
      text = text
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&')
        .replace(/<br\s*\/?>/g, '\n')
        .replace(/&nbsp;/g, ' ');
      const legacyTab: ZenCodeTab = {
        mode: 'single',
        label: this._language,
        code: text.trim(),
        language: this._language,
      };
      this.tabs.set([legacyTab]);
      this.applyTab(legacyTab);
    }
  }

  ngOnDestroy(): void {
    if (this.copyTimer) {
      clearTimeout(this.copyTimer);
      this.copyTimer = null;
    }
  }

  selectTab(mode: ZenCodeTab['mode']): void {
    const tab = this.tabs().find((t) => t.mode === mode);
    if (!tab || tab.mode === this.activeMode()) return;
    this.isCopied.set(false);
    this.applyTab(tab);
  }

  onTabKeydown(event: KeyboardEvent, index: number): void {
    const tabs = this.tabs();
    if (tabs.length < 2) return;
    let nextIndex = -1;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = tabs.length - 1;
    if (nextIndex < 0) return;
    event.preventDefault();
    const next = tabs[nextIndex];
    this.selectTab(next.mode);
    const host = this.el.nativeElement as HTMLElement;
    const el = host.querySelector<HTMLElement>(`[data-zen-code-tab="${next.mode}"]`);
    el?.focus();
  }

  toggleWrap(): void {
    this.isWrapped.update((w) => !w);
  }

  copyCode(): void {
    const onSuccess = () => {
      this.isCopied.set(true);
      if (this.copyTimer) clearTimeout(this.copyTimer);
      this.copyTimer = setTimeout(() => {
        this.isCopied.set(false);
        this.copyTimer = null;
      }, 2000);
    };

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(this.rawCode).then(onSuccess).catch(() => {
        this.fallbackCopy(onSuccess);
      });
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
      // Clipboard blocked in sandboxed environment
    } finally {
      area.remove();
    }
  }

  private rebuild(): void {
    const modeTabs: ZenCodeTab[] = [];
    if (this._snippets) {
      for (const mode of MODE_ORDER) {
        const snippet = this._snippets[mode];
        if (!snippet || typeof snippet.code !== 'string') continue;
        modeTabs.push({
          mode,
          label: MODE_LABELS[mode],
          code: snippet.code,
          language: snippet.language || this.defaultLanguageFor(mode),
        });
      }
    }

    if (modeTabs.length > 0) {
      const previous = this.activeMode();
      const keep = modeTabs.find((t) => t.mode === previous);
      const active =
        keep ?? modeTabs.find((t) => t.mode === 'angular') ?? modeTabs[0];
      this.tabs.set(modeTabs);
      this.showSharedNote.set(
        modeTabs.length > 1 && modeTabs.every((t) => t.code.trim() === modeTabs[0].code.trim())
      );
      this.applyTab(active);
      return;
    }

    this.showSharedNote.set(false);
    if (this._code !== undefined) {
      const tab: ZenCodeTab = {
        mode: 'single',
        label: this._language,
        code: this._code,
        language: this._language,
      };
      this.tabs.set([tab]);
      this.applyTab(tab);
    } else if (this.tabs().length === 0) {
      this.activeLanguage.set(this._language);
      this.highlightedCode.set('');
      this.rawCode = '';
    }
  }

  private defaultLanguageFor(mode: ZenCodeMode): string {
    if (mode === 'react' && this._language === 'typescript') return 'tsx';
    return this._language;
  }

  private applyTab(tab: ZenCodeTab): void {
    this.activeMode.set(tab.mode);
    this.activeLanguage.set(tab.language);
    this.rawCode = tab.code.trim();
    this.highlight();
  }

  highlight(): void {
    const language = this.activeLanguage();
    try {
      const grammar =
        Prism.languages[language] ||
        Prism.languages[language === 'shell' ? 'bash' : language] ||
        Prism.languages['markup'];
      if (!grammar) {
        this.highlightedCode.set(this.escapeHtml(this.rawCode));
        return;
      }
      const html = Prism.highlight(this.rawCode, grammar, language);
      this.highlightedCode.set(html);
    } catch {
      this.highlightedCode.set(this.escapeHtml(this.rawCode));
    }
  }

  escapeHtml(unsafe: string): string {
    return unsafe
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
}
