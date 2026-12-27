'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createTicketsBackend } from '../../shared/mock-api.bundle.mjs';
import {
  PRIORITY_META,
  STATUS_META,
  PAGE_SIZE,
  api,
  faDateTime,
  faNumber,
  oneLine,
  paginateTickets,
  toLatinDigits,
} from '../../shared/format.js';

// Browser-side mock API handles all interactions after hydration (never touches the server).
if (typeof window !== 'undefined') {
  createTicketsBackend({ latency: 60 }).server.listen();
}

const STATUS_TABS = [
  { id: 'all', label: 'همه' },
  { id: 'open', label: 'باز' },
  { id: 'in_progress', label: 'در حال بررسی' },
  { id: 'resolved', label: 'حل‌شده' },
  { id: 'closed', label: 'بسته‌شده' },
];

const emptyForm = () => ({
  title: '',
  customerName: '',
  customerPhone: '',
  category: '',
  priority: '',
  description: '',
});

function Badge({ kind, id }) {
  const meta = (kind === 'status' ? STATUS_META : PRIORITY_META)[id] ?? {
    label: id,
    variant: 'default',
  };
  return <span className={`demo-badge demo-badge--${meta.variant}`}>{meta.label}</span>;
}

export default function App({ initial }) {
  const [meta, setMeta] = useState(initial?.meta ?? null);
  const [tickets, setTickets] = useState(initial?.tickets ?? []);
  const [stats, setStats] = useState(initial?.stats ?? null);
  const [status, setStatus] = useState('all');
  const [priority, setPriority] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(!initial);
  const [loadError, setLoadError] = useState('');
  const [toasts, setToasts] = useState([]);
  const [newOpen, setNewOpen] = useState(false);
  const [form, setForm] = useState(emptyForm());
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [ticketOpen, setTicketOpen] = useState(false);
  const [activeTicket, setActiveTicket] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailForm, setDetailForm] = useState({ status: 'open', priority: 'medium', assigneeId: '' });
  const [ticketError, setTicketError] = useState('');
  const [saving, setSaving] = useState(false);
  const [replyForm, setReplyForm] = useState({ authorId: '', body: '' });
  const [replyError, setReplyError] = useState('');
  const [replying, setReplying] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const newDialogRef = useRef(null);
  const ticketDialogRef = useRef(null);
  const confirmDialogRef = useRef(null);
  const requestSeq = useRef({ tickets: 0, stats: 0, detail: 0 });
  const toastId = useRef(0);

  const pushToast = useCallback((type, message) => {
    const id = ++toastId.current;
    setToasts((prev) => [...prev, { id, type, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  const loadTickets = useCallback(async () => {
    const seq = ++requestSeq.current.tickets;
    setLoading(true);
    const params = new URLSearchParams();
    if (status !== 'all') params.set('status', status);
    if (priority) params.set('priority', priority);
    const query = params.toString();
    try {
      const data = await api(`/api/tickets${query ? `?${query}` : ''}`);
      if (seq !== requestSeq.current.tickets) return;
      setTickets(data.items);
      setLoadError('');
    } catch (err) {
      if (seq !== requestSeq.current.tickets) return;
      setLoadError(err.message);
      pushToast('error', err.message);
    } finally {
      if (seq === requestSeq.current.tickets) setLoading(false);
    }
  }, [status, priority, pushToast]);

  const loadStats = useCallback(async () => {
    const seq = ++requestSeq.current.stats;
    try {
      const data = await api('/api/stats');
      if (seq !== requestSeq.current.stats) return;
      setStats(data);
    } catch (err) {
      pushToast('error', err.message);
    }
  }, [pushToast]);

  const refreshAll = useCallback(async () => {
    await Promise.all([loadTickets(), loadStats()]);
  }, [loadTickets, loadStats]);

  useEffect(() => {
    if (initial) return undefined;
    let cancelled = false;
    (async () => {
      try {
        const data = await api('/api/meta');
        if (!cancelled) setMeta(data);
      } catch (err) {
        if (!cancelled) {
          setLoadError(err.message);
          pushToast('error', err.message);
        }
      }
      if (!cancelled) await refreshAll();
    })();
    return () => {
      cancelled = true;
    };
  }, [initial, refreshAll, pushToast]);

  // Hydrated pages already have the initial list; refetch it only when server-side filters change.
  const filtersReady = useRef(false);
  useEffect(() => {
    if (!filtersReady.current) {
      filtersReady.current = true;
      return;
    }
    void loadTickets();
  }, [status, priority, loadTickets]);

  useEffect(() => {
    const dialog = newDialogRef.current;
    if (!dialog) return;
    if (newOpen && !dialog.open) dialog.showModal();
    if (!newOpen && dialog.open) dialog.close();
  }, [newOpen]);

  useEffect(() => {
    const dialog = ticketDialogRef.current;
    if (!dialog) return;
    if (ticketOpen && !dialog.open) dialog.showModal();
    if (!ticketOpen && dialog.open) dialog.close();
  }, [ticketOpen]);

  useEffect(() => {
    const dialog = confirmDialogRef.current;
    if (!dialog) return;
    if (deleteTarget && !dialog.open) dialog.showModal();
    if (!deleteTarget && dialog.open) dialog.close();
  }, [deleteTarget]);

  const categoryLabelOf = useCallback(
    (id) => meta?.categories?.find((c) => c.id === id)?.label ?? id ?? '',
    [meta],
  );

  const paged = useMemo(
    () => paginateTickets(tickets, { search, page, pageSize: PAGE_SIZE }),
    [tickets, search, page],
  );

  useEffect(() => {
    if (page !== paged.page) setPage(paged.page);
  }, [page, paged.page]);

  // New ticket dialog handlers.
  function openNewTicket() {
    setForm(emptyForm());
    setFieldErrors({});
    setFormError('');
    setNewOpen(true);
  }

  function closeNewTicket() {
    if (submitting) return;
    setNewOpen(false);
  }

  function updateField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => (prev[name] ? { ...prev, [name]: '' } : prev));
    if (formError) setFormError('');
  }

  async function submitNewTicket(event) {
    event?.preventDefault?.();
    if (submitting) return;
    const payload = {
      title: form.title.trim(),
      customerName: form.customerName.trim(),
      customerPhone: toLatinDigits(form.customerPhone).trim(),
      category: form.category,
      priority: form.priority,
      description: form.description.trim(),
    };
    const errors = {};
    if (payload.title.length < 5) errors.title = 'موضوع تیکت باید حداقل ۵ کاراکتر باشد.';
    if (payload.customerName.length < 3) errors.customerName = 'نام مشتری باید حداقل ۳ کاراکتر باشد.';
    if (payload.customerPhone && !/^09\d{9}$/.test(payload.customerPhone)) {
      errors.customerPhone = 'شمارهٔ تماس باید ۱۱ رقم و با ۰۹ شروع شود.';
    }
    if (!payload.category) errors.category = 'دسته‌بندی را انتخاب کنید.';
    if (!payload.priority) errors.priority = 'اولویت را انتخاب کنید.';
    if (payload.description.length < 10) errors.description = 'شرح مشکل باید حداقل ۱۰ کاراکتر باشد.';
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormError('لطفاً خطاهای مشخص‌شده را برطرف کنید.');
      return;
    }
    setSubmitting(true);
    try {
      await api('/api/tickets', { method: 'POST', body: payload });
      setNewOpen(false);
      pushToast('success', 'تیکت جدید ثبت شد.');
      setPage(1);
      await refreshAll();
    } catch (err) {
      setFormError(err.message);
      if (err.status === 422 && /شمارهٔ تماس/.test(err.message)) {
        setFieldErrors({ customerPhone: err.message });
      }
      pushToast('error', err.message);
    } finally {
      setSubmitting(false);
    }
  }

  // Ticket detail dialog handlers.
  async function openTicket(id) {
    const seq = ++requestSeq.current.detail;
    setActiveTicket(null);
    setTicketError('');
    setReplyError('');
    setReplyForm({ authorId: '', body: '' });
    setDetailLoading(true);
    setTicketOpen(true);
    try {
      const data = await api(`/api/tickets/${id}`);
      if (seq !== requestSeq.current.detail) return;
      applyTicket(data.ticket);
    } catch (err) {
      if (seq !== requestSeq.current.detail) return;
      setTicketError(err.message);
      pushToast('error', err.message);
    } finally {
      if (seq === requestSeq.current.detail) setDetailLoading(false);
    }
  }

  function applyTicket(ticket) {
    setActiveTicket(ticket);
    setDetailForm({
      status: ticket.status,
      priority: ticket.priority,
      assigneeId: ticket.assigneeId ? String(ticket.assigneeId) : '',
    });
    setTicketError('');
    setReplyError('');
    setReplyForm((prev) => ({
      authorId: ticket.assigneeId ? String(ticket.assigneeId) : meta?.agents?.[0] ? String(meta.agents[0].id) : '',
      body: prev.body,
    }));
  }

  function closeTicket() {
    setTicketOpen(false);
    setActiveTicket(null);
    requestSeq.current.detail += 1;
  }

  async function saveTicket() {
    if (saving || !activeTicket) return;
    setSaving(true);
    setTicketError('');
    try {
      const data = await api(`/api/tickets/${activeTicket.id}`, {
        method: 'PATCH',
        body: {
          status: detailForm.status || activeTicket.status,
          priority: detailForm.priority || activeTicket.priority,
          assigneeId: detailForm.assigneeId ? Number(detailForm.assigneeId) : null,
        },
      });
      applyTicket(data.ticket);
      pushToast('success', 'تیکت به‌روزرسانی شد.');
      await refreshAll();
    } catch (err) {
      setTicketError(err.message);
      pushToast('error', err.message);
    } finally {
      setSaving(false);
    }
  }

  async function sendReply() {
    if (replying || !activeTicket) return;
    const authorId = replyForm.authorId ? Number(replyForm.authorId) : 0;
    const body = replyForm.body.trim();
    if (!authorId) {
      setReplyError('کارشناس پاسخ‌دهنده را انتخاب کنید.');
      return;
    }
    if (body.length < 2) {
      setReplyError('متن پاسخ باید حداقل ۲ کاراکتر باشد.');
      return;
    }
    setReplying(true);
    setReplyError('');
    try {
      const data = await api(`/api/tickets/${activeTicket.id}/replies`, {
        method: 'POST',
        body: { authorId, body },
      });
      applyTicket(data.ticket);
      setReplyForm((prev) => ({ ...prev, body: '' }));
      pushToast('success', 'پاسخ ارسال شد.');
      await refreshAll();
    } catch (err) {
      setReplyError(err.message);
      pushToast('error', err.message);
    } finally {
      setReplying(false);
    }
  }

  async function confirmDelete() {
    const target = deleteTarget;
    if (!target) return;
    setDeleteTarget(null);
    try {
      await api(`/api/tickets/${target.id}`, { method: 'DELETE' });
      if (activeTicket?.id === target.id) closeTicket();
      pushToast('success', 'تیکت حذف شد.');
      await refreshAll();
    } catch (err) {
      pushToast('error', err.message);
    }
  }

  const closed = activeTicket?.status === 'closed';

  const statCards = stats
    ? [
        { label: 'تیکت‌های باز', value: stats.open, trend: 'در انتظار بررسی' },
        { label: 'در حال بررسی', value: stats.inProgress, trend: 'کارشناس در حال پیگیری' },
        { label: 'حل‌شده', value: stats.resolved, trend: `از مجموع ${faNumber(stats.total)} تیکت` },
        {
          label: 'بدون کارشناس',
          value: stats.unassigned,
          trend: `${faNumber(stats.urgentOpen)} مورد فوری فعال`,
        },
      ]
    : [];

  return (
    <div className="demo-shell">
      <header className="demo-header">
        <div>
          <h1 className="demo-title">میز پشتیبانی و مدیریت تیکت‌ها</h1>
          <p className="demo-subtitle">
            نمونهٔ کامل <span dir="ltr">Next.js App Router</span> با Server Component (رندر سمت سرور) و
            Client Component برای تعامل‌ها؛ دادهٔ اولیه از <span dir="ltr">@zenith/mock</span> در سرور و
            تعامل‌ها از mock درون‌مرورگری: ثبت تیکت، فیلتر، تخصیص کارشناس، پاسخ‌گویی و گردش وضعیت.
          </p>
        </div>
        <div className="demo-topbar">
          <span className="demo-badge-tag" dir="ltr">Next.js + @zenith/mock</span>
          <button type="button" id="new-ticket" className="demo-btn demo-btn-primary" onClick={openNewTicket}>
            تیکت جدید
          </button>
        </div>
      </header>

      <section id="stats" className="demo-stats" aria-label="آمار تیکت‌ها">
        {statCards.map((card) => (
          <div className="demo-stat" key={card.label}>
            <div className="demo-stat-label">{card.label}</div>
            <div className="demo-stat-value">{faNumber(card.value)}</div>
            <div className="demo-stat-trend">{card.trend}</div>
          </div>
        ))}
      </section>

      <section className="demo-card demo-toolbar">
        <div id="status-filters" className="demo-chip-group" role="group" aria-label="فیلتر وضعیت">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className="demo-chip"
              data-ticket-status={tab.id}
              aria-pressed={status === tab.id ? 'true' : 'false'}
              onClick={() => {
                if (status === tab.id) return;
                setStatus(tab.id);
                setPage(1);
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="demo-topbar">
          <input
            id="search"
            className="demo-field demo-field--inline"
            type="search"
            placeholder="جست‌وجو در تیکت‌ها…"
            aria-label="جست‌وجو در تیکت‌ها"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
          <label className="sr-only" htmlFor="priority-filter" hidden>
            فیلتر اولویت
          </label>
          <select
            id="priority-filter"
            className="demo-field demo-field--inline"
            aria-label="فیلتر اولویت"
            value={priority}
            onChange={(e) => {
              setPriority(e.target.value);
              setPage(1);
            }}
          >
            <option value="">همهٔ اولویت‌ها</option>
            {(meta?.priorities ?? []).map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
      </section>

      {loadError ? (
        <div id="load-error" className="demo-error" role="alert">
          {loadError}
        </div>
      ) : null}

      <div className="demo-row">
        <span id="result-count" className="demo-muted demo-xs" aria-live="polite">
          {loading ? 'در حال بارگذاری…' : `${faNumber(paged.total)} تیکت`}
        </span>
        <span className="demo-muted demo-xs">فقط تیکت‌های بسته‌شده قابل حذف هستند</span>
      </div>

      <div className="demo-table-wrap">
        <table id="tickets-table" className="demo-table">
          <thead>
            <tr>
              <th>تیکت</th>
              <th>مشتری</th>
              <th>اولویت</th>
              <th>وضعیت</th>
              <th>کارشناس</th>
              <th>آخرین به‌روزرسانی</th>
              <th>عملیات</th>
            </tr>
          </thead>
          <tbody>
            {paged.items.length === 0 ? (
              <tr>
                <td colSpan={7} className="demo-empty">
                  {loading ? 'در حال بارگذاری…' : 'تیکتی یافت نشد.'}
                </td>
              </tr>
            ) : (
              paged.items.map((ticket) => (
                <tr key={ticket.id} data-ticket-id={ticket.id}>
                  <td>
                    <div className="demo-cell-title">{ticket.title}</div>
                    <div className="demo-cell-sub">
                      <span className="demo-mono">{ticket.code}</span> · {faNumber(ticket.repliesCount ?? 0)} پاسخ
                    </div>
                  </td>
                  <td className="demo-xs">{ticket.customerName}</td>
                  <td>
                    <Badge kind="priority" id={ticket.priority} />
                  </td>
                  <td>
                    <Badge kind="status" id={ticket.status} />
                  </td>
                  <td className="demo-xs">
                    {ticket.assigneeName ? ticket.assigneeName : <span className="demo-muted">بدون کارشناس</span>}
                  </td>
                  <td className="demo-num demo-xs">{faDateTime(ticket.updatedAt)}</td>
                  <td>
                    <div className="demo-actions">
                      <button
                        type="button"
                        className="demo-btn-xs demo-btn-xs--primary"
                        data-action="view"
                        data-id={ticket.id}
                        onClick={() => openTicket(ticket.id)}
                      >
                        مشاهده
                      </button>
                      {ticket.status === 'closed' ? (
                        <button
                          type="button"
                          className="demo-btn-xs demo-btn-xs--danger"
                          data-action="delete"
                          data-id={ticket.id}
                          onClick={() => setDeleteTarget(ticket)}
                        >
                          حذف
                        </button>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div id="pagination" className="demo-pagination">
        <span id="page-info" className="demo-pagination-info">
          صفحهٔ {faNumber(paged.page)} از {faNumber(paged.totalPages)}
        </span>
        <div className="demo-topbar">
          <button
            type="button"
            id="prev-page"
            className="demo-btn demo-btn-sm"
            disabled={paged.page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            قبلی
          </button>
          <button
            type="button"
            id="next-page"
            className="demo-btn demo-btn-sm"
            disabled={paged.page >= paged.totalPages}
            onClick={() => setPage((p) => Math.min(paged.totalPages, p + 1))}
          >
            بعدی
          </button>
        </div>
      </div>

      <dialog id="new-ticket-dialog" ref={newDialogRef} className="demo-modal" onCancel={closeNewTicket}>
        <div className="demo-modal-head">
          <h2 className="demo-modal-title">ثبت تیکت جدید</h2>
          <button type="button" className="demo-btn-xs" onClick={closeNewTicket} aria-label="بستن">
            ✕
          </button>
        </div>
        <form id="new-ticket-form" noValidate onSubmit={submitNewTicket}>
          <div className="demo-modal-body">
            <div className="demo-form-grid">
              <div>
                <label className="demo-label" htmlFor="n-title">
                  موضوع تیکت <span className="demo-required">*</span>
                </label>
                <input
                  id="n-title"
                  className={`demo-field${fieldErrors.title ? ' demo-field-error' : ''}`}
                  placeholder="مثلاً خطا هنگام ثبت سفارش"
                  value={form.title}
                  onChange={(e) => updateField('title', e.target.value)}
                />
                {fieldErrors.title ? <div className="demo-field-error-text">{fieldErrors.title}</div> : null}
              </div>
              <div>
                <label className="demo-label" htmlFor="n-customer">
                  نام مشتری <span className="demo-required">*</span>
                </label>
                <input
                  id="n-customer"
                  className={`demo-field${fieldErrors.customerName ? ' demo-field-error' : ''}`}
                  placeholder="مثلاً سعید محمدی"
                  value={form.customerName}
                  onChange={(e) => updateField('customerName', e.target.value)}
                />
                {fieldErrors.customerName ? (
                  <div className="demo-field-error-text">{fieldErrors.customerName}</div>
                ) : null}
              </div>
              <div>
                <label className="demo-label" htmlFor="n-phone">
                  شمارهٔ تماس
                </label>
                <input
                  id="n-phone"
                  className={`demo-field${fieldErrors.customerPhone ? ' demo-field-error' : ''}`}
                  placeholder="09121234567"
                  inputMode="tel"
                  dir="ltr"
                  value={form.customerPhone}
                  onChange={(e) =>
                    updateField(
                      'customerPhone',
                      toLatinDigits(e.target.value).replace(/\D/g, '').slice(0, 11),
                    )
                  }
                />
                {fieldErrors.customerPhone ? (
                  <div className="demo-field-error-text">{fieldErrors.customerPhone}</div>
                ) : null}
              </div>
              <div>
                <label className="demo-label" htmlFor="n-category">
                  دسته‌بندی <span className="demo-required">*</span>
                </label>
                <select
                  id="n-category"
                  className={`demo-field${fieldErrors.category ? ' demo-field-error' : ''}`}
                  value={form.category}
                  onChange={(e) => updateField('category', e.target.value)}
                >
                  <option value="">انتخاب دسته…</option>
                  {(meta?.categories ?? []).map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
                {fieldErrors.category ? (
                  <div className="demo-field-error-text">{fieldErrors.category}</div>
                ) : null}
              </div>
              <div className="demo-span-2">
                <label className="demo-label" htmlFor="n-priority">
                  اولویت <span className="demo-required">*</span>
                </label>
                <select
                  id="n-priority"
                  className={`demo-field${fieldErrors.priority ? ' demo-field-error' : ''}`}
                  value={form.priority}
                  onChange={(e) => updateField('priority', e.target.value)}
                >
                  <option value="">انتخاب اولویت…</option>
                  {(meta?.priorities ?? []).map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>
                {fieldErrors.priority ? (
                  <div className="demo-field-error-text">{fieldErrors.priority}</div>
                ) : null}
              </div>
              <div className="demo-span-2">
                <label className="demo-label" htmlFor="n-desc">
                  شرح مشکل <span className="demo-required">*</span>
                </label>
                <textarea
                  id="n-desc"
                  rows={4}
                  className={`demo-field${fieldErrors.description ? ' demo-field-error' : ''}`}
                  placeholder="جزئیات مشکل را بنویسید…"
                  value={form.description}
                  onChange={(e) => updateField('description', e.target.value)}
                />
                {fieldErrors.description ? (
                  <div id="n-desc-error" className="demo-field-error-text">
                    {fieldErrors.description}
                  </div>
                ) : null}
              </div>
              {formError ? (
                <div id="new-ticket-error" className="demo-error demo-span-2" role="alert">
                  {formError}
                </div>
              ) : null}
            </div>
          </div>
          <div className="demo-modal-foot">
            <button type="button" id="cancel-new-ticket" className="demo-btn demo-btn-ghost" onClick={closeNewTicket}>
              انصراف
            </button>
            <button type="submit" id="submit-new-ticket" className="demo-btn demo-btn-primary" disabled={submitting}>
              ثبت تیکت
            </button>
          </div>
        </form>
      </dialog>

      <dialog id="ticket-dialog" ref={ticketDialogRef} className="demo-modal" onCancel={closeTicket}>
        <div className="demo-modal-head">
          <h2 className="demo-modal-title">جزئیات تیکت</h2>
          <button type="button" id="close-ticket-dialog" className="demo-btn-xs" onClick={closeTicket} aria-label="بستن">
            ✕
          </button>
        </div>
        <div className="demo-modal-body">
          {detailLoading || !activeTicket ? (
            <div className="demo-empty">در حال بارگذاری تیکت…</div>
          ) : (
            <>
              <div id="ticket-detail" className="demo-card" style={{ display: 'grid', gap: '0.6rem' }}>
                <div className="demo-detail-head">
                  <div>
                    <div className="demo-detail-title">{activeTicket.title}</div>
                    <div className="demo-mono">{activeTicket.code}</div>
                  </div>
                  <div className="demo-topbar">
                    <Badge kind="status" id={activeTicket.status} />
                    <span className="demo-badge demo-badge--default">
                      اولویت: {(PRIORITY_META[activeTicket.priority] ?? { label: activeTicket.priority }).label}
                    </span>
                  </div>
                </div>
                <div className="demo-detail-meta">
                  <div>
                    مشتری: <strong>{activeTicket.customerName}</strong>
                  </div>
                  <div>
                    دسته: <strong>{categoryLabelOf(activeTicket.category)}</strong>
                  </div>
                  <div>
                    کارشناس: <strong>{activeTicket.assigneeName || 'بدون کارشناس'}</strong>
                  </div>
                  <div>
                    ثبت: <strong className="demo-num">{faDateTime(activeTicket.createdAt)}</strong>
                  </div>
                </div>
                <div className="demo-desc">{activeTicket.description}</div>
                {closed ? (
                  <div className="demo-notice">این تیکت بسته شده است؛ تغییر وضعیت و ارسال پاسخ برای آن مجاز نیست.</div>
                ) : null}
                <div>
                  <h3 className="demo-section-title" style={{ marginBottom: '0.5rem' }}>
                    تاریخچهٔ مکاتبات ({faNumber(activeTicket.replies.length)} پاسخ)
                  </h3>
                  <ol className="demo-timeline">
                    <li>
                      <div className="demo-timeline-title">ثبت تیکت توسط {activeTicket.customerName}</div>
                      <div className="demo-timeline-body">{oneLine(activeTicket.description)}</div>
                      <div className="demo-timeline-time">{faDateTime(activeTicket.createdAt)}</div>
                    </li>
                    {activeTicket.replies.map((reply) => (
                      <li key={reply.id}>
                        <div className="demo-timeline-title">{reply.authorName} پاسخ داد</div>
                        <div className="demo-timeline-body">{oneLine(reply.body)}</div>
                        <div className="demo-timeline-time">{faDateTime(reply.createdAt)}</div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <hr className="demo-divider" />
              <div style={{ display: 'grid', gap: '0.6rem' }}>
                <h3 className="demo-section-title">به‌روزرسانی تیکت</h3>
                <div className="demo-form-grid demo-form-grid--single">
                  <div>
                    <label className="demo-label" htmlFor="t-status">
                      وضعیت
                    </label>
                    <select
                      id="t-status"
                      className="demo-field"
                      disabled={closed}
                      value={detailForm.status}
                      onChange={(e) => {
                        setDetailForm((prev) => ({ ...prev, status: e.target.value }));
                        setTicketError('');
                      }}
                    >
                      {(meta?.statuses ?? []).map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="demo-label" htmlFor="t-priority">
                      اولویت
                    </label>
                    <select
                      id="t-priority"
                      className="demo-field"
                      disabled={closed}
                      value={detailForm.priority}
                      onChange={(e) => {
                        setDetailForm((prev) => ({ ...prev, priority: e.target.value }));
                        setTicketError('');
                      }}
                    >
                      {(meta?.priorities ?? []).map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="demo-label" htmlFor="t-assignee">
                      کارشناس مسئول
                    </label>
                    <select
                      id="t-assignee"
                      className="demo-field"
                      disabled={closed}
                      value={detailForm.assigneeId}
                      onChange={(e) => {
                        setDetailForm((prev) => ({ ...prev, assigneeId: e.target.value }));
                        setTicketError('');
                      }}
                    >
                      <option value="">بدون کارشناس</option>
                      {(meta?.agents ?? []).map((a) => (
                        <option key={a.id} value={String(a.id)}>
                          {a.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                {ticketError ? (
                  <div id="ticket-error" className="demo-error" role="alert">
                    {ticketError}
                  </div>
                ) : null}
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    id="save-ticket"
                    className="demo-btn demo-btn-primary demo-btn-sm"
                    disabled={closed || saving}
                    onClick={saveTicket}
                  >
                    ذخیره تغییرات
                  </button>
                </div>
              </div>

              <hr className="demo-divider" />
              <div style={{ display: 'grid', gap: '0.6rem' }}>
                <h3 className="demo-section-title">ارسال پاسخ</h3>
                <div className="demo-form-grid demo-form-grid--single">
                  <div>
                    <label className="demo-label" htmlFor="r-author">
                      کارشناس پاسخ‌دهنده
                    </label>
                    <select
                      id="r-author"
                      className="demo-field"
                      disabled={closed}
                      value={replyForm.authorId}
                      onChange={(e) => {
                        setReplyForm((prev) => ({ ...prev, authorId: e.target.value }));
                        setReplyError('');
                      }}
                    >
                      <option value="">انتخاب کارشناس…</option>
                      {(meta?.agents ?? []).map((a) => (
                        <option key={a.id} value={String(a.id)}>
                          {a.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="demo-label" htmlFor="r-body">
                      متن پاسخ
                    </label>
                    <textarea
                      id="r-body"
                      rows={3}
                      className="demo-field"
                      disabled={closed}
                      placeholder="پاسخ خود را بنویسید…"
                      value={replyForm.body}
                      onChange={(e) => {
                        setReplyForm((prev) => ({ ...prev, body: e.target.value }));
                        setReplyError('');
                      }}
                    />
                  </div>
                </div>
                {replyError ? (
                  <div id="r-error" className="demo-field-error-text" role="alert">
                    {replyError}
                  </div>
                ) : null}
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    id="send-reply"
                    className="demo-btn demo-btn-primary demo-btn-sm"
                    disabled={closed || replying}
                    onClick={sendReply}
                  >
                    ارسال پاسخ
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </dialog>

      <dialog id="confirm-dialog" ref={confirmDialogRef} className="demo-modal" onCancel={() => setDeleteTarget(null)}>
        <div className="demo-modal-head">
          <h2 className="demo-modal-title">حذف تیکت</h2>
        </div>
        <div className="demo-modal-body">
          <p className="demo-muted" style={{ margin: 0, fontSize: '0.8rem' }}>
            تیکت «{deleteTarget?.title}» ({deleteTarget?.code}) برای همیشه حذف شود؟
          </p>
        </div>
        <div className="demo-modal-foot">
          <button type="button" id="confirm-cancel" className="demo-btn demo-btn-ghost" onClick={() => setDeleteTarget(null)}>
            انصراف
          </button>
          <button type="button" id="confirm-ok" className="demo-btn demo-btn-danger" onClick={confirmDelete}>
            حذف تیکت
          </button>
        </div>
      </dialog>

      <div id="toasts" className="demo-toasts" aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} className={`demo-toast demo-toast--${toast.type}`} role="status">
            {toast.message}
          </div>
        ))}
      </div>
    </div>
  );
}

