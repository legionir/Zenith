import { For, Show, createEffect, createMemo, createSignal, onMount } from 'solid-js';
import { render } from 'solid-js/web';
import { createTicketsBackend } from '../../shared/mock-api.js';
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

const backend = createTicketsBackend({ latency: 60 });
backend.server.listen();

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

function Badge(props) {
  const meta = () =>
    (props.kind === 'status' ? STATUS_META : PRIORITY_META)[props.id] ?? {
      label: props.id,
      variant: 'default',
    };
  return <span class={`demo-badge demo-badge--${meta().variant}`}>{meta().label}</span>;
}

function App() {
  const [meta, setMeta] = createSignal(null);
  const [tickets, setTickets] = createSignal([]);
  const [stats, setStats] = createSignal(null);
  const [status, setStatusFilter] = createSignal('all');
  const [priority, setPriorityFilter] = createSignal('');
  const [search, setSearch] = createSignal('');
  const [page, setPage] = createSignal(1);
  const [loading, setLoading] = createSignal(true);
  const [loadError, setLoadError] = createSignal('');
  const [toasts, setToasts] = createSignal([]);
  const [newOpen, setNewOpen] = createSignal(false);
  const [form, setForm] = createSignal(emptyForm());
  const [fieldErrors, setFieldErrors] = createSignal({});
  const [formError, setFormError] = createSignal('');
  const [submitting, setSubmitting] = createSignal(false);
  const [ticketOpen, setTicketOpen] = createSignal(false);
  const [activeTicket, setActiveTicket] = createSignal(null);
  const [detailLoading, setDetailLoading] = createSignal(false);
  const [detailForm, setDetailForm] = createSignal({ status: 'open', priority: 'medium', assigneeId: '' });
  const [ticketError, setTicketError] = createSignal('');
  const [saving, setSaving] = createSignal(false);
  const [replyForm, setReplyForm] = createSignal({ authorId: '', body: '' });
  const [replyError, setReplyError] = createSignal('');
  const [replying, setReplying] = createSignal(false);
  const [deleteTarget, setDeleteTarget] = createSignal(null);

  let newDialog;
  let ticketDialog;
  let confirmDialog;
  let toastSeq = 0;
  const requestSeq = { tickets: 0, stats: 0, detail: 0 };

  function pushToast(type, message) {
    const id = ++toastSeq;
    setToasts((prev) => [...prev, { id, type, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }

  async function loadTickets() {
    const seq = ++requestSeq.tickets;
    setLoading(true);
    const params = new URLSearchParams();
    if (status() !== 'all') params.set('status', status());
    if (priority()) params.set('priority', priority());
    const query = params.toString();
    try {
      const data = await api(`/api/tickets${query ? `?${query}` : ''}`);
      if (seq !== requestSeq.tickets) return;
      setTickets(data.items);
      setLoadError('');
    } catch (err) {
      if (seq !== requestSeq.tickets) return;
      setLoadError(err.message);
      pushToast('error', err.message);
    } finally {
      if (seq === requestSeq.tickets) setLoading(false);
    }
  }

  async function loadStats() {
    const seq = ++requestSeq.stats;
    try {
      const data = await api('/api/stats');
      if (seq !== requestSeq.stats) return;
      setStats(data);
    } catch (err) {
      pushToast('error', err.message);
    }
  }

  async function refreshAll() {
    await Promise.all([loadTickets(), loadStats()]);
  }

  onMount(async () => {
    try {
      setMeta(await api('/api/meta'));
    } catch (err) {
      setLoadError(err.message);
      pushToast('error', err.message);
    }
    await refreshAll();
  });

  createEffect(() => {
    if (!newDialog) return;
    if (newOpen() && !newDialog.open) newDialog.showModal();
    if (!newOpen() && newDialog.open) newDialog.close();
  });

  createEffect(() => {
    if (!ticketDialog) return;
    if (ticketOpen() && !ticketDialog.open) ticketDialog.showModal();
    if (!ticketOpen() && ticketDialog.open) ticketDialog.close();
  });

  createEffect(() => {
    if (!confirmDialog) return;
    const target = deleteTarget();
    if (target && !confirmDialog.open) confirmDialog.showModal();
    if (!target && confirmDialog.open) confirmDialog.close();
  });

  const paged = createMemo(() =>
    paginateTickets(tickets(), { search: search(), page: page(), pageSize: PAGE_SIZE }),
  );

  createEffect(() => {
    if (page() !== paged().page) setPage(paged().page);
  });

  const statCards = createMemo(() => {
    const s = stats();
    if (!s) return [];
    return [
      { label: 'تیکت‌های باز', value: s.open, trend: 'در انتظار بررسی' },
      { label: 'در حال بررسی', value: s.inProgress, trend: 'کارشناس در حال پیگیری' },
      { label: 'حل‌شده', value: s.resolved, trend: `از مجموع ${faNumber(s.total)} تیکت` },
      { label: 'بدون کارشناس', value: s.unassigned, trend: `${faNumber(s.urgentOpen)} مورد فوری فعال` },
    ];
  });

  const categoryLabelOf = (id) => meta()?.categories?.find((c) => c.id === id)?.label ?? id ?? '';
  const closed = () => activeTicket()?.status === 'closed';

  function openNewTicket() {
    setForm(emptyForm());
    setFieldErrors({});
    setFormError('');
    setNewOpen(true);
  }

  function closeNewTicket() {
    if (submitting()) return;
    setNewOpen(false);
  }

  function updateField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => (prev[name] ? { ...prev, [name]: '' } : prev));
    if (formError()) setFormError('');
  }

  async function submitNewTicket(event) {
    event?.preventDefault?.();
    if (submitting()) return;
    const current = form();
    const payload = {
      title: current.title.trim(),
      customerName: current.customerName.trim(),
      customerPhone: toLatinDigits(current.customerPhone).trim(),
      category: current.category,
      priority: current.priority,
      description: current.description.trim(),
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
      authorId: ticket.assigneeId
        ? String(ticket.assigneeId)
        : meta()?.agents?.[0]
          ? String(meta().agents[0].id)
          : '',
      body: prev.body,
    }));
  }

  async function openTicket(id) {
    const seq = ++requestSeq.detail;
    setActiveTicket(null);
    setTicketError('');
    setReplyError('');
    setReplyForm({ authorId: '', body: '' });
    setDetailLoading(true);
    setTicketOpen(true);
    try {
      const data = await api(`/api/tickets/${id}`);
      if (seq !== requestSeq.detail) return;
      applyTicket(data.ticket);
    } catch (err) {
      if (seq !== requestSeq.detail) return;
      setTicketError(err.message);
      pushToast('error', err.message);
    } finally {
      if (seq === requestSeq.detail) setDetailLoading(false);
    }
  }

  function closeTicket() {
    setTicketOpen(false);
    setActiveTicket(null);
    requestSeq.detail += 1;
  }

  async function saveTicket() {
    const ticket = activeTicket();
    if (saving() || !ticket) return;
    setSaving(true);
    setTicketError('');
    try {
      const detail = detailForm();
      const data = await api(`/api/tickets/${ticket.id}`, {
        method: 'PATCH',
        body: {
          status: detail.status || ticket.status,
          priority: detail.priority || ticket.priority,
          assigneeId: detail.assigneeId ? Number(detail.assigneeId) : null,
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
    const ticket = activeTicket();
    if (replying() || !ticket) return;
    const reply = replyForm();
    const authorId = reply.authorId ? Number(reply.authorId) : 0;
    const body = reply.body.trim();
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
      const data = await api(`/api/tickets/${ticket.id}/replies`, {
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
    const target = deleteTarget();
    if (!target) return;
    setDeleteTarget(null);
    try {
      await api(`/api/tickets/${target.id}`, { method: 'DELETE' });
      if (activeTicket()?.id === target.id) closeTicket();
      pushToast('success', 'تیکت حذف شد.');
      await refreshAll();
    } catch (err) {
      pushToast('error', err.message);
    }
  }

  function changeStatus(next) {
    if (status() === next) return;
    setStatusFilter(next);
    setPage(1);
    void loadTickets();
  }

  function onPriorityChange(value) {
    setPriorityFilter(value);
    setPage(1);
    void loadTickets();
  }

  function onPhoneInput(event) {
    const normalized = toLatinDigits(event.currentTarget.value).replace(/\D/g, '').slice(0, 11);
    event.currentTarget.value = normalized;
    updateField('customerPhone', normalized);
  }

  return (
    <div class="demo-shell">
      <header class="demo-header">
        <div>
          <h1 class="demo-title">میز پشتیبانی و مدیریت تیکت‌ها</h1>
          <p class="demo-subtitle">
            نمونهٔ کامل <span dir="ltr">SolidJS</span> با API شبیه‌سازی‌شدهٔ درون‌مرورگری (
            <span dir="ltr">@zenith/mock</span>): ثبت تیکت، فیلتر، تخصیص کارشناس، پاسخ‌گویی و گردش وضعیت.
          </p>
        </div>
        <div class="demo-topbar">
          <span class="demo-badge-tag" dir="ltr">Solid + @zenith/mock</span>
          <button type="button" id="new-ticket" class="demo-btn demo-btn-primary" onClick={openNewTicket}>
            تیکت جدید
          </button>
        </div>
      </header>

      <section id="stats" class="demo-stats" aria-label="آمار تیکت‌ها">
        <For each={statCards()}>
          {(card) => (
            <div class="demo-stat">
              <div class="demo-stat-label">{card.label}</div>
              <div class="demo-stat-value">{faNumber(card.value)}</div>
              <div class="demo-stat-trend">{card.trend}</div>
            </div>
          )}
        </For>
      </section>

      <section class="demo-card demo-toolbar">
        <div id="status-filters" class="demo-chip-group" role="group" aria-label="فیلتر وضعیت">
          <For each={STATUS_TABS}>
            {(tab) => (
              <button
                type="button"
                class="demo-chip"
                data-ticket-status={tab.id}
                aria-pressed={status() === tab.id ? 'true' : 'false'}
                onClick={() => changeStatus(tab.id)}
              >
                {tab.label}
              </button>
            )}
          </For>
        </div>
        <div class="demo-topbar">
          <input
            id="search"
            class="demo-field demo-field--inline"
            type="search"
            placeholder="جست‌وجو در تیکت‌ها…"
            aria-label="جست‌وجو در تیکت‌ها"
            value={search()}
            onInput={(e) => {
              setSearch(e.currentTarget.value);
              setPage(1);
            }}
          />
          <select
            id="priority-filter"
            class="demo-field demo-field--inline"
            aria-label="فیلتر اولویت"
            value={priority()}
            onChange={(e) => onPriorityChange(e.currentTarget.value)}
          >
            <option value="">همهٔ اولویت‌ها</option>
            <For each={meta()?.priorities ?? []}>{(p) => <option value={p.id}>{p.label}</option>}</For>
          </select>
        </div>
      </section>

      <Show when={loadError()}>
        <div id="load-error" class="demo-error" role="alert">
          {loadError()}
        </div>
      </Show>

      <div class="demo-row">
        <span id="result-count" class="demo-muted demo-xs" aria-live="polite">
          {loading() ? 'در حال بارگذاری…' : `${faNumber(paged().total)} تیکت`}
        </span>
        <span class="demo-muted demo-xs">فقط تیکت‌های بسته‌شده قابل حذف هستند</span>
      </div>

      <div class="demo-table-wrap">
        <table id="tickets-table" class="demo-table">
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
            <Show
              when={paged().items.length > 0}
              fallback={
                <tr>
                  <td colSpan="7" class="demo-empty">
                    {loading() ? 'در حال بارگذاری…' : 'تیکتی یافت نشد.'}
                  </td>
                </tr>
              }
            >
              <For each={paged().items}>
                {(ticket) => (
                  <tr data-ticket-id={ticket.id}>
                    <td>
                      <div class="demo-cell-title">{ticket.title}</div>
                      <div class="demo-cell-sub">
                        <span class="demo-mono">{ticket.code}</span> · {faNumber(ticket.repliesCount ?? 0)} پاسخ
                      </div>
                    </td>
                    <td class="demo-xs">{ticket.customerName}</td>
                    <td>
                      <Badge kind="priority" id={ticket.priority} />
                    </td>
                    <td>
                      <Badge kind="status" id={ticket.status} />
                    </td>
                    <td class="demo-xs">
                      <Show when={ticket.assigneeName} fallback={<span class="demo-muted">بدون کارشناس</span>}>
                        {ticket.assigneeName}
                      </Show>
                    </td>
                    <td class="demo-num demo-xs">{faDateTime(ticket.updatedAt)}</td>
                    <td>
                      <div class="demo-actions">
                        <button
                          type="button"
                          class="demo-btn-xs demo-btn-xs--primary"
                          data-action="view"
                          data-id={ticket.id}
                          onClick={() => openTicket(ticket.id)}
                        >
                          مشاهده
                        </button>
                        <Show when={ticket.status === 'closed'}>
                          <button
                            type="button"
                            class="demo-btn-xs demo-btn-xs--danger"
                            data-action="delete"
                            data-id={ticket.id}
                            onClick={() => setDeleteTarget(ticket)}
                          >
                            حذف
                          </button>
                        </Show>
                      </div>
                    </td>
                  </tr>
                )}
              </For>
            </Show>
          </tbody>
        </table>
      </div>

      <div id="pagination" class="demo-pagination">
        <span id="page-info" class="demo-pagination-info">
          صفحهٔ {faNumber(paged().page)} از {faNumber(paged().totalPages)}
        </span>
        <div class="demo-topbar">
          <button
            type="button"
            id="prev-page"
            class="demo-btn demo-btn-sm"
            disabled={paged().page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            قبلی
          </button>
          <button
            type="button"
            id="next-page"
            class="demo-btn demo-btn-sm"
            disabled={paged().page >= paged().totalPages}
            onClick={() => setPage((p) => Math.min(paged().totalPages, p + 1))}
          >
            بعدی
          </button>
        </div>
      </div>

      <dialog
        id="new-ticket-dialog"
        ref={newDialog}
        class="demo-modal"
        onCancel={(e) => {
          e.preventDefault();
          closeNewTicket();
        }}
      >
        <div class="demo-modal-head">
          <h2 class="demo-modal-title">ثبت تیکت جدید</h2>
          <button type="button" class="demo-btn-xs" onClick={closeNewTicket} aria-label="بستن">
            ✕
          </button>
        </div>
        <form
          id="new-ticket-form"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            void submitNewTicket(e);
          }}
        >
          <div class="demo-modal-body">
            <div class="demo-form-grid">
              <div>
                <label class="demo-label" for="n-title">
                  موضوع تیکت <span class="demo-required">*</span>
                </label>
                <input
                  id="n-title"
                  class={`demo-field${fieldErrors().title ? ' demo-field-error' : ''}`}
                  placeholder="مثلاً خطا هنگام ثبت سفارش"
                  value={form().title}
                  onInput={(e) => updateField('title', e.currentTarget.value)}
                />
                <Show when={fieldErrors().title}>
                  <div class="demo-field-error-text">{fieldErrors().title}</div>
                </Show>
              </div>
              <div>
                <label class="demo-label" for="n-customer">
                  نام مشتری <span class="demo-required">*</span>
                </label>
                <input
                  id="n-customer"
                  class={`demo-field${fieldErrors().customerName ? ' demo-field-error' : ''}`}
                  placeholder="مثلاً سعید محمدی"
                  value={form().customerName}
                  onInput={(e) => updateField('customerName', e.currentTarget.value)}
                />
                <Show when={fieldErrors().customerName}>
                  <div class="demo-field-error-text">{fieldErrors().customerName}</div>
                </Show>
              </div>
              <div>
                <label class="demo-label" for="n-phone">
                  شمارهٔ تماس
                </label>
                <input
                  id="n-phone"
                  class={`demo-field${fieldErrors().customerPhone ? ' demo-field-error' : ''}`}
                  placeholder="09121234567"
                  inputMode="tel"
                  dir="ltr"
                  value={form().customerPhone}
                  onInput={onPhoneInput}
                />
                <Show when={fieldErrors().customerPhone}>
                  <div class="demo-field-error-text">{fieldErrors().customerPhone}</div>
                </Show>
              </div>
              <div>
                <label class="demo-label" for="n-category">
                  دسته‌بندی <span class="demo-required">*</span>
                </label>
                <select
                  id="n-category"
                  class={`demo-field${fieldErrors().category ? ' demo-field-error' : ''}`}
                  value={form().category}
                  onChange={(e) => updateField('category', e.currentTarget.value)}
                >
                  <option value="">انتخاب دسته…</option>
                  <For each={meta()?.categories ?? []}>{(c) => <option value={c.id}>{c.label}</option>}</For>
                </select>
                <Show when={fieldErrors().category}>
                  <div class="demo-field-error-text">{fieldErrors().category}</div>
                </Show>
              </div>
              <div class="demo-span-2">
                <label class="demo-label" for="n-priority">
                  اولویت <span class="demo-required">*</span>
                </label>
                <select
                  id="n-priority"
                  class={`demo-field${fieldErrors().priority ? ' demo-field-error' : ''}`}
                  value={form().priority}
                  onChange={(e) => updateField('priority', e.currentTarget.value)}
                >
                  <option value="">انتخاب اولویت…</option>
                  <For each={meta()?.priorities ?? []}>{(p) => <option value={p.id}>{p.label}</option>}</For>
                </select>
                <Show when={fieldErrors().priority}>
                  <div class="demo-field-error-text">{fieldErrors().priority}</div>
                </Show>
              </div>
              <div class="demo-span-2">
                <label class="demo-label" for="n-desc">
                  شرح مشکل <span class="demo-required">*</span>
                </label>
                <textarea
                  id="n-desc"
                  rows="4"
                  class={`demo-field${fieldErrors().description ? ' demo-field-error' : ''}`}
                  placeholder="جزئیات مشکل را بنویسید…"
                  value={form().description}
                  onInput={(e) => updateField('description', e.currentTarget.value)}
                />
                <Show when={fieldErrors().description}>
                  <div id="n-desc-error" class="demo-field-error-text">
                    {fieldErrors().description}
                  </div>
                </Show>
              </div>
              <Show when={formError()}>
                <div id="new-ticket-error" class="demo-error demo-span-2" role="alert">
                  {formError()}
                </div>
              </Show>
            </div>
          </div>
          <div class="demo-modal-foot">
            <button type="button" id="cancel-new-ticket" class="demo-btn demo-btn-ghost" onClick={closeNewTicket}>
              انصراف
            </button>
            <button type="submit" id="submit-new-ticket" class="demo-btn demo-btn-primary" disabled={submitting()}>
              ثبت تیکت
            </button>
          </div>
        </form>
      </dialog>

      <dialog
        id="ticket-dialog"
        ref={ticketDialog}
        class="demo-modal"
        onCancel={(e) => {
          e.preventDefault();
          closeTicket();
        }}
      >
        <div class="demo-modal-head">
          <h2 class="demo-modal-title">جزئیات تیکت</h2>
          <button type="button" id="close-ticket-dialog" class="demo-btn-xs" onClick={closeTicket} aria-label="بستن">
            ✕
          </button>
        </div>
        <div class="demo-modal-body">
          <Show
            when={!detailLoading() && activeTicket()}
            fallback={<div class="demo-empty">در حال بارگذاری تیکت…</div>}
          >
            {(ticket) => {
              const t = ticket;
              return (
                <>
                  <div id="ticket-detail" class="demo-card" style={{ display: 'grid', gap: '0.6rem' }}>
                    <div class="demo-detail-head">
                      <div>
                        <div class="demo-detail-title">{t().title}</div>
                        <div class="demo-mono">{t().code}</div>
                      </div>
                      <div class="demo-topbar">
                        <Badge kind="status" id={t().status} />
                        <span class="demo-badge demo-badge--default">
                          اولویت: {(PRIORITY_META[t().priority] ?? { label: t().priority }).label}
                        </span>
                      </div>
                    </div>
                    <div class="demo-detail-meta">
                      <div>
                        مشتری: <strong>{t().customerName}</strong>
                      </div>
                      <div>
                        دسته: <strong>{categoryLabelOf(t().category)}</strong>
                      </div>
                      <div>
                        کارشناس: <strong>{t().assigneeName || 'بدون کارشناس'}</strong>
                      </div>
                      <div>
                        ثبت: <strong class="demo-num">{faDateTime(t().createdAt)}</strong>
                      </div>
                    </div>
                    <div class="demo-desc">{t().description}</div>
                    <Show when={t().status === 'closed'}>
                      <div class="demo-notice">
                        این تیکت بسته شده است؛ تغییر وضعیت و ارسال پاسخ برای آن مجاز نیست.
                      </div>
                    </Show>
                    <div>
                      <h3 class="demo-section-title" style={{ marginBottom: '0.5rem' }}>
                        تاریخچهٔ مکاتبات ({faNumber(t().replies.length)} پاسخ)
                      </h3>
                      <ol class="demo-timeline">
                        <li>
                          <div class="demo-timeline-title">ثبت تیکت توسط {t().customerName}</div>
                          <div class="demo-timeline-body">{oneLine(t().description)}</div>
                          <div class="demo-timeline-time">{faDateTime(t().createdAt)}</div>
                        </li>
                        <For each={t().replies}>
                          {(reply) => (
                            <li>
                              <div class="demo-timeline-title">{reply.authorName} پاسخ داد</div>
                              <div class="demo-timeline-body">{oneLine(reply.body)}</div>
                              <div class="demo-timeline-time">{faDateTime(reply.createdAt)}</div>
                            </li>
                          )}
                        </For>
                      </ol>
                    </div>
                  </div>

                  <hr class="demo-divider" />
                  <div style={{ display: 'grid', gap: '0.6rem' }}>
                    <h3 class="demo-section-title">به‌روزرسانی تیکت</h3>
                    <div class="demo-form-grid demo-form-grid--single">
                      <div>
                        <label class="demo-label" for="t-status">
                          وضعیت
                        </label>
                        <select
                          id="t-status"
                          class="demo-field"
                          disabled={closed()}
                          value={detailForm().status}
                          onChange={(e) => {
                            setDetailForm((prev) => ({ ...prev, status: e.currentTarget.value }));
                            setTicketError('');
                          }}
                        >
                          <For each={meta()?.statuses ?? []}>{(s) => <option value={s.id}>{s.label}</option>}</For>
                        </select>
                      </div>
                      <div>
                        <label class="demo-label" for="t-priority">
                          اولویت
                        </label>
                        <select
                          id="t-priority"
                          class="demo-field"
                          disabled={closed()}
                          value={detailForm().priority}
                          onChange={(e) => {
                            setDetailForm((prev) => ({ ...prev, priority: e.currentTarget.value }));
                            setTicketError('');
                          }}
                        >
                          <For each={meta()?.priorities ?? []}>{(p) => <option value={p.id}>{p.label}</option>}</For>
                        </select>
                      </div>
                      <div>
                        <label class="demo-label" for="t-assignee">
                          کارشناس مسئول
                        </label>
                        <select
                          id="t-assignee"
                          class="demo-field"
                          disabled={closed()}
                          value={detailForm().assigneeId}
                          onChange={(e) => {
                            setDetailForm((prev) => ({ ...prev, assigneeId: e.currentTarget.value }));
                            setTicketError('');
                          }}
                        >
                          <option value="">بدون کارشناس</option>
                          <For each={meta()?.agents ?? []}>
                            {(a) => <option value={String(a.id)}>{a.name}</option>}
                          </For>
                        </select>
                      </div>
                    </div>
                    <Show when={ticketError()}>
                      <div id="ticket-error" class="demo-error" role="alert">
                        {ticketError()}
                      </div>
                    </Show>
                    <div style={{ display: 'flex', 'justify-content': 'flex-end' }}>
                      <button
                        type="button"
                        id="save-ticket"
                        class="demo-btn demo-btn-primary demo-btn-sm"
                        disabled={closed() || saving()}
                        onClick={() => void saveTicket()}
                      >
                        ذخیره تغییرات
                      </button>
                    </div>
                  </div>

                  <hr class="demo-divider" />
                  <div style={{ display: 'grid', gap: '0.6rem' }}>
                    <h3 class="demo-section-title">ارسال پاسخ</h3>
                    <div class="demo-form-grid demo-form-grid--single">
                      <div>
                        <label class="demo-label" for="r-author">
                          کارشناس پاسخ‌دهنده
                        </label>
                        <select
                          id="r-author"
                          class="demo-field"
                          disabled={closed()}
                          value={replyForm().authorId}
                          onChange={(e) => {
                            setReplyForm((prev) => ({ ...prev, authorId: e.currentTarget.value }));
                            setReplyError('');
                          }}
                        >
                          <option value="">انتخاب کارشناس…</option>
                          <For each={meta()?.agents ?? []}>
                            {(a) => <option value={String(a.id)}>{a.name}</option>}
                          </For>
                        </select>
                      </div>
                      <div>
                        <label class="demo-label" for="r-body">
                          متن پاسخ
                        </label>
                        <textarea
                          id="r-body"
                          rows="3"
                          class="demo-field"
                          disabled={closed()}
                          placeholder="پاسخ خود را بنویسید…"
                          value={replyForm().body}
                          onInput={(e) => {
                            setReplyForm((prev) => ({ ...prev, body: e.currentTarget.value }));
                            setReplyError('');
                          }}
                        />
                      </div>
                    </div>
                    <Show when={replyError()}>
                      <div id="r-error" class="demo-field-error-text" role="alert">
                        {replyError()}
                      </div>
                    </Show>
                    <div style={{ display: 'flex', 'justify-content': 'flex-end' }}>
                      <button
                        type="button"
                        id="send-reply"
                        class="demo-btn demo-btn-primary demo-btn-sm"
                        disabled={closed() || replying()}
                        onClick={() => void sendReply()}
                      >
                        ارسال پاسخ
                      </button>
                    </div>
                  </div>
                </>
              );
            }}
          </Show>
        </div>
      </dialog>

      <dialog
        id="confirm-dialog"
        ref={confirmDialog}
        class="demo-modal"
        onCancel={(e) => {
          e.preventDefault();
          setDeleteTarget(null);
        }}
      >
        <div class="demo-modal-head">
          <h2 class="demo-modal-title">حذف تیکت</h2>
        </div>
        <div class="demo-modal-body">
          <p class="demo-muted" style={{ margin: 0, 'font-size': '0.8rem' }}>
            تیکت «{deleteTarget()?.title}» ({deleteTarget()?.code}) برای همیشه حذف شود؟
          </p>
        </div>
        <div class="demo-modal-foot">
          <button
            type="button"
            id="confirm-cancel"
            class="demo-btn demo-btn-ghost"
            onClick={() => setDeleteTarget(null)}
          >
            انصراف
          </button>
          <button type="button" id="confirm-ok" class="demo-btn demo-btn-danger" onClick={() => void confirmDelete()}>
            حذف تیکت
          </button>
        </div>
      </dialog>

      <div id="toasts" class="demo-toasts" aria-live="polite">
        <For each={toasts()}>
          {(toast) => (
            <div class={`demo-toast demo-toast--${toast.type}`} role="status">
              {toast.message}
            </div>
          )}
        </For>
      </div>
    </div>
  );
}

render(() => <App />, document.getElementById('root'));
