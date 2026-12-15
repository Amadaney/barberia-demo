// Comportamiento de la reserva en 3 pasos (solo navegador).
import { freeTimes, freeTimesAny, nextDays, shopNow, whatsappLink, fill, type Availability, type Day } from './slots.ts';

interface BookingData {
  lang: 'en' | 'es';
  locale: string;
  whatsapp: string;
  t: Record<string, string> & { stepOf: string; message: string };
  days: Record<string, string>;
  services: { id: string; price: number; minutes: number; name: string }[];
  barbers: { id: string; name: string }[];
  availability: Availability;
}

export function initBooking() {
  const form = document.querySelector<HTMLFormElement>('[data-booking]');
  const dataEl = document.getElementById('booking-data');
  if (!form || !dataEl) return;

  const data: BookingData = JSON.parse(dataEl.textContent || '{}');
  const { t, availability: av } = data;

  const steps = [...form.querySelectorAll<HTMLFieldSetElement>('[data-step]')];
  const pills = [...form.querySelectorAll<HTMLElement>('[data-step-pill]')];
  const backBtn = form.querySelector<HTMLButtonElement>('[data-back]')!;
  const nextBtn = form.querySelector<HTMLButtonElement>('[data-next]')!;
  const sendBtn = form.querySelector<HTMLButtonElement>('[data-send]')!;
  const stepCount = form.querySelector<HTMLElement>('[data-step-count]')!;
  const daysEl = form.querySelector<HTMLElement>('[data-days]')!;
  const timesEl = form.querySelector<HTMLElement>('[data-times]')!;
  const noTimes = form.querySelector<HTMLElement>('[data-no-times]')!;
  const summary = form.querySelector<HTMLElement>('[data-summary]')!;
  const summaryText = form.querySelector<HTMLElement>('[data-summary-text]')!;
  const nameInput = form.querySelector<HTMLInputElement>('#booking-name')!;

  // Estado de la reserva.
  let current = 1;
  let day: Day | null = null;
  let time: string | null = null;
  let timeBarber: string | null = null; // barbero real cuando se eligió "El primero libre"

  const now = shopNow(av.timezone);
  const days = nextDays(now.key, av.daysAhead);
  const dayFmt = new Intl.DateTimeFormat(data.locale, { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
  const longDayFmt = new Intl.DateTimeFormat(data.locale, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
  const timeFmt = (hhmm: string) => {
    const [h, m] = hhmm.split(':').map(Number);
    return new Intl.DateTimeFormat(data.locale, { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }).format(new Date(Date.UTC(2026, 0, 1, h, m)));
  };

  const value = (name: string) => (form.querySelector<HTMLInputElement>(`input[name="${name}"]:checked`)?.value ?? null);
  const service = () => data.services.find((s) => s.id === value('service')) ?? null;
  const barberId = () => value('barber');
  const barberName = (id: string | null) => data.barbers.find((b) => b.id === id)?.name ?? t.anyName;

  function showError(key: string, show: boolean) {
    const el = form!.querySelector<HTMLElement>(`[data-error="${key}"]`);
    if (el) el.hidden = !show;
    if (key === 'name') nameInput.setAttribute('aria-invalid', String(show));
  }

  function goTo(n: number, focus = true) {
    current = n;
    steps.forEach((s, i) => (s.hidden = i + 1 !== n));
    pills.forEach((p, i) => {
      if (i + 1 === n) p.setAttribute('aria-current', 'step');
      else p.removeAttribute('aria-current');
      p.classList.toggle('is-done', i + 1 < n);
    });
    backBtn.hidden = n === 1;
    nextBtn.hidden = n === 3;
    sendBtn.hidden = n !== 3;
    stepCount.textContent = t.stepOf.replace('{n}', String(n));
    if (n === 3) renderDays();
    // Mover el foco al título del paso ayuda a quien usa teclado o lector de pantalla.
    if (focus) steps[n - 1].querySelector<HTMLElement>('.step-title')?.focus({ preventScroll: false });
  }

  // Lista de días: botones con aria-pressed; los días sin horas se ven pero no se eligen.
  function renderDays() {
    const s = service();
    if (!s) return;
    const id = barberId();
    daysEl.replaceChildren();
    let firstOpen: Day | null = null;

    for (const d of days) {
      const after = d.key === now.key ? now.minutes : -1;
      const count = id && id !== 'any' ? freeTimes(av, id, d.weekday, s.minutes, after).length : freeTimesAny(av, d.weekday, s.minutes, after).size;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'day-chip';
      btn.dataset.key = d.key;
      const [wd, ...rest] = dayFmt.format(d.date).replace(',', '').split(' ');
      btn.innerHTML = `<span class="day-wd">${wd}</span><span class="day-date">${rest.join(' ')}</span>`;
      btn.setAttribute('aria-label', longDayFmt.format(d.date) + (count ? '' : `, ${t.closed}`));
      btn.setAttribute('aria-pressed', 'false');
      if (!count) btn.disabled = true;
      else if (!firstOpen) firstOpen = d;
      btn.addEventListener('click', () => selectDay(d));
      daysEl.append(btn);
    }
    // Si el día elegido ya no sirve (cambió el barbero), se elige el primero con horas.
    const stillOk = day && daysEl.querySelector<HTMLButtonElement>(`[data-key="${day.key}"]:not([disabled])`);
    selectDay(stillOk && day ? day : firstOpen, false);
  }

  function selectDay(d: Day | null, resetTime = true) {
    day = d;
    if (resetTime) { time = null; timeBarber = null; }
    daysEl.querySelectorAll<HTMLButtonElement>('.day-chip').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.key === d?.key)));
    renderTimes();
  }

  function renderTimes() {
    timesEl.replaceChildren();
    const s = service();
    if (!day || !s) { noTimes.hidden = false; updateSummary(); return; }
    const after = day.key === now.key ? now.minutes : -1;
    const id = barberId();
    const entries: [string, string][] = id && id !== 'any'
      ? freeTimes(av, id, day.weekday, s.minutes, after).map((x) => [x, id])
      : [...freeTimesAny(av, day.weekday, s.minutes, after).entries()];

    noTimes.hidden = entries.length > 0;
    if (time && !entries.some(([x]) => x === time)) { time = null; timeBarber = null; }

    for (const [hhmm, who] of entries) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'time-chip';
      btn.textContent = timeFmt(hhmm);
      btn.setAttribute('aria-pressed', String(hhmm === time));
      btn.addEventListener('click', () => {
        time = hhmm;
        timeBarber = who;
        timesEl.querySelectorAll('.time-chip').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        showError('time', false);
        updateSummary();
      });
      timesEl.append(btn);
    }
    updateSummary();
  }

  function message() {
    const s = service()!;
    return fill(t.message, {
      service: s.name,
      price: `$${s.price}`,
      minutes: s.minutes,
      barber: barberId() === 'any' ? `${barberName(timeBarber)} (${t.anyBarber.toLowerCase()})` : barberName(barberId()),
      date: longDayFmt.format(day!.date),
      time: timeFmt(time!),
      name: nameInput.value.trim(),
    });
  }

  function updateSummary() {
    const s = service();
    if (!s || !day || !time) { summary.hidden = true; return; }
    const who = barberName(barberId() === 'any' ? timeBarber : barberId());
    summaryText.textContent = `${s.name} · $${s.price} · ${s.minutes} min — ${t.with} ${who}, ${longDayFmt.format(day.date)}, ${timeFmt(time)}`;
    summary.hidden = false;
  }

  function validate(step: number) {
    if (step === 1) { const ok = !!service(); showError('service', !ok); return ok; }
    if (step === 2) { const ok = !!barberId(); showError('barber', !ok); return ok; }
    const okTime = !!(day && time);
    const okName = nameInput.value.trim().length > 1;
    showError('time', !okTime);
    showError('name', !okName);
    if (!okName && okTime) nameInput.focus();
    return okTime && okName;
  }

  nextBtn.addEventListener('click', () => { if (validate(current)) goTo(current + 1); });
  backBtn.addEventListener('click', () => goTo(current - 1));
  form.addEventListener('change', (e) => {
    const input = e.target as HTMLInputElement;
    if (input.name === 'service') showError('service', false);
    if (input.name === 'barber') showError('barber', false);
  });
  nameInput.addEventListener('input', () => { if (nameInput.value.trim().length > 1) showError('name', false); });

  // Enviar: abre WhatsApp con el mensaje armado. No se guarda nada en ningún servidor.
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate(3)) return;
    window.open(whatsappLink(data.whatsapp, message()), '_blank', 'noopener');
  });

  // Enlaces "Reservar esto" / "Reservar con Rafa" de otras secciones: preseleccionan la opción.
  document.querySelectorAll<HTMLAnchorElement>('[data-pick-service], [data-pick-barber]').forEach((a) => {
    a.addEventListener('click', () => {
      const svc = a.dataset.pickService;
      const brb = a.dataset.pickBarber;
      const input = form.querySelector<HTMLInputElement>(svc ? `input[name="service"][value="${svc}"]` : `input[name="barber"][value="${brb}"]`);
      if (input) input.checked = true;
      // Si ya hay servicio elegido y se eligió barbero, salta al paso 3; si no, al paso que falta.
      const target = !service() ? 1 : !barberId() ? 2 : 3;
      goTo(target, false);
      window.setTimeout(() => steps[target - 1].querySelector<HTMLElement>('.step-title')?.focus({ preventScroll: true }), 400);
    });
  });

  form.classList.add('is-ready');
  goTo(1, false);
}
