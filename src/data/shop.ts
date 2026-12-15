// Datos del negocio (ficticio). Para vender la plantilla a otra barbería,
// casi todo lo que cambia está en este archivo y en src/i18n/content.ts.

export const shop = {
  name: 'Filo & Barba',
  // Número ficticio: el rango 555-01xx está reservado para ficción en EE. UU.
  whatsapp: '17185550142',
  phoneDisplay: '(718) 555-0142',
  street: 'Roosevelt Avenue',
  district: 'Jackson Heights',
  city: 'Queens',
  region: 'NY',
  country: 'US',
  geo: { lat: 40.7473, lon: -73.884 },
  priceRange: '$20–$50',
};

export type Lang = 'en' | 'es';

export interface Service {
  id: string;
  price: number; // USD
  minutes: number;
  name: Record<Lang, string>;
  note: Record<Lang, string>;
}

export const services: Service[] = [
  { id: 'classic', price: 30, minutes: 45, name: { en: 'Classic cut', es: 'Corte clásico' }, note: { en: 'Scissors and clippers, wash and style.', es: 'Tijera y máquina, lavado y peinado.' } },
  { id: 'fade', price: 35, minutes: 45, name: { en: 'Skin fade', es: 'Degradado a piel' }, note: { en: 'Low, mid or high, finished with a razor line-up.', es: 'Bajo, medio o alto, con perfilado a navaja.' } },
  { id: 'beard', price: 20, minutes: 30, name: { en: 'Beard trim and line-up', es: 'Arreglo de barba' }, note: { en: 'Shape, edges and hot towel.', es: 'Forma, bordes y toalla caliente.' } },
  { id: 'shave', price: 35, minutes: 45, name: { en: 'Hot-towel shave', es: 'Afeitado con toalla caliente' }, note: { en: 'Straight razor, two towels, cold finish.', es: 'Navaja, dos toallas y cierre en frío.' } },
  { id: 'combo', price: 50, minutes: 75, name: { en: 'Cut and beard', es: 'Corte y barba' }, note: { en: 'Any cut plus the full beard service.', es: 'Cualquier corte más el servicio de barba.' } },
  { id: 'kids', price: 22, minutes: 30, name: { en: 'Kids cut (under 12)', es: 'Corte niños (menores de 12)' }, note: { en: 'Patient hands, no rush.', es: 'Con paciencia y sin apuro.' } },
];

export interface Barber {
  id: string;
  name: string;
  years: number;
  specialty: Record<Lang, string>;
  bio: Record<Lang, string>;
  languages: string;
}

export const barbers: Barber[] = [
  { id: 'rafa', name: 'Rafa Medina', years: 12, specialty: { en: 'Fades and tapers', es: 'Degradados y tapers' }, bio: { en: 'Started cutting in Santo Domingo. Known for clean, blurry fades.', es: 'Empezó a cortar en Santo Domingo. Sus degradados no dejan línea.' }, languages: 'EN · ES' },
  { id: 'joel', name: 'Joel Castillo', years: 9, specialty: { en: 'Beards and razor shaves', es: 'Barbas y afeitado a navaja' }, bio: { en: 'Patient with long beards and sensitive skin.', es: 'Paciente con barbas largas y piel sensible.' }, languages: 'EN · ES' },
  { id: 'nico', name: 'Nico Duarte', years: 6, specialty: { en: 'Classic cuts and kids', es: 'Cortes clásicos y niños' }, bio: { en: 'Scissor work, textured crops and first haircuts.', es: 'Trabajo a tijera, crops con textura y primeros cortes.' }, languages: 'EN · ES · PT' },
];

/** Horario semanal para la sección Visit, el footer y los datos estructurados. */
export const weekHours = [
  { days: { en: 'Tuesday to Friday', es: 'Martes a viernes' }, time: '10:00–20:00', schema: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '10:00', closes: '20:00' },
  { days: { en: 'Saturday', es: 'Sábado' }, time: '9:00–19:00', schema: ['Saturday'], opens: '09:00', closes: '19:00' },
  { days: { en: 'Sunday', es: 'Domingo' }, time: '10:00–16:00', schema: ['Sunday'], opens: '10:00', closes: '16:00' },
  { days: { en: 'Monday', es: 'Lunes' }, time: null, schema: [], opens: '', closes: '' },
];

export const gallery = [
  { file: 'photo-f59813725', big: 'photo-f59813725.jpg', w: 1280, h: 1000, alt: { en: 'Side view of a high top fade with sharp edges', es: 'Vista lateral de un degradado alto con bordes marcados' } },
  { file: 'photo-f185924597', big: 'photo-f185924597-500.jpg', w: 500, h: 1085, alt: { en: 'Client under a striped cape during a cut', es: 'Cliente con capa a rayas durante un corte' } },
  { file: 'photo-f64118027', big: 'photo-f64118027-960.jpg', w: 960, h: 722, alt: { en: 'Barber cleaning up the neckline with clippers', es: 'Barbero limpiando la nuca con máquina' } },
  { file: 'photo-f147729930', big: 'photo-f147729930.jpg', w: 1280, h: 853, alt: { en: 'Hands adjusting the blade of a hair clipper', es: 'Manos ajustando la cuchilla de una máquina' } },
  { file: 'photo-f32760214', big: 'photo-f32760214.jpg', w: 1280, h: 853, alt: { en: 'Straight razor, shaving brush and bowl', es: 'Navaja, brocha y tazón de afeitar' } },
  { file: 'photo-f18173385', big: 'photo-f18173385-500.jpg', w: 500, h: 667, alt: { en: 'Red leather barber chair by a window', es: 'Sillón de barbero de cuero rojo junto a una ventana' } },
  { file: 'photo-f39125209', big: 'photo-f39125209-960.jpg', w: 960, h: 722, alt: { en: 'Row of vintage barber chairs in warm light', es: 'Fila de sillones antiguos con luz cálida' } },
  { file: 'photo-f44357845', big: 'photo-f44357845-960.jpg', w: 960, h: 1433, alt: { en: 'Steel hand clippers on green cloth', es: 'Máquina manual de acero sobre paño verde' } },
];
