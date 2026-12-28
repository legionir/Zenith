import { FORBIDDEN_TAGS, ALLOWED_TAGS } from './html-policy';
import { isAttributeDangerous } from './html-attributes';
import { parseInertHTML } from './parse-inert';

/**
 * Sanitize an HTML string.
 *
 * In a DOM environment, HTML is parsed inertly and cleaned against the
 * sanitizer policy. Without `DOMParser`, the default is fail-closed: the
 * input is HTML-escaped into safe text. The legacy regex fallback is only
 * available with `{ unsafeRegexFallback: true }`.
 * @public
 */
export function sanitizeHTML(dirty: string, options: SanitizeOptions = {}): string {
  if (!dirty || typeof dirty !== 'string') return '';

  // BUG-SEC-02 FIX: SSR fallback - try DOMParser first
  if (typeof DOMParser !== 'undefined') {
    // Browser environment - use DOMParser
    const doc = parseInertHTML(dirty);

    // BUG-10 FIX (v1.2.2): doc.body می‌تواند null باشد وقتی HTML شامل <frameset>
    // است (که <body> را با <frameset> جایگزین می‌کند). قبلاً cleanNode(doc.body)
    // در این حالت TypeError پرتاب می‌کرد. حالا به‌جای body، از documentElement
    // به‌عنوان fallback استفاده می‌کنیم.
    const root = doc.body || doc.documentElement;
    cleanNode(root);

    return (root as Element).innerHTML;
  }

  // D-08 fail-closed: without a DOM parser, return escaped text. The legacy
  // regex path is not DOM-equivalent and is opt-in only.
  return nonDomSanitize(dirty, options);
}

/**
 * Handles the `sanitizeHTMLInDocument` operation.
 *
 * @public
 */
export function sanitizeHTMLInDocument(dirty: string, document: Document): string {
  if (!dirty || typeof dirty !== 'string') return '';
  const root = document.createElement('div');
  root.innerHTML = dirty;
  cleanNode(root);
  return root.innerHTML;
}

/**
 * Represents the `SanitizeOptions` API type.
 *
 * @public
 */
export interface SanitizeOptions {
  /** تگ‌های اضافی که باید مجاز باشند (از لیست ممنوعه خارج شوند). */
  allowTags?: string[];
  /** تگ‌های اضافی که باید ممنوع باشند. */
  forbidTags?: string[];
  /** آیا \<form\> مجاز باشد؟ (پیش‌فرض: false) */
  allowForms?: boolean;
  /**
   * D-08: opt-in to the unsafe legacy regex fallback when `DOMParser` is
   * unavailable. Default `false` returns HTML-escaped text (fail-closed).
   * The regex path is not DOM-equivalent; use only for backwards
   * compatibility in trusted non-DOM environments.
   */
  unsafeRegexFallback?: boolean;
}

/**
 * Sanitize HTML with an explicit allow/forbid policy.
 *
 * Without `DOMParser`, the default is fail-closed HTML escaping; pass
 * `{ unsafeRegexFallback: true }` for the deprecated legacy regex output.
 * @public
 */
export function sanitizeHTMLWithOptions(dirty: string, options: SanitizeOptions = {}): string {
  // BUG-SEC-03: اصلاح sanitizeHTMLWithOptions — ورودی خالی یا غیررشته‌ای امن
  // برمی‌گردد و policy (تگ‌ها و attributeهای مجاز) پیش از خروجی اعمال می‌شود.
  if (!dirty || typeof dirty !== 'string') return '';

  // BUG-SEC-02 FIX: SSR fallback - try DOMParser first
  if (typeof DOMParser === 'undefined') {
    return nonDomSanitize(dirty, options);
  }

  // Build customized forbidden and allowed tag sets
  const forbidden = new Set(FORBIDDEN_TAGS);
  const allowed = new Set(ALLOWED_TAGS);

  // If allowForms=true, remove <form> from forbidden
  if (options.allowForms) {
    forbidden.delete('FORM');
  }

  // Add extra forbidden tags
  if (options.forbidTags) {
    for (const tag of options.forbidTags) {
      forbidden.add(tag.toUpperCase());
      // Also remove from allowed if present
      allowed.delete(tag.toUpperCase());
    }
  }

  // Allow extra tags (remove from forbidden, add to allowed)
  if (options.allowTags) {
    for (const tag of options.allowTags) {
      const upperTag = tag.toUpperCase();
      forbidden.delete(upperTag);
      allowed.add(upperTag);
    }
  }

  const doc = parseInertHTML(dirty);

  // BUG-10 FIX (v1.2.2): doc.body null-check for frameset crash.
  const root = doc.body || doc.documentElement;
  cleanNodeWithOptions(root, forbidden, allowed);

  return (root as Element).innerHTML;
}

function nonDomSanitize(dirty: string, options: SanitizeOptions): string {
  return options.unsafeRegexFallback === true
    ? sanitizeHtmlWithLegacyRegex(dirty)
    : escapeHtmlText(dirty);
}

function escapeHtmlText(html: string): string {
  return html
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * @deprecated Unsafe legacy non-DOM regex fallback. Not DOM-equivalent;
 * fail-open by design. Internal only and opt-in via
 * `SanitizeOptions.unsafeRegexFallback` (D-08).
 */
function sanitizeHtmlWithLegacyRegex(html: string): string {
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
    .replace(/<[^>]*on\w+\s*=[^>]*>/gi, '')
    .replace(/<[^>]*javascript:[^>]*>/gi, '')
    .replace(/<template\b[^<]*(?:(?!<\/template>)<[^<]*)*<\/template>/gi, '')
    .replace(/<svg\b[^<]*(?:(?!<\/svg>)<[^<]*)*<\/svg>/gi, '')
    .replace(/<math\b[^<]*(?:(?!<\/math>)<[^<]*)*<\/math>/gi, '');
}

function cleanNode(node: Node): void {
  // فقط Element Nodes را process می‌کنیم.
  if (node.nodeType !== 1) {
    // Comment nodes را حذف می‌کنیم چون می‌توانند payloads مخرب پنهان کنند
    // (مخصوصاً در IE که comment ها را parse می‌کند).
    if (node.nodeType === 8) {
      node.parentNode?.removeChild(node);
    }
    return;
  }

  const el = node as Element;
  const tagName = el.tagName.toUpperCase();

  // ── ۱. حذف تگ‌های کاملاً ممنوع ──
  if (FORBIDDEN_TAGS.has(tagName)) {
    el.parentNode?.removeChild(el);
    return;
  }

  // ── ۲. بررسی اتریبیوت‌ها ──
  // Array.from برای جلوگیری از تغییر در حین iteration.
  for (const attr of Array.from(el.attributes)) {
    if (isAttributeDangerous(attr.name, attr.value, el)) {
      el.removeAttribute(attr.name);
    }
  }

  // ── ۳. پاکسازی فرزندان (به‌صورت بازگشتی) ──
  // Array.from برای جلوگیری از تغییر در حین iteration (چون ممکن است
  // فرزندی حذف شود).
  for (const child of Array.from(el.childNodes)) {
    cleanNode(child);
  }

  // FIX (v1.2.3): اگر node یک TEMPLATE است، محتوای آن (node.content) هم باید
  // پاکسازی شود. قبلاً محتوای <template> بررسی نمی‌شد، در نتیجه مهاجم می‌توانست
  // payload مخرب را داخل <template> پنهان کند و بعد از clone شدن، اجرا شود.
  if (tagName === 'TEMPLATE') {
    const content = (el as HTMLTemplateElement).content;
    if (content) {
      for (const child of Array.from(content.childNodes)) {
        cleanNode(child);
      }
    }
  }
}

function cleanNodeWithOptions(node: Node, forbidden: Set<string>, allowed: Set<string>): void {
  if (node.nodeType !== 1) {
    if (node.nodeType === 8) {
      node.parentNode?.removeChild(node);
    }
    return;
  }

  const el = node as Element;
  const tagName = el.tagName.toUpperCase();

  if (forbidden.has(tagName) || !allowed.has(tagName)) {
    el.parentNode?.removeChild(el);
    return;
  }

  // FIX (v1.2.3): pass el for data:image/ check on IMG/SOURCE.
  for (const attr of Array.from(el.attributes)) {
    if (isAttributeDangerous(attr.name, attr.value, el)) {
      el.removeAttribute(attr.name);
    }
  }

  for (const child of Array.from(el.childNodes)) {
    cleanNodeWithOptions(child, forbidden, allowed);
  }

  // FIX (v1.2.3): TEMPLATE content must also be sanitized.
  if (tagName === 'TEMPLATE') {
    const content = (el as HTMLTemplateElement).content;
    if (content) {
      for (const child of Array.from(content.childNodes)) {
        cleanNodeWithOptions(child, forbidden, allowed);
      }
    }
  }
}
