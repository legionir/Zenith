/** Private analyzed HTML directive operands. @internal */
export interface DirectiveInfo {
  /** The `name` property. */
  name: string;
  /** The `value` property. */
  value: string;
  /** The `raw` property. */
  raw: string;
}
/**
 * Represents the `ElementInfo` API type.
 *
 * @internal
 */
export interface ElementInfo {
  /** tagName. */
  tag: string;
  /** attribute های دایرکتیو. */
  directives: Array<{ name: string; value: string; raw: string }>;
  /** attribute های static. */
  staticAttrs: Array<{ name: string; value: string }>;
  /** متن static داخل عنصر. */
  staticText: string | null;
  /** آیا فرزندان دارد؟ */
  hasChildren: boolean;
}
