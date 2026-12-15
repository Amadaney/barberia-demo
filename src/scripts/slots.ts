// Lógica pura de horarios (sin DOM), para poder probarla con `npm test`.

export type Weekday = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';
export const WEEKDAYS: Weekday[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

export interface Availability {
  timezone: string;
  slotMinutes: number;
  daysAhead: number;
  hours: Record<Weekday, [string, string] | null>;
  barbers: Record<string, { daysOff: Weekday[]; taken: Partial<Record<Weekday, string[]>> }>;
}

export interface Day {
  key: string; // YYYY-MM-DD en la zona horaria de la barbería
  weekday: Weekday;
  date: Date; // mediodía UTC de ese día, solo para mostrarlo con Intl
}

export const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

export const fromMin = (min: number) =>
  `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;

/** Fecha y minuto actuales en la zona horaria de la tienda (Queens = America/New_York). */
export function shopNow(timezone: string, now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  return {
    key: `${parts.year}-${parts.month}-${parts.day}`,
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

/** Los próximos `count` días a partir de la fecha `startKey` (YYYY-MM-DD). */
export function nextDays(startKey: string, count: number): Day[] {
  const [y, m, d] = startKey.split('-').map(Number);
  return Array.from({ length: count }, (_, i) => {
    const date = new Date(Date.UTC(y, m - 1, d + i, 12));
    return { key: date.toISOString().slice(0, 10), weekday: WEEKDAYS[date.getUTCDay()], date };
  });
}

/**
 * Horas libres de un barbero en un día, para un servicio de `duration` minutos.
 * Una hora sirve si el servicio entero cabe antes del cierre y no pisa ningún bloque ocupado.
 * `afterMinute` descarta horas que ya pasaron (solo para hoy).
 */
export function freeTimes(
  av: Availability,
  barberId: string,
  weekday: Weekday,
  duration: number,
  afterMinute = -1,
): string[] {
  const open = av.hours[weekday];
  const barber = av.barbers[barberId];
  if (!open || !barber || barber.daysOff.includes(weekday)) return [];

  const step = av.slotMinutes;
  const taken = (barber.taken[weekday] ?? []).map(toMin);
  const start = toMin(open[0]);
  const close = toMin(open[1]);
  const result: string[] = [];

  for (let t = start; t + duration <= close; t += step) {
    if (t <= afterMinute) continue;
    const clashes = taken.some((b) => b < t + duration && t < b + step);
    if (!clashes) result.push(fromMin(t));
  }
  return result;
}

/** Para "El primero libre": cada hora libre con el primer barbero que la tiene. */
export function freeTimesAny(
  av: Availability,
  weekday: Weekday,
  duration: number,
  afterMinute = -1,
): Map<string, string> {
  const byTime = new Map<string, string>();
  for (const id of Object.keys(av.barbers)) {
    for (const t of freeTimes(av, id, weekday, duration, afterMinute)) {
      if (!byTime.has(t)) byTime.set(t, id);
    }
  }
  return new Map([...byTime.entries()].sort(([a], [b]) => a.localeCompare(b)));
}

/** Arma el enlace de WhatsApp con el mensaje ya escrito. */
export function whatsappLink(number: string, message: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** Rellena una plantilla tipo "Hola {name}" con valores. */
export function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, k) => String(values[k] ?? ''));
}
