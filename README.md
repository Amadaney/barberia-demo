# Filo & Barba: barbershop website demo

**🔗 Live demo / Demo en vivo: [filo-barba-demo.netlify.app](https://filo-barba-demo.netlify.app)** · Guía en español: [GUIA-ES.md](GUIA-ES.md)

<p align="center">
  <a href="https://filo-barba-demo.netlify.app"><img src="docs/preview-desktop.png" width="76%" alt="Filo & Barba: desktop view"></a>
  <a href="https://filo-barba-demo.netlify.app"><img src="docs/preview-mobile.png" width="22%" alt="Filo & Barba: mobile view"></a>
</p>

A ready-to-sell website template for barbershops, built around a **fictional** shop in Jackson Heights, Queens, NY. Visitors pick a service, a barber and a time in three steps, and the site opens WhatsApp with the booking message already written.

> **Demo project by Linda Liu.** Filo & Barba does not exist. Names, prices, reviews and the phone number (a 555-01xx number reserved for fiction) are made up. The photos are stand-ins from Wikimedia Commons (credits below).

| Booking, step 3 (desktop) | Photo viewer | Spanish version (mobile) | Booking on mobile |
|---|---|---|---|
| ![Booking](docs/screenshots/desktop-booking.jpg) | ![Lightbox](docs/screenshots/desktop-lightbox.jpg) | ![Mobile hero in Spanish](docs/screenshots/mobile-es-hero.jpg) | ![Mobile booking](docs/screenshots/mobile-es-booking.jpg) |

Screenshots were taken in the browser built into the Claude desktop app, at 1200×630, 1280×800 and 390×844.

## What it does

- **English and Spanish.** English at `/`, Spanish at `/es/`, with `hreflang` links between them.
- **Services** with price in USD and duration.
- **Barbers**: three fictional barbers with specialty, years and languages.
- **Booking in 3 steps**: service → barber (or "first available") → day and time. Free times come from a fictional JSON schedule (`src/data/availability.json`), in New York time. Confirming opens `wa.me` with the message ready.
- **Gallery** with a full-size photo viewer (native `<dialog>`: Esc closes, arrow keys move, focus returns to the photo).
- **Sample reviews**, clearly labelled as samples.
- **Opening hours, map** (OpenStreetMap embed) and **FAQ** (`<details>`, works without JavaScript).
- **Floating WhatsApp button.**
- **Accessibility**: skip link, visible focus ring, keyboard-friendly steps, error messages under each field, AA contrast, `prefers-reduced-motion` turns animation off.
- **SEO**: title, description, canonical, Open Graph and `HairSalon` structured data (schema.org).

## Run it

Needs Node 20 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview  # serve dist/
npm test         # tests for the schedule logic
```

## Project structure

```
src/
  data/shop.ts            business info, services, barbers, hours, gallery
  data/availability.json  fictional free/taken times per barber
  i18n/content.ts         every text in English and Spanish
  layouts/Base.astro      <head>: SEO, Open Graph, hreflang, JSON-LD
  components/             one file per section (Hero, Services, Booking...)
  scripts/slots.ts        pure schedule logic (tested)
  scripts/booking.ts      the 3-step booking in the browser
  styles/global.css       all the CSS, with design tokens at the top
public/img/               photos + credits.json
```

To adapt it for a real shop, change `src/data/shop.ts`, `src/i18n/content.ts`, the photos in `public/img/`, and `site` in `astro.config.mjs`.

## Decisions

- **Astro, plain CSS, tiny JS.** The page is static HTML. JavaScript only runs for the menu, the booking steps and the photo viewer. No React, no Tailwind.
- **One extra dependency:** `@fontsource-variable/archivo` serves the font from the site itself, so there is no request to Google Fonts (faster, and no third-party tracking).
- **WhatsApp instead of a booking backend.** Small Latino barbershops already run their day on WhatsApp. No server, no database, no monthly fee. The trade-off: the booking is a request, not a confirmed slot.
- **Barbers shown as monograms, not faces.** Using real people's photos as fake staff would be misleading. The client's own photos go there.
- **Schedule logic is pure and tested** (`slots.ts`), separate from the DOM, so it can later read from a Google Sheet or an API.

### Palette and type (why)

1. Bone `#f1ede6` as the ground: clean towels and paper, warmer than plain white.
2. Charcoal `#151412` for text and the booking band: the black leather of a barber chair.
3. Barber-pole red `#8f1d14`, darkened until white text on it passes AA. Used only for actions.
4. Brass `#c9a24a` appears only on the dark band, like the metal on scissors and chair fittings.
5. Archivo condensed and heavy for headings recalls hand-painted shop signs. The same family at normal width keeps body text easy to read in English and Spanish.

## What I'd improve next

- Real availability: read free times from Google Sheets or a booking tool (Square, Booksy) instead of the JSON file.
- Send a booking event to analytics, to show the owner how many WhatsApp requests the site brings.
- Replace stand-in photos with the shop's own photos, including real barber portraits.
- Add Google reviews through their official widget once the shop has them.
- Per-barber days off and holidays editable by the owner without touching code.
- A `/book` page that can be shared directly from Instagram bio links.

## Photo credits

All photos from [Wikimedia Commons](https://commons.wikimedia.org/), resized or cropped. Also listed on the site at `/credits/`.

| File | Author | Licence | Source |
|---|---|---|---|
| photo-f4639447 | Joe Mabel | [CC BY-SA 3.0](http://creativecommons.org/licenses/by-sa/3.0/) | [Commons](https://commons.wikimedia.org/wiki/File:MOHAI_-_J._N._Hooper%27s_Barber_Shop_-_A.jpg) |
| photo-f18173385 | Sean.hoyland | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | [Commons](https://commons.wikimedia.org/wiki/File:Chinese_barber_chair.JPG) |
| photo-f39125209 | Tomwsulcer | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) | [Commons](https://commons.wikimedia.org/wiki/File:Phoenix_Old_Spaghetti_Factory_restaurant_barber_chairs.JPG) |
| photo-f44357845 | Andy Mabbett | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Unbranded_hair_clippers_-_Andy_Mabbett_-_02.JPG) |
| photo-f185924597 | Alvinategyeka | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) | [Commons](https://commons.wikimedia.org/wiki/File:Barbershop_Ritual_03_First_Cut.jpg) |
| photo-f59813725 | A0316 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Curl_Sponged_Hair_Before_%26_After.jpg) |
| photo-f147729930 | Kwamitsey | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Hair_stylist_repairing_a_hair_clipper.jpg) |
| photo-f4138806 | Lemur12 | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) | [Commons](https://commons.wikimedia.org/wiki/File:Manual_hair_clippers.JPG) |
| photo-f64118027 | Gkbediako | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:A_Ghanain_Barber_6.jpg) |
| photo-f6506195 | Tamorlan | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) | [Commons](https://commons.wikimedia.org/wiki/File:CortadorPelo314.jpg) |

Font: [Archivo](https://github.com/Omnibus-Type/Archivo) by Omnibus-Type, SIL Open Font License. Map data © OpenStreetMap contributors.
