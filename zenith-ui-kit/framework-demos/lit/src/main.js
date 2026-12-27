// Lit 3 demo for the shared support-desk app (@zenith/mock in the browser).
import { LitElement, html, nothing } from 'lit';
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

class LitTickets extends LitElement {
  static properties = {
    meta: { state: true },
    tickets: { state: true },
    stats: { state: true },
    status: { state: true },
    priority: { state: true },
    search: { state: true },
    page: { state: true },
    loading: { state: true },
    loadError: { state: true },
    toasts: { state: true },
    form: { state: true },
    fieldErrors: { state: true },
    formError: { state: true },
    submitting: { state: true },
    activeTicket: { state: true },
    detailLoading: { state: true },
    detailForm: { state: true },
    ticketError: { state: true },
    saving: { state: true },
    replyForm: { state: true },
    replyError: { state: true },
    replying: { state: true },
  };

  constructor() {
    super();
    this.meta = null;
    this.tickets = [];
    this.stats = null;
    this.status = 'all';
    this.priority = '';
    this.search = '';
    this.page = 1;
    this.loading = true;
    this.loadError = '';
    this.toasts = [];
    this.form = emptyForm();
    this.fieldErrors = {};
    this.formError = '';
    this.submitting = false;
    this.activeTicket = null;
    this.detailLoading = false;
    this.detailForm = { status: 'open', priority: 'medium', assigneeId: '' };
    this.ticketError = '';
    this.saving = false;
    this.replyForm = { authorId: '', body: '' };
    this.replyError = '';
    this.replying = false;
    this.deleteTarget = null;
    this._ticketSeq = 0;
    this._statsSeq = 0;
    this._detailSeq = 0;
    this._toastSeq = 0;
  }

  createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    void this.init();
  }

  async init() {
    try {
      this.meta = await api('/api/meta');
    } catch (err) {
      this.loadError = err.message;
      this.pushToast('error', err.message);
    }
    await this.refreshAll();
  }

  statusMeta(id) {
    return STATUS_META[id] ?? { label: id, variant: 'default' };
  }

  priorityMeta(id) {
    return PRIORITY_META[id] ?? { label: id, variant: 'default' };
  }

  categoryLabelOf(id) {
    return this.meta?.categories?.find((c) => c.id === id)?.label ?? id ?? '';
  }

  get paged() {
    return paginateTickets(this.tickets, { search: this.search, page: this.page, pageSize: PAGE_SIZE });
  }

  get statCards() {
    const s = this.stats;
    if (!s) return [];
    return [
      { label: 'تیکت‌های باز', value: s.open, trend: 'در انتظار بررسی' },
      { label: 'در حال بررسی', value: s.inProgress, trend: 'کارشناس در حال پیگیری' },
      { label: 'حل‌شده', value: s.resolved, trend: `از مجموع ${faNumber(s.total)} تیکت` },
      { label: 'بدون کارشناس', value: s.unassigned, trend: `${faNumber(s.urgentOpen)} مورد فوری فعال` },
    ];
  }

  pushToast(type, message) {
    const id = ++this._toastSeq;
    this.toasts = [...this.toasts, { id, type, message }];
    window.setTimeout(() => {
      this.toasts = this.toasts.filter((t) => t.id !== id);
    }, 3500);
  }

  async loadTickets() {
    const seq = ++this._ticketSeq;
    this.loading = true;
    const params = new URLSearchParams();
    if (this.status !== 'all') params.set('status', this.status);
    if (this.priority) params.set('priority', this.priority);
    const query = params.toString();
    try {
      const data = await api(`/api/tickets${query ? `?${query}` : ''}`);
      if (seq !== this._ticketSeq) return;
      this.tickets = data.items;
      this.loadError = '';
    } catch (err) {
      if (seq !== this._ticketSeq) return;
      this.loadError = err.message;
      this.pushToast('error', err.message);
    } finally {
      if (seq === this._ticketSeq) this.loading = false;
    }
  }

  async loadStats() {
    const seq = ++this._statsSeq;
    try {
      const data = await api('/api/stats');
      if (seq !== this._statsSeq) return;
      this.stats = data;
    } catch (err) {
      this.pushToast('error', err.message);
    }
  }

  async refreshAll() {
    await Promise.all([this.loadTickets(), this.loadStats()]);
  }

  setStatus(next) {
    if (this.status === next) return;
    this.status = next;
    this.page = 1;
    void this.loadTickets();
  }

  onPriorityChange(event) {
    this.priority = event.target.value;
    this.page = 1;
    void this.loadTickets();
  }

  // New ticket dialog.
  openNewTicket() {
    this.form = emptyForm();
    this.fieldErrors = {};
    this.formError = '';
    const dialog = this.querySelector('#new-ticket-dialog');
    if (dialog && !dialog.open) dialog.showModal();
  }

  closeNewTicket() {
    if (this.submitting) return;
    this.querySelector('#new-ticket-dialog')?.close();
  }

  updateField(name, value) {
    this.form = { ...this.form, [name]: value };
    if (this.fieldErrors[name]) {
      const next = { ...this.fieldErrors };
      delete next[name];
      this.fieldErrors = next;
    }
    if (this.formError) this.formError = '';
  }

  onPhoneInput(event) {
    const normalized = toLatinDigits(event.target.value).replace(/\D/g, '').slice(0, 11);
    event.target.value = normalized;
    this.updateField('customerPhone', normalized);
  }

  async submitNewTicket(event) {
    event?.preventDefault?.();
    if (this.submitting) return;
    const errors = {};
    const payload = {
      title: this.form.title.trim(),
      customerName: this.form.customerName.trim(),
      customerPhone: toLatinDigits(this.form.customerPhone).trim(),
      category: this.form.category,
      priority: this.form.priority,
      description: this.form.description.trim(),
    };
    if (payload.title.length < 5) errors.title = 'موضوع تیکت باید حداقل ۵ کاراکتر باشد.';
    if (payload.customerName.length < 3) errors.customerName = 'نام مشتری باید حداقل ۳ کاراکتر باشد.';
    if (payload.customerPhone && !/^09\d{9}$/.test(payload.customerPhone)) {
      errors.customerPhone = 'شمارهٔ تماس باید ۱۱ رقم و با ۰۹ شروع شود.';
    }
    if (!payload.category) errors.category = 'دسته‌بندی را انتخاب کنید.';
    if (!payload.priority) errors.priority = 'اولویت را انتخاب کنید.';
    if (payload.description.length < 10) errors.description = 'شرح مشکل باید حداقل ۱۰ کاراکتر باشد.';
    this.fieldErrors = errors;
    if (Object.keys(errors).length > 0) {
      this.formError = 'لطفاً خطاهای مشخص‌شده را برطرف کنید.';
      return;
    }
    this.formError = '';
    this.submitting = true;
    try {
      await api('/api/tickets', { method: 'POST', body: payload });
      this.querySelector('#new-ticket-dialog')?.close();
      this.pushToast('success', 'تیکت جدید ثبت شد.');
      this.page = 1;
      await this.refreshAll();
    } catch (err) {
      this.formError = err.message;
      if (err.status === 422 && /شمارهٔ تماس/.test(err.message)) {
        this.fieldErrors = { customerPhone: err.message };
      }
      this.pushToast('error', err.message);
    } finally {
      this.submitting = false;
    }
  }

  // Ticket detail dialog.
  applyTicket(ticket) {
    this.activeTicket = ticket;
    this.detailForm = {
      status: ticket.status,
      priority: ticket.priority,
      assigneeId: ticket.assigneeId ? String(ticket.assigneeId) : '',
    };
    this.ticketError = '';
    this.replyError = '';
    const agents = this.meta?.agents ?? [];
    this.replyForm = {
      ...this.replyForm,
      authorId: ticket.assigneeId ? String(ticket.assigneeId) : agents[0] ? String(agents[0].id) : '',
    };
  }

  async openTicket(id) {
    const seq = ++this._detailSeq;
    this.activeTicket = null;
    this.ticketError = '';
    this.replyError = '';
    this.replyForm = { authorId: '', body: '' };
    this.detailLoading = true;
    const dialog = this.querySelector('#ticket-dialog');
    if (dialog && !dialog.open) dialog.showModal();
    try {
      const data = await api(`/api/tickets/${id}`);
      if (seq !== this._detailSeq) return;
      this.applyTicket(data.ticket);
    } catch (err) {
      if (seq !== this._detailSeq) return;
      this.ticketError = err.message;
      this.pushToast('error', err.message);
    } finally {
      if (seq === this._detailSeq) this.detailLoading = false;
    }
  }

  closeTicket() {
    this.querySelector('#ticket-dialog')?.close();
    this.activeTicket = null;
    this._detailSeq += 1;
  }

  setDetail(field, value) {
    this.detailForm = { ...this.detailForm, [field]: value };
    this.ticketError = '';
  }

  setReply(field, value) {
    this.replyForm = { ...this.replyForm, [field]: value };
    this.replyError = '';
  }

  async saveTicket() {
    if (this.saving || !this.activeTicket) return;
    this.saving = true;
    this.ticketError = '';
    try {
      const data = await api(`/api/tickets/${this.activeTicket.id}`, {
        method: 'PATCH',
        body: {
          status: this.detailForm.status || this.activeTicket.status,
          priority: this.detailForm.priority || this.activeTicket.priority,
          assigneeId: this.detailForm.assigneeId ? Number(this.detailForm.assigneeId) : null,
        },
      });
      this.applyTicket(data.ticket);
      this.pushToast('success', 'تیکت به‌روزرسانی شد.');
      await this.refreshAll();
    } catch (err) {
      this.ticketError = err.message;
      this.pushToast('error', err.message);
    } finally {
      this.saving = false;
    }
  }

  async sendReply() {
    if (this.replying || !this.activeTicket) return;
    const authorId = this.replyForm.authorId ? Number(this.replyForm.authorId) : 0;
    const body = this.replyForm.body.trim();
    if (!authorId) {
      this.replyError = 'کارشناس پاسخ‌دهنده را انتخاب کنید.';
      return;
    }
    if (body.length < 2) {
      this.replyError = 'متن پاسخ باید حداقل ۲ کاراکتر باشد.';
      return;
    }
    this.replying = true;
    this.replyError = '';
    try {
      const data = await api(`/api/tickets/${this.activeTicket.id}/replies`, {
        method: 'POST',
        body: { authorId, body },
      });
      this.applyTicket(data.ticket);
      this.replyForm = { ...this.replyForm, body: '' };
      this.pushToast('success', 'پاسخ ارسال شد.');
      await this.refreshAll();
    } catch (err) {
      this.replyError = err.message;
      this.pushToast('error', err.message);
    } finally {
      this.replying = false;
    }
  }

  // Delete confirmation.
  askDelete(ticket) {
    this.deleteTarget = ticket;
    const dialog = this.querySelector('#confirm-dialog');
    if (dialog && !dialog.open) dialog.showModal();
  }

  cancelDelete() {
    this.deleteTarget = null;
    this.querySelector('#confirm-dialog')?.close();
  }

  async confirmDelete() {
    const target = this.deleteTarget;
    if (!target) return;
    this.cancelDelete();
    try {
      await api(`/api/tickets/${target.id}`, { method: 'DELETE' });
      if (this.activeTicket?.id === target.id) this.closeTicket();
      this.pushToast('success', 'تیکت حذف شد.');
      await this.refreshAll();
    } catch (err) {
      this.pushToast('error', err.message);
    }
  }

  render() {
    const paged = this.paged;
    const closed = this.activeTicket?.status === 'closed';
    const t = this.activeTicket;
    const agents = this.meta?.agents ?? [];
    const categories = this.meta?.categories ?? [];
    const priorities = this.meta?.priorities ?? [];
    const statuses = this.meta?.statuses ?? [];

    return html`
      <div class="demo-shell">
        <header class="demo-header">
          <div>
            <h1 class="demo-title">میز پشتیبانی و مدیریت تیکت‌ها</h1>
            <p class="demo-subtitle">
              نمونهٔ کامل <span dir="ltr">Lit 3</span> به‌صورت Web Component با API شبیه‌سازی‌شدهٔ درون‌مرورگری (<span dir="ltr">@zenith/mock</span>): ثبت تیکت، فیلتر، تخصیص کارشناس، پاسخ‌گویی و گردش وضعیت.
            </p>
          </div>
          <div class="demo-topbar">
            <span class="demo-badge-tag" dir="ltr">Lit 3 + @zenith/mock</span>
            <button type="button" id="new-ticket" class="demo-btn demo-btn-primary" @click=${() => this.openNewTicket()}>تیکت جدید</button>
          </div>
        </header>

        <section id="stats" class="demo-stats" aria-label="آمار تیکت‌ها">
          ${this.statCards.map(
            (card) => html`
              <div class="demo-stat">
                <div class="demo-stat-label">${card.label}</div>
                <div class="demo-stat-value">${faNumber(card.value)}</div>
                <div class="demo-stat-trend">${card.trend}</div>
              </div>
            `,
          )}
        </section>

        <section class="demo-card demo-toolbar">
          <div id="status-filters" class="demo-chip-group" role="group" aria-label="فیلتر وضعیت">
            ${STATUS_TABS.map(
              (tab) => html`
                <button
                  type="button"
                  class="demo-chip"
                  data-ticket-status=${tab.id}
                  aria-pressed=${this.status === tab.id ? 'true' : 'false'}
                  @click=${() => this.setStatus(tab.id)}
                >${tab.label}</button>
              `,
            )}
          </div>
          <div class="demo-topbar">
            <input
              id="search"
              class="demo-field demo-field--inline"
              type="search"
              placeholder="جست‌وجو در تیکت‌ها…"
              aria-label="جست‌وجو در تیکت‌ها"
              .value=${this.search}
              @input=${(e) => {
                this.search = e.target.value;
                this.page = 1;
              }}
            >
            <select
              id="priority-filter"
              class="demo-field demo-field--inline"
              aria-label="فیلتر اولویت"
              .value=${this.priority}
              @change=${(e) => this.onPriorityChange(e)}
            >
              <option value="">همهٔ اولویت‌ها</option>
              ${priorities.map((p) => html`<option value=${p.id}>${p.label}</option>`)}
            </select>
          </div>
        </section>

        ${this.loadError
          ? html`<div id="load-error" class="demo-error" role="alert">${this.loadError}</div>`
          : nothing}

        <div class="demo-row">
          <span id="result-count" class="demo-muted demo-xs" aria-live="polite">
            ${this.loading ? 'در حال بارگذاری…' : `${faNumber(paged.total)} تیکت`}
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
              ${paged.items.length === 0
                ? html`<tr><td colspan="7" class="demo-empty">${this.loading ? 'در حال بارگذاری…' : 'تیکتی یافت نشد.'}</td></tr>`
                : paged.items.map(
                    (ticket) => html`
                      <tr data-ticket-id=${ticket.id}>
                        <td>
                          <div class="demo-cell-title">${ticket.title}</div>
                          <div class="demo-cell-sub">
                            <span class="demo-mono">${ticket.code}</span> · ${faNumber(ticket.repliesCount ?? 0)} پاسخ
                          </div>
                        </td>
                        <td class="demo-xs">${ticket.customerName}</td>
                        <td>
                          <span class="demo-badge demo-badge--${this.priorityMeta(ticket.priority).variant}">${this.priorityMeta(ticket.priority).label}</span>
                        </td>
                        <td>
                          <span class="demo-badge demo-badge--${this.statusMeta(ticket.status).variant}">${this.statusMeta(ticket.status).label}</span>
                        </td>
                        <td class="demo-xs">
                          ${ticket.assigneeName ? ticket.assigneeName : html`<span class="demo-muted">بدون کارشناس</span>`}
                        </td>
                        <td class="demo-num demo-xs">${faDateTime(ticket.updatedAt)}</td>
                        <td>
                          <div class="demo-actions">
                            <button type="button" class="demo-btn-xs demo-btn-xs--primary" data-action="view" data-id=${ticket.id} @click=${() => this.openTicket(ticket.id)}>مشاهده</button>
                            ${ticket.status === 'closed'
                              ? html`<button type="button" class="demo-btn-xs demo-btn-xs--danger" data-action="delete" data-id=${ticket.id} @click=${() => this.askDelete(ticket)}>حذف</button>`
                              : nothing}
                          </div>
                        </td>
                      </tr>
                    `,
                  )}
            </tbody>
          </table>
        </div>

        <div id="pagination" class="demo-pagination">
          <span id="page-info" class="demo-pagination-info">صفحهٔ ${faNumber(paged.page)} از ${faNumber(paged.totalPages)}</span>
          <div class="demo-topbar">
            <button type="button" id="prev-page" class="demo-btn demo-btn-sm" ?disabled=${paged.page <= 1} @click=${() => { this.page = Math.max(1, this.page - 1); }}>قبلی</button>
            <button type="button" id="next-page" class="demo-btn demo-btn-sm" ?disabled=${paged.page >= paged.totalPages} @click=${() => { this.page = Math.min(this.paged.totalPages, this.page + 1); }}>بعدی</button>
          </div>
        </div>

        <dialog id="new-ticket-dialog" class="demo-modal" @cancel=${(e) => { e.preventDefault(); this.closeNewTicket(); }}>
          <div class="demo-modal-head">
            <h2 class="demo-modal-title">ثبت تیکت جدید</h2>
            <button type="button" class="demo-btn-xs" aria-label="بستن" @click=${() => this.closeNewTicket()}>✕</button>
          </div>
          <form id="new-ticket-form" novalidate @submit=${(e) => this.submitNewTicket(e)}>
            <div class="demo-modal-body">
              <div class="demo-form-grid">
                <div>
                  <label class="demo-label" for="n-title">موضوع تیکت <span class="demo-required">*</span></label>
                  <input id="n-title" class="demo-field ${this.fieldErrors.title ? 'demo-field-error' : ''}" placeholder="مثلاً خطا هنگام ثبت سفارش" .value=${this.form.title} @input=${(e) => this.updateField('title', e.target.value)}>
                  ${this.fieldErrors.title ? html`<div class="demo-field-error-text">${this.fieldErrors.title}</div>` : nothing}
                </div>
                <div>
                  <label class="demo-label" for="n-customer">نام مشتری <span class="demo-required">*</span></label>
                  <input id="n-customer" class="demo-field ${this.fieldErrors.customerName ? 'demo-field-error' : ''}" placeholder="مثلاً سعید محمدی" .value=${this.form.customerName} @input=${(e) => this.updateField('customerName', e.target.value)}>
                  ${this.fieldErrors.customerName ? html`<div class="demo-field-error-text">${this.fieldErrors.customerName}</div>` : nothing}
                </div>
                <div>
                  <label class="demo-label" for="n-phone">شمارهٔ تماس</label>
                  <input id="n-phone" class="demo-field ${this.fieldErrors.customerPhone ? 'demo-field-error' : ''}" placeholder="09121234567" inputmode="tel" dir="ltr" .value=${this.form.customerPhone} @input=${(e) => this.onPhoneInput(e)}>
                  ${this.fieldErrors.customerPhone ? html`<div class="demo-field-error-text">${this.fieldErrors.customerPhone}</div>` : nothing}
                </div>
                <div>
                  <label class="demo-label" for="n-category">دسته‌بندی <span class="demo-required">*</span></label>
                  <select id="n-category" class="demo-field ${this.fieldErrors.category ? 'demo-field-error' : ''}" .value=${this.form.category} @change=${(e) => this.updateField('category', e.target.value)}>
                    <option value="">انتخاب دسته…</option>
                    ${categories.map((c) => html`<option value=${c.id}>${c.label}</option>`)}
                  </select>
                  ${this.fieldErrors.category ? html`<div class="demo-field-error-text">${this.fieldErrors.category}</div>` : nothing}
                </div>
                <div class="demo-span-2">
                  <label class="demo-label" for="n-priority">اولویت <span class="demo-required">*</span></label>
                  <select id="n-priority" class="demo-field ${this.fieldErrors.priority ? 'demo-field-error' : ''}" .value=${this.form.priority} @change=${(e) => this.updateField('priority', e.target.value)}>
                    <option value="">انتخاب اولویت…</option>
                    ${priorities.map((p) => html`<option value=${p.id}>${p.label}</option>`)}
                  </select>
                  ${this.fieldErrors.priority ? html`<div class="demo-field-error-text">${this.fieldErrors.priority}</div>` : nothing}
                </div>
                <div class="demo-span-2">
                  <label class="demo-label" for="n-desc">شرح مشکل <span class="demo-required">*</span></label>
                  <textarea id="n-desc" rows="4" class="demo-field ${this.fieldErrors.description ? 'demo-field-error' : ''}" placeholder="جزئیات مشکل را بنویسید…" .value=${this.form.description} @input=${(e) => this.updateField('description', e.target.value)}></textarea>
                  ${this.fieldErrors.description ? html`<div id="n-desc-error" class="demo-field-error-text">${this.fieldErrors.description}</div>` : nothing}
                </div>
                ${this.formError ? html`<div id="new-ticket-error" class="demo-error demo-span-2" role="alert">${this.formError}</div>` : nothing}
              </div>
            </div>
            <div class="demo-modal-foot">
              <button type="button" id="cancel-new-ticket" class="demo-btn demo-btn-ghost" @click=${() => this.closeNewTicket()}>انصراف</button>
              <button type="submit" id="submit-new-ticket" class="demo-btn demo-btn-primary" ?disabled=${this.submitting}>ثبت تیکت</button>
            </div>
          </form>
        </dialog>

        <dialog id="ticket-dialog" class="demo-modal" @cancel=${(e) => { e.preventDefault(); this.closeTicket(); }}>
          <div class="demo-modal-head">
            <h2 class="demo-modal-title">جزئیات تیکت</h2>
            <button type="button" id="close-ticket-dialog" class="demo-btn-xs" aria-label="بستن" @click=${() => this.closeTicket()}>✕</button>
          </div>
          <div class="demo-modal-body">
            ${this.detailLoading || !t
              ? html`<div class="demo-empty">در حال بارگذاری تیکت…</div>`
              : html`
                  <div id="ticket-detail" class="demo-card" style="display: grid; gap: 0.6rem">
                    <div class="demo-detail-head">
                      <div>
                        <div class="demo-detail-title">${t.title}</div>
                        <div class="demo-mono">${t.code}</div>
                      </div>
                      <div class="demo-topbar">
                        <span class="demo-badge demo-badge--${this.statusMeta(t.status).variant}">${this.statusMeta(t.status).label}</span>
                        <span class="demo-badge demo-badge--default">اولویت: ${this.priorityMeta(t.priority).label}</span>
                      </div>
                    </div>
                    <div class="demo-detail-meta">
                      <div>مشتری: <strong>${t.customerName}</strong></div>
                      <div>دسته: <strong>${this.categoryLabelOf(t.category)}</strong></div>
                      <div>کارشناس: <strong>${t.assigneeName || 'بدون کارشناس'}</strong></div>
                      <div>ثبت: <strong class="demo-num">${faDateTime(t.createdAt)}</strong></div>
                    </div>
                    <div class="demo-desc">${t.description}</div>
                    ${closed
                      ? html`<div class="demo-notice">این تیکت بسته شده است؛ تغییر وضعیت و ارسال پاسخ برای آن مجاز نیست.</div>`
                      : nothing}
                    <div>
                      <h3 class="demo-section-title" style="margin-bottom: 0.5rem">تاریخچهٔ مکاتبات (${faNumber(t.replies.length)} پاسخ)</h3>
                      <ol class="demo-timeline">
                        <li>
                          <div class="demo-timeline-title">ثبت تیکت توسط ${t.customerName}</div>
                          <div class="demo-timeline-body">${oneLine(t.description)}</div>
                          <div class="demo-timeline-time">${faDateTime(t.createdAt)}</div>
                        </li>
                        ${t.replies.map(
                          (reply) => html`
                            <li>
                              <div class="demo-timeline-title">${reply.authorName} پاسخ داد</div>
                              <div class="demo-timeline-body">${oneLine(reply.body)}</div>
                              <div class="demo-timeline-time">${faDateTime(reply.createdAt)}</div>
                            </li>
                          `,
                        )}
                      </ol>
                    </div>
                  </div>

                  <hr class="demo-divider">
                  <div style="display: grid; gap: 0.6rem">
                    <h3 class="demo-section-title">به‌روزرسانی تیکت</h3>
                    <div class="demo-form-grid demo-form-grid--single">
                      <div>
                        <label class="demo-label" for="t-status">وضعیت</label>
                        <select id="t-status" class="demo-field" ?disabled=${closed} .value=${this.detailForm.status} @change=${(e) => this.setDetail('status', e.target.value)}>
                          ${statuses.map((s) => html`<option value=${s.id}>${s.label}</option>`)}
                        </select>
                      </div>
                      <div>
                        <label class="demo-label" for="t-priority">اولویت</label>
                        <select id="t-priority" class="demo-field" ?disabled=${closed} .value=${this.detailForm.priority} @change=${(e) => this.setDetail('priority', e.target.value)}>
                          ${priorities.map((p) => html`<option value=${p.id}>${p.label}</option>`)}
                        </select>
                      </div>
                      <div>
                        <label class="demo-label" for="t-assignee">کارشناس مسئول</label>
                        <select id="t-assignee" class="demo-field" ?disabled=${closed} .value=${this.detailForm.assigneeId} @change=${(e) => this.setDetail('assigneeId', e.target.value)}>
                          <option value="">بدون کارشناس</option>
                          ${agents.map((a) => html`<option value=${String(a.id)}>${a.name}</option>`)}
                        </select>
                      </div>
                    </div>
                    ${this.ticketError ? html`<div id="ticket-error" class="demo-error" role="alert">${this.ticketError}</div>` : nothing}
                    <div style="display: flex; justify-content: flex-end">
                      <button type="button" id="save-ticket" class="demo-btn demo-btn-primary demo-btn-sm" ?disabled=${closed || this.saving} @click=${() => this.saveTicket()}>ذخیره تغییرات</button>
                    </div>
                  </div>

                  <hr class="demo-divider">
                  <div style="display: grid; gap: 0.6rem">
                    <h3 class="demo-section-title">ارسال پاسخ</h3>
                    <div class="demo-form-grid demo-form-grid--single">
                      <div>
                        <label class="demo-label" for="r-author">کارشناس پاسخ‌دهنده</label>
                        <select id="r-author" class="demo-field" ?disabled=${closed} .value=${this.replyForm.authorId} @change=${(e) => this.setReply('authorId', e.target.value)}>
                          <option value="">انتخاب کارشناس…</option>
                          ${agents.map((a) => html`<option value=${String(a.id)}>${a.name}</option>`)}
                        </select>
                      </div>
                      <div>
                        <label class="demo-label" for="r-body">متن پاسخ</label>
                        <textarea id="r-body" rows="3" class="demo-field" ?disabled=${closed} placeholder="پاسخ خود را بنویسید…" .value=${this.replyForm.body} @input=${(e) => this.setReply('body', e.target.value)}></textarea>
                      </div>
                    </div>
                    ${this.replyError ? html`<div id="r-error" class="demo-field-error-text" role="alert">${this.replyError}</div>` : nothing}
                    <div style="display: flex; justify-content: flex-end">
                      <button type="button" id="send-reply" class="demo-btn demo-btn-primary demo-btn-sm" ?disabled=${closed || this.replying} @click=${() => this.sendReply()}>ارسال پاسخ</button>
                    </div>
                  </div>
                `}
          </div>
        </dialog>

        <dialog id="confirm-dialog" class="demo-modal" @cancel=${(e) => { e.preventDefault(); this.cancelDelete(); }}>
          <div class="demo-modal-head">
            <h2 class="demo-modal-title">حذف تیکت</h2>
          </div>
          <div class="demo-modal-body">
            <p class="demo-muted" style="margin: 0; font-size: 0.8rem">
              تیکت «${this.deleteTarget?.title ?? ''}» (${this.deleteTarget?.code ?? ''}) برای همیشه حذف شود؟
            </p>
          </div>
          <div class="demo-modal-foot">
            <button type="button" id="confirm-cancel" class="demo-btn demo-btn-ghost" @click=${() => this.cancelDelete()}>انصراف</button>
            <button type="button" id="confirm-ok" class="demo-btn demo-btn-danger" @click=${() => this.confirmDelete()}>حذف تیکت</button>
          </div>
        </dialog>

        <div id="toasts" class="demo-toasts" aria-live="polite">
          ${this.toasts.map(
            (toast) => html`<div class="demo-toast demo-toast--${toast.type}" role="status">${toast.message}</div>`,
          )}
        </div>
      </div>
    `;
  }
}

customElements.define('lit-tickets', LitTickets);
