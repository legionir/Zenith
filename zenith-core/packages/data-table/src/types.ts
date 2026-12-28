import type { Signal, ReadonlySignal } from '@zenith/state';

/**
 * Represents the `SortDirection` API type.
 *
 * @public
 */
export type SortDirection = 'asc' | 'desc' | null;

/**
 * Represents the `ColumnSort` API type.
 *
 * @public
 */
export interface ColumnSort {
  /** The `key` property. */
  key: string;
  /** The `direction` property. */
  direction: SortDirection;
}

/**
 * Represents the `ColumnFilter` API type.
 *
 * @public
 */
export interface ColumnFilter {
  /** The `key` property. */
  key: string;
  /** The `value` property. */
  value: string;
  /** The `operator` property. */
  operator?: 'contains' | 'equals' | 'startsWith' | 'endsWith' | 'greaterThan' | 'lessThan';
}

/**
 * Represents the `ColumnDef` API type.
 *
 * @public
 */
export interface ColumnDef<T = Record<string, unknown>> {
  /** Unique key for the column */
  key: string;
  /** Display title */
  title: string;
  /** Property path in data object (supports dot notation for nested) */
  dataIndex?: string;
  /** Custom render function */
  render?: (value: unknown, row: T, index: number) => string | HTMLElement;
  /** Enable sorting on this column */
  sortable?: boolean;
  /** Enable filtering on this column */
  filterable?: boolean;
  /** Column width */
  width?: string | number;
  /** Text alignment */
  align?: 'left' | 'center' | 'right';
  /** Is column editable */
  editable?: boolean;
  /** Editor type for inline editing */
  editor?: 'text' | 'number' | 'select' | 'checkbox' | 'date';
  /** Options for select editor */
  editorOptions?: Array<{ label: string; value: unknown }>;
  /** Hide column */
  hidden?: boolean;
  /** Group name for column grouping */
  group?: string;
  /** Custom class for column cells */
  className?: string;
}

/**
 * Represents the `DataTableOptions` API type.
 *
 * @public
 */
export interface DataTableOptions<T = Record<string, unknown>> {
  /** Table columns definition */
  columns: ColumnDef<T>[];
  /** Initial data */
  data?: T[];
  /** Unique identifier field for rows */
  rowKey?: string;
  /** Pagination configuration */
  pagination?: {
    enabled: boolean;
    pageSize: number;
    pageSizeOptions?: number[];
  };
  /** Sorting configuration */
  sorting?: {
    enabled: boolean;
    multiColumn?: boolean;
    initial?: ColumnSort[];
  };
  /** Filtering configuration */
  filtering?: {
    enabled: boolean;
    globalSearch?: boolean;
  };
  /** Selection configuration */
  selection?: {
    enabled: boolean;
    mode?: 'single' | 'multiple';
  };
  /** Inline editing configuration */
  editing?: {
    enabled: boolean;
    mode?: 'cell' | 'row';
    onSave?: (row: T, changes: Partial<T>) => Promise<void> | void;
  };
  /** Column groups (for header grouping) */
  columnGroups?: Array<{
    title: string;
    columns: string[];
  }>;
  /** #131: مجازی‌سازی ردیف‌ها برای جداول بزرگ (۱۰۰k+ ردیف) */
  virtual?:
    | boolean
    | {
        rowHeight?: number;
        overscan?: number;
        viewportHeight?: number;
      };
}

/**
 * #131: پنجرهٔ مجازی‌سازی ردیف‌های جدول
 *
 * @public
 */
export interface DataTableVirtualWindow<T = Record<string, unknown>> {
  /** The `startIndex` property. */
  startIndex: number;
  /** The `endIndex` property. */
  endIndex: number;
  /** The `offsetTop` property. */
  offsetTop: number;
  /** The `totalHeight` property. */
  totalHeight: number;
  /** The `visibleRows` property. */
  visibleRows: T[];
}

/**
 * #131: گزینه‌های خروجی CSV جدول
 *
 * @public
 */
export interface CsvExportOptions {
  /** The `filename` property. */
  filename?: string;
  /** The `includeHeaders` property. */
  includeHeaders?: boolean;
  /** The `separator` property. */
  separator?: string;
  /** افزودن UTF-8 BOM (`\uFEFF`) برای نمایش صحیح فارسی در Excel */
  bom?: boolean;
  /** انتخاب کلید ستون‌های خاص */
  columns?: string[];
  /** فقط ردیف‌های انتخاب‌شده خروجی گرفته شوند */
  selectedOnly?: boolean;
  /** آیا فایل در مرورگر دانلود شود؟ (پیش‌فرض: false در صورت فراخوانی برنامه‌نویسی) */
  download?: boolean;
}

/** Canonical column-filter configuration. @public */
export interface ColumnFilterOptions {
  /** The `value` property. */
  value: string;
  /** The `operator` property. */
  operator?: ColumnFilter['operator'];
}

/**
 * Represents the `DataTableApi` API type.
 *
 * @public
 */
export interface DataTableApi<T = Record<string, unknown>> {
  // === Data ===
  /** Raw data */
  data: Signal<T[]>;
  /** Processed data after filtering/sorting */
  filteredData: ReadonlySignal<T[]>;
  /** Data for current page */
  pageData: ReadonlySignal<T[]>;
  /** Set new data */
  setData: (data: T[]) => void;
  /** Update a single row */
  updateRow: (key: unknown, changes: Partial<T>) => void;
  /** Append rows */
  appendRows: (rows: T[]) => void;
  /** Remove rows */
  removeRows: (keys: unknown[]) => void;

  // === Columns ===
  /** The `columns` property. */
  columns: Signal<ColumnDef<T>[]>;
  /** The `visibleColumns` property. */
  visibleColumns: ReadonlySignal<ColumnDef<T>[]>;
  /** The `toggleColumn` property. */
  toggleColumn: (key: string, visible?: boolean) => void;

  // === Sorting ===
  /** The `sortState` property. */
  sortState: Signal<ColumnSort[]>;
  /** The `sort` property. */
  sort: (key: string, direction?: SortDirection) => void;
  /** The `clearSort` property. */
  clearSort: () => void;

  // === Filtering ===
  /** The `globalSearch` property. */
  globalSearch: Signal<string>;
  /** The `columnFilters` property. */
  columnFilters: Signal<ColumnFilter[]>;
  /** Handles the `setColumnFilter` operation. */
  setColumnFilter(key: string, options: ColumnFilterOptions): void;
  /**
   * Handles the `setColumnFilter` operation.
   *
   * @deprecated Use setColumnFilter(key, \{ value, operator \}) (ZEN-DEPR-089).
   */
  setColumnFilter(key: string, value: string, operator?: ColumnFilter['operator']): void;
  /** The `clearFilters` property. */
  clearFilters: () => void;

  // === Pagination ===
  /** The `currentPage` property. */
  currentPage: Signal<number>;
  /** The `pageSize` property. */
  pageSize: Signal<number>;
  /** The `totalPages` property. */
  totalPages: ReadonlySignal<number>;
  /** The `totalRows` property. */
  totalRows: ReadonlySignal<number>;
  /** The `goToPage` property. */
  goToPage: (page: number) => void;
  /** The `nextPage` property. */
  nextPage: () => void;
  /** The `previousPage` property. */
  previousPage: () => void;
  /** The `setPageSize` property. */
  setPageSize: (size: number) => void;

  // === Selection ===
  /** The `selectedRows` property. */
  selectedRows: Signal<Set<unknown>>;
  /** The `selectedRowData` property. */
  selectedRowData: ReadonlySignal<T[]>;
  /** The `isRowSelected` property. */
  isRowSelected: (key: unknown) => boolean;
  /** The `toggleRowSelection` property. */
  toggleRowSelection: (key: unknown) => void;
  /** The `selectAll` property. */
  selectAll: () => void;
  /** The `clearSelection` property. */
  clearSelection: () => void;

  // === Editing ===
  /** The `editingCell` property. */
  editingCell: Signal<{ rowKey: unknown; columnKey: string } | null>;
  /** The `startEditing` property. */
  startEditing: (rowKey: unknown, columnKey: string) => void;
  /** The `cancelEditing` property. */
  cancelEditing: () => void;
  /** The `saveEditing` property. */
  saveEditing: (value: unknown) => Promise<void>;

  // === Export ===
  /** The `exportToCSV` property. */
  exportToCSV: (
    filename?: string,
    options?: { includeHeaders?: boolean; separator?: string },
  ) => void;
  /** #131: خروجی استاندارد CSV با پشتیبانی از BOM فارسی، انتخاب ستون/ردیف و escape کامل */
  exportCsv: (options?: CsvExportOptions) => string;
  /** The `exportToJSON` property. */
  exportToJSON: (filename?: string) => void;

  // === Virtualization & ARIA Grid (#131) ===
  /** The `virtualWindow` property. */
  virtualWindow: ReadonlySignal<DataTableVirtualWindow<T>>;
  /** The `setScrollTop` property. */
  setScrollTop: (scrollTop: number) => void;
  /** The `renderAriaGrid` property. */
  renderAriaGrid: (container: HTMLElement) => () => void;

  // === State ===
  /** The `getState` property. */
  getState: () => DataTableState;
  /** The `loadState` property. */
  loadState: (state: DataTableState) => void;
  /** The `reset` property. */
  reset: () => void;
}

/**
 * Represents the `DataTableState` API type.
 *
 * @public
 */
export interface DataTableState {
  /** The `sort` property. */
  sort: ColumnSort[];
  /** The `filters` property. */
  filters: ColumnFilter[];
  /** The `globalSearch` property. */
  globalSearch: string;
  /** The `page` property. */
  page: number;
  /** The `pageSize` property. */
  pageSize: number;
  /** The `selectedRows` property. */
  selectedRows: unknown[];
  /** The `hiddenColumns` property. */
  hiddenColumns: string[];
}
