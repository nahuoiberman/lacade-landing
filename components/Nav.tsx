"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { LINKS } from "@/data/menu";

const SECCIONES = [
  { href: "#historia", label: "La historia" },
  { href: "#idolos", label: "Los ídolos" },
  { href: "#carta", label: "La carta" },
  { href: "#visitanos", label: "Visitanos" },
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 40));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        solid || open
          ? "bg-navy-950/85 backdrop-blur-md border-b border-navy-700/60"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#" className="display text-2xl text-blanco" aria-label="Lacadé, inicio">
          LACADÉ<span className="text-celeste-500">.</span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {SECCIONES.map((s) => (
            <li key={s.href}>
              <a
                href={s.href}
                className="text-sm font-semibold text-celeste-100 transition-colors hover:text-celeste-300"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={LINKS.reservas}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-celeste-500 px-5 py-2.5 text-sm font-extrabold text-navy-950 transition-[background-color,transform] duration-200 hover:bg-celeste-300 hover:scale-[1.03] active:scale-[0.98]"
          >
            Reservá tu mesa
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          >
            <span
              className={`h-0.5 w-6 bg-blanco transition-transform duration-200 ${open ? "translate-y-1 rotate-45" : ""}`}
            />
            <span
              className={`h-0.5 w-6 bg-blanco transition-transform duration-200 ${open ? "-translate-y-1 -rotate-45" : ""}`}
            />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-navy-700/60 bg-navy-950/95 backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-5">
              {SECCIONES.map((s, i) => (
                <motion.li
                  key={s.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.3 }}
                >
                  <a
                    href={s.href}
                    onClick={() => setOpen(false)}
                    className="display block py-2.5 text-3xl text-blanco transition-colors hover:text-celeste-300"
                  >
                    {s.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
