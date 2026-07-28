"use client";

import { motion, useReducedMotion } from "motion/react";
import { HORARIOS, LINKS } from "@/data/menu";

export default function Visitanos() {
  const reduced = useReducedMotion();

  return (
    <section id="visitanos" className="bg-navy-900 py-24">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="script text-3xl text-celeste-300 sm:text-4xl">vení a comer con la familia</p>
          <h2 className="display mt-1 text-[clamp(2.75rem,7vw,6rem)] text-blanco">
            Reservá
            <br />
            tu mesa
          </h2>
          <p className="mt-5 max-w-[46ch] text-lg text-celeste-100/90">
            Las mesas vuelan como entradas de clásico: las reservas se agotan con
            semanas de anticipación. Asegurate la tuya.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={LINKS.reservas}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-celeste-500 px-9 py-4 text-lg font-extrabold text-navy-950 transition-[background-color,transform] duration-200 hover:bg-celeste-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              Reservar en Meitre
            </a>
            <a
              href={LINKS.telefonoHref}
              className="text-lg font-bold text-celeste-300 underline-offset-4 hover:underline"
            >
              {LINKS.telefono}
            </a>
          </div>
          <p className="mt-6 text-sm text-celeste-100/70">
            Socias y socios de Racing tienen 10% de descuento pagando en efectivo.
          </p>
        </motion.div>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6"
        >
          <div className="overflow-hidden rounded-2xl border border-navy-700">
            <iframe
              src={LINKS.mapaEmbed}
              title="Mapa: Lacadé, Nogoyá 3065, Villa del Parque"
              className="h-64 w-full sm:h-72"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="display text-xl text-celeste-500">Dónde</h3>
              <p className="mt-2 text-celeste-100">
                {LINKS.direccion}
                <br />
                <span className="text-celeste-100/70">Sede social de Racing Club</span>
              </p>
            </div>
            <div>
              <h3 className="display text-xl text-celeste-500">Cuándo</h3>
              <ul className="mt-2 space-y-1 text-celeste-100">
                {HORARIOS.map((h) => (
                  <li key={h.dias} className="flex justify-between gap-4">
                    <span>{h.dias}</span>
                    <span className="whitespace-nowrap font-semibold tabular-nums">{h.horas}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
