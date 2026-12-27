<script setup>
import { computed, nextTick, onMounted, reactive, ref, watch } from 'vue';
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

// Browser-only mock API: handles all interactions after hydration.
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

// Server-side data (Nitro API route backed by @zenith/mock) is transferred in the SSR payload.
const { data: initialData } = await useAsyncData('tickets-initial', () => $fetch('/api/initial'));

const meta = ref(initialData.value?.meta ?? null);
const tickets = ref(initialData.value?.tickets ?? []);
const stats = ref(initialData.value?.stats ?? null);
const status = ref('all');
const statusTabs = STATUS_TABS;
const priority = ref('');
const search = ref('');
const page = ref(1);
const loading = ref(!initialData.value);
const loadError = ref('');
const toasts = ref([]);

const newOpen = ref(false);
const ticketOpen = ref(false);
const deleteTarget = ref(null);
const newDialog = ref(null);
const ticketDialog = ref(null);
const confirmDialog = ref(null);

const form = reactive(emptyForm());
const fieldErrors = reactive({});
const formError = ref('');
const submitting = ref(false);

const activeTicket = ref(null);
const detailLoading = ref(false);
const detailForm = reactive({ status: 'open', priority: 'medium', assigneeId: '' });
const ticketError = ref('');
const saving = ref(false);
const replyForm = reactive({ authorId: '', body: '' });
const replyError = ref('');
const replying = ref(false);

let ticketSeq = 0;
let statsSeq = 0;
let detailSeq = 0;
let toastSeq = 0;

function pushToast(type, message) {
  const id = ++toastSeq;
  toasts.value = [...toasts.value, { id, type, message }];
  window.setTimeout(() => {
    toasts.value = toasts.value.filter((t) => t.id !== id);
  }, 3500);
}

async function loadTickets() {
  const seq = ++ticketSeq;
  loading.value = true;
  const params = new URLSearchParams();
  if (status.value !== 'all') params.set('status', status.value);
  if (priority.value) params.set('priority', priority.value);
  const query = params.toString();
  try {
    const data = await api(`/api/tickets${query ? `?${query}` : ''}`);
    if (seq !== ticketSeq) return;
    tickets.value = data.items;
    loadError.value = '';
  } catch (err) {
    if (seq !== ticketSeq) return;
    loadError.value = err.message;
    pushToast('error', err.message);
  } finally {
    if (seq === ticketSeq) loading.value = false;
  }
}

async function loadStats() {
  const seq = ++statsSeq;
  try {
    const data = await api('/api/stats');
    if (seq !== statsSeq) return;
    stats.value = data;
  } catch (err) {
    pushToast('error', err.message);
  }
}

async function refreshAll() {
  await Promise.all([loadTickets(), loadStats()]);
}

onMounted(async () => {
  if (initialData.value) return;
  try {
    meta.value = await api('/api/meta');
  } catch (err) {
    loadError.value = err.message;
    pushToast('error', err.message);
  }
  await refreshAll();
});

watch(newOpen, (open) => {
  const dialog = newDialog.value;
  if (!dialog) return;
  if (open && !dialog.open) dialog.showModal();
  if (!open && dialog.open) dialog.close();
});
watch(ticketOpen, (open) => {
  const dialog = ticketDialog.value;
  if (!dialog) return;
  if (open && !dialog.open) dialog.showModal();
  if (!open && dialog.open) dialog.close();
});
watch(deleteTarget, (target) => {
  const dialog = confirmDialog.value;
  if (!dialog) return;
  if (target && !dialog.open) dialog.showModal();
  if (!target && dialog.open) dialog.close();
});

const paged = computed(() =>
  paginateTickets(tickets.value, { search: search.value, page: page.value, pageSize: PAGE_SIZE }),
);

const statCards = computed(() => {
  const s = stats.value;
  if (!s) return [];
  return [
    { label: 'تیکت‌های باز', value: s.open, trend: 'در انتظار بررسی' },
    { label: 'در حال بررسی', value: s.inProgress, trend: 'کارشناس در حال پیگیری' },
    { label: 'حل‌شده', value: s.resolved, trend: `از مجموع ${faNumber(s.total)} تیکت` },
    { label: 'بدون کارشناس', value: s.unassigned, trend: `${faNumber(s.urgentOpen)} مورد فوری فعال` },
  ];
});

const closed = computed(() => activeTicket.value?.status === 'closed');

const statusMeta = (id) => STATUS_META[id] ?? { label: id, variant: 'default' };
const priorityMeta = (id) => PRIORITY_META[id] ?? { label: id, variant: 'default' };
const categoryLabelOf = (id) => meta.value?.categories?.find((c) => c.id === id)?.label ?? id ?? '';

function setStatus(next) {
  if (status.value === next) return;
  status.value = next;
  page.value = 1;
  loadTickets();
}

function onPriorityChange(event) {
  priority.value = event.target.value;
  page.value = 1;
  loadTickets();
}

function onSearchInput(event) {
  search.value = event.target.value;
  page.value = 1;
}

function openNewTicket() {
  Object.assign(form, emptyForm());
  for (const key of Object.keys(fieldErrors)) delete fieldErrors[key];
  formError.value = '';
  newOpen.value = true;
  nextTick(() => {
    newDialog.value?.querySelector('#n-title')?.focus();
  });
}

function closeNewTicket() {
  if (submitting.value) return;
  newOpen.value = false;
}

function updateField(name, value) {
  form[name] = value;
  if (fieldErrors[name]) fieldErrors[name] = '';
  if (formError.value) formError.value = '';
}

function onPhoneInput(event) {
  const normalized = toLatinDigits(event.target.value).replace(/\D/g, '').slice(0, 11);
  updateField('customerPhone', normalized);
  event.target.value = normalized;
}

async function submitNewTicket() {
  if (submitting.value) return;
  for (const key of Object.keys(fieldErrors)) delete fieldErrors[key];
  const payload = {
    title: form.title.trim(),
    customerName: form.customerName.trim(),
    customerPhone: toLatinDigits(form.customerPhone).trim(),
    category: form.category,
    priority: form.priority,
    description: form.description.trim(),
  };
  if (payload.title.length < 5) fieldErrors.title = 'موضوع تیکت باید حداقل ۵ کاراکتر باشد.';
  if (payload.customerName.length < 3) fieldErrors.customerName = 'نام مشتری باید حداقل ۳ کاراکتر باشد.';
  if (payload.customerPhone && !/^09\d{9}$/.test(payload.customerPhone)) {
    fieldErrors.customerPhone = 'شمارهٔ تماس باید ۱۱ رقم و با ۰۹ شروع شود.';
  }
  if (!payload.category) fieldErrors.category = 'دسته‌بندی را انتخاب کنید.';
  if (!payload.priority) fieldErrors.priority = 'اولویت را انتخاب کنید.';
  if (payload.description.length < 10) fieldErrors.description = 'شرح مشکل باید حداقل ۱۰ کاراکتر باشد.';
  if (Object.keys(fieldErrors).length > 0) {
    formError.value = 'لطفاً خطاهای مشخص‌شده را برطرف کنید.';
    return;
  }
  submitting.value = true;
  try {
    await api('/api/tickets', { method: 'POST', body: payload });
    newOpen.value = false;
    pushToast('success', 'تیکت جدید ثبت شد.');
    page.value = 1;
    await refreshAll();
  } catch (err) {
    formError.value = err.message;
    if (err.status === 422 && /شمارهٔ تماس/.test(err.message)) {
      fieldErrors.customerPhone = err.message;
    }
    pushToast('error', err.message);
  } finally {
    submitting.value = false;
  }
}

function applyTicket(ticket) {
  activeTicket.value = ticket;
  detailForm.status = ticket.status;
  detailForm.priority = ticket.priority;
  detailForm.assigneeId = ticket.assigneeId ? String(ticket.assigneeId) : '';
  ticketError.value = '';
  replyError.value = '';
  const agents = meta.value?.agents ?? [];
  replyForm.authorId = ticket.assigneeId
    ? String(ticket.assigneeId)
    : agents[0]
      ? String(agents[0].id)
      : '';
}

async function openTicket(id) {
  const seq = ++detailSeq;
  activeTicket.value = null;
  ticketError.value = '';
  replyError.value = '';
  replyForm.body = '';
  detailLoading.value = true;
  ticketOpen.value = true;
  try {
    const data = await api(`/api/tickets/${id}`);
    if (seq !== detailSeq) return;
    applyTicket(data.ticket);
  } catch (err) {
    if (seq !== detailSeq) return;
    ticketError.value = err.message;
    pushToast('error', err.message);
  } finally {
    if (seq === detailSeq) detailLoading.value = false;
  }
}

function closeTicket() {
  ticketOpen.value = false;
  activeTicket.value = null;
  detailSeq += 1;
}

async function saveTicket() {
  if (saving.value || !activeTicket.value) return;
  saving.value = true;
  ticketError.value = '';
  try {
    const data = await api(`/api/tickets/${activeTicket.value.id}`, {
      method: 'PATCH',
      body: {
        status: detailForm.status || activeTicket.value.status,
        priority: detailForm.priority || activeTicket.value.priority,
        assigneeId: detailForm.assigneeId ? Number(detailForm.assigneeId) : null,
      },
    });
    applyTicket(data.ticket);
    pushToast('success', 'تیکت به‌روزرسانی شد.');
    await refreshAll();
  } catch (err) {
    ticketError.value = err.message;
    pushToast('error', err.message);
  } finally {
    saving.value = false;
  }
}

async function sendReply() {
  if (replying.value || !activeTicket.value) return;
  const authorId = replyForm.authorId ? Number(replyForm.authorId) : 0;
  const body = replyForm.body.trim();
  if (!authorId) {
    replyError.value = 'کارشناس پاسخ‌دهنده را انتخاب کنید.';
    return;
  }
  if (body.length < 2) {
    replyError.value = 'متن پاسخ باید حداقل ۲ کاراکتر باشد.';
    return;
  }
  replying.value = true;
  replyError.value = '';
  try {
    const data = await api(`/api/tickets/${activeTicket.value.id}/replies`, {
      method: 'POST',
      body: { authorId, body },
    });
    applyTicket(data.ticket);
    replyForm.body = '';
    pushToast('success', 'پاسخ ارسال شد.');
    await refreshAll();
  } catch (err) {
    replyError.value = err.message;
    pushToast('error', err.message);
  } finally {
    replying.value = false;
  }
}

async function confirmDelete() {
  const target = deleteTarget.value;
  if (!target) return;
  deleteTarget.value = null;
  try {
    await api(`/api/tickets/${target.id}`, { method: 'DELETE' });
    if (activeTicket.value?.id === target.id) closeTicket();
    pushToast('success', 'تیکت حذف شد.');
    await refreshAll();
  } catch (err) {
    pushToast('error', err.message);
  }
}

</script>

<template>
<div class="demo-shell">
  <header class="demo-header">
    <div>
      <h1 class="demo-title">میز پشتیبانی و مدیریت تیکت‌ها</h1>
      <p class="demo-subtitle">
        نمونهٔ کامل <span dir="ltr">Nuxt 4</span> با رندر سمت سرور (SSR) و API route داخلی برای دادهٔ اولیه؛ تعامل‌ها با API شبیه‌سازی‌شدهٔ <span dir="ltr">@zenith/mock</span> در مرورگر: ثبت تیکت، فیلتر، تخصیص کارشناس، پاسخ‌گویی و گردش وضعیت.
      </p>
    </div>
    <div class="demo-topbar">
      <span class="demo-badge-tag" dir="ltr">Nuxt 4 + @zenith/mock</span>
      <button type="button" id="new-ticket" class="demo-btn demo-btn-primary" @click="openNewTicket">تیکت جدید</button>
    </div>
  </header>

  <section id="stats" class="demo-stats" aria-label="آمار تیکت‌ها">
    <div v-for="card in statCards" :key="card.label" class="demo-stat">
      <div class="demo-stat-label">{{ card.label }}</div>
      <div class="demo-stat-value">{{ faNumber(card.value) }}</div>
      <div class="demo-stat-trend">{{ card.trend }}</div>
    </div>
  </section>

  <section class="demo-card demo-toolbar">
    <div id="status-filters" class="demo-chip-group" role="group" aria-label="فیلتر وضعیت">
      <button
        v-for="tab in statusTabs"
        :key="tab.id"
        type="button"
        class="demo-chip"
        :data-ticket-status="tab.id"
        :aria-pressed="status === tab.id ? 'true' : 'false'"
        @click="setStatus(tab.id)"
      >{{ tab.label }}</button>
    </div>
    <div class="demo-topbar">
      <input
        id="search"
        class="demo-field demo-field--inline"
        type="search"
        placeholder="جست‌وجو در تیکت‌ها…"
        aria-label="جست‌وجو در تیکت‌ها"
        :value="search"
        @input="onSearchInput"
      >
      <select
        id="priority-filter"
        class="demo-field demo-field--inline"
        aria-label="فیلتر اولویت"
        :value="priority"
        @change="onPriorityChange"
      >
        <option value="">همهٔ اولویت‌ها</option>
        <option v-for="p in (meta?.priorities ?? [])" :key="p.id" :value="p.id">{{ p.label }}</option>
      </select>
    </div>
  </section>

  <div v-if="loadError" id="load-error" class="demo-error" role="alert">{{ loadError }}</div>

  <div class="demo-row">
    <span id="result-count" class="demo-muted demo-xs" aria-live="polite">
      {{ loading ? 'در حال بارگذاری…' : faNumber(paged.total) + ' تیکت' }}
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
        <tr v-if="paged.items.length === 0">
          <td colspan="7" class="demo-empty">{{ loading ? 'در حال بارگذاری…' : 'تیکتی یافت نشد.' }}</td>
        </tr>
        <tr v-for="ticket in paged.items" :key="ticket.id" :data-ticket-id="ticket.id">
          <td>
            <div class="demo-cell-title">{{ ticket.title }}</div>
            <div class="demo-cell-sub">
              <span class="demo-mono">{{ ticket.code }}</span> · {{ faNumber(ticket.repliesCount ?? 0) }} پاسخ
            </div>
          </td>
          <td class="demo-xs">{{ ticket.customerName }}</td>
          <td>
            <span class="demo-badge" :class="'demo-badge--' + priorityMeta(ticket.priority).variant">{{ priorityMeta(ticket.priority).label }}</span>
          </td>
          <td>
            <span class="demo-badge" :class="'demo-badge--' + statusMeta(ticket.status).variant">{{ statusMeta(ticket.status).label }}</span>
          </td>
          <td class="demo-xs">
            <template v-if="ticket.assigneeName">{{ ticket.assigneeName }}</template>
            <span v-else class="demo-muted">بدون کارشناس</span>
          </td>
          <td class="demo-num demo-xs">{{ faDateTime(ticket.updatedAt) }}</td>
          <td>
            <div class="demo-actions">
              <button type="button" class="demo-btn-xs demo-btn-xs--primary" data-action="view" :data-id="ticket.id" @click="openTicket(ticket.id)">مشاهده</button>
              <button v-if="ticket.status === 'closed'" type="button" class="demo-btn-xs demo-btn-xs--danger" data-action="delete" :data-id="ticket.id" @click="deleteTarget = ticket">حذف</button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <div id="pagination" class="demo-pagination">
    <span id="page-info" class="demo-pagination-info">صفحهٔ {{ faNumber(paged.page) }} از {{ faNumber(paged.totalPages) }}</span>
    <div class="demo-topbar">
      <button type="button" id="prev-page" class="demo-btn demo-btn-sm" :disabled="paged.page <= 1" @click="page = Math.max(1, page - 1)">قبلی</button>
      <button type="button" id="next-page" class="demo-btn demo-btn-sm" :disabled="paged.page >= paged.totalPages" @click="page = Math.min(paged.totalPages, page + 1)">بعدی</button>
    </div>
  </div>

  <dialog id="new-ticket-dialog" ref="newDialog" class="demo-modal" @cancel.prevent="closeNewTicket">
    <div class="demo-modal-head">
      <h2 class="demo-modal-title">ثبت تیکت جدید</h2>
      <button type="button" class="demo-btn-xs" aria-label="بستن" @click="closeNewTicket">✕</button>
    </div>
    <form id="new-ticket-form" novalidate @submit.prevent="submitNewTicket">
      <div class="demo-modal-body">
        <div class="demo-form-grid">
          <div>
            <label class="demo-label" for="n-title">موضوع تیکت <span class="demo-required">*</span></label>
            <input id="n-title" class="demo-field" :class="{ 'demo-field-error': fieldErrors.title }" placeholder="مثلاً خطا هنگام ثبت سفارش" :value="form.title" @input="updateField('title', $event.target.value)">
            <div v-if="fieldErrors.title" class="demo-field-error-text">{{ fieldErrors.title }}</div>
          </div>
          <div>
            <label class="demo-label" for="n-customer">نام مشتری <span class="demo-required">*</span></label>
            <input id="n-customer" class="demo-field" :class="{ 'demo-field-error': fieldErrors.customerName }" placeholder="مثلاً سعید محمدی" :value="form.customerName" @input="updateField('customerName', $event.target.value)">
            <div v-if="fieldErrors.customerName" class="demo-field-error-text">{{ fieldErrors.customerName }}</div>
          </div>
          <div>
            <label class="demo-label" for="n-phone">شمارهٔ تماس</label>
            <input id="n-phone" class="demo-field" :class="{ 'demo-field-error': fieldErrors.customerPhone }" placeholder="09121234567" inputmode="tel" dir="ltr" :value="form.customerPhone" @input="onPhoneInput">
            <div v-if="fieldErrors.customerPhone" class="demo-field-error-text">{{ fieldErrors.customerPhone }}</div>
          </div>
          <div>
            <label class="demo-label" for="n-category">دسته‌بندی <span class="demo-required">*</span></label>
            <select id="n-category" class="demo-field" :class="{ 'demo-field-error': fieldErrors.category }" :value="form.category" @change="updateField('category', $event.target.value)">
              <option value="">انتخاب دسته…</option>
              <option v-for="c in (meta?.categories ?? [])" :key="c.id" :value="c.id">{{ c.label }}</option>
            </select>
            <div v-if="fieldErrors.category" class="demo-field-error-text">{{ fieldErrors.category }}</div>
          </div>
          <div class="demo-span-2">
            <label class="demo-label" for="n-priority">اولویت <span class="demo-required">*</span></label>
            <select id="n-priority" class="demo-field" :class="{ 'demo-field-error': fieldErrors.priority }" :value="form.priority" @change="updateField('priority', $event.target.value)">
              <option value="">انتخاب اولویت…</option>
              <option v-for="p in (meta?.priorities ?? [])" :key="p.id" :value="p.id">{{ p.label }}</option>
            </select>
            <div v-if="fieldErrors.priority" class="demo-field-error-text">{{ fieldErrors.priority }}</div>
          </div>
          <div class="demo-span-2">
            <label class="demo-label" for="n-desc">شرح مشکل <span class="demo-required">*</span></label>
            <textarea id="n-desc" rows="4" class="demo-field" :class="{ 'demo-field-error': fieldErrors.description }" placeholder="جزئیات مشکل را بنویسید…" :value="form.description" @input="updateField('description', $event.target.value)"></textarea>
            <div v-if="fieldErrors.description" id="n-desc-error" class="demo-field-error-text">{{ fieldErrors.description }}</div>
          </div>
          <div v-if="formError" id="new-ticket-error" class="demo-error demo-span-2" role="alert">{{ formError }}</div>
        </div>
      </div>
      <div class="demo-modal-foot">
        <button type="button" id="cancel-new-ticket" class="demo-btn demo-btn-ghost" @click="closeNewTicket">انصراف</button>
        <button type="submit" id="submit-new-ticket" class="demo-btn demo-btn-primary" :disabled="submitting">ثبت تیکت</button>
      </div>
    </form>
  </dialog>

  <dialog id="ticket-dialog" ref="ticketDialog" class="demo-modal" @cancel.prevent="closeTicket">
    <div class="demo-modal-head">
      <h2 class="demo-modal-title">جزئیات تیکت</h2>
      <button type="button" id="close-ticket-dialog" class="demo-btn-xs" aria-label="بستن" @click="closeTicket">✕</button>
    </div>
    <div class="demo-modal-body">
      <div v-if="detailLoading || !activeTicket" class="demo-empty">در حال بارگذاری تیکت…</div>
      <template v-else>
        <div id="ticket-detail" class="demo-card" style="display: grid; gap: 0.6rem">
          <div class="demo-detail-head">
            <div>
              <div class="demo-detail-title">{{ activeTicket.title }}</div>
              <div class="demo-mono">{{ activeTicket.code }}</div>
            </div>
            <div class="demo-topbar">
              <span class="demo-badge" :class="'demo-badge--' + statusMeta(activeTicket.status).variant">{{ statusMeta(activeTicket.status).label }}</span>
              <span class="demo-badge demo-badge--default">اولویت: {{ priorityMeta(activeTicket.priority).label }}</span>
            </div>
          </div>
          <div class="demo-detail-meta">
            <div>مشتری: <strong>{{ activeTicket.customerName }}</strong></div>
            <div>دسته: <strong>{{ categoryLabelOf(activeTicket.category) }}</strong></div>
            <div>کارشناس: <strong>{{ activeTicket.assigneeName || 'بدون کارشناس' }}</strong></div>
            <div>ثبت: <strong class="demo-num">{{ faDateTime(activeTicket.createdAt) }}</strong></div>
          </div>
          <div class="demo-desc">{{ activeTicket.description }}</div>
          <div v-if="activeTicket.status === 'closed'" class="demo-notice">این تیکت بسته شده است؛ تغییر وضعیت و ارسال پاسخ برای آن مجاز نیست.</div>
          <div>
            <h3 class="demo-section-title" style="margin-bottom: 0.5rem">تاریخچهٔ مکاتبات ({{ faNumber(activeTicket.replies.length) }} پاسخ)</h3>
            <ol class="demo-timeline">
              <li>
                <div class="demo-timeline-title">ثبت تیکت توسط {{ activeTicket.customerName }}</div>
                <div class="demo-timeline-body">{{ oneLine(activeTicket.description) }}</div>
                <div class="demo-timeline-time">{{ faDateTime(activeTicket.createdAt) }}</div>
              </li>
              <li v-for="reply in activeTicket.replies" :key="reply.id">
                <div class="demo-timeline-title">{{ reply.authorName }} پاسخ داد</div>
                <div class="demo-timeline-body">{{ oneLine(reply.body) }}</div>
                <div class="demo-timeline-time">{{ faDateTime(reply.createdAt) }}</div>
              </li>
            </ol>
          </div>
        </div>

        <hr class="demo-divider">
        <div style="display: grid; gap: 0.6rem">
          <h3 class="demo-section-title">به‌روزرسانی تیکت</h3>
          <div class="demo-form-grid demo-form-grid--single">
            <div>
              <label class="demo-label" for="t-status">وضعیت</label>
              <select id="t-status" class="demo-field" :disabled="closed" :value="detailForm.status" @change="detailForm.status = $event.target.value; ticketError = ''">
                <option v-for="s in (meta?.statuses ?? [])" :key="s.id" :value="s.id">{{ s.label }}</option>
              </select>
            </div>
            <div>
              <label class="demo-label" for="t-priority">اولویت</label>
              <select id="t-priority" class="demo-field" :disabled="closed" :value="detailForm.priority" @change="detailForm.priority = $event.target.value; ticketError = ''">
                <option v-for="p in (meta?.priorities ?? [])" :key="p.id" :value="p.id">{{ p.label }}</option>
              </select>
            </div>
            <div>
              <label class="demo-label" for="t-assignee">کارشناس مسئول</label>
              <select id="t-assignee" class="demo-field" :disabled="closed" :value="detailForm.assigneeId" @change="detailForm.assigneeId = $event.target.value; ticketError = ''">
                <option value="">بدون کارشناس</option>
                <option v-for="a in (meta?.agents ?? [])" :key="a.id" :value="String(a.id)">{{ a.name }}</option>
              </select>
            </div>
          </div>
          <div v-if="ticketError" id="ticket-error" class="demo-error" role="alert">{{ ticketError }}</div>
          <div style="display: flex; justify-content: flex-end">
            <button type="button" id="save-ticket" class="demo-btn demo-btn-primary demo-btn-sm" :disabled="closed || saving" @click="saveTicket">ذخیره تغییرات</button>
          </div>
        </div>

        <hr class="demo-divider">
        <div style="display: grid; gap: 0.6rem">
          <h3 class="demo-section-title">ارسال پاسخ</h3>
          <div class="demo-form-grid demo-form-grid--single">
            <div>
              <label class="demo-label" for="r-author">کارشناس پاسخ‌دهنده</label>
              <select id="r-author" class="demo-field" :disabled="closed" :value="replyForm.authorId" @change="replyForm.authorId = $event.target.value; replyError = ''">
                <option value="">انتخاب کارشناس…</option>
                <option v-for="a in (meta?.agents ?? [])" :key="a.id" :value="String(a.id)">{{ a.name }}</option>
              </select>
            </div>
            <div>
              <label class="demo-label" for="r-body">متن پاسخ</label>
              <textarea id="r-body" rows="3" class="demo-field" :disabled="closed" placeholder="پاسخ خود را بنویسید…" :value="replyForm.body" @input="replyForm.body = $event.target.value; replyError = ''"></textarea>
            </div>
          </div>
          <div v-if="replyError" id="r-error" class="demo-field-error-text" role="alert">{{ replyError }}</div>
          <div style="display: flex; justify-content: flex-end">
            <button type="button" id="send-reply" class="demo-btn demo-btn-primary demo-btn-sm" :disabled="closed || replying" @click="sendReply">ارسال پاسخ</button>
          </div>
        </div>
      </template>
    </div>
  </dialog>

  <dialog id="confirm-dialog" ref="confirmDialog" class="demo-modal" @cancel.prevent="deleteTarget = null">
    <div class="demo-modal-head">
      <h2 class="demo-modal-title">حذف تیکت</h2>
    </div>
    <div class="demo-modal-body">
      <p class="demo-muted" style="margin: 0; font-size: 0.8rem">
        تیکت «{{ deleteTarget?.title }}» ({{ deleteTarget?.code }}) برای همیشه حذف شود؟
      </p>
    </div>
    <div class="demo-modal-foot">
      <button type="button" id="confirm-cancel" class="demo-btn demo-btn-ghost" @click="deleteTarget = null">انصراف</button>
      <button type="button" id="confirm-ok" class="demo-btn demo-btn-danger" @click="confirmDelete">حذف تیکت</button>
    </div>
  </dialog>

  <div id="toasts" class="demo-toasts" aria-live="polite">
    <div v-for="toast in toasts" :key="toast.id" class="demo-toast" :class="'demo-toast--' + toast.type" role="status">{{ toast.message }}</div>
  </div>
</div>
</template>
