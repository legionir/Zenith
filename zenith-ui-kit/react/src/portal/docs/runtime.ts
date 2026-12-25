/**
 * Minimal Angular-template runtime used by the ported documentation pages.
 *
 * The generator (react/scripts/generate-docs.mjs) parses every Angular doc
 * template with @angular/compiler and serialises its AST into compact
 * descriptors attached to the class as `Cls.__zenTemplate`. This module
 * interprets those descriptors at runtime: signals, computed, effects,
 * interpolation, property/attribute/class/style bindings, events, @if, @for,
 * template references, `zen-t` translation and component lifecycle.
 */
import { registerComponents } from '@zenith/ui-elements/components';
import { ZenI18n } from '@zenith/ui-elements/i18n';

/* ------------------------------------------------------------------ */
/* Public Angular-compatible tokens / values                            */
/* ------------------------------------------------------------------ */

export class ElementRef<T = any> {
  constructor(public nativeElement: T) {}
}

export const PLATFORM_ID = 'PLATFORM_ID';

export const ChangeDetectionStrategy = { OnPush: 0, Default: 1 } as const;
export const CUSTOM_ELEMENTS_SCHEMA = { name: 'CUSTOM_ELEMENTS_SCHEMA' } as const;
export const CommonModule = { name: 'CommonModule' } as const;
export const MatIconModule = { name: 'MatIconModule' } as const;
export const JsonPipe = { name: 'JsonPipe' } as const;

export function isPlatformBrowser(platformId: unknown): boolean {
  return platformId === 'browser';
}

export function provideRouter(...routes: unknown[]): unknown {
  return { provide: 'router', routes };
}

export function Component(_meta?: unknown): any {
  return (cls: any) => cls;
}

export type ApplicationConfig = { providers?: unknown[] };

/* ------------------------------------------------------------------ */
/* Signals / computed / effects                                         */
/* ------------------------------------------------------------------ */

type Producer = {
  addSub(r: Reaction): void;
  removeSub(r: Reaction): void;
};

type ReactionLike = {
  deps: Set<Producer>;
  markDirty(): void;
};

let activeReaction: (ReactionLike & { addSub?: unknown }) | null = null;

class SignalImpl<T> implements Producer {
  readonly subs = new Set<Reaction>();
  constructor(public value: T) {}
  addSub(r: Reaction): void {
    this.subs.add(r);
  }
  removeSub(r: Reaction): void {
    this.subs.delete(r);
  }
  get(): T {
    if (activeReaction) {
      this.subs.add(activeReaction as unknown as Reaction);
      activeReaction.deps.add(this);
    }
    return this.value;
  }
  set(v: T): void {
    if (Object.is(v, this.value)) return;
    this.value = v;
    for (const r of Array.from(this.subs)) r.markDirty();
  }
}

class ComputedImpl<T> implements Producer, ReactionLike {
  readonly subs = new Set<Reaction>();
  readonly deps = new Set<Producer>();
  dirty = true;
  private value!: T;
  constructor(private readonly fn: () => T) {}
  addSub(r: Reaction): void {
    this.subs.add(r);
  }
  removeSub(r: Reaction): void {
    this.subs.delete(r);
  }
  markDirty(): void {
    if (!this.dirty) {
      this.dirty = true;
      for (const r of Array.from(this.subs)) r.markDirty();
    }
  }
  get(): T {
    if (activeReaction) {
      this.subs.add(activeReaction as unknown as Reaction);
      activeReaction.deps.add(this);
    }
    if (this.dirty) {
      for (const d of this.deps) d.removeSub(this as unknown as Reaction);
      this.deps.clear();
      const prev = activeReaction;
      activeReaction = this;
      try {
        this.value = this.fn();
      } finally {
        activeReaction = prev;
      }
      this.dirty = false;
    }
    return this.value;
  }
}

export function signal<T>(initial: T): any {
  const impl = new SignalImpl(initial);
  const fn: any = () => impl.get();
  fn.set = (v: T) => impl.set(v);
  fn.update = (updater: (prev: T) => T) => impl.set(updater(impl.value));
  fn.asReadonly = () => fn;
  return fn;
}

export function computed<T>(fn: () => T): any {
  const impl = new ComputedImpl(fn);
  const out: any = () => impl.get();
  out.asReadonly = () => out;
  return out;
}

class Reaction implements ReactionLike {
  readonly deps = new Set<Producer>();
  dirty = false;
  destroyed = false;
  constructor(
    public fn: () => void,
    public readonly kind: 'render' | 'effect',
    public readonly ctx: Ctx,
  ) {}
  markDirty(): void {
    if (this.destroyed) return;
    if (this.kind === 'effect') {
      if (this.ctx.pendingEffects.has(this)) return;
      this.ctx.pendingEffects.add(this);
      scheduleFlush();
    } else {
      this.ctx.dirty = true;
      scheduleFlush();
    }
  }
  run(): void {
    for (const d of this.deps) d.removeSub(this);
    this.deps.clear();
    const prev = activeReaction;
    activeReaction = this;
    try {
      this.fn();
    } finally {
      activeReaction = prev;
    }
  }
  dispose(): void {
    this.destroyed = true;
    for (const d of this.deps) d.removeSub(this);
    this.deps.clear();
  }
}

export function effect(fn: () => void): { destroy(): void } {
  const ctx = currentCtx;
  const r = new Reaction(fn, 'effect', ctx as Ctx);
  const ref = {
    destroy() {
      if (ctx) ctx.effects.delete(r);
      ctx?.pendingEffects.delete(r);
      r.dispose();
    },
  };
  if (ctx) {
    ctx.effects.add(r);
    ctx.pendingEffects.add(r);
  }
  return ref;
}

/* ------------------------------------------------------------------ */
/* Dependency injection                                                 */
/* ------------------------------------------------------------------ */

export type ProviderFactory = (ctx: Ctx | null) => unknown;
const providers = new Map<unknown, ProviderFactory>();

export function registerProvider(token: unknown, factory: ProviderFactory): void {
  providers.set(token, factory);
}

export function inject<T>(token: unknown): T {
  const ctx = currentCtx;
  const factory = providers.get(token);
  if (factory) return factory(ctx) as T;
  if (token === PLATFORM_ID) return 'browser' as unknown as T;
  if (token === ElementRef) {
    return new ElementRef(ctx ? ctx.host : null) as unknown as T;
  }
  return undefined as unknown as T;
}

export function viewChild<T = ElementRef>(name: string): () => { nativeElement: T } | undefined {
  const ctx = currentCtx;
  return () => {
    const el = ctx ? ctx.refs[name] : undefined;
    return el ? { nativeElement: el as unknown as T } : undefined;
  };
}

export function __legacyViewChild(_inst: unknown, name: string): { nativeElement: any } {
  const ctx = currentCtx;
  return {
    get nativeElement(): any {
      return ctx ? ctx.refs[name] : undefined;
    },
  };
}

/* ------------------------------------------------------------------ */
/* Pipe used by the four doc templates: number / date / json            */
/* ------------------------------------------------------------------ */

function formatNumber(value: unknown, digits?: string): string {
  if (value === null || value === undefined) return '';
  const n = typeof value === 'number' ? value : Number(value);
  if (!isFinite(n)) return String(value);
  let minFrac = 0;
  let maxFrac = 3;
  if (typeof digits === 'string') {
    const m = /^(\d+)\.(\d+)(?:-(\d+))?$/.exec(digits);
    if (m) {
      minFrac = Number(m[2]);
      maxFrac = m[3] !== undefined ? Number(m[3]) : Math.max(minFrac, Number(m[2]));
    }
  }
  try {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: minFrac,
      maximumFractionDigits: maxFrac,
      useGrouping: true,
    }).format(n);
  } catch {
    return String(n);
  }
}

function formatDate(value: unknown, format: string): string {
  if (value === null || value === undefined || value === '') return '';
  const d = value instanceof Date ? value : new Date(value as any);
  if (isNaN(d.getTime())) return '';
  const pad = (v: number, len = 2) => String(v).padStart(len, '0');
  const tokens: Record<string, string> = {
    yyyy: String(d.getFullYear()),
    yy: String(d.getFullYear()).slice(-2),
    MM: pad(d.getMonth() + 1),
    M: String(d.getMonth() + 1),
    dd: pad(d.getDate()),
    d: String(d.getDate()),
    HH: pad(d.getHours()),
    H: String(d.getHours()),
    hh: pad(((d.getHours() + 11) % 12) + 1),
    mm: pad(d.getMinutes()),
    ss: pad(d.getSeconds()),
    SSS: pad(d.getMilliseconds(), 3),
    a: d.getHours() < 12 ? 'AM' : 'PM',
  };
  return format.replace(/yyyy|yy|MM|M|dd|d|HH|H|hh|mm|ss|SSS|a/g, (t) => tokens[t] ?? t);
}

export function zenPipe(name: string, value: unknown, ...args: unknown[]): unknown {
  switch (name) {
    case 'number':
      return formatNumber(value, args[0] as string | undefined);
    case 'date':
      return formatDate(value, typeof args[0] === 'string' ? args[0] : 'MMM d, y');
    case 'json': {
      try {
        return JSON.stringify(value, null, 2);
      } catch {
        return String(value);
      }
    }
    default:
      return value;
  }
}

/* ------------------------------------------------------------------ */
/* Expression / statement compilation + scope proxy                     */
/* ------------------------------------------------------------------ */

const exprCache = new Map<string, Function>();
const stmtCache = new Map<string, Function>();

function compileExpr(code: string): Function {
  let fn = exprCache.get(code);
  if (!fn) {
    fn = new Function('__scope', '__zenPipe', '$event', `with(__scope){ return (${code}); }`);
    exprCache.set(code, fn);
  }
  return fn;
}

function compileStmts(code: string): Function {
  let fn = stmtCache.get(code);
  if (!fn) {
    fn = new Function('__scope', '__zenPipe', '$event', `with(__scope){ ${code} }`);
    stmtCache.set(code, fn);
  }
  return fn;
}

export interface Ctx {
  inst: any;
  host: HTMLElement;
  refs: Record<string, Element>;
  dirty: boolean;
  destroyed: boolean;
  pendingEffects: Set<Reaction>;
  effects: Set<Reaction>;
  cleanups: Array<() => void>;
  rootViews: View[];
  rootLocals: Record<string, any>;
  renderReaction: Reaction;
  pollTimer: any;
  compiled?: CompiledNode[];
}

let currentCtx: Ctx | null = null;

function runInCtx<T>(ctx: Ctx, fn: () => T): T {
  const prev = currentCtx;
  currentCtx = ctx;
  try {
    return fn();
  } finally {
    currentCtx = prev;
  }
}

const proxyCache = new WeakMap<object, any>();

function scopeOf(ctx: Ctx, locals: Record<string, any>): any {
  let proxy = proxyCache.get(locals);
  if (proxy) return proxy;
  const inst = ctx.inst;
  const refs = ctx.refs;
  proxy = new Proxy(locals, {
    has(_target, key) {
      if (typeof key === 'symbol') return false;
      // Let the compiled wrapper's own parameters win over `with(__scope)`.
      if (key === '$event' || key === '__zenPipe') return false;
      return true;
    },
    get(_target, key) {
      if (typeof key === 'symbol') return undefined;
      if (key === '$event' || key === '__zenPipe') return undefined;
      if (key in locals) return (locals as any)[key];
      if (key in refs) return refs[key];
      if (key in inst) {
        const v = inst[key];
        return typeof v === 'function' ? v.bind(inst) : v;
      }
      return (globalThis as any)[key];
    },
    set(_target, key, value) {
      if (typeof key === 'symbol') return true;
      if (key in locals) {
        (locals as any)[key] = value;
        return true;
      }
      if (key === '$event') return true;
      inst[key] = value;
      invalidateCtx(ctx);
      return true;
    },
    deleteProperty(_target, key) {
      if (typeof key === 'string' && key in locals) delete (locals as any)[key];
      return true;
    },
  });
  proxyCache.set(locals, proxy);
  return proxy;
}

function evalExpr(fn: Function, ctx: Ctx, locals: Record<string, any>, $event?: unknown): any {
  try {
    return fn(scopeOf(ctx, locals), zenPipe, $event);
  } catch (err) {
    console.error('[zen-doc] expression error:', err);
    return undefined;
  }
}

/* ------------------------------------------------------------------ */
/* Global render scheduler                                              */
/* ------------------------------------------------------------------ */

const liveCtxs = new Set<Ctx>();
let flushScheduled = false;
let flushing = false;
let flushAgain = false;

function scheduleFlush(): void {
  if (flushing) {
    flushAgain = true;
    return;
  }
  if (flushScheduled) return;
  flushScheduled = true;
  queueMicrotask(() => {
    flushScheduled = false;
    flushAll();
  });
}

function invalidateCtx(ctx: Ctx): void {
  if (ctx.destroyed) return;
  ctx.renderReaction.dirty = true;
  ctx.dirty = true;
  scheduleFlush();
}

function renderNow(ctx: Ctx): void {
  if (ctx.destroyed) return;
  runInCtx(ctx, () => {
    try {
      ctx.renderReaction.fn();
    } catch (err) {
      console.error('[zen-doc] render error:', err);
    }
  });
}

function runPendingEffects(ctx: Ctx): void {
  for (let guard = 0; guard < 25 && ctx.pendingEffects.size > 0; guard++) {
    const batch = Array.from(ctx.pendingEffects);
    ctx.pendingEffects.clear();
    for (const r of batch) {
      if (r.destroyed) continue;
      runInCtx(ctx, () => {
        try {
          r.run();
        } catch (err) {
          console.error('[zen-doc] effect error:', err);
        }
      });
    }
  }
}

function flushCtx(ctx: Ctx): void {
  if (ctx.destroyed) return;
  runInCtx(ctx, () => {
    for (let i = 0; i < 40; i++) {
      let did = false;
      if (ctx.pendingEffects.size > 0) {
        did = true;
        runPendingEffects(ctx);
      }
      if (ctx.dirty) {
        ctx.dirty = false;
        did = true;
        renderNow(ctx);
      }
      if (!did) break;
    }
  });
}

function flushAll(): void {
  if (flushing) {
    flushAgain = true;
    return;
  }
  flushing = true;
  try {
    for (let round = 0; round < 30; round++) {
      let did = false;
      for (const ctx of Array.from(liveCtxs)) {
        if (ctx.destroyed) continue;
        if (ctx.dirty || ctx.pendingEffects.size > 0) {
          flushCtx(ctx);
          did = true;
        }
      }
      if (!did) break;
    }
  } finally {
    flushing = false;
  }
  if (flushAgain) {
    flushAgain = false;
    scheduleFlush();
  }
}

/* ------------------------------------------------------------------ */
/* View engine                                                          */
/* ------------------------------------------------------------------ */

const SVG_NS = 'http://www.w3.org/2000/svg';

export interface View {
  update(): void;
  destroy(): void;
}

export interface CompiledNode {
  create(ctx: Ctx, locals: Record<string, any>, parent: Node, before: Node | null): View;
}

function compileNodes(descs: any[]): CompiledNode[] {
  return descs.map(compileNode);
}

function compileNode(d: any): CompiledNode {
  switch (d[0]) {
    case 't':
      return compileText(d[1]);
    case 'b':
      return compileInterp(d[1]);
    case 'e':
      return compileElement(d);
    case 'if':
      return compileIf(d[1]);
    case 'for':
      return compileFor(d);
    default:
      throw new Error('Unknown template descriptor: ' + String(d[0]));
  }
}

/* ---- text ---- */
function compileText(text: string): CompiledNode {
  return {
    create(_ctx, _locals, parent, before) {
      const node = document.createTextNode(text);
      parent.insertBefore(node, before);
      return {
        update() {},
        destroy() {
          node.remove();
        },
      };
    },
  };
}

/* ---- interpolation ---- */
function compileInterp(parts: any[]): CompiledNode {
  const fns: Array<Function | null> = parts.map((p, i) => (i % 2 === 1 ? compileExpr(p) : null));
  const evaluate = (ctx: Ctx, locals: Record<string, any>): string => {
    let out = '';
    for (let i = 0; i < parts.length; i++) {
      if (i % 2 === 0) {
        out += parts[i];
      } else {
        const v = evalExpr(fns[i] as Function, ctx, locals);
        out += v === null || v === undefined ? '' : String(v);
      }
    }
    return out;
  };
  return {
    create(ctx, locals, parent, before) {
      let last: string | null = null;
      const node = document.createTextNode('');
      // Evaluate immediately: projected content of custom elements (e.g.
      // <zen-code-block>{{ sample }}</zen-code-block>) must be populated before
      // the parent element is connected to the document.
      try {
        const init = evaluate(ctx, locals);
        node.data = init;
        last = init;
      } catch {
        last = null;
      }
      parent.insertBefore(node, before);
      return {
        update() {
          const next = evaluate(ctx, locals);
          if (next !== last) {
            last = next;
            node.data = next;
          }
        },
        destroy() {
          node.remove();
        },
      };
    },
  };
}

/* ---- element ---- */
const TRANSLATION_INPUTS = new Set(['zen-t', 'zen-t-name', 'zen-t-count', 'zen-t-params']);

function compileElement(d: any): CompiledNode {
  // ["e", tag, attrs|null, inputs, outputs, refs, children, svg?]
  const tag: string = d[1];
  const attrs: Record<string, string> = d[2] || {};
  const inputsRaw: any[] = d[3] || [];
  const outputsRaw: any[] = d[4] || [];
  const refs: string[] = d[5] || [];
  const children: CompiledNode[] = compileNodes(d[6] || []);
  const isSvg = !!d[7];

  const staticClass: string = attrs['class'] || '';
  const translated = Object.prototype.hasOwnProperty.call(attrs, 'zen-t');

  type Input = {
    type: number;
    name: string;
    fn: Function;
    unit: string | null;
  };
  const inputs: Input[] = inputsRaw.map((i) => ({
    type: i[0],
    name: i[1],
    fn: compileExpr(i[2]),
    unit: i[3] !== undefined && i[3] !== null ? i[3] : null,
  }));
  const hasClassBinding = inputs.some((i) => i.type === 2 || i.type === 4);
  const classToggles = inputs.filter((i) => i.type === 2);
  const classStringInput = inputs.find((i) => i.type === 4);

  type Output = { event: string; modifiers: string[]; fn: Function };
  const outputs: Output[] = outputsRaw.map((o) => {
    const [event, ...modifiers] = String(o[0]).split('.');
    return { event, modifiers, fn: compileStmts(o[1]) };
  });

  const transKeyInput = inputs.find((i) => i.name === 'zen-t');
  const transNameInput = inputs.find((i) => i.name === 'zen-t-name');
  const transCountInput = inputs.find((i) => i.name === 'zen-t-count');
  const transParamsInput = inputs.find((i) => i.name === 'zen-t-params');

  return {
    create(ctx, locals, parent, before) {
      const el: Element = isSvg
        ? document.createElementNS(SVG_NS, tag)
        : document.createElement(tag);

      // static attributes
      for (const name of Object.keys(attrs)) {
        try {
          el.setAttribute(name, attrs[name]);
        } catch {
          /* ignore invalid attribute names */
        }
      }
      // template references
      for (const ref of refs) ctx.refs[ref] = el;

      // children are created while `el` is still detached, so custom elements
      // connected on insertion already see their projected content.
      const childViews: View[] = [];
      for (const child of children) {
        const v = child.create(ctx, locals, el, null);
        childViews.push(v);
        v.update();
      }

      // events
      const disposers: Array<() => void> = [];
      for (const out of outputs) {
        const listener = (event: Event) => {
          if (ctx.destroyed) return;
          if (out.modifiers.includes('prevent')) event.preventDefault();
          if (out.modifiers.includes('stop')) event.stopPropagation();
          const keyMod = out.modifiers.find((m) =>
            ['enter', 'escape', 'space', 'tab', 'delete', 'backspace'].includes(m),
          );
          if (keyMod) {
            const key = (event as KeyboardEvent).key;
            const map: Record<string, string[]> = {
              enter: ['Enter'],
              escape: ['Escape', 'Esc'],
              space: [' ', 'Spacebar'],
              tab: ['Tab'],
              delete: ['Delete'],
              backspace: ['Backspace'],
            };
            if (!map[keyMod].includes(key)) return;
          }
          runInCtx(ctx, () => {
            try {
              out.fn(scopeOf(ctx, locals), zenPipe, event);
            } catch (err) {
              console.error('[zen-doc] event handler error:', err);
            }
          });
          ctx.dirty = true;
          flushCtx(ctx);
        };
        // `zen-*` custom events are dispatched on the element itself.
        el.addEventListener(out.event, listener);
        disposers.push(() => el.removeEventListener(out.event, listener));
      }

      parent.insertBefore(el, before);

      // last applied values for idempotent updates (polling re-renders often)
      const prevValues: Record<number, any> = {};
      let lastClass: string | null = null;
      const prevStyles: Record<number, string | null> = {};
      const prevAttrs: Record<number, string | null> = {};

      return {
        update() {
          // children first: e.g. <select> options must exist before [value] sync
          for (const v of childViews) v.update();

          let transKey: unknown = translated ? attrs['zen-t'] : undefined;
          let transName: unknown = translated ? attrs['zen-t-name'] : undefined;
          let transCount: unknown = translated ? attrs['zen-t-count'] : undefined;
          let transParams: any = undefined;

          let classValue: unknown = classStringInput
            ? evalExpr(classStringInput.fn, ctx, locals)
            : undefined;

          for (let idx = 0; idx < inputs.length; idx++) {
            const inp = inputs[idx];
            const type = inp.type;
            if (type === 0 && TRANSLATION_INPUTS.has(inp.name)) {
              const v = evalExpr(inp.fn, ctx, locals);
              if (inp.name === 'zen-t') transKey = v;
              else if (inp.name === 'zen-t-name') transName = v;
              else if (inp.name === 'zen-t-count') transCount = v;
              else transParams = v;
              continue;
            }
            if (type === 4) continue; // [class] handled below
            const value = evalExpr(inp.fn, ctx, locals);
            if (type === 2) continue; // class toggles handled below
            if (type === 1) {
              // [attr.x]
              const next = value === null || value === undefined ? null : String(value);
              if (prevAttrs[idx] !== next) {
                prevAttrs[idx] = next;
                if (next === null) el.removeAttribute(inp.name);
                else el.setAttribute(inp.name, next);
              }
              continue;
            }
            if (type === 3) {
              // [style.x] / [style.x.unit]
              const nextV =
                value === null || value === undefined || value === ''
                  ? null
                  : inp.unit
                    ? String(value) + inp.unit
                    : String(value);
              if (prevStyles[idx] !== nextV) {
                prevStyles[idx] = nextV;
                const styleEl = el as HTMLElement;
                if (nextV === null) styleEl.style.removeProperty(inp.name);
                else styleEl.style.setProperty(inp.name, nextV);
              }
              continue;
            }
            // type === 0 : DOM property
            const hasPrev = idx in prevValues;
            const prev = prevValues[idx];
            if (hasPrev && Object.is(prev, value)) continue;
            prevValues[idx] = value;
            applyProperty(el, inp.name, value);
          }

          // class bindings: static class + [class] string + [class.x] toggles
          if (hasClassBinding) {
            let cls = staticClass;
            if (classValue !== null && classValue !== undefined && classValue !== '') {
              cls = cls ? cls + ' ' + String(classValue) : String(classValue);
            }
            for (let t = 0; t < classToggles.length; t++) {
              const toggle = classToggles[t];
              // find its index in inputs for prev cache? class toggles are booleans
              const on = !!evalExpr(toggle.fn, ctx, locals);
              const token = toggle.name;
              const tokens = cls.split(/\s+/).filter(Boolean);
              const has = tokens.includes(token);
              if (on && !has) {
                tokens.push(token);
                cls = tokens.join(' ');
              } else if (!on && has) {
                cls = tokens.filter((x) => x !== token).join(' ');
              }
            }
            if (cls !== lastClass) {
              lastClass = cls;
              if (isSvg) el.setAttribute('class', cls);
              else el.setAttribute('class', cls);
            }
          }

          // `zen-t` directive translation
          if (translated || transKey !== undefined) {
            if (transKey) {
              const merged: Record<string, string | number> = {
                ...(transParams && typeof transParams === 'object' ? transParams : {}),
              };
              if (transName !== undefined) merged['name'] = transName as string | number;
              if (transCount !== undefined) merged['count'] = transCount as number;
              const text = ZenI18n.t(String(transKey), merged);
              if (el.textContent !== text) el.textContent = text;
            }
          }
        },
        destroy() {
          for (const d of disposers) d();
          for (const v of childViews) v.destroy();
          el.remove();
        },
      };
    },
  };
}

function applyProperty(el: Element, name: string, value: unknown): void {
  if (name === 'innerHTML') {
    const html = value === null || value === undefined ? '' : String(value);
    if (el.innerHTML !== html) el.innerHTML = html;
    return;
  }
  if (name === 'value') {
    const s = value === null || value === undefined ? '' : String(value);
    const anyEl = el as any;
    if (anyEl.value !== s) {
      try {
        anyEl.value = s;
      } catch {
        el.setAttribute('value', s);
      }
    }
    return;
  }
  if (name === 'checked' || name === 'disabled') {
    const b = !!value;
    if ((el as any)[name] !== b) {
      try {
        (el as any)[name] = b;
      } catch {
        if (b) el.setAttribute(name, '');
        else el.removeAttribute(name);
      }
    }
    return;
  }
  // Generic property if it exists on the element, otherwise an attribute.
  if (name in el) {
    try {
      if ((el as any)[name] !== value) (el as any)[name] = value;
      return;
    } catch {
      /* fall through to attribute */
    }
  }
  if (value === null || value === undefined) {
    el.removeAttribute(name);
  } else {
    const s = String(value);
    if (el.getAttribute(name) !== s) el.setAttribute(name, s);
  }
}

/* ---- @if ---- */
function compileIf(branchesRaw: any[]): CompiledNode {
  // branches: [[exprCode|null, alias|null, children], ...]
  const branches = branchesRaw.map((b) => ({
    fn: b[0] !== null ? compileExpr(b[0]) : null,
    alias: b[1] as string | null,
    children: compileNodes(b[2] || []),
  }));

  return {
    create(ctx, locals, parent, before) {
      const anchor = document.createComment('if');
      parent.insertBefore(anchor, before);
      let active = -1;
      let activeViews: View[] = [];
      let activeLocals: Record<string, any> = locals;

      const clear = () => {
        for (const v of activeViews) v.destroy();
        activeViews = [];
      };

      return {
        update() {
          let next = -1;
          let nextVal: unknown = undefined;
          for (let i = 0; i < branches.length; i++) {
            const b = branches[i];
            if (b.fn === null) {
              next = i;
              break;
            }
            const v = evalExpr(b.fn, ctx, locals);
            if (v) {
              next = i;
              nextVal = v;
              break;
            }
          }
          if (next !== active) {
            clear();
            active = next;
            if (next !== -1) {
              const b = branches[next];
              activeLocals = b.alias !== null ? Object.create(locals) : locals;
              if (b.alias !== null) activeLocals[b.alias] = nextVal;
              for (const child of b.children) {
                const v = child.create(ctx, activeLocals, parent, anchor);
                activeViews.push(v);
                v.update();
              }
            }
          } else if (next !== -1) {
            const b = branches[next];
            if (b.alias !== null) activeLocals[b.alias] = nextVal;
            for (const v of activeViews) v.update();
          }
        },
        destroy() {
          clear();
          anchor.remove();
        },
      };
    },
  };
}

/* ---- @for ---- */
type ForEntry = {
  key: unknown;
  locals: Record<string, any>;
  views: View[];
  start: Comment;
  end: Comment;
};

function compileFor(d: any): CompiledNode {
  // ["for", itemName, exprCode, trackCode, children, emptyChildren|null]
  const itemName: string = d[1];
  const sourceFn = compileExpr(d[2]);
  const trackFn = compileExpr(d[3]);
  const children: CompiledNode[] = compileNodes(d[4] || []);
  const emptyChildren: CompiledNode[] | null = d[5] ? compileNodes(d[5]) : null;

  return {
    create(ctx, locals, parent, before) {
      const anchor = document.createComment('for');
      parent.insertBefore(anchor, before);
      let entries: ForEntry[] = [];
      let emptyViews: View[] = [];
      let emptyShown = false;

      const createEntry = (item: unknown, index: number, count: number): ForEntry => {
        const itemLocals: Record<string, any> = Object.create(locals);
        itemLocals[itemName] = item;
        itemLocals['$index'] = index;
        itemLocals['$count'] = count;
        itemLocals['$first'] = index === 0;
        itemLocals['$last'] = index === count - 1;
        itemLocals['$even'] = index % 2 === 0;
        itemLocals['$odd'] = index % 2 === 1;
        const start = document.createComment('for-item');
        const end = document.createComment('/for-item');
        parent.insertBefore(start, anchor);
        parent.insertBefore(end, anchor);
        const views: View[] = [];
        for (const child of children) {
          const v = child.create(ctx, itemLocals, parent, end);
          views.push(v);
        }
        return { key: undefined, locals: itemLocals, views, start, end };
      };

      const destroyEntry = (entry: ForEntry) => {
        for (const v of entry.views) v.destroy();
        entry.start.remove();
        entry.end.remove();
      };

      const moveEntryBeforeAnchor = (entry: ForEntry) => {
        const nodes: Node[] = [];
        let n: Node | null = entry.start;
        while (n) {
          nodes.push(n);
          if (n === entry.end) break;
          n = n.nextSibling;
        }
        // Skip nodes before anchor region? Nodes between start and end are the
        // entry's own nodes (children were inserted before `end`).
        for (const x of nodes) parent.insertBefore(x, anchor);
      };

      const setContextVars = (entry: ForEntry, index: number, count: number) => {
        const l = entry.locals;
        l['$index'] = index;
        l['$count'] = count;
        l['$first'] = index === 0;
        l['$last'] = index === count - 1;
        l['$even'] = index % 2 === 0;
        l['$odd'] = index % 2 === 1;
      };

      return {
        update() {
          const raw = evalExpr(sourceFn, ctx, locals);
          const items: unknown[] = raw
            ? Array.isArray(raw)
              ? raw
              : typeof (raw as any)[Symbol.iterator] === 'function'
                ? Array.from(raw as Iterable<unknown>)
                : []
            : [];
          const count = items.length;

          if (count === 0) {
            for (const e of entries) destroyEntry(e);
            entries = [];
            if (emptyChildren && !emptyShown) {
              emptyShown = true;
              for (const child of emptyChildren) {
                const v = child.create(ctx, locals, parent, anchor);
                emptyViews.push(v);
                v.update();
              }
            } else if (emptyChildren) {
              for (const v of emptyViews) v.update();
            }
            return;
          }

          if (emptyShown) {
            for (const v of emptyViews) v.destroy();
            emptyViews = [];
            emptyShown = false;
          }

          // compute keys and reconcile by key
          const oldByKey = new Map<unknown, ForEntry[]>();
          for (const e of entries) {
            const arr = oldByKey.get(e.key);
            if (arr) arr.push(e);
            else oldByKey.set(e.key, [e]);
          }
          const used = new Set<ForEntry>();
          const nextEntries: ForEntry[] = [];

          for (let index = 0; index < count; index++) {
            const item = items[index];
            // track expression sees the item scope + context vars
            const trackLocals: Record<string, any> = Object.create(locals);
            trackLocals[itemName] = item;
            trackLocals['$index'] = index;
            trackLocals['$count'] = count;
            trackLocals['$first'] = index === 0;
            trackLocals['$last'] = index === count - 1;
            trackLocals['$even'] = index % 2 === 0;
            trackLocals['$odd'] = index % 2 === 1;
            let key: unknown;
            try {
              key = trackFn(scopeOf(ctx, trackLocals), zenPipe, undefined);
            } catch {
              key = index;
            }
            let entry: ForEntry | undefined;
            const bucket = oldByKey.get(key);
            if (bucket && bucket.length) {
              entry = bucket.shift();
              if (entry) used.add(entry);
            }
            if (!entry) {
              entry = createEntry(item, index, count);
            } else {
              entry.locals[itemName] = item;
              setContextVars(entry, index, count);
            }
            entry.key = key;
            nextEntries.push(entry);
          }

          // destroy unused old entries
          for (const e of entries) {
            if (!used.has(e)) destroyEntry(e);
          }

          // Reposition all entries in order before the anchor.
          for (const e of nextEntries) moveEntryBeforeAnchor(e);

          entries = nextEntries;

          // update views (new entries get their first update after creation)
          for (const e of entries) {
            for (const v of e.views) v.update();
          }
        },
        destroy() {
          for (const e of entries) destroyEntry(e);
          entries = [];
          for (const v of emptyViews) v.destroy();
          emptyViews = [];
          anchor.remove();
        },
      };
    },
  };
}

/* ------------------------------------------------------------------ */
/* Style injection                                                      */
/* ------------------------------------------------------------------ */

const injectedStyles = new Set<string>();

function injectStyles(styles: string[] | undefined): void {
  if (!styles || !styles.length) return;
  for (const css of styles) {
    if (!css || injectedStyles.has(css)) continue;
    injectedStyles.add(css);
    const style = document.createElement('style');
    style.setAttribute('data-zen-doc-style', '');
    style.textContent = css;
    document.head.appendChild(style);
  }
}

/* ------------------------------------------------------------------ */
/* mount / unmount                                                      */
/* ------------------------------------------------------------------ */

const compiledCache = new WeakMap<object, CompiledNode[]>();

export interface DocClass {
  new (): any;
  __zenTemplate?: any[];
  __zenStyles?: string[];
}

export interface MountedDoc {
  destroy(): void;
  readonly ctx: Ctx;
}

let helpersRegistered = false;
export function markHelpersRegistered(): void {
  helpersRegistered = true;
}

export function mountDoc(Cls: DocClass, host: HTMLElement): MountedDoc {
  if (typeof document === 'undefined') {
    return { destroy() {}, ctx: null as any };
  }
  if (!helpersRegistered) {
    // helpers are registered by helpers.ts itself when imported; this is just
    // a safety net for orders where runtime is imported alone.
    registerComponents();
  }

  injectStyles(Cls.__zenStyles);

  const compHost = document.createElement('div');
  compHost.className = 'zen-doc-host';
  host.appendChild(compHost);

  const ctx: Ctx = {
    inst: null,
    host: compHost,
    refs: {},
    dirty: false,
    destroyed: false,
    pendingEffects: new Set(),
    effects: new Set(),
    cleanups: [],
    rootViews: [],
    rootLocals: {},
    renderReaction: null as any,
    pollTimer: null,
  };
  ctx.renderReaction = new Reaction(() => {
    for (const v of ctx.rootViews) v.update();
  }, 'render', ctx);

  // Instantiate the doc class (field initializers may call inject()/viewChild()).
  ctx.inst = runInCtx(ctx, () => new Cls());
  const inst = ctx.inst;

  // Lifecycle: ngOnInit
  if (typeof inst.ngOnInit === 'function') {
    runInCtx(ctx, () => {
      try {
        inst.ngOnInit();
      } catch (err) {
        console.error('[zen-doc] ngOnInit error:', err);
      }
    });
  }

  // Compile template & build root views (initial values are rendered on mount).
  if (!compiledCache.has(Cls)) {
    compiledCache.set(Cls, compileNodes(Cls.__zenTemplate || []));
  }
  ctx.compiled = compiledCache.get(Cls);
  runInCtx(ctx, () => {
    for (const node of ctx.compiled as CompiledNode[]) {
      let view: View;
      try {
        view = node.create(ctx, ctx.rootLocals, compHost, null);
        ctx.rootViews.push(view);
        view.update();
      } catch (err) {
        console.error('[zen-doc] initial render error:', err);
      }
    }
  });

  // Retranslate `zen-t` elements when the shared I18n locale changes.
  try {
    const unsub = ZenI18n.localeSignal.subscribe(() => invalidateCtx(ctx));
    if (typeof unsub === 'function') ctx.cleanups.push(unsub);
  } catch {
    /* locale subscription is best-effort */
  }

  liveCtxs.add(ctx);

  // Run initial effects and any pending re-render they triggered.
  flushCtx(ctx);

  // Lifecycle: ngAfterViewInit
  if (typeof inst.ngAfterViewInit === 'function') {
    runInCtx(ctx, () => {
      try {
        inst.ngAfterViewInit();
      } catch (err) {
        console.error('[zen-doc] ngAfterViewInit error:', err);
      }
    });
    flushCtx(ctx);
  }

  // Low-frequency poll: syncs plain (non-signal) fields mutated by timers.
  ctx.pollTimer = setInterval(() => {
    if (ctx.destroyed || !liveCtxs.has(ctx)) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    renderNow(ctx);
  }, 450);

  let destroyed = false;
  const destroy = () => {
    if (destroyed) return;
    destroyed = true;
    ctx.destroyed = true;
    liveCtxs.delete(ctx);
    if (ctx.pollTimer) {
      clearInterval(ctx.pollTimer);
      ctx.pollTimer = null;
    }
    try {
      if (inst && typeof inst.ngOnDestroy === 'function') {
        runInCtx(ctx, () => inst.ngOnDestroy());
      }
    } catch (err) {
      console.error('[zen-doc] ngOnDestroy error:', err);
    }
    for (const eff of Array.from(ctx.effects)) eff.dispose();
    ctx.effects.clear();
    ctx.pendingEffects.clear();
    for (const cleanup of ctx.cleanups) {
      try {
        cleanup();
      } catch {
        /* ignore */
      }
    }
    ctx.cleanups = [];
    for (const v of ctx.rootViews) {
      try {
        v.destroy();
      } catch {
        /* ignore */
      }
    }
    ctx.rootViews = [];
    ctx.refs = {};
    compHost.remove();
  };

  return { destroy, ctx };
}

/** Ensure shared custom elements are registered (idempotent). */
export function ensureZenElements(): void {
  registerComponents();
}
