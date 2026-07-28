"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { IMG } from "@/lib/images";

const BEATS = [
  {
    kicker: "bienvenidos a",
    titulo: "La casa académica",
    texto:
      "En el edificio histórico de la sede social de Racing en Villa del Parque —Nogoyá 3065— abrió el bodegón que la familia académica se debía. Mesa larga, sifón en la mesa y la mística de siempre.",
    img: IMG.salonMesas,
    alt: "El salón real del bodegón: mesas negras, sillas celestes y cuadros académicos",
  },
  {
    kicker: "de la vitrina al plato",
    titulo: "Comer entre copas",
    texto:
      "150 cubiertos rodeados de vitrinas con las réplicas de las cuatro copas internacionales. Acá se cena mirando la historia grande del primer campeón del mundo del fútbol argentino.",
    img: IMG.vitrinaCamiseta,
    alt: "La vitrina del salón con la camiseta de Racing enmarcada y fotos históricas",
  },
  {
    kicker: "la carta juega de memoria",
    titulo: "Cada plato, un homenaje",
    texto:
      "La Provoleta “El Cilindro”, el Asado del “Mariscal”, el Tirami“Zucu”… Cada nombre de la carta es un ídolo o una noche gloriosa. Pedir es también hacer memoria.",
    img: IMG.tortillaEspinaca,
    alt: "Cazuela recién salida de la cocina sobre tabla de madera con el sello Lacadé",
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Historia() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [idx, setIdx] = useState(0);

  // Beat activo por matemática de scroll nativa: robusto ante cualquier
  // framework de scroll y sin estados intermedios superpuestos.
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      if (total <= 0) return;
      const p = Math.min(0.999, Math.max(0, -rect.top / total));
      setIdx(Math.min(BEATS.length - 1, Math.floor(p * BEATS.length)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Precarga de las tres imágenes para que el crossfade nunca muestre un hueco
  useEffect(() => {
    BEATS.forEach((b) => {
      const img = new Image();
      img.src = b.img;
    });
  }, []);

  const beat = BEATS[idx];

  return (
    <section id="historia" className="bg-hielo text-tinta">
      {/* Desktop: relato sticky de tres tiempos */}
      <div ref={ref} className="hidden md:block" style={{ height: `${BEATS.length * 100}vh` }}>
        <div className="sticky top-0 flex h-screen items-center">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-[auto_1fr_1fr] items-center gap-10 px-8 lg:gap-16">
            {/* Indicador de beat */}
            <div className="flex flex-col gap-3" aria-hidden>
              {BEATS.map((b, i) => (
                <span
                  key={b.titulo}
                  className={`h-2.5 w-2.5 rounded-full transition-colors duration-300 ${
                    i === idx ? "bg-celeste-600" : "bg-tinta/20"
                  }`}
                />
              ))}
            </div>

            <div className="relative h-[24rem]">
              <AnimatePresence initial={false}>
                <motion.div
                  key={beat.titulo}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -20 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="absolute inset-0 flex flex-col justify-center"
                >
                  <p className="script text-3xl text-celeste-600 sm:text-4xl">{beat.kicker}</p>
                  <h3 className="display mt-2 text-[clamp(2.5rem,5vw,4.5rem)] text-tinta">
                    {beat.titulo}
                  </h3>
                  <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-tinta/90">
                    {beat.texto}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="relative h-[70vh] max-h-[36rem]">
              <AnimatePresence initial={false}>
                <motion.div
                  key={beat.img}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="absolute inset-0 overflow-hidden rounded-2xl"
                >
                  <img
                    src={beat.img}
                    alt={beat.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: beats apilados con reveal al entrar */}
      <div className="flex flex-col gap-16 px-5 py-20 md:hidden">
        {BEATS.map((b) => (
          <motion.article
            key={b.titulo}
            initial={reduced ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="overflow-hidden rounded-2xl">
              <img
                src={b.img}
                alt={b.alt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <p className="script mt-6 text-3xl text-celeste-600">{b.kicker}</p>
            <h3 className="display mt-1 text-4xl">{b.titulo}</h3>
            <p className="mt-4 text-base leading-relaxed text-tinta/90">{b.texto}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
