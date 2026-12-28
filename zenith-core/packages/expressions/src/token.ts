// packages/expressions/src/token.ts
//
// توکن‌های lexer (TokenType/Token + جدول punctuator) — استخراج مکانیکی از
// lexer.ts بدون تغییر رفتار (#40، code-first: نوشته‌شده، اجرا نشده).

/**
 * نوع هر Token در خروجی Lexer.
 *
 * چرا enum به جای string union؟
 *   - Performance: مقایسه‌ی عددی در Parser سریع‌تر است.
 *   - Memory: V8 در حالت استفاده از enum، type narrowing بهتری انجام می‌دهد.
 *
 * سطح پایین — خانهٔ canonical ‏`@zenith/expressions/internal` است. @internal
 */
export enum TokenType {
  /** The `Number` enum member. */
  Number,
  /** The `String` enum member. */
  String,
  /** The `Identifier` enum member. */
  Identifier,
  /** The `Punctuator` enum member. */
  Punctuator,
  /** The `EOF` enum member. */
  EOF,
}

/**
 * ساختار یک Token.
 *
 * فیلدهای start و end برای Error Reporting دقیق به کار می‌روند
 * (مثلاً "Error at position 12-15: Unexpected ')'").
 *
 * سطح پایین — خانهٔ canonical ‏`@zenith/expressions/internal` است. @internal
 */
export type Token = {
  /** The `start` property. */
  start: number; /** The `end` property. */
  end: number;
} & (
  | {
      /** The `type` property. */
      type: TokenType.Number; /** The `value` property. */
      value: number;
    }
  | {
      /** The `type` property. */
      type:
        TokenType.String | TokenType.Identifier | TokenType.Punctuator; /** The `value` property. */
      value: string;
    }
  | {
      /** The `type` property. */
      type: TokenType.EOF; /** The `value` property. */
      value: null;
    }
);

/**
 * لیست تمام عملگرها و علائم نگارشی پشتیبانی‌شده.
 *
 * ترتیب در اینجا مهم نیست چون SORTED_PUNCTUATORS در زمان بارگذاری ماژول
 * به ترتیب طول نزولی مرتب می‌شود تا Greedy Matching درست کار کند.
 *
 * چرا ترتیب طول نزولی؟
 *   وقتی به "===" می‌رسیم، ابتدا باید "===" را match کنیم نه "==" را.
 *   اگر "==" اول match شود، "=" باقی می‌ماند که معنا ندارد.
 */
export const PUNCTUATORS = [
  '+',
  '-',
  '*',
  '/',
  '%',
  '??',
  '?.',
  '=>',
  '==',
  '===',
  '!=',
  '!==',
  '<',
  '>',
  '<=',
  '>=',
  '&&',
  '||',
  '!',
  '?',
  ':',
  '.',
  ',',
  '(',
  ')',
  '[',
  ']',
  '{',
  '}',
];

// Pre-sort برای جلوگیری از sort در هر iteration حلقه
/** The `SORTED_PUNCTUATORS` constant. */
export const SORTED_PUNCTUATORS = [...PUNCTUATORS].sort((a, b) => b.length - a.length);
