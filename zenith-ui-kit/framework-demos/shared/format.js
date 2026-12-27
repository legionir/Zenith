// Framework-agnostic helpers shared by every framework demo.

export const STATUS_META = {
  open: { label: 'باز', variant: 'info' },
  in_progress: { label: 'در حال بررسی', variant: 'warning' },
  resolved: { label: 'حل‌شده', variant: 'success' },
  closed: { label: 'بسته‌شده', variant: 'default' },
};

export const PRIORITY_META = {
  low: { label: 'کم', variant: 'default' },
  medium: { label: 'متوسط', variant: 'info' },
  high: { label: 'زیاد', variant: 'warning' },
  urgent: { label: 'فوری', variant: 'destructive' },
};

export function faNumber(value) {
  return new Intl.NumberFormat('fa-IR').format(Number(value) || 0);
}

export function toLatinDigits(value) {
  return String(value ?? '')
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
}

export function faDateTime(isoDateTime) {
  const date = new Date(isoDateTime);
  if (Number.isNaN(date.getTime())) return '';
  const datePart = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
  const clock = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
  return `${datePart} ${toLatinDigits(clock).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)])}`;
}

export function oneLine(text) {
  return String(text ?? '').replace(/\s+/g, ' ').trim();
}

/** JSON fetch wrapper with readable Persian errors. @zenith/mock intercepts fetch in-page. */
export async function api(path, { method = 'GET', body } = {}) {
  const response = await fetch(path, {
    method,
    headers: body !== undefined ? { 'content-type': 'application/json' } : undefined,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await response.json() : null;
  if (!response.ok) {
    const error = new Error(data?.error || `خطای شبکه (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return data;
}

/** Page size used by the ticket table in every demo. */
export const PAGE_SIZE = 8;

/** Filter + sort + paginate a ticket list on the client. */
export function paginateTickets(tickets, { search = '', page = 1, pageSize = PAGE_SIZE } = {}) {
  const needle = String(search ?? '').trim().toLowerCase();
  const filtered = needle
    ? tickets.filter((t) =>
        [t.title, t.code, t.customerName, t.assigneeName ?? ''].some((value) =>
          String(value).toLowerCase().includes(needle),
        ),
      )
    : tickets;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;
  return {
    items: filtered.slice(start, start + pageSize),
    total: filtered.length,
    page: safePage,
    totalPages,
  };
}
