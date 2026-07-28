# Lacadé — El bodegón de Racing Club

Sitio one-page con scroll-telling para Lacadé, el bodegón de Racing en la sede
social de Villa del Parque (Nogoyá 3051, CABA).

## Correr el proyecto

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producción (100% estático)
```

## Estructura

- `app/page.tsx` — arma la página: Hero → Marquee → Historia → Ídolos → Carta → Galería → Reservá → Footer.
- `components/` — una sección por archivo.
- `data/menu.ts` — **la carta completa** transcripta del PDF de julio 2026, con links, horarios y notas. Para actualizar precios o platos, editar solo este archivo.
- `lib/images.ts` — registro central de imágenes del sitio.
- `public/carta-lacade.pdf` — la carta impresa descargable.

## Personalización rápida

- **Video del hero**: soltar un `hero.mp4` en `public/` (idealmente footage real de la
  hinchada o del local, del IG @bodegon.lacade) y el hero lo usa automáticamente
  en lugar de la foto con efecto Ken Burns. Recomendado: H.264, 1920×1080, <8 MB, sin audio.
- **Fotos**: viven en `public/img` y se administran en `lib/images.ts`. Las del local
  salen del IG @bodegon.lacade; las del estadio son de Wikimedia Commons (la nocturna
  del hero y la hinchada son CC BY-SA 2.0 de Eddy Milfort — mantener la atribución del footer).
- **Link de reservas / teléfono / IG**: en `data/menu.ts` (`LINKS`).
- **Horarios**: en `data/menu.ts` (`HORARIOS`).

## Diseño

Los lineamientos de marca y visuales están en `PRODUCT.md` y `DESIGN.md`:
paleta navy/celeste tomada de la carta impresa, tipografía Anton + Archivo +
Yellowtail, motion con `motion` (scroll-driven, con fallback para
`prefers-reduced-motion`).
