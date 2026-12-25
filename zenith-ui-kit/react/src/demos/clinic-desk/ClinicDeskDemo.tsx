// React port of angular/demos/clinic-desk — clinic reception & appointments.
// Same mock backend (@zenith/mock), same business rules; vanilla signals/DOM
// replaced by the React kit wrappers (ZenDataTable/ZenDialog/ZenStatCard/...),
// useState/useEffect, and ToastManager/UIManager from the shared core.
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ZenBadge,
  ZenButton,
  ZenDataTable,
  ZenDatePicker,
  ZenDialog,
  ZenInput,
  ZenSmartSelect,
  ZenStatCard,
} from '../../components';
import { ToastManager } from '@zenith/ui-elements/components/zen-toast';
import { UIManager } from '@zenith/ui-elements/components/zen-dialog';
import { JalaliDate, ZenNumberFormat } from '@zenith/ui-elements/i18n';
import { api, esc, faNumber, isoDate, type ApiError } from '../shared/dom';
import {
  createClinicBackend,
  TIME_SLOTS,
  type Appointment,
  type AppointmentStatus,
  type ClinicStats,
  type Doctor,
} from './mock-api';

const STATUS_META: Record<AppointmentStatus, { label: string; variant: string }> = {
  scheduled: { label: 'در انتظار', variant: 'warning' },
  done: { label: 'انجام‌شده', variant: 'success' },
  canceled: { label: 'لغوشده', variant: 'destructive' },
};

const faTime = (time: string) => ZenNumberFormat.toFarsiDigits(time || '');

/** Format a Gregorian ISO date (YYYY-MM-DD) as a Jalali date. */
function faDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
  if (!m) return '—';
  const date = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0);
  return JalaliDate.fromGregorian(date).format('jYYYY/jMM/jDD');
}

interface ZenElementLike extends HTMLElement {
  value?: string;
}

interface ZenDialogLike extends HTMLElement {
  show?: () => void;
  close?: () => void;
}

interface BookingFormState {
  readonly patientName: string;
  readonly patientPhone: string;
  readonly doctorId: string;
  readonly date: string;
  readonly time: string;
  readonly reason: string;
}

const EMPTY_FORM: BookingFormState = {
  patientName: '',
  patientPhone: '',
  doctorId: '',
  date: isoDate(),
  time: '',
  reason: '',
};

export function ClinicDeskDemo() {
  const [appointments, setAppointments] = useState<readonly Appointment[]>([]);
  const [doctors, setDoctors] = useState<readonly Doctor[]>([]);
  const [stats, setStats] = useState<ClinicStats | null>(null);
  const [status, setStatus] = useState<'all' | AppointmentStatus>('all');
  const [doctorId, setDoctorId] = useState('0');
  const [onlyToday, setOnlyToday] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [form, setForm] = useState<BookingFormState>(EMPTY_FORM);
  const [formError, setFormError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<keyof BookingFormState, string>>({
    patientName: '',
    patientPhone: '',
    doctorId: '',
    date: '',
    time: '',
    reason: '',
  });

  const requestSeq = useRef({ appointments: 0, stats: 0 });
  const dialogRef = useRef<ZenDialogLike>(null);
  const submitting = useRef(false);

  const loadAppointments = useCallback(async () => {
    const seq = ++requestSeq.current.appointments;
    setLoading(true);
    const params = new URLSearchParams();
    if (status !== 'all') params.set('status', status);
    if (doctorId !== '0') params.set('doctorId', doctorId);
    if (onlyToday) params.set('date', isoDate());
    const query = params.toString();
    try {
      const data = await api<{ items: Appointment[] }>(
        `/api/appointments${query ? `?${query}` : ''}`,
      );
      if (seq !== requestSeq.current.appointments) return;
      setAppointments(data.items);
      setLoadError('');
      setLoading(false);
    } catch (err) {
      if (seq !== requestSeq.current.appointments) return;
      setLoading(false);
      setLoadError((err as Error).message);
      ToastManager.error((err as Error).message);
    }
  }, [status, doctorId, onlyToday]);

  const loadStats = useCallback(async () => {
    const seq = ++requestSeq.current.stats;
    try {
      const data = await api<ClinicStats>('/api/stats');
      if (seq !== requestSeq.current.stats) return;
      setStats(data);
    } catch (err) {
      ToastManager.error((err as Error).message);
    }
  }, []);

  const refreshAll = useCallback(async () => {
    await Promise.all([loadAppointments(), loadStats()]);
  }, [loadAppointments, loadStats]);

  // Boot the in-page mock API once, then load doctors → appointments + stats.
  // (Same order as the vanilla demo: server.listen() before any fetch.)
  useEffect(() => {
    const backend = createClinicBackend({ latency: 160 });
    backend.server.listen();
    let cancelled = false;
    (async () => {
      try {
        const data = await api<{ items: Doctor[] }>('/api/doctors');
        if (!cancelled) setDoctors(data.items ?? []);
      } catch (err) {
        if (!cancelled) {
          setLoadError((err as Error).message);
          ToastManager.error((err as Error).message);
        }
      }
      if (!cancelled) await refreshAll();
    })();
    return () => {
      cancelled = true;
    };
    // refreshAll is stable via useCallback deps; initial load only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    void loadAppointments();
  }, [loadAppointments]);

  const patchStatus = useCallback(
    async (row: Appointment, nextStatus: AppointmentStatus) => {
      try {
        await api(`/api/appointments/${row.id}`, { method: 'PATCH', body: { status: nextStatus } });
        ToastManager.success(
          nextStatus === 'done'
            ? `نوبت ${row.patientName} تکمیل شد.`
            : `نوبت ${row.patientName} لغو شد.`,
        );
        await refreshAll();
      } catch (err) {
        ToastManager.error((err as Error).message);
      }
    },
    [refreshAll],
  );

  const onTableClick = useCallback(
    async (event: Event) => {
      const target = event.target as HTMLElement | null;
      const btn = target?.closest?.('[data-action]') as HTMLElement | null;
      if (!btn) return;
      const action = btn.getAttribute('data-action');
      const id = Number(btn.getAttribute('data-id'));
      const row = appointments.find((a) => a.id === id);
      if (!row) return;

      if (action === 'done') {
        await patchStatus(row, 'done');
        return;
      }
      if (action === 'cancel') {
        const ok = await UIManager.confirm({
          title: 'لغو نوبت',
          message: `نوبت «${row.patientName}» با ${row.doctorName} در تاریخ ${faDate(row.date)} ساعت ${faTime(row.time)} لغو شود؟`,
          confirmText: 'لغو نوبت',
          cancelText: 'انصراف',
          type: 'danger',
        });
        if (ok) await patchStatus(row, 'canceled');
        return;
      }
      if (action === 'delete') {
        const ok = await UIManager.confirm({
          title: 'حذف نوبت',
          message: `نوبت ${STATUS_META[row.status]?.label ?? row.status} «${row.patientName}» برای همیشه حذف شود؟`,
          confirmText: 'حذف',
          cancelText: 'انصراف',
          type: 'danger',
        });
        if (!ok) return;
        try {
          await api(`/api/appointments/${row.id}`, { method: 'DELETE' });
          ToastManager.success('نوبت حذف شد.');
          await refreshAll();
        } catch (err) {
          ToastManager.error((err as Error).message);
        }
      }
    },
    [appointments, patchStatus, refreshAll],
  );

  const clearFieldError = useCallback((field: keyof BookingFormState) => {
    setFieldErrors((prev) => (prev[field] ? { ...prev, [field]: '' } : prev));
  }, []);

  const openBooking = useCallback(() => {
    setForm(EMPTY_FORM);
    setFormError('');
    setFieldErrors({ patientName: '', patientPhone: '', doctorId: '', date: '', time: '', reason: '' });
    dialogRef.current?.show?.();
    requestAnimationFrame(() => {
      const el = document.getElementById('f-patient');
      el?.querySelector?.('input')?.focus();
    });
  }, []);

  const closeBooking = useCallback(() => {
    dialogRef.current?.close?.();
  }, []);

  const submitBooking = useCallback(async () => {
    if (submitting.current) return;
    setFormError('');
    setFieldErrors({ patientName: '', patientPhone: '', doctorId: '', date: '', time: '', reason: '' });

    const payload = {
      patientName: form.patientName.trim(),
      patientPhone: ZenNumberFormat.toLatinDigits(form.patientPhone.trim()),
      doctorId: Number(form.doctorId || 0),
      date: form.date,
      time: form.time,
      reason: form.reason.trim(),
    };

    const errors: Record<keyof BookingFormState, string> = {
      patientName: '',
      patientPhone: '',
      doctorId: '',
      date: '',
      time: '',
      reason: '',
    };
    if (payload.patientName.length < 3) errors.patientName = 'نام بیمار باید حداقل ۳ کاراکتر باشد.';
    if (!/^09\d{9}$/.test(payload.patientPhone)) errors.patientPhone = 'شمارهٔ موبایل باید ۱۱ رقم و با ۰۹ شروع شود.';
    if (!doctors.some((d) => d.id === payload.doctorId)) errors.doctorId = 'پزشک را انتخاب کنید.';
    if (!payload.date) errors.date = 'تاریخ نوبت را انتخاب کنید.';
    if (!payload.time) errors.time = 'ساعت نوبت را انتخاب کنید.';
    if (Object.values(errors).some(Boolean)) {
      setFieldErrors(errors);
      setFormError('لطفاً خطاهای مشخص‌شده را برطرف کنید.');
      return;
    }

    submitting.current = true;
    try {
      await api('/api/appointments', { method: 'POST', body: payload });
      closeBooking();
      ToastManager.success('نوبت با موفقیت ثبت شد.');
      await refreshAll();
    } catch (err) {
      const apiErr = err as ApiError;
      setFormError(apiErr.message);
      if (apiErr.status === 409 && /ساعت/.test(apiErr.message)) {
        setFieldErrors((prev) => ({ ...prev, time: 'این ساعت برای این پزشک رزرو شده است.' }));
      }
      ToastManager.error(apiErr.message);
    } finally {
      submitting.current = false;
    }
  }, [form, doctors, closeBooking, refreshAll]);

  const columns = [
    {
      key: 'patientName',
      label: 'بیمار',
      sortable: true,
      render: (_val: unknown, row: Record<string, unknown>) =>
        `<div class="demo-cell-title">${esc(row.patientName)}</div>` +
        `<div class="demo-cell-sub demo-num">${esc(ZenNumberFormat.toFarsiDigits(String(row.patientPhone ?? '')))}</div>`,
    },
    {
      key: 'doctorName',
      label: 'پزشک',
      sortable: true,
      render: (_val: unknown, row: Record<string, unknown>) =>
        `<div class="demo-cell-title">${esc(row.doctorName)}</div>` +
        `<div class="demo-cell-sub">${esc(row.doctorSpecialty)} · ${esc(row.room)}</div>`,
    },
    {
      key: 'date',
      label: 'تاریخ',
      sortable: true,
      render: (_val: unknown, row: Record<string, unknown>) =>
        `<span class="demo-num">${faDate(String(row.date ?? ''))}</span>`,
    },
    {
      key: 'time',
      label: 'ساعت',
      sortable: true,
      render: (_val: unknown, row: Record<string, unknown>) =>
        `<span class="demo-num">${faTime(String(row.time ?? ''))}</span>`,
    },
    {
      key: 'status',
      label: 'وضعیت',
      render: (_val: unknown, row: Record<string, unknown>) => {
        const s = row.status as AppointmentStatus;
        const meta = STATUS_META[s] || { label: String(s), variant: 'default' };
        return `<zen-badge variant="${meta.variant}" size="sm">${esc(meta.label)}</zen-badge>`;
      },
    },
    {
      key: 'id',
      label: 'عملیات',
      render: (_val: unknown, row: Record<string, unknown>) => {
        if (row.status === 'scheduled') {
          return (
            `<div class="demo-actions">` +
            `<button type="button" class="demo-btn-xs demo-btn-xs--success" data-action="done" data-id="${row.id}">تکمیل</button>` +
            `<button type="button" class="demo-btn-xs demo-btn-xs--danger" data-action="cancel" data-id="${row.id}">لغو</button>` +
            `</div>`
          );
        }
        return (
          `<div class="demo-actions">` +
          `<button type="button" class="demo-btn-xs demo-btn-xs--danger" data-action="delete" data-id="${row.id}">حذف</button>` +
          `</div>`
        );
      },
    },
  ];

  const doctorOptions = doctors.map((d) => ({
    value: String(d.id),
    label: d.name,
    description: `${d.specialty} · ${d.room}`,
  }));
  const timeOptions = TIME_SLOTS.map((slot) => ({
    value: slot,
    label: faTime(slot),
    description: slot < '12:00' ? 'نوبت صبح' : 'نوبت عصر',
  }));

  const statCards = stats
    ? [
        { label: 'نوبت‌های امروز', value: stats.todayCount, trend: 'به‌جز نوبت‌های لغوشده' },
        { label: 'در انتظار', value: stats.scheduled, trend: 'نیازمند پیگیری پذیرش' },
        { label: 'انجام‌شده', value: stats.done, trend: 'تأییدشده توسط پزشک' },
        { label: 'لغوشده', value: stats.canceled, trend: `از مجموع ${faNumber(stats.total)} نوبت` },
      ]
    : [];

  const readField = (e: Event, field: keyof BookingFormState) => {
    const el = e.currentTarget as ZenElementLike;
    const value = el.value ?? '';
    setForm((prev) => ({ ...prev, [field]: value }));
    clearFieldError(field);
  };

  return (
    <div className="demo-shell">
      <header className="demo-header">
        <div>
          <h1 className="demo-title">سامانهٔ پذیرش و نوبت‌دهی کلینیک</h1>
          <p className="demo-subtitle">
            ثبت، لغو و پیگیری نوبت‌های چهار پزشک — داده‌ها با API شبیه‌سازی‌شدهٔ درون‌مرورگری (
            <span dir="ltr">@zenith/mock</span>) ذخیره می‌شوند. نسخهٔ React همین دمو.
          </p>
        </div>
        <ZenButton variant="primary" onClick={openBooking}>
          ثبت نوبت جدید
        </ZenButton>
      </header>

      <section className="demo-stats" aria-label="آمار نوبت‌ها">
        {statCards.map((card) => (
          <ZenStatCard
            key={card.label}
            label={card.label}
            value={faNumber(card.value)}
            trendLabel={card.trend}
          />
        ))}
      </section>

      <section className="demo-card demo-toolbar">
        <div className="demo-chip-group" role="group" aria-label="فیلتر وضعیت">
          {(
            [
              ['all', 'همه'],
              ['scheduled', 'در انتظار'],
              ['done', 'انجام‌شده'],
              ['canceled', 'لغوشده'],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              className="demo-chip-btn"
              aria-pressed={status === value}
              onClick={() => setStatus(value)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="demo-chip-btn"
            aria-pressed={onlyToday}
            onClick={() => setOnlyToday((v) => !v)}
          >
            فقط امروز
          </button>
          <label className="sr-only" htmlFor="doctor-filter">
            فیلتر پزشک
          </label>
          <select
            id="doctor-filter"
            className="demo-field demo-field--inline"
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
          >
            <option value="0">همهٔ پزشکان</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
      </section>

      {loadError ? (
        <div className="demo-error mb-3" role="alert">
          {loadError}
        </div>
      ) : null}

      <div className="flex items-center justify-between gap-2 px-1 pb-2">
        <span className="demo-muted text-xs" aria-live="polite">
          {loading ? 'در حال بارگذاری…' : `${faNumber(appointments.length)} نوبت`}
        </span>
        <span className="demo-muted text-xs">مرتب‌سازی با کلیک روی سرستون‌ها</span>
      </div>

      <ZenDataTable
        searchable
        sortable
        pagination
        pageSize={8}
        columns={columns}
        data={appointments.map((a) => ({ ...a }))}
        onClick={onTableClick}
      />

      <ZenDialog ref={dialogRef} title="ثبت نوبت جدید">
        <form
          className="demo-form-grid demo-form-grid--single"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            void submitBooking();
          }}
        >
          <ZenInput
            id="f-patient"
            label="نام بیمار"
            placeholder="مثلاً مریم رضایی"
            required
            value={form.patientName}
            error={fieldErrors.patientName || undefined}
            onInput={(e: Event) => readField(e, 'patientName')}
            onChange={(e: Event) => readField(e, 'patientName')}
          />
          <ZenInput
            id="f-phone"
            label="شمارهٔ موبایل"
            placeholder="09121234567"
            required
            value={form.patientPhone}
            error={fieldErrors.patientPhone || undefined}
            onInput={(e: Event) => readField(e, 'patientPhone')}
            onChange={(e: Event) => {
              readField(e, 'patientPhone');
              const el = e.currentTarget as ZenElementLike;
              const latin = ZenNumberFormat.toLatinDigits(el.value ?? '')
                .replace(/\D/g, '')
                .slice(0, 11);
              if (latin !== (el.value ?? '')) {
                setForm((prev) => ({ ...prev, patientPhone: latin }));
              }
            }}
          />
          <ZenSmartSelect
            id="f-doctor"
            label="پزشک"
            placeholder="انتخاب پزشک..."
            searchable
            required
            options={doctorOptions}
            value={form.doctorId}
            error={fieldErrors.doctorId || undefined}
            onChange={(e: Event) => readField(e, 'doctorId')}
          />
          <ZenDatePicker
            id="f-date"
            label="تاریخ نوبت"
            placeholder="انتخاب تاریخ"
            required
            value={form.date}
            error={fieldErrors.date || undefined}
            onChange={(e: Event) => readField(e, 'date')}
          />
          <ZenSmartSelect
            id="f-time"
            label="ساعت نوبت"
            placeholder="انتخاب ساعت..."
            required
            options={timeOptions}
            value={form.time}
            error={fieldErrors.time || undefined}
            onChange={(e: Event) => readField(e, 'time')}
          />
          <ZenInput
            id="f-reason"
            label="علت مراجعه"
            placeholder="اختیاری"
            value={form.reason}
            error={fieldErrors.reason || undefined}
            onInput={(e: Event) => readField(e, 'reason')}
            onChange={(e: Event) => readField(e, 'reason')}
          />
          {formError ? (
            <div className="demo-error demo-span-2" role="alert">
              {formError}
            </div>
          ) : null}
        </form>
        <div slot="footer">
          <ZenButton variant="ghost" onClick={closeBooking}>
            انصراف
          </ZenButton>
          <ZenButton variant="primary" onClick={() => void submitBooking()}>
            ثبت نوبت
          </ZenButton>
        </div>
      </ZenDialog>
    </div>
  );
}
