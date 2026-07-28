"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { IMG } from "@/lib/images";

const COLUMNAS: { img: string; alt: string }[][] = [
  [
    { img: IMG.fachadaNeon, alt: "La fachada del bodegón de noche, con el neón Lacadé encendido" },
    { img: IMG.brindisPinguino, alt: "Brindis con el pingüino celeste de la casa" },
    { img: IMG.sedeHistorica, alt: "Foto histórica de la sede de Racing Club" },
  ],
  [
    { img: IMG.hinchada, alt: "La hinchada de Racing copando la tribuna con banderas celestes" },
    { img: IMG.salonLleno, alt: "El salón lleno durante el servicio, con el equipo Lacadé trabajando" },
    { img: IMG.cilindroHistorico, alt: "Vista aérea histórica del Cilindro de Avellaneda" },
  ],
  [
    { img: IMG.familiaPared, alt: "Una familia académica posando frente a la pared Lacadé" },
    { img: IMG.cuadroHinchada, alt: "Cuadro del salón con una foto de la hinchada" },
    { img: IMG.cilindroDia, alt: "El Cilindro de día, con sus tribunas celestes y blancas" },
  ],
];

function Columna({
  fotos,
  offset,
  progress,
}: {
  fotos: (typeof COLUMNAS)[number];
  offset: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const reduced = useReducedMotion();
  const y = useTransform(progress, [0, 1], [offset, -offset]);

  return (
    <motion.div style={reduced ? undefined : { y }} className="flex flex-col gap-4 sm:gap-6">
      {fotos.map((f) => (
        <div key={f.img} className="overflow-hidden rounded-xl">
          <img
            src={f.img}
            alt={f.alt}
            loading="lazy"
            className="w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.04]"
          />
        </div>
      ))}
    </motion.div>
  );
}

export default function Galeria() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <section ref={ref} className="overflow-hidden bg-hielo py-24 text-tinta">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="script text-3xl text-celeste-600 sm:text-4xl">un asado de fotos</p>
        <h2 className="display mt-1 text-[clamp(2.75rem,6vw,5rem)]">La previa, el plato, la sobremesa</h2>
      </div>
      <div className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-4 px-5 sm:gap-6 sm:px-8 md:grid-cols-3">
        <Columna fotos={COLUMNAS[0]} offset={40} progress={scrollYProgress} />
        <Columna fotos={COLUMNAS[1]} offset={-30} progress={scrollYProgress} />
        <div className="col-span-2 md:col-span-1">
          <Columna fotos={COLUMNAS[2]} offset={55} progress={scrollYProgress} />
        </div>
      </div>
    </section>
  );
}
