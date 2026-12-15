# Cómo vender esta plantilla de barbería

## A quién vendérsela

- **Barberías hispanas en EE. UU.** (Queens, el Bronx, Nueva Jersey, Houston, Miami, Los Ángeles) que hoy solo tienen Instagram y agendan por WhatsApp o mensajes directos.
- **Barberías en LatAm** (Ecuador, Colombia, México, República Dominicana) que quieren verse más profesionales y dejar de responder "¿cuánto cuesta el degradado?" veinte veces al día.
- Señales de buen cliente: tiene 2 o más barberos, publica cortes seguido en Instagram, tiene reseñas en Google pero **no tiene web**, o su "web" es un link de Linktree.
- Dónde encontrarlas: Google Maps ("barbershop" + barrio), Instagram (hashtags del barrio), grupos de Facebook de emprendedores latinos.

## Qué se personaliza

| Qué | Dónde | Lo manda el cliente |
|---|---|---|
| Nombre y logo | `src/data/shop.ts`, `Header.astro`, `public/favicon.svg` | Logo en PNG o SVG |
| Colores | 6 variables al inicio de `src/styles/global.css` | Colores del local o del logo |
| Fotos | `public/img/` (hero, servicios y 6 a 8 de galería) | 10 a 15 fotos de cortes y del local |
| Servicios, precios y duración | `services` en `src/data/shop.ts` | Lista de precios |
| Barberos | `barbers` en `src/data/shop.ts` | Nombre, especialidad, años y una foto de cada uno |
| Número de WhatsApp | `whatsapp` en `src/data/shop.ts` | Su número |
| Dirección, horario y mapa | `shop`, `weekHours` y `geo` en `shop.ts` | Dirección y horario |
| Textos EN/ES, FAQ y reseñas | `src/i18n/content.ts` | Sus reglas (cancelación, pagos) y reseñas reales de Google |
| Dominio | `site` en `astro.config.mjs` | Su dominio, o se compra uno |

## Tiempo de entrega

- **Landing con datos del cliente:** 3 a 5 días hábiles desde que manda fotos, precios y logo (unas 8 a 12 horas de trabajo).
- **Publicación** en Netlify con su dominio: medio día más.
- El cuello de botella casi siempre son las fotos del cliente: pídelas el primer día.

## Precio sugerido

| Paquete | Qué incluye | Precio |
|---|---|---|
| **Landing** | Esta web con sus datos, bilingüe, reserva por WhatsApp, mapa y SEO básico, publicada en su dominio | **USD 150 a 300** (150 en LatAm, 250 a 300 en EE. UU.) |
| **Mantenimiento** | Cambios de precios, fotos y horario, revisar que todo funcione y un pequeño reporte mensual | **USD 30 a 60 al mes** |
| Extra opcional | Leer los horarios desde Google Sheets para que el dueño los cambie solo | Cotizar aparte (USD 80 a 150) |

Consejos:
- Cobra **50 % al inicio y 50 % al publicar.**
- El dominio (unos USD 12 al año) lo paga el cliente y queda a su nombre.
- Muestra la demo en vivo desde tu celular: que toquen la reserva y vean llegar el mensaje a WhatsApp.

## Mensaje corto de WhatsApp para ofrecerla

> ¡Hola! Soy Linda, desarrolladora web. Vi sus cortes en Instagram y están muy buenos 💈. Hice una web demo para barberías donde el cliente elige servicio, barbero y hora, y la cita les llega lista a su WhatsApp, en inglés y español. Se la puedo adaptar con su logo, fotos y precios en unos 5 días. ¿Le muestro cómo se vería la suya? Así se ve la demo: [link]

Versión en inglés, para barberías en EE. UU. que prefieren inglés:

> Hi! I'm Linda, a web developer. I love your cuts on Instagram 💈. I built a barbershop website where clients pick a service, a barber and a time, and the booking lands in your WhatsApp, in English and Spanish. I can set it up with your logo, photos and prices in about 5 days. Want to see yours? Demo: [link]

## Antes de enviarlo

- Publica la demo primero (Netlify) y cambia `[link]` por la URL real.
- Escribe a pocas barberías por día y con un mensaje personalizado (menciona un corte suyo). Muchos mensajes iguales pueden hacer que WhatsApp marque tu número como spam.
