"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { precioAR } from "@/data/menu";
import { IMG } from "@/lib/images";

const PLATOS = [
  {
    nombre: "Gran Bife “Costas”",
    historia: "600 g con panceta ahumada, provoleta, cebolla y huevo frito. Garra y corazón.",
    precio: 39500,
    img: IMG.bifeCostas,
    alt: "El Gran Bife Costas en tabla de madera, coronado con huevo frito",
  },
  {
    nombre: "Sorrentinos Académicos",
    historia: "De jamón y queso, con la salsa que elijas. Toque, toque y adentro.",
    precio: 18000,
    img: IMG.sorrentinos,
    alt: "Plato de sorrentinos servido en la mesa junto al vino y el pan",
  },
  {
    nombre: "Milanesa fugazzeta",
    historia: "Para 2, tapada de cebolla y muzza. Sale con papas y batatas fritas.",
    precio: 39500,
    img: IMG.fugazzeta,
    alt: "Milanesa fugazzeta gigante en tabla, llevada por el mozo al salón",
  },
  {
    nombre: "Tirami“Zucu”",
    historia: "El clásico italiano con nombre de volante académico. Homenaje que se come de postre.",
    precio: 9500,
    img: IMG.tiramiZucu,
    alt: "Porción de Tirami Zucu en plato con el sello de la casa",
  },
  {
    nombre: "Fernetazo",
    historia: "Servido en el vaso fernetero de la casa. Ritual obligado de sobremesa.",
    precio: 10000,
    img: IMG.vasoFernetero,
    alt: "El vaso fernetero Lacadé en mano, con el salón lleno de fondo",
  },
  {
    nombre: "Vino Lacadé",
    historia: "La etiqueta de la casa. Muchachos… traigan vino, juega Lacadé.",
    precio: 14900,
    img: IMG.copaVino,
    alt: "Copa del vino de la casa con la camiseta académica de fondo",
  },
  {
    nombre: "Parrillada para 4",
    historia: "Chori, morci, chinchu, vacío, bondiola, asado y pollo. La mesa completa.",
    precio: 95000,
    img: IMG.mesaParrillada,
    alt: "La mesa vista desde arriba, cubierta de tablas de parrilla y vino",
  },
];

function Card({ plato }: { plato: (typeof PLATOS)[number] }) {
  return (
    <article className="group w-[78vw] max-w-[24rem] shrink-0 snap-center overflow-hidden rounded-2xl bg-navy-800 md:w-[24rem]">
      <div className="overflow-hidden">
        <img
          src={plato.img}
          alt={plato.alt}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
        />
      </div>
      <div className="p-6">
        <h3 className="display text-2xl text-blanco">{plato.nombre}</h3>
        <p className="mt-2 min-h-12 text-sm leading-relaxed text-celeste-100/90">{plato.historia}</p>
        <p className="mt-3 text-lg font-bold text-celeste-300">{precioAR(plato.precio)}</p>
      </div>
    </article>
  );
}

function Encabezado() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <p className="script text-3xl text-celeste-300 sm:text-4xl">los ídolos</p>
      <h2 className="display mt-1 text-[clamp(2.75rem,6vw,5rem)] text-blanco">En el plato</h2>
      <p className="mt-4 max-w-[52ch] text-lg text-celeste-100/90">
        La carta juega con la historia: platos con nombre y apellido académico.
        Estos son los que se piden a coro.
      </p>
    </div>
  );
}

export default function Idolos() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const [trackShift, setTrackShift] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;
    const measure = () => {
      if (!trackRef.current) return;
      setTrackShift(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [isDesktop]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0.08, 0.95], [0, -trackShift]);

  const horizontal = isDesktop && !reduced;

  return (
    <section ref={ref} id="idolos" className="bg-navy-900 py-20 md:py-0">
      {horizontal ? (
        <div style={{ height: "340vh" }}>
          <div className="sticky top-0 flex h-screen flex-col justify-center gap-10 overflow-hidden pt-20">
            <Encabezado />
            <motion.div
              ref={trackRef}
              style={{ x }}
              className="flex w-max gap-6 pl-[max(1.25rem,calc((100vw-72rem)/2+2rem))] pr-10"
            >
              {PLATOS.map((p) => (
                <Card key={p.nombre} plato={p} />
              ))}
            </motion.div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-10">
          <Encabezado />
          <div className="scrollbar-none flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8">
            {PLATOS.map((p) => (
              <Card key={p.nombre} plato={p} />
            ))}
          </div>
          <p className="px-5 text-sm font-semibold text-celeste-300 sm:px-8" aria-hidden>
            Deslizá para ver más →
          </p>
        </div>
      )}
    </section>
  );
}
