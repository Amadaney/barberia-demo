// @ts-check
import { defineConfig } from 'astro/config';

// Cambia `site` por el dominio real del cliente antes de publicar:
// se usa para la URL canónica, Open Graph y hreflang.
export default defineConfig({
  site: 'https://filo-barba-demo.netlify.app',
  trailingSlash: 'ignore',
});
