# Guía del código (para Linda)

Esta guía explica cómo funciona la web de Filo & Barba para que puedas cambiarla y defenderla en una entrevista o frente a un cliente.

## 1. La idea en una frase

Es una web **estática** hecha con Astro: al correr `npm run build`, Astro convierte los componentes en HTML puro dentro de `dist/`. No hay servidor ni base de datos. El poco JavaScript que hay solo se usa para el menú del celular, la reserva y el visor de fotos.

## 2. Mapa de carpetas

| Archivo | Qué hace | Cuándo lo tocas |
|---|---|---|
| `src/data/shop.ts` | Nombre, WhatsApp, dirección, servicios, barberos, horario y galería | Siempre, para cada cliente nuevo |
| `src/data/availability.json` | Horas ocupadas de cada barbero (ficticias) | Para que la demo muestre horas distintas |
| `src/i18n/content.ts` | Todos los textos en inglés (`en`) y español (`es`) | Para cambiar o traducir un texto |
| `src/layouts/Base.astro` | El `<head>`: título, descripción, Open Graph, hreflang y datos estructurados | Casi nunca |
| `src/components/*.astro` | Una sección por archivo (Hero, Services, Booking...) | Para cambiar el diseño de una sección |
| `src/components/Home.astro` | Junta todas las secciones en orden | Para quitar o mover una sección |
| `src/pages/index.astro` y `src/pages/es/index.astro` | Las dos rutas: `/` en inglés y `/es/` en español | Casi nunca |
| `src/scripts/slots.ts` | Calcula las horas libres (sin tocar el HTML) | Si cambia la regla de horarios |
| `src/scripts/booking.ts` | Hace funcionar los 3 pasos en el navegador | Si cambia el flujo de la reserva |
| `src/styles/global.css` | Todo el CSS; los colores están arriba como variables | Para cambiar colores o espacios |
| `public/img/` | Fotos y `credits.json` con autor y licencia | Al poner las fotos del cliente |

## 3. Cómo funciona el bilingüe

- `content.ts` tiene un objeto con dos llaves: `en` y `es`. Cada componente recibe `lang` y lee `content[lang]`.
- `src/pages/index.astro` llama a `<Home lang="en" />` y `src/pages/es/index.astro` llama a `<Home lang="es" />`. Es el mismo diseño con distintos textos.
- En el `<head>` hay etiquetas `hreflang` para que Google sepa que `/` y `/es/` son la misma página en dos idiomas.
- El botón "Español / English" del menú es un enlace normal a la otra ruta.

**Por qué así y no con un plugin de i18n:** son solo dos idiomas y una página. Un objeto de textos es más fácil de leer y de explicar.

## 4. La reserva en 3 pasos

### Lo que ve la persona

1. Elige un **servicio** (botones de radio con estilo de tarjeta).
2. Elige un **barbero** o "El primero libre".
3. Elige **día y hora**, escribe su **nombre** y toca "Enviar por WhatsApp".

### Lo que pasa por dentro

1. `Booking.astro` arma el HTML de los 3 pasos y mete los datos (servicios, barberos, horarios y textos) en un `<script type="application/json">`. Así el JavaScript no repite los datos.
2. `booking.ts` lee ese JSON y muestra solo el paso actual (los otros llevan el atributo `hidden`).
3. Para el paso 3 llama a las funciones de `slots.ts`:
   - `shopNow()` calcula la fecha y hora **en Nueva York**, aunque quien entre esté en Ecuador. Si no, alguien en otra zona horaria vería horas que ya pasaron.
   - `nextDays()` arma los próximos 14 días.
   - `freeTimes()` recorre el día de 30 en 30 minutos y se queda con las horas donde **el servicio completo** cabe antes del cierre y no choca con un bloque ocupado. Por eso un servicio de 75 minutos muestra menos horas que uno de 30.
   - `freeTimesAny()` hace lo mismo para "El primero libre" y guarda qué barbero está libre en cada hora.
4. Al enviar, `whatsappLink()` arma `https://wa.me/NUMERO?text=MENSAJE`. El mensaje va con `encodeURIComponent` para que los espacios, el `&` y las tildes no rompan el enlace.

**Nada se guarda en un servidor.** La cita queda confirmada cuando la barbería responde por WhatsApp. Eso lo dice la web debajo del botón.

### Validación y accesibilidad

- Si tocas "Siguiente" sin elegir nada, aparece un mensaje de error debajo de ese paso, no en un `alert`.
- Al cambiar de paso, el foco pasa al título del paso para que quien usa teclado o lector de pantalla sepa dónde está.
- Los días sin horas se ven tachados y desactivados.

### Las pruebas

`npm test` corre `src/scripts/slots.test.ts` con el test runner que ya trae Node (sin instalar nada). Prueba los casos difíciles: un servicio largo que choca con un bloque ocupado, días libres, horas que ya pasaron, cambio de mes y la codificación del enlace. Separar la lógica de horarios del HTML (`slots.ts` y `booking.ts`) es lo que permite probarla.

## 5. La galería y el visor

- Cada foto es un `<button>`, no un `<div>` con clic, así funciona con teclado sin código extra.
- El visor es un `<dialog>` nativo abierto con `showModal()`. Eso trae gratis: **Esc** cierra, el fondo queda bloqueado y el foco se queda dentro.
- Al cerrar, el foco vuelve a la foto que lo abrió. Las flechas ← → cambian de foto.

## 6. Diseño y CSS

- Arriba de `global.css` están los **tokens** (`--bg`, `--ink`, `--accent`...). Para otra barbería, cambiar esas 6 o 7 variables cambia toda la web.
- Titulares en **Archivo** con ancho condensado (`font-variation-settings: 'wdth' 68`), mayúsculas y peso 800, como un letrero pintado. El texto usa la misma fuente con ancho normal.
- La fuente se instala con `@fontsource-variable/archivo` y se sirve desde la propia web: no hay pedido a Google Fonts.
- Mobile-first en la práctica: en menos de 900 px todo pasa a una columna y el menú se abre a pantalla completa.
- `[hidden] { display: none !important; }` asegura que el atributo `hidden` siempre gane sobre estilos como `.btn { display: inline-flex }`. Ese fue un error real que encontré al probar: los botones "Atrás" y "Enviar" se veían en el paso 1.

### Animaciones

- Solo el hero entra una vez al cargar: el texto sube y la foto se revela.
- Pasar el mouse por botones, tarjetas y fotos da un pequeño movimiento.
- Todo está dentro de `@media (prefers-reduced-motion: no-preference)`. Si la persona pidió menos movimiento en su sistema, no se anima nada.

## 7. SEO

- `title` y `description` distintos en cada idioma.
- `canonical` y `hreflang` para no duplicar contenido.
- Open Graph (`og:image` = `public/og.jpg`) para que el link se vea bonito al compartirlo por WhatsApp o Facebook.
- Datos estructurados `HairSalon` (schema.org) en JSON-LD con dirección, horario, precios e idiomas. Google los usa para el panel del negocio.
- **Antes de publicar** hay que cambiar `site` en `astro.config.mjs` por el dominio real. Ahora apunta a la demo, `https://filo-barba-demo.netlify.app`.

## 8. Preguntas que te pueden hacer

- **¿Por qué no React?** No hace falta: casi todo es contenido fijo. Astro manda HTML sin cargar un framework, así la página es más rápida en celulares con datos móviles.
- **¿Y si dos personas piden la misma hora?** Puede pasar, porque no hay base de datos. La barbería confirma por WhatsApp y propone otra hora. El siguiente paso sería leer la disponibilidad real de Google Sheets o de un sistema de reservas.
- **¿Las reseñas son reales?** No, y la web lo dice con una etiqueta. Con un cliente real se ponen sus reseñas de Google.
- **¿Cómo cambio el número?** En `src/data/shop.ts`, campo `whatsapp`, solo números con código de país (`1` para EE. UU., `593` para Ecuador).
