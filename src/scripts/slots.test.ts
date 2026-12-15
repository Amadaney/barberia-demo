// Pruebas de la lógica de horarios. Correr con: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { freeTimes, freeTimesAny, nextDays, shopNow, whatsappLink, fill, type Availability } from './slots.ts';

const av: Availability = {
  timezone: 'America/New_York',
  slotMinutes: 30,
  daysAhead: 14,
  hours: { mon: null, tue: ['10:00', '12:00'], wed: ['10:00', '12:00'], thu: null, fri: null, sat: null, sun: null },
  barbers: {
    a: { daysOff: ['wed'], taken: { tue: ['10:30'] } },
    b: { daysOff: [], taken: {} },
  },
};

test('a 30-minute service skips the taken block', () => {
  assert.deepEqual(freeTimes(av, 'a', 'tue', 30), ['10:00', '11:00', '11:30']);
});

test('a 60-minute service must not overlap the taken block or the closing time', () => {
  assert.deepEqual(freeTimes(av, 'a', 'tue', 60), ['11:00']);
});

test('closed days and days off have no times', () => {
  assert.deepEqual(freeTimes(av, 'a', 'mon', 30), []);
  assert.deepEqual(freeTimes(av, 'a', 'wed', 30), []);
});

test('times that already passed today are hidden', () => {
  assert.deepEqual(freeTimes(av, 'b', 'tue', 30, 11 * 60), ['11:30']);
});

test('first available picks a free barber for every time', () => {
  const any = freeTimesAny(av, 'tue', 30);
  assert.equal(any.get('10:30'), 'b');
  assert.equal(any.get('10:00'), 'a');
});

test('next days run across a month end with the right weekday', () => {
  const days = nextDays('2026-12-30', 3);
  assert.deepEqual(days.map((d) => d.key), ['2026-12-30', '2026-12-31', '2027-01-01']);
  assert.deepEqual(days.map((d) => d.weekday), ['wed', 'thu', 'fri']);
});

test('shop time uses New York, not the visitor clock', () => {
  const now = shopNow('America/New_York', new Date('2026-12-15T03:30:00Z'));
  assert.deepEqual(now, { key: '2026-12-14', minutes: 22 * 60 + 30 });
});

test('the WhatsApp link encodes the message', () => {
  const msg = fill('Hi {name} & co', { name: 'Ana' });
  assert.equal(whatsappLink('17185550142', msg), 'https://wa.me/17185550142?text=Hi%20Ana%20%26%20co');
});
