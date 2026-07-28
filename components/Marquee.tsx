const CANTITOS = [
  "Muchachos, traigan vino",
  "Juega Lacadé",
  "¿Tu mesa? De Lacadé, por supuesto",
  "La primera fue nuestra",
];

function Tira() {
  return (
    <>
      {CANTITOS.map((c) => (
        <span key={c} className="mx-6 inline-flex items-center gap-6">
          <span className="display text-2xl text-navy-950 sm:text-3xl">{c}</span>
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden className="fill-navy-950">
            <path d="M10 0l2.6 6.5L20 7.6l-5.3 4.6L16.2 20 10 16.1 3.8 20l1.5-7.8L0 7.6l7.4-1.1z" />
          </svg>
        </span>
      ))}
    </>
  );
}

export default function Marquee() {
  return (
    <div className="relative z-10 -my-4 -rotate-1 border-y-4 border-navy-950 bg-celeste-500 py-4">
      <div className="flex w-max animate-marquee whitespace-nowrap motion-reduce:animate-none">
        <div className="flex shrink-0 items-center">
          <Tira />
        </div>
        <div className="flex shrink-0 items-center" aria-hidden>
          <Tira />
        </div>
      </div>
    </div>
  );
}
