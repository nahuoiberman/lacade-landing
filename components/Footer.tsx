import { LINKS } from "@/data/menu";
import { IMG } from "@/lib/images";

export default function Footer() {
  return (
    <footer className="border-t border-navy-700/60 bg-navy-950">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <img
          src={IMG.logo}
          alt="Logo de Lacadé Bodegón"
          className="h-24 w-24 rounded-full border-2 border-celeste-500/40"
          loading="lazy"
        />
        <p className="display mt-6 text-[clamp(3rem,10vw,6rem)] leading-none text-celeste-500">
          LACADÉ
        </p>
        <p className="script mt-1 text-2xl text-celeste-300">
          el bodegón de la familia académica
        </p>

        <div className="mt-10 flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <ul className="space-y-2 text-sm text-celeste-100/85">
            <li>{LINKS.direccion}</li>
            <li>
              <a href={LINKS.telefonoHref} className="hover:text-celeste-300">
                {LINKS.telefono}
              </a>
            </li>
            <li>
              <a
                href={LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-celeste-300 hover:underline"
              >
                @bodegon.lacade
              </a>
            </li>
          </ul>
          <ul className="flex gap-6 text-sm font-semibold text-celeste-100">
            <li>
              <a
                href={LINKS.reservas}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-celeste-300"
              >
                Reservas
              </a>
            </li>
            <li>
              <a href={LINKS.cartaPdf} target="_blank" rel="noopener noreferrer" className="hover:text-celeste-300">
                Carta en PDF
              </a>
            </li>
            <li>
              <a href="#historia" className="hover:text-celeste-300">
                La historia
              </a>
            </li>
          </ul>
        </div>

        <p className="mt-12 text-xs text-celeste-100/50">
          © 2026 Lacadé — Bodegón de Racing Club, sede Villa del Parque. Fotos del
          local: @bodegon.lacade. Fotos del estadio:{" "}
          <a
            href="https://commons.wikimedia.org/wiki/File:Estadio_Presidente_Peron_Racing_Club.jpg"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-celeste-300"
          >
            Eddy Milfort (CC BY-SA 2.0)
          </a>{" "}
          y Sentencia Gráfica Estudio (CC0), vía Wikimedia Commons.
        </p>
      </div>
    </footer>
  );
}
