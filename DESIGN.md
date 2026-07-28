# Design

## Visual Theme

Bodegón académico nocturno: azul profundo de tribuna de noche como lienzo, celeste Racing como voz, blanco como aire. La identidad sale de la carta impresa real del local (página 1 clara + página 2 azul marino con celeste). Fotos cálidas de comida y de mesa compartida aportan la temperatura que la paleta fría no da. Un acento script tipo pintada de cartel porteño funciona como sistema de kicker de sección.

## Color Palette (OKLCH)

- `--color-navy-950: oklch(0.14 0.04 252)` — fondo más profundo (footer, hero overlay)
- `--color-navy-900: oklch(0.19 0.05 252)` — fondo base oscuro
- `--color-navy-800: oklch(0.24 0.055 252)` — superficies elevadas sobre navy
- `--color-navy-700: oklch(0.31 0.06 250)` — bordes/divisores sobre navy
- `--color-celeste-600: oklch(0.62 0.135 235)` — celeste profundo (hover, sobre claro)
- `--color-celeste-500: oklch(0.72 0.13 232)` — celeste Racing primario
- `--color-celeste-300: oklch(0.84 0.08 228)` — celeste claro (texto secundario sobre navy)
- `--color-hielo: oklch(0.955 0.01 235)` — fondo de sección clara (tinte hacia el hue de marca, nunca crema)
- `--color-blanco: oklch(0.985 0.003 230)` — texto sobre navy / fondos
- `--color-tinta: oklch(0.21 0.045 252)` — texto sobre claro

Estrategia: **Committed** — el navy/celeste cubre la mayoría de la superficie; la sección de carta replica la página azul del menú impreso.

## Typography

- **Display**: Anton (Google Fonts) — condensada, pesada, uppercase: tipografía de trapo de tribuna y cartel de bodegón. Títulos de sección y wordmark. `letter-spacing: 0.01em`, clamp máx 6rem.
- **Body/UI**: Archivo (variable) — grotesca con carácter, pesos 400–800. Cuerpo, navegación, precios, tabs.
- **Acento script**: Yellowtail — script de pintada de cartel porteño (guiño al fileteado). Solo para kickers de sección ("la historia", "los ídolos") y remates cortos. Nunca cuerpo de texto.

Escala fluida con clamp(), ratio ≥1.25. Line-height +0.05 sobre fondos oscuros.

## Layout & Structure

One-page, scroll largo. Secciones full-viewport alternando navy ↔ hielo:

1. **Hero** (navy): imagen full-bleed de estadio nocturno con Ken Burns + veladura navy; wordmark LACADÉ con reveal por letras; doble CTA (Reservá / Ver la carta). Soporta `public/hero.mp4` opcional.
2. **Marquee** (celeste): ticker infinito con cantitos de la carta real.
3. **La historia** (hielo): scroll-telling sticky de 3 beats (la sede, las copas, los homenajes).
4. **Los ídolos** (navy): scroll horizontal sticky en desktop / snap nativo en mobile con platos homenaje.
5. **La carta** (navy-950): menú interactivo completo — tabs por categoría, búsqueda, filtro veggie, PDF descargable.
6. **La cancha de fotos** (hielo): galería en columnas con parallax diferencial.
7. **Reservá** (navy): CTA gigante a Meitre + horarios, dirección, mapa.
8. **Footer** (navy-950): wordmark, contacto, IG.

## Components

- **Botón primario**: pill celeste-500, texto navy-950 bold, hover celeste-300 + scale sutil.
- **Botón secundario**: outline blanco/celeste sobre navy.
- **Tab de carta**: pill con `layoutId` underline animado; activa = celeste sólido.
- **Badge veggie**: hoja + verde suave; **badge estrella**: ítem insignia de la casa.
- **Precio**: Archivo semibold tabular, formato es-AR ($ 14.500).

## Motion

- Scroll nativo (se evaluó Lenis y se descartó: interfería con las animaciones scroll-driven de motion y con el scroll programático).
- Hero: reveal tipográfico staggered al load (única coreografía de entrada grande).
- Scroll-telling con `useScroll` + `useTransform`; ease-out expo; nada de bounce.
- Marquee CSS infinito (pausa en reduced-motion).
- Cada sección tiene motion propio de su contenido (no un fade uniforme repetido).
- `prefers-reduced-motion`: todo degrada a opacidad simple o estático; contenido siempre visible por defecto.

## Imagery

Fotos reales servidas desde `public/img`: contenido del IG @bodegon.lacade (salón, platos, vitrina, fachada, logo) + estadio desde Wikimedia Commons (hero nocturno del Cilindro e hinchada por Eddy Milfort CC BY-SA 2.0 —atribuido en el footer—, Cilindro de día CC0). Alt text con voz de marca. El hero acepta video propio (`public/hero.mp4`).
