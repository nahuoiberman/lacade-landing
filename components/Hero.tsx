"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { LINKS } from "@/data/menu";
import { IMG } from "@/lib/images";

const LETRAS = "LACADÉ".split("");

export default function Hero({ hasVideo }: { hasVideo: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-navy-950">
      {/* Fondo: video propio si existe en /public/hero.mp4; si no, estadio con Ken Burns */}
      <div className="absolute inset-0" aria-hidden>
        {hasVideo ? (
          <video
            className="h-full w-full object-cover"
            src="/hero.mp4"
            poster={IMG.heroEstadio}
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <img
            className="animate-kenburns h-full w-full object-cover"
            src={IMG.heroEstadio}
            alt=""
            fetchPriority="high"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 via-navy-950/35 to-navy-950" />
        <div className="absolute inset-0 bg-navy-950/20" />
      </div>

      <motion.div
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative mx-auto w-full max-w-6xl px-5 pb-20 pt-40 sm:px-8 sm:pb-24"
      >
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="script mb-2 text-3xl text-celeste-300 sm:text-4xl"
        >
          el bodegón de la familia académica
        </motion.p>

        <h1 className="display text-[clamp(4rem,14vw,6rem)] text-blanco" aria-label="Lacadé">
          {LETRAS.map((l, i) => (
            <motion.span
              key={i}
              aria-hidden
              className="inline-block"
              initial={{ opacity: 0, y: "0.35em", rotate: 2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.3 + i * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {l}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 max-w-xl text-lg font-medium text-celeste-100 sm:text-xl"
        >
          Parrilla, milanesas con nombre de ídolo y vino de la casa en la sede de
          Racing en Villa del Parque. La mística, ahora también se come.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <a
            href={LINKS.reservas}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-celeste-500 px-8 py-4 text-base font-extrabold text-navy-950 transition-[background-color,transform] duration-200 hover:bg-celeste-300 hover:scale-[1.03] active:scale-[0.98]"
          >
            Reservá tu mesa
          </a>
          <a
            href="#carta"
            className="rounded-full border-2 border-celeste-100/50 px-8 py-4 text-base font-bold text-blanco transition-colors duration-200 hover:border-celeste-300 hover:text-celeste-300"
          >
            Ver la carta
          </a>
        </motion.div>
      </motion.div>

      {/* Cue de scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="relative mx-auto mb-6 flex flex-col items-center gap-2"
        aria-hidden
      >
        <span className="text-xs font-semibold tracking-wide text-celeste-300">
          Bajá, que hay historia
        </span>
        <motion.span
          animate={reduced ? undefined : { y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="block h-8 w-0.5 rounded-full bg-celeste-500"
        />
      </motion.div>
    </section>
  );
}
