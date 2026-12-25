import type { ComponentType, ReactNode } from 'react';
import type { ZenComponent, ZenComponentProps } from '../components';

type CatalogComponent = ComponentType<ZenComponentProps & { children?: ReactNode }>;
const asCatalog = (c: ZenComponent): CatalogComponent =>
  c as unknown as CatalogComponent;
import {
  ZenAccordion,
  ZenAccordionItem,
  ZenAvatar,
  ZenBadge,
  ZenBarcode,
  ZenBreadcrumbs,
  ZenBreadcrumbItem,
  ZenButton,
  ZenCard,
  ZenChart,
  ZenChip,
  ZenCombobox,
  ZenCurrencyInput,
  ZenDataTable,
  ZenDatePicker,
  ZenDialog,
  ZenDivider,
  ZenInput,
  ZenNumberInput,
  ZenOtpInput,
  ZenPinInput,
  ZenQrCode,
  ZenSmartSelect,
  ZenStatCard,
  ZenStepperNav,
  ZenTabs,
  ZenTab,
  ZenTabPanel,
  ZenTagInput,
  ZenTimeline,
  ZenTimelineItem,
  ZenTooltip,
} from '../components';

/** Curated, live-renderable examples for every component family that can be
 *  shown without bespoke data. Other tags are listed in the full catalog. */
export interface CatalogEntry {
  readonly tag: string;
  readonly name: string;
  readonly category: string;
  readonly Component?: CatalogComponent;
  readonly props: Record<string, unknown>;
  readonly children?: string;
  readonly code: string;
}

const entry = (
  tag: string,
  category: string,
  Component: ZenComponent,
  props: Record<string, unknown>,
  children: string | undefined,
  code: string,
): CatalogEntry => ({
  tag,
  name: tag.replace(/^zen-/, ''),
  category,
  Component: asCatalog(Component),
  props,
  children,
  code,
});

export const CATALOG: readonly CatalogEntry[] = [
  entry('zen-button', 'Actions', ZenButton, { variant: 'primary' }, 'دکمهٔ اصلی', `<ZenButton variant="primary">دکمهٔ اصلی</ZenButton>`),
  entry('zen-button', 'Actions', ZenButton, { variant: 'ghost' }, 'دکمهٔ شبح', `<ZenButton variant="ghost">دکمهٔ شبح</ZenButton>`),
  entry('zen-badge', 'Actions', ZenBadge, { variant: 'success' }, 'موجود', `<ZenBadge variant="success">موجود</ZenBadge>`),
  entry('zen-chip', 'Actions', ZenChip, {}, 'برچسب', `<ZenChip>برچسب</ZenChip>`),
  entry('zen-input', 'Forms', ZenInput, { label: 'نام', placeholder: 'نام خود را بنویسید' }, undefined, `<ZenInput label="نام" placeholder="..." />`),
  entry('zen-number-input', 'Forms', ZenNumberInput, { label: 'تعداد', value: '12' }, undefined, `<ZenNumberInput label="تعداد" />`),
  entry('zen-currency-input', 'Forms', ZenCurrencyInput, { label: 'مبلغ (تومان)' }, undefined, `<ZenCurrencyInput label="مبلغ (تومان)" />`),
  entry('zen-smart-select', 'Forms', ZenSmartSelect, { label: 'انتخاب', options: [{ value: 'a', label: 'گزینهٔ الف' }, { value: 'b', label: 'گزینهٔ ب' }] }, undefined, `<ZenSmartSelect options={[{ value: 'a', label: 'الف' }]} />`),
  entry('zen-combobox', 'Forms', ZenCombobox, { label: 'جستجو و انتخاب', options: [{ value: 'a', label: 'الف' }, { value: 'b', label: 'ب' }] }, undefined, `<ZenCombobox options={[...]} />`),
  entry('zen-tag-input', 'Forms', ZenTagInput, { label: 'برچسب‌ها' }, undefined, `<ZenTagInput label="برچسب‌ها" />`),
  entry('zen-date-picker', 'Forms', ZenDatePicker, { label: 'تاریخ' }, undefined, `<ZenDatePicker label="تاریخ" />`),
  entry('zen-otp-input', 'Forms', ZenOtpInput, { length: 4 }, undefined, `<ZenOtpInput length={4} />`),
  entry('zen-pin-input', 'Forms', ZenPinInput, { length: 4 }, undefined, `<ZenPinInput length={4} />`),
  entry('zen-card', 'Layout', ZenCard, { title: 'کارت نمونه' }, 'متن داخل کارت — بدون نیاز به ساخت دستی المنت سفارشی.', `<ZenCard title="کارت نمونه">متن کارت</ZenCard>`),
  entry('zen-stat-card', 'Layout', ZenStatCard, { label: 'نوبت‌های امروز', value: '۴', trendLabel: 'از مجموع ۸ نوبت' }, undefined, `<ZenStatCard label="نوبت‌ها" value="۴" />`),
  entry('zen-divider', 'Layout', ZenDivider, {}, undefined, `<ZenDivider />`),
  entry('zen-avatar', 'Layout', ZenAvatar, { name: 'سارا محمدی' }, undefined, `<ZenAvatar name="سارا محمدی" />`),
  entry('zen-tooltip', 'Layout', ZenTooltip, { content: 'راهنما' }, 'اینجا هاور کن', `<ZenTooltip content="راهنما">اینجا هاور کن</ZenTooltip>`),
  entry('zen-tabs', 'Navigation', ZenTabs, {}, undefined, `<ZenTabs>...</ZenTabs>`),
  entry('zen-breadcrumbs', 'Navigation', ZenBreadcrumbs, {}, undefined, `<ZenBreadcrumbs>...</ZenBreadcrumbs>`),
  entry('zen-stepper-nav', 'Navigation', ZenStepperNav, { currentStep: 1, steps: [{ label: 'گام یک' }, { label: 'گام دو' }] }, undefined, `<ZenStepperNav steps={[...]} />`),
  entry('zen-accordion', 'Navigation', ZenAccordion, {}, undefined, `<ZenAccordion>...</ZenAccordion>`),
  entry('zen-accordion-item', 'Navigation', ZenAccordionItem, { title: 'پرسش نمونه' }, 'پاسخ نمونهٔ آکاردئون.', `<ZenAccordionItem title="پرسش">پاسخ</ZenAccordionItem>`),
  entry('zen-timeline', 'Navigation', ZenTimeline, {}, undefined, `<ZenTimeline>...</ZenTimeline>`),
  entry('zen-timeline-item', 'Navigation', ZenTimelineItem, { title: 'رویداد', description: 'شرح رویداد' }, undefined, `<ZenTimelineItem title="رویداد" />`),
  entry('zen-qr-code', 'Data', ZenQrCode, { value: 'https://example.com' }, undefined, `<ZenQrCode value="https://example.com" />`),
  entry('zen-barcode', 'Data', ZenBarcode, { value: '123456789012' }, undefined, `<ZenBarcode value="123456789012" />`),
  entry(
    'zen-data-table',
    'Data',
    ZenDataTable,
    {
      searchable: true,
      sortable: true,
      columns: [
        { key: 'name', label: 'نام' },
        { key: 'role', label: 'نقش' },
      ],
      data: [
        { name: 'سارا محمدی', role: 'پزشک' },
        { name: 'علی رضایی', role: 'پرستار' },
      ],
    },
    undefined,
    `<ZenDataTable columns={[...]} data={[...]} />`,
  ),
  entry('zen-chart', 'Data', ZenChart, { type: 'bar', data: [{ label: 'الف', value: 10 }, { label: 'ب', value: 20 }] }, undefined, `<ZenChart type="bar" data={[...]} />`),
  entry('zen-dialog', 'Overlay', ZenDialog, { title: 'دیالوگ نمونه' }, 'محتوای دیالوگ. این دیالوگ با ref (show()/close()) باز می‌شود — در دمو از همین الگو استفاده شده است.', `<ZenDialog title="...">...</ZenDialog>`),
];

export const ALL_TAGS: readonly string[] = [
  ...new Set(CATALOG.map((e) => e.tag)),
];
