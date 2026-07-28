"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import {
  CATEGORIAS,
  LINKS,
  NOTAS_CARTA,
  precioAR,
  type MenuCategoria,
  type MenuItem,
} from "@/data/menu";

function normalizar(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function Item({ item }: { item: MenuItem }) {
  return (
    <li className="break-inside-avoid py-2.5">
      <div className="flex items-baseline gap-2">
        <span className="font-semibold text-blanco">
          {item.nombre}
          {item.insignia && (
            <span className="ml-2 inline-block align-middle text-celeste-500" title="Insignia de la casa" aria-label="Insignia de la casa">
              ★
            </span>
          )}
          {item.veggie && (
            <span
              className="ml-2 inline-block rounded-full bg-verde/15 px-2 py-0.5 align-middle text-xs font-bold text-verde"
              title="Apto veggie"
            >
              veggie
            </span>
          )}
        </span>
        <span className="leader flex-1" aria-hidden />
        <span className="font-bold tabular-nums text-celeste-300">{precioAR(item.precio)}</span>
      </div>
      {item.descripcion && (
        <p className="mt-0.5 max-w-[60ch] text-sm text-celeste-100/75">{item.descripcion}</p>
      )}
    </li>
  );
}

function Grupo({ cat, filtro }: { cat: MenuCategoria; filtro: (i: MenuItem) => boolean }) {
  const grupos = cat.grupos
    .map((g) => ({ ...g, items: g.items.filter(filtro) }))
    .filter((g) => g.items.length > 0);

  if (grupos.length === 0) return null;

  return (
    <div>
      {cat.nota && <p className="script mb-4 text-2xl text-celeste-300">{cat.nota}</p>}
      <div className="grid gap-x-14 gap-y-8 lg:grid-cols-2">
        {grupos.map((g, i) => (
          <div key={g.titulo ?? i} className={grupos.length === 1 ? "lg:col-span-2" : undefined}>
            {g.titulo && (
              <h4 className="display mb-1 text-xl text-celeste-500">{g.titulo}</h4>
            )}
            {g.nota && <p className="mb-2 text-sm font-medium text-celeste-100/70">{g.nota}</p>}
            <ul className={grupos.length === 1 ? "columns-1 gap-14 lg:columns-2" : undefined}>
              {g.items.map((it) => (
                <Item key={it.nombre} item={it} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Carta() {
  const [activa, setActiva] = useState(CATEGORIAS[0].id);
  const [query, setQuery] = useState("");
  const [soloVeggie, setSoloVeggie] = useState(false);

  const buscando = query.trim().length > 1;
  const filtro = useMemo(() => {
    const q = normalizar(query.trim());
    return (i: MenuItem) => {
      if (soloVeggie && !i.veggie) return false;
      if (!buscando) return true;
      return (
        normalizar(i.nombre).includes(q) ||
        (i.descripcion ? normalizar(i.descripcion).includes(q) : false)
      );
    };
  }, [query, soloVeggie, buscando]);

  const visibles = buscando || soloVeggie ? CATEGORIAS : CATEGORIAS.filter((c) => c.id === activa);
  const hayResultados = visibles.some((c) =>
    c.grupos.some((g) => g.items.some(filtro)),
  );

  return (
    <section id="carta" className="bg-navy-950 py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="script text-3xl text-celeste-300 sm:text-4xl">pasame la carta</p>
        <h2 className="display mt-1 text-[clamp(2.75rem,6vw,5rem)] text-blanco">La carta</h2>
        <p className="mt-4 max-w-[52ch] text-lg text-celeste-100/90">
          La misma que llega a la mesa, con los precios al día. Los platos con{" "}
          <span className="font-bold text-celeste-500">★</span> son insignia de la casa.
        </p>

        {/* Controles */}
        <div className="mt-10 flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <label className="relative flex-1 min-w-56">
              <span className="sr-only">Buscar en la carta</span>
              <svg
                viewBox="0 0 20 20"
                aria-hidden
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 fill-none stroke-celeste-300 stroke-2"
              >
                <circle cx="8.5" cy="8.5" r="5.5" />
                <path d="m13 13 4 4" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar milanesa, malbec, flan…"
                className="w-full rounded-full border border-navy-700 bg-navy-800 py-3 pl-11 pr-5 text-blanco placeholder:text-celeste-100/60 focus:border-celeste-500 focus:outline-none"
              />
            </label>
            <button
              type="button"
              onClick={() => setSoloVeggie((v) => !v)}
              aria-pressed={soloVeggie}
              className={`rounded-full border px-5 py-3 text-sm font-bold transition-colors ${
                soloVeggie
                  ? "border-verde bg-verde/15 text-verde"
                  : "border-navy-700 bg-navy-800 text-celeste-100 hover:border-celeste-500"
              }`}
            >
              Solo veggie
            </button>
          </div>

          {!buscando && !soloVeggie && (
            <div
              className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0"
              role="tablist"
              aria-label="Categorías de la carta"
            >
              {CATEGORIAS.map((c) => {
                const activaTab = c.id === activa;
                return (
                  <button
                    key={c.id}
                    role="tab"
                    aria-selected={activaTab}
                    onClick={() => setActiva(c.id)}
                    className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${
                      activaTab ? "text-navy-950" : "text-celeste-100 hover:text-celeste-300"
                    }`}
                  >
                    {activaTab && (
                      <motion.span
                        layoutId="tab-activa"
                        className="absolute inset-0 rounded-full bg-celeste-500"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="relative">{c.titulo}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Contenido */}
        <div className="mt-10 min-h-96">
          <AnimatePresence mode="wait">
            <motion.div
              key={buscando || soloVeggie ? "filtrado" : activa}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-14"
            >
              {visibles.map((c) => {
                const tiene = c.grupos.some((g) => g.items.some(filtro));
                if (!tiene) return null;
                return (
                  <div key={c.id}>
                    {(buscando || soloVeggie) && (
                      <h3 className="display mb-4 text-3xl text-blanco">{c.titulo}</h3>
                    )}
                    <Grupo cat={c} filtro={filtro} />
                  </div>
                );
              })}
              {!hayResultados && (
                <p className="py-16 text-center text-lg text-celeste-100/80">
                  Nada por acá… probá con otra palabra, como{" "}
                  <button
                    className="font-bold text-celeste-300 underline underline-offset-4"
                    onClick={() => setQuery("milanesa")}
                  >
                    milanesa
                  </button>
                  .
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Notas + acciones */}
        <div className="mt-14 flex flex-col gap-6 border-t border-navy-700 pt-8">
          <ul className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-celeste-100/80">
            {NOTAS_CARTA.map((n) => (
              <li key={n} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-celeste-500" aria-hidden />
                {n}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-4">
            <a
              href={LINKS.reservas}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-celeste-500 px-7 py-3.5 font-extrabold text-navy-950 transition-[background-color,transform] duration-200 hover:bg-celeste-300 hover:scale-[1.03]"
            >
              Reservá tu mesa
            </a>
            <a
              href={LINKS.cartaPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-celeste-100/40 px-7 py-3.5 font-bold text-blanco transition-colors hover:border-celeste-300 hover:text-celeste-300"
            >
              Descargar carta (PDF)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
