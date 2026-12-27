<script>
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

  let meta = $state(null);
  let tickets = $state([]);
  let stats = $state(null);
  let status = $state('all');
  let priority = $state('');
  let search = $state('');
  let page = $state(1);
  let loading = $state(true);
  let loadError = $state('');
  let toasts = $state([]);
  let form = $state(emptyForm());
  let fieldErrors = $state({});
  let formError = $state('');
  let submitting = $state(false);
  let activeTicket = $state(null);
  let detailLoading = $state(false);
  let detailForm = $state({ status: 'open', priority: 'medium', assigneeId: '' });
  let ticketError = $state('');
  let saving = $state(false);
  let replyForm = $state({ authorId: '', body: '' });
  let replyError = $state('');
  let replying = $state(false);
  let deleteTarget = $state(null);

  let newDialog;
  let ticketDialog;
  let confirmDialog;
  let toastSeq = 0;
  const requestSeq = { tickets: 0, stats: 0, detail: 0 };

  function pushToast(type, message) {
    const id = ++toastSeq;
    toasts = [...toasts, { id, type, message }];
    setTimeout(() => {
      toasts = toasts.filter((t) => t.id !== id);
    }, 3500);
  }

  async function loadTickets() {
    const seq = ++requestSeq.tickets;
    loading = true;
    const params = new URLSearchParams();
    if (status !== 'all') params.set('status', status);
    if (priority) params.set('priority', priority);
    const query = params.toString();
    try {
      const data = await api(`/api/tickets${query ? `?${query}` : ''}`);
      if (seq !== requestSeq.tickets) return;
      tickets = data.items;
      loadError = '';
    } catch (err) {
      if (seq !== requestSeq.tickets) return;
      loadError = err.message;
      pushToast('error', err.message);
    } finally {
      if (seq === requestSeq.tickets) loading = false;
    }
  }

  async function loadStats() {
    const seq = ++requestSeq.stats;
    try {
      const data = await api('/api/stats');
      if (seq !== requestSeq.stats) return;
      stats = data;
    } catch (err) {
      pushToast('error', err.message);
    }
  }

  async function refreshAll() {
    await Promise.all([loadTickets(), loadStats()]);
  }

  $effect(() => {
    (async () => {
      try {
        meta = await api('/api/meta');
      } catch (err) {
        loadError = err.message;
        pushToast('error', err.message);
      }
      await refreshAll();
    })();
  });

  const paged = $derived(paginateTickets(tickets, { search, page, pageSize: PAGE_SIZE }));

  $effect(() => {
    if (page !== paged.page) page = paged.page;
  });

  function categoryLabelOf(id) {
    return meta?.categories?.find((c) => c.id === id)?.label ?? id ?? '';
  }

  function priorityMeta(id) {
    return PRIORITY_META[id] ?? { label: id, variant: 'default' };
  }

  function statusMeta(id) {
    return STATUS_META[id] ?? { label: id, variant: 'default' };
  }

  const statCards = $derived(
    stats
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
      : [],
  );

  function openNewTicket() {
    form = emptyForm();
    fieldErrors = {};
    formError = '';
    if (newDialog && !newDialog.open) newDialog.showModal();
  }

  function closeNewTicket() {
    if (submitting) return;
    if (newDialog?.open) newDialog.close();
  }

  function updateField(name, value) {
    form = { ...form, [name]: value };
    if (fieldErrors[name]) {
      const next = { ...fieldErrors };
      delete next[name];
      fieldErrors = next;
    }
    if (formError) formError = '';
  }

  async function submitNewTicket() {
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
      fieldErrors = errors;
      formError = 'لطفاً خطاهای مشخص‌شده را برطرف کنید.';
      return;
    }
    formError = '';
    submitting = true;
    try {
      await api('/api/tickets', { method: 'POST', body: payload });
      if (newDialog?.open) newDialog.close();
      pushToast('success', 'تیکت جدید ثبت شد.');
      page = 1;
      await refreshAll();
    } catch (err) {
      formError = err.message;
      if (err.status === 422 && /شمارهٔ تماس/.test(err.message)) {
        fieldErrors = { customerPhone: err.message };
      }
      pushToast('error', err.message);
    } finally {
      submitting = false;
    }
  }

  function applyTicket(ticket) {
    activeTicket = ticket;
    detailForm = {
      status: ticket.status,
      priority: ticket.priority,
      assigneeId: ticket.assigneeId ? String(ticket.assigneeId) : '',
    };
    ticketError = '';
    replyError = '';
    replyForm = {
      ...replyForm,
      authorId: ticket.assigneeId ? String(ticket.assigneeId) : meta?.agents?.[0] ? String(meta.agents[0].id) : '',
    };
  }

  async function openTicket(id) {
    const seq = ++requestSeq.detail;
    activeTicket = null;
    ticketError = '';
    replyError = '';
    replyForm = { authorId: '', body: '' };
    detailLoading = true;
    if (ticketDialog && !ticketDialog.open) ticketDialog.showModal();
    try {
      const data = await api(`/api/tickets/${id}`);
      if (seq !== requestSeq.detail) return;
      applyTicket(data.ticket);
    } catch (err) {
      if (seq !== requestSeq.detail) return;
      ticketError = err.message;
      pushToast('error', err.message);
    } finally {
      if (seq === requestSeq.detail) detailLoading = false;
    }
  }

  function closeTicket() {
    if (ticketDialog?.open) ticketDialog.close();
    activeTicket = null;
    requestSeq.detail += 1;
  }

  async function saveTicket() {
    if (saving || !activeTicket) return;
    saving = true;
    ticketError = '';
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
      ticketError = err.message;
      pushToast('error', err.message);
    } finally {
      saving = false;
    }
  }

  async function sendReply() {
    if (replying || !activeTicket) return;
    const authorId = replyForm.authorId ? Number(replyForm.authorId) : 0;
    const body = replyForm.body.trim();
    if (!authorId) {
      replyError = 'کارشناس پاسخ‌دهنده را انتخاب کنید.';
      return;
    }
    if (body.length < 2) {
      replyError = 'متن پاسخ باید حداقل ۲ کاراکتر باشد.';
      return;
    }
    replying = true;
    replyError = '';
    try {
      const data = await api(`/api/tickets/${activeTicket.id}/replies`, {
        method: 'POST',
        body: { authorId, body },
      });
      applyTicket(data.ticket);
      replyForm = { ...replyForm, body: '' };
      pushToast('success', 'پاسخ ارسال شد.');
      await refreshAll();
    } catch (err) {
      replyError = err.message;
      pushToast('error', err.message);
    } finally {
      replying = false;
    }
  }

  function askDelete(ticket) {
    deleteTarget = ticket;
    if (confirmDialog && !confirmDialog.open) confirmDialog.showModal();
  }

  function cancelDelete() {
    deleteTarget = null;
    if (confirmDialog?.open) confirmDialog.close();
  }

  async function confirmDelete() {
    const target = deleteTarget;
    if (!target) return;
    cancelDelete();
    try {
      await api(`/api/tickets/${target.id}`, { method: 'DELETE' });
      if (activeTicket?.id === target.id) closeTicket();
      pushToast('success', 'تیکت حذف شد.');
      await refreshAll();
    } catch (err) {
      pushToast('error', err.message);
    }
  }

  function setStatus(next) {
    if (status === next) return;
    status = next;
    page = 1;
    void loadTickets();
  }

  function setPriority(value) {
    priority = value;
    page = 1;
    void loadTickets();
  }

  function onPhoneInput(event) {
    const normalized = toLatinDigits(event.currentTarget.value).replace(/\D/g, '').slice(0, 11);
    event.currentTarget.value = normalized;
    updateField('customerPhone', normalized);
  }

  const closed = $derived(activeTicket?.status === 'closed');
</script>

<div class="demo-shell">
  <header class="demo-header">
    <div>
      <h1 class="demo-title">میز پشتیبانی و مدیریت تیکت‌ها</h1>
      <p class="demo-subtitle">
        نمونهٔ کامل <span dir="ltr">Svelte 5</span> با API شبیه‌سازی‌شدهٔ درون‌مرورگری (
        <span dir="ltr">@zenith/mock</span>): ثبت تیکت، فیلتر، تخصیص کارشناس، پاسخ‌گویی و گردش وضعیت.
      </p>
    </div>
    <div class="demo-topbar">
      <span class="demo-badge-tag" dir="ltr">Svelte 5 + @zenith/mock</span>
      <button type="button" id="new-ticket" class="demo-btn demo-btn-primary" onclick={openNewTicket}>تیکت جدید</button>
    </div>
  </header>

  <section id="stats" class="demo-stats" aria-label="آمار تیکت‌ها">
    {#each statCards as card (card.label)}
      <div class="demo-stat">
        <div class="demo-stat-label">{card.label}</div>
        <div class="demo-stat-value">{faNumber(card.value)}</div>
        <div class="demo-stat-trend">{card.trend}</div>
      </div>
    {/each}
  </section>

  <section class="demo-card demo-toolbar">
    <div id="status-filters" class="demo-chip-group" role="group" aria-label="فیلتر وضعیت">
      {#each STATUS_TABS as tab (tab.id)}
        <button
          type="button"
          class="demo-chip"
          data-ticket-status={tab.id}
          aria-pressed={status === tab.id ? 'true' : 'false'}
          onclick={() => setStatus(tab.id)}
        >{tab.label}</button>
      {/each}
    </div>
    <div class="demo-topbar">
      <input
        id="search"
        class="demo-field demo-field--inline"
        type="search"
        placeholder="جست‌وجو در تیکت‌ها…"
        aria-label="جست‌وجو در تیکت‌ها"
        value={search}
        oninput={(e) => {
          search = e.currentTarget.value;
          page = 1;
        }}
      />
      <select
        id="priority-filter"
        class="demo-field demo-field--inline"
        aria-label="فیلتر اولویت"
        value={priority}
        onchange={(e) => setPriority(e.currentTarget.value)}
      >
        <option value="">همهٔ اولویت‌ها</option>
        {#each meta?.priorities ?? [] as p (p.id)}
          <option value={p.id}>{p.label}</option>
        {/each}
      </select>
    </div>
  </section>

  {#if loadError}
    <div id="load-error" class="demo-error" role="alert">{loadError}</div>
  {/if}

  <div class="demo-row">
    <span id="result-count" class="demo-muted demo-xs" aria-live="polite">
      {loading ? 'در حال بارگذاری…' : `${faNumber(paged.total)} تیکت`}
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
        {#if paged.items.length === 0}
          <tr><td colspan="7" class="demo-empty">{loading ? 'در حال بارگذاری…' : 'تیکتی یافت نشد.'}</td></tr>
        {:else}
          {#each paged.items as ticket (ticket.id)}
            <tr data-ticket-id={ticket.id}>
              <td>
                <div class="demo-cell-title">{ticket.title}</div>
                <div class="demo-cell-sub">
                  <span class="demo-mono">{ticket.code}</span> · {faNumber(ticket.repliesCount ?? 0)} پاسخ
                </div>
              </td>
              <td class="demo-xs">{ticket.customerName}</td>
              <td>
                <span class={`demo-badge demo-badge--${priorityMeta(ticket.priority).variant}`}>
                  {priorityMeta(ticket.priority).label}
                </span>
              </td>
              <td>
                <span class={`demo-badge demo-badge--${statusMeta(ticket.status).variant}`}>
                  {statusMeta(ticket.status).label}
                </span>
              </td>
              <td class="demo-xs">
                {#if ticket.assigneeName}{ticket.assigneeName}{:else}<span class="demo-muted">بدون کارشناس</span>{/if}
              </td>
              <td class="demo-num demo-xs">{faDateTime(ticket.updatedAt)}</td>
              <td>
                <div class="demo-actions">
                  <button
                    type="button"
                    class="demo-btn-xs demo-btn-xs--primary"
                    data-action="view"
                    data-id={ticket.id}
                    onclick={() => openTicket(ticket.id)}
                  >مشاهده</button>
                  {#if ticket.status === 'closed'}
                    <button
                      type="button"
                      class="demo-btn-xs demo-btn-xs--danger"
                      data-action="delete"
                      data-id={ticket.id}
                      onclick={() => askDelete(ticket)}
                    >حذف</button>
                  {/if}
                </div>
              </td>
            </tr>
          {/each}
        {/if}
      </tbody>
    </table>
  </div>

  <div id="pagination" class="demo-pagination">
    <span id="page-info" class="demo-pagination-info">صفحهٔ {faNumber(paged.page)} از {faNumber(paged.totalPages)}</span>
    <div class="demo-topbar">
      <button type="button" id="prev-page" class="demo-btn demo-btn-sm" disabled={paged.page <= 1} onclick={() => (page = Math.max(1, page - 1))}>قبلی</button>
      <button type="button" id="next-page" class="demo-btn demo-btn-sm" disabled={paged.page >= paged.totalPages} onclick={() => (page = Math.min(paged.totalPages, page + 1))}>بعدی</button>
    </div>
  </div>

  <dialog id="new-ticket-dialog" class="demo-modal" bind:this={newDialog} oncancel={(e) => { e.preventDefault(); closeNewTicket(); }}>
    <div class="demo-modal-head">
      <h2 class="demo-modal-title">ثبت تیکت جدید</h2>
      <button type="button" class="demo-btn-xs" aria-label="بستن" onclick={closeNewTicket}>✕</button>
    </div>
    <form id="new-ticket-form" novalidate onsubmit={(e) => { e.preventDefault(); submitNewTicket(); }}>
      <div class="demo-modal-body">
        <div class="demo-form-grid">
          <div>
            <label class="demo-label" for="n-title">موضوع تیکت <span class="demo-required">*</span></label>
            <input
              id="n-title"
              class={`demo-field${fieldErrors.title ? ' demo-field-error' : ''}`}
              placeholder="مثلاً خطا هنگام ثبت سفارش"
              value={form.title}
              oninput={(e) => updateField('title', e.currentTarget.value)}
            />
            {#if fieldErrors.title}<div class="demo-field-error-text">{fieldErrors.title}</div>{/if}
          </div>
          <div>
            <label class="demo-label" for="n-customer">نام مشتری <span class="demo-required">*</span></label>
            <input
              id="n-customer"
              class={`demo-field${fieldErrors.customerName ? ' demo-field-error' : ''}`}
              placeholder="مثلاً سعید محمدی"
              value={form.customerName}
              oninput={(e) => updateField('customerName', e.currentTarget.value)}
            />
            {#if fieldErrors.customerName}<div class="demo-field-error-text">{fieldErrors.customerName}</div>{/if}
          </div>
          <div>
            <label class="demo-label" for="n-phone">شمارهٔ تماس</label>
            <input
              id="n-phone"
              class={`demo-field${fieldErrors.customerPhone ? ' demo-field-error' : ''}`}
              placeholder="09121234567"
              inputmode="tel"
              dir="ltr"
              value={form.customerPhone}
              oninput={onPhoneInput}
            />
            {#if fieldErrors.customerPhone}<div class="demo-field-error-text">{fieldErrors.customerPhone}</div>{/if}
          </div>
          <div>
            <label class="demo-label" for="n-category">دسته‌بندی <span class="demo-required">*</span></label>
            <select
              id="n-category"
              class={`demo-field${fieldErrors.category ? ' demo-field-error' : ''}`}
              value={form.category}
              onchange={(e) => updateField('category', e.currentTarget.value)}
            >
              <option value="">انتخاب دسته…</option>
              {#each meta?.categories ?? [] as c (c.id)}
                <option value={c.id}>{c.label}</option>
              {/each}
            </select>
            {#if fieldErrors.category}<div class="demo-field-error-text">{fieldErrors.category}</div>{/if}
          </div>
          <div class="demo-span-2">
            <label class="demo-label" for="n-priority">اولویت <span class="demo-required">*</span></label>
            <select
              id="n-priority"
              class={`demo-field${fieldErrors.priority ? ' demo-field-error' : ''}`}
              value={form.priority}
              onchange={(e) => updateField('priority', e.currentTarget.value)}
            >
              <option value="">انتخاب اولویت…</option>
              {#each meta?.priorities ?? [] as p (p.id)}
                <option value={p.id}>{p.label}</option>
              {/each}
            </select>
            {#if fieldErrors.priority}<div class="demo-field-error-text">{fieldErrors.priority}</div>{/if}
          </div>
          <div class="demo-span-2">
            <label class="demo-label" for="n-desc">شرح مشکل <span class="demo-required">*</span></label>
            <textarea
              id="n-desc"
              rows="4"
              class={`demo-field${fieldErrors.description ? ' demo-field-error' : ''}`}
              placeholder="جزئیات مشکل را بنویسید…"
              value={form.description}
              oninput={(e) => updateField('description', e.currentTarget.value)}
            ></textarea>
            {#if fieldErrors.description}<div id="n-desc-error" class="demo-field-error-text">{fieldErrors.description}</div>{/if}
          </div>
          {#if formError}
            <div id="new-ticket-error" class="demo-error demo-span-2" role="alert">{formError}</div>
          {/if}
        </div>
      </div>
      <div class="demo-modal-foot">
        <button type="button" id="cancel-new-ticket" class="demo-btn demo-btn-ghost" onclick={closeNewTicket}>انصراف</button>
        <button type="submit" id="submit-new-ticket" class="demo-btn demo-btn-primary" disabled={submitting}>ثبت تیکت</button>
      </div>
    </form>
  </dialog>

  <dialog id="ticket-dialog" class="demo-modal" bind:this={ticketDialog} oncancel={(e) => { e.preventDefault(); closeTicket(); }}>
    <div class="demo-modal-head">
      <h2 class="demo-modal-title">جزئیات تیکت</h2>
      <button type="button" id="close-ticket-dialog" class="demo-btn-xs" aria-label="بستن" onclick={closeTicket}>✕</button>
    </div>
    <div class="demo-modal-body">
      {#if detailLoading || !activeTicket}
        <div class="demo-empty">در حال بارگذاری تیکت…</div>
      {:else}
        <div id="ticket-detail" class="demo-card" style="display: grid; gap: 0.6rem">
          <div class="demo-detail-head">
            <div>
              <div class="demo-detail-title">{activeTicket.title}</div>
              <div class="demo-mono">{activeTicket.code}</div>
            </div>
            <div class="demo-topbar">
              <span class={`demo-badge demo-badge--${statusMeta(activeTicket.status).variant}`}>{statusMeta(activeTicket.status).label}</span>
              <span class="demo-badge demo-badge--default">اولویت: {priorityMeta(activeTicket.priority).label}</span>
            </div>
          </div>
          <div class="demo-detail-meta">
            <div>مشتری: <strong>{activeTicket.customerName}</strong></div>
            <div>دسته: <strong>{categoryLabelOf(activeTicket.category)}</strong></div>
            <div>کارشناس: <strong>{activeTicket.assigneeName || 'بدون کارشناس'}</strong></div>
            <div>ثبت: <strong class="demo-num">{faDateTime(activeTicket.createdAt)}</strong></div>
          </div>
          <div class="demo-desc">{activeTicket.description}</div>
          {#if closed}
            <div class="demo-notice">این تیکت بسته شده است؛ تغییر وضعیت و ارسال پاسخ برای آن مجاز نیست.</div>
          {/if}
          <div>
            <h3 class="demo-section-title" style="margin-bottom: 0.5rem">تاریخچهٔ مکاتبات ({faNumber(activeTicket.replies.length)} پاسخ)</h3>
            <ol class="demo-timeline">
              <li>
                <div class="demo-timeline-title">ثبت تیکت توسط {activeTicket.customerName}</div>
                <div class="demo-timeline-body">{oneLine(activeTicket.description)}</div>
                <div class="demo-timeline-time">{faDateTime(activeTicket.createdAt)}</div>
              </li>
              {#each activeTicket.replies as reply (reply.id)}
                <li>
                  <div class="demo-timeline-title">{reply.authorName} پاسخ داد</div>
                  <div class="demo-timeline-body">{oneLine(reply.body)}</div>
                  <div class="demo-timeline-time">{faDateTime(reply.createdAt)}</div>
                </li>
              {/each}
            </ol>
          </div>
        </div>

        <hr class="demo-divider" />
        <div style="display: grid; gap: 0.6rem">
          <h3 class="demo-section-title">به‌روزرسانی تیکت</h3>
          <div class="demo-form-grid demo-form-grid--single">
            <div>
              <label class="demo-label" for="t-status">وضعیت</label>
              <select
                id="t-status"
                class="demo-field"
                disabled={closed}
                value={detailForm.status}
                onchange={(e) => { detailForm = { ...detailForm, status: e.currentTarget.value }; ticketError = ''; }}
              >
                {#each meta?.statuses ?? [] as s (s.id)}
                  <option value={s.id}>{s.label}</option>
                {/each}
              </select>
            </div>
            <div>
              <label class="demo-label" for="t-priority">اولویت</label>
              <select
                id="t-priority"
                class="demo-field"
                disabled={closed}
                value={detailForm.priority}
                onchange={(e) => { detailForm = { ...detailForm, priority: e.currentTarget.value }; ticketError = ''; }}
              >
                {#each meta?.priorities ?? [] as p (p.id)}
                  <option value={p.id}>{p.label}</option>
                {/each}
              </select>
            </div>
            <div>
              <label class="demo-label" for="t-assignee">کارشناس مسئول</label>
              <select
                id="t-assignee"
                class="demo-field"
                disabled={closed}
                value={detailForm.assigneeId}
                onchange={(e) => { detailForm = { ...detailForm, assigneeId: e.currentTarget.value }; ticketError = ''; }}
              >
                <option value="">بدون کارشناس</option>
                {#each meta?.agents ?? [] as a (a.id)}
                  <option value={String(a.id)}>{a.name}</option>
                {/each}
              </select>
            </div>
          </div>
          {#if ticketError}<div id="ticket-error" class="demo-error" role="alert">{ticketError}</div>{/if}
          <div style="display: flex; justify-content: flex-end">
            <button type="button" id="save-ticket" class="demo-btn demo-btn-primary demo-btn-sm" disabled={closed || saving} onclick={saveTicket}>ذخیره تغییرات</button>
          </div>
        </div>

        <hr class="demo-divider" />
        <div style="display: grid; gap: 0.6rem">
          <h3 class="demo-section-title">ارسال پاسخ</h3>
          <div class="demo-form-grid demo-form-grid--single">
            <div>
              <label class="demo-label" for="r-author">کارشناس پاسخ‌دهنده</label>
              <select
                id="r-author"
                class="demo-field"
                disabled={closed}
                value={replyForm.authorId}
                onchange={(e) => { replyForm = { ...replyForm, authorId: e.currentTarget.value }; replyError = ''; }}
              >
                <option value="">انتخاب کارشناس…</option>
                {#each meta?.agents ?? [] as a (a.id)}
                  <option value={String(a.id)}>{a.name}</option>
                {/each}
              </select>
            </div>
            <div>
              <label class="demo-label" for="r-body">متن پاسخ</label>
              <textarea
                id="r-body"
                rows="3"
                class="demo-field"
                disabled={closed}
                placeholder="پاسخ خود را بنویسید…"
                value={replyForm.body}
                oninput={(e) => { replyForm = { ...replyForm, body: e.currentTarget.value }; replyError = ''; }}
              ></textarea>
            </div>
          </div>
          {#if replyError}<div id="r-error" class="demo-field-error-text" role="alert">{replyError}</div>{/if}
          <div style="display: flex; justify-content: flex-end">
            <button type="button" id="send-reply" class="demo-btn demo-btn-primary demo-btn-sm" disabled={closed || replying} onclick={sendReply}>ارسال پاسخ</button>
          </div>
        </div>
      {/if}
    </div>
  </dialog>

  <dialog id="confirm-dialog" class="demo-modal" bind:this={confirmDialog} oncancel={(e) => { e.preventDefault(); cancelDelete(); }}>
    <div class="demo-modal-head">
      <h2 class="demo-modal-title">حذف تیکت</h2>
    </div>
    <div class="demo-modal-body">
      <p class="demo-muted" style="margin: 0; font-size: 0.8rem">
        تیکت «{deleteTarget?.title ?? ''}» ({deleteTarget?.code ?? ''}) برای همیشه حذف شود؟
      </p>
    </div>
    <div class="demo-modal-foot">
      <button type="button" id="confirm-cancel" class="demo-btn demo-btn-ghost" onclick={cancelDelete}>انصراف</button>
      <button type="button" id="confirm-ok" class="demo-btn demo-btn-danger" onclick={confirmDelete}>حذف تیکت</button>
    </div>
  </dialog>

  <div id="toasts" class="demo-toasts" aria-live="polite">
    {#each toasts as toast (toast.id)}
      <div class={`demo-toast demo-toast--${toast.type}`} role="status">{toast.message}</div>
    {/each}
  </div>
</div>
