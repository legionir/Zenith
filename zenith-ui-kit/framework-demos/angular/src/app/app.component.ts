import { Component, ElementRef, computed, signal, viewChild } from '@angular/core';
import { createTicketsBackend } from '../../../shared/mock-api.js';
import {
  PAGE_SIZE,
  PRIORITY_META,
  STATUS_META,
  api,
  faDateTime,
  faNumber,
  oneLine,
  paginateTickets,
  toLatinDigits,
} from '../../../shared/format.js';

const request = api as (path: string, options?: { method?: string; body?: unknown }) => Promise<any>;
const backend = createTicketsBackend({ latency: 60 });
backend.server.listen();

interface Agent { id: number; name: string }
interface Named { id: string; label: string }
interface Meta { agents: Agent[]; categories: Named[]; statuses: Named[]; priorities: Named[] }
interface Reply { id: number; authorId: number; authorName: string; body: string; createdAt: string }
interface Ticket {
  id: number; code: string; title: string; description: string; customerName: string;
  customerPhone?: string; category: string; priority: string; status: string;
  assigneeId: number | null; assigneeName: string | null; createdAt: string; updatedAt: string;
  repliesCount?: number; replies?: Reply[];
}
interface Stats { total: number; open: number; inProgress: number; resolved: number; closed: number; unassigned: number; urgentOpen: number }
interface TicketForm { title: string; customerName: string; customerPhone: string; category: string; priority: string; description: string }
interface Toast { id: number; type: 'success' | 'error'; message: string }
type FieldErrors = Partial<Record<keyof TicketForm, string>>;

const emptyForm = (): TicketForm => ({ title: '', customerName: '', customerPhone: '', category: '', priority: '', description: '' });

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.component.html',
})
export class AppComponent {
  readonly faNumber = faNumber;
  readonly faDateTime = faDateTime;
  readonly oneLine = oneLine;
  readonly PAGE_SIZE = PAGE_SIZE;
  readonly statusTabs = [
    { id: 'all', label: 'همه' },
    { id: 'open', label: 'باز' },
    { id: 'in_progress', label: 'در حال بررسی' },
    { id: 'resolved', label: 'حل‌شده' },
    { id: 'closed', label: 'بسته‌شده' },
  ];

  readonly meta = signal<Meta | null>(null);
  readonly tickets = signal<Ticket[]>([]);
  readonly stats = signal<Stats | null>(null);
  readonly status = signal('all');
  readonly priority = signal('');
  readonly search = signal('');
  readonly page = signal(1);
  readonly loading = signal(true);
  readonly loadError = signal('');
  readonly toasts = signal<Toast[]>([]);

  readonly form = signal<TicketForm>(emptyForm());
  readonly fieldErrors = signal<FieldErrors>({});
  readonly formError = signal('');
  readonly submitting = signal(false);

  readonly activeTicket = signal<Ticket | null>(null);
  readonly detailLoading = signal(false);
  readonly detailForm = signal({ status: 'open', priority: 'medium', assigneeId: '' });
  readonly ticketError = signal('');
  readonly saving = signal(false);
  readonly replyForm = signal({ authorId: '', body: '' });
  readonly replyError = signal('');
  readonly replying = signal(false);
  readonly deleteTarget = signal<Ticket | null>(null);

  readonly newDialog = viewChild<ElementRef<HTMLDialogElement>>('newDialog');
  readonly ticketDialog = viewChild<ElementRef<HTMLDialogElement>>('ticketDialog');
  readonly confirmDialog = viewChild<ElementRef<HTMLDialogElement>>('confirmDialog');

  readonly paged = computed(() =>
    paginateTickets(this.tickets(), { search: this.search(), page: this.page(), pageSize: PAGE_SIZE }),
  );

  readonly statCards = computed(() => {
    const s = this.stats();
    if (!s) return [] as { label: string; value: number; trend: string }[];
    return [
      { label: 'تیکت‌های باز', value: s.open, trend: 'در انتظار بررسی' },
      { label: 'در حال بررسی', value: s.inProgress, trend: 'کارشناس در حال پیگیری' },
      { label: 'حل‌شده', value: s.resolved, trend: `از مجموع ${faNumber(s.total)} تیکت` },
      { label: 'بدون کارشناس', value: s.unassigned, trend: `${faNumber(s.urgentOpen)} مورد فوری فعال` },
    ];
  });

  readonly closed = computed(() => this.activeTicket()?.status === 'closed');

  private ticketSeq = 0;
  private statsSeq = 0;
  private detailSeq = 0;
  private toastSeq = 0;

  constructor() {
    void this.init();
  }

  private async init(): Promise<void> {
    try {
      this.meta.set(await request('/api/meta'));
    } catch (err: any) {
      this.loadError.set(err.message);
      this.pushToast('error', err.message);
    }
    await this.refreshAll();
  }

  statusMeta(id: string): { label: string; variant: string } {
    return (STATUS_META as Record<string, { label: string; variant: string }>)[id] ?? { label: id, variant: 'default' };
  }

  priorityMeta(id: string): { label: string; variant: string } {
    return (PRIORITY_META as Record<string, { label: string; variant: string }>)[id] ?? { label: id, variant: 'default' };
  }

  categoryLabelOf(id: string): string {
    return this.meta()?.categories?.find((c) => c.id === id)?.label ?? id ?? '';
  }

  private pushToast(type: 'success' | 'error', message: string): void {
    const id = ++this.toastSeq;
    this.toasts.update((list) => [...list, { id, type, message }]);
    window.setTimeout(() => {
      this.toasts.update((list) => list.filter((t) => t.id !== id));
    }, 3500);
  }

  private async loadTickets(): Promise<void> {
    const seq = ++this.ticketSeq;
    this.loading.set(true);
    const params = new URLSearchParams();
    if (this.status() !== 'all') params.set('status', this.status());
    if (this.priority()) params.set('priority', this.priority());
    const query = params.toString();
    try {
      const data = await request(`/api/tickets${query ? `?${query}` : ''}`);
      if (seq !== this.ticketSeq) return;
      this.tickets.set(data.items);
      this.loadError.set('');
    } catch (err: any) {
      if (seq !== this.ticketSeq) return;
      this.loadError.set(err.message);
      this.pushToast('error', err.message);
    } finally {
      if (seq === this.ticketSeq) this.loading.set(false);
    }
  }

  private async loadStats(): Promise<void> {
    const seq = ++this.statsSeq;
    try {
      const data = await request('/api/stats');
      if (seq !== this.statsSeq) return;
      this.stats.set(data);
    } catch (err: any) {
      this.pushToast('error', err.message);
    }
  }

  private async refreshAll(): Promise<void> {
    await Promise.all([this.loadTickets(), this.loadStats()]);
  }

  setStatus(next: string): void {
    if (this.status() === next) return;
    this.status.set(next);
    this.page.set(1);
    void this.loadTickets();
  }

  onPriorityChange(event: Event): void {
    this.priority.set((event.target as HTMLSelectElement).value);
    this.page.set(1);
    void this.loadTickets();
  }

  onSearchInput(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value);
    this.page.set(1);
  }

  prevPage(): void {
    this.page.update((p) => Math.max(1, p - 1));
  }

  nextPage(): void {
    this.page.update((p) => Math.min(this.paged().totalPages, p + 1));
  }

  // New ticket dialog.
  openNewTicket(): void {
    this.form.set(emptyForm());
    this.fieldErrors.set({});
    this.formError.set('');
    const dialog = this.newDialog()?.nativeElement;
    if (dialog && !dialog.open) dialog.showModal();
  }

  closeNewTicket(): void {
    if (this.submitting()) return;
    this.newDialog()?.nativeElement.close();
  }

  onNewCancel(event: Event): void {
    event.preventDefault();
    this.closeNewTicket();
  }

  onFieldInput(name: keyof TicketForm, event: Event): void {
    const value = (event.target as HTMLInputElement | HTMLTextAreaElement).value;
    this.form.update((f) => ({ ...f, [name]: value }));
    this.clearFieldError(name);
  }

  onFieldChange(name: keyof TicketForm, event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.form.update((f) => ({ ...f, [name]: value }));
    this.clearFieldError(name);
  }

  onPhoneInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const normalized = toLatinDigits(input.value).replace(/\D/g, '').slice(0, 11);
    input.value = normalized;
    this.form.update((f) => ({ ...f, customerPhone: normalized }));
    this.clearFieldError('customerPhone');
  }

  private clearFieldError(name: keyof TicketForm): void {
    this.fieldErrors.update((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
    if (this.formError()) this.formError.set('');
  }

  async submitNewTicket(event?: Event): Promise<void> {
    event?.preventDefault();
    if (this.submitting()) return;
    this.fieldErrors.set({});
    const f = this.form();
    const payload = {
      title: f.title.trim(),
      customerName: f.customerName.trim(),
      customerPhone: toLatinDigits(f.customerPhone).trim(),
      category: f.category,
      priority: f.priority,
      description: f.description.trim(),
    };
    const errors: FieldErrors = {};
    if (payload.title.length < 5) errors.title = 'موضوع تیکت باید حداقل ۵ کاراکتر باشد.';
    if (payload.customerName.length < 3) errors.customerName = 'نام مشتری باید حداقل ۳ کاراکتر باشد.';
    if (payload.customerPhone && !/^09\d{9}$/.test(payload.customerPhone)) {
      errors.customerPhone = 'شمارهٔ تماس باید ۱۱ رقم و با ۰۹ شروع شود.';
    }
    if (!payload.category) errors.category = 'دسته‌بندی را انتخاب کنید.';
    if (!payload.priority) errors.priority = 'اولویت را انتخاب کنید.';
    if (payload.description.length < 10) errors.description = 'شرح مشکل باید حداقل ۱۰ کاراکتر باشد.';
    if (Object.keys(errors).length > 0) {
      this.fieldErrors.set(errors);
      this.formError.set('لطفاً خطاهای مشخص‌شده را برطرف کنید.');
      return;
    }
    this.submitting.set(true);
    try {
      await request('/api/tickets', { method: 'POST', body: payload });
      this.newDialog()?.nativeElement.close();
      this.pushToast('success', 'تیکت جدید ثبت شد.');
      this.page.set(1);
      await this.refreshAll();
    } catch (err: any) {
      this.formError.set(err.message);
      if (err.status === 422 && /شمارهٔ تماس/.test(err.message)) {
        this.fieldErrors.set({ customerPhone: err.message });
      }
      this.pushToast('error', err.message);
    } finally {
      this.submitting.set(false);
    }
  }

  // Ticket detail dialog.
  private applyTicket(ticket: Ticket): void {
    this.activeTicket.set(ticket);
    this.detailForm.set({
      status: ticket.status,
      priority: ticket.priority,
      assigneeId: ticket.assigneeId ? String(ticket.assigneeId) : '',
    });
    this.ticketError.set('');
    this.replyError.set('');
    const agents = this.meta()?.agents ?? [];
    this.replyForm.update((prev) => ({
      authorId: ticket.assigneeId ? String(ticket.assigneeId) : agents[0] ? String(agents[0].id) : '',
      body: prev.body,
    }));
  }

  async openTicket(id: number): Promise<void> {
    const seq = ++this.detailSeq;
    this.activeTicket.set(null);
    this.ticketError.set('');
    this.replyError.set('');
    this.replyForm.set({ authorId: '', body: '' });
    this.detailLoading.set(true);
    const dialog = this.ticketDialog()?.nativeElement;
    if (dialog && !dialog.open) dialog.showModal();
    try {
      const data = await request(`/api/tickets/${id}`);
      if (seq !== this.detailSeq) return;
      this.applyTicket(data.ticket);
    } catch (err: any) {
      if (seq !== this.detailSeq) return;
      this.ticketError.set(err.message);
      this.pushToast('error', err.message);
    } finally {
      if (seq === this.detailSeq) this.detailLoading.set(false);
    }
  }

  closeTicket(): void {
    this.ticketDialog()?.nativeElement.close();
    this.activeTicket.set(null);
    this.detailSeq += 1;
  }

  onTicketCancel(event: Event): void {
    event.preventDefault();
    this.closeTicket();
  }

  setDetail(field: 'status' | 'priority' | 'assigneeId', value: string): void {
    this.detailForm.update((f) => ({ ...f, [field]: value }));
    this.ticketError.set('');
  }

  setReply(field: 'authorId' | 'body', value: string): void {
    this.replyForm.update((f) => ({ ...f, [field]: value }));
    this.replyError.set('');
  }

  async saveTicket(): Promise<void> {
    if (this.saving() || !this.activeTicket()) return;
    this.saving.set(true);
    this.ticketError.set('');
    const ticket = this.activeTicket()!;
    try {
      const d = this.detailForm();
      const data = await request(`/api/tickets/${ticket.id}`, {
        method: 'PATCH',
        body: {
          status: d.status || ticket.status,
          priority: d.priority || ticket.priority,
          assigneeId: d.assigneeId ? Number(d.assigneeId) : null,
        },
      });
      this.applyTicket(data.ticket);
      this.pushToast('success', 'تیکت به‌روزرسانی شد.');
      await this.refreshAll();
    } catch (err: any) {
      this.ticketError.set(err.message);
      this.pushToast('error', err.message);
    } finally {
      this.saving.set(false);
    }
  }

  async sendReply(): Promise<void> {
    if (this.replying() || !this.activeTicket()) return;
    const r = this.replyForm();
    const authorId = r.authorId ? Number(r.authorId) : 0;
    const body = r.body.trim();
    if (!authorId) {
      this.replyError.set('کارشناس پاسخ‌دهنده را انتخاب کنید.');
      return;
    }
    if (body.length < 2) {
      this.replyError.set('متن پاسخ باید حداقل ۲ کاراکتر باشد.');
      return;
    }
    this.replying.set(true);
    this.replyError.set('');
    try {
      const data = await request(`/api/tickets/${this.activeTicket()!.id}/replies`, {
        method: 'POST',
        body: { authorId, body },
      });
      this.applyTicket(data.ticket);
      this.replyForm.update((f) => ({ ...f, body: '' }));
      this.pushToast('success', 'پاسخ ارسال شد.');
      await this.refreshAll();
    } catch (err: any) {
      this.replyError.set(err.message);
      this.pushToast('error', err.message);
    } finally {
      this.replying.set(false);
    }
  }

  // Delete confirmation.
  askDelete(ticket: Ticket): void {
    this.deleteTarget.set(ticket);
    const dialog = this.confirmDialog()?.nativeElement;
    if (dialog && !dialog.open) dialog.showModal();
  }

  cancelDelete(): void {
    this.deleteTarget.set(null);
    this.confirmDialog()?.nativeElement.close();
  }

  onConfirmCancel(event: Event): void {
    event.preventDefault();
    this.cancelDelete();
  }

  async confirmDelete(): Promise<void> {
    const target = this.deleteTarget();
    if (!target) return;
    this.cancelDelete();
    try {
      await request(`/api/tickets/${target.id}`, { method: 'DELETE' });
      if (this.activeTicket()?.id === target.id) this.closeTicket();
      this.pushToast('success', 'تیکت حذف شد.');
      await this.refreshAll();
    } catch (err: any) {
      this.pushToast('error', err.message);
    }
  }
}
