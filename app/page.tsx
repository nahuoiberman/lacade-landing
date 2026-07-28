import { existsSync } from "node:fs";
import { join } from "node:path";
import Carta from "@/components/Carta";
import Footer from "@/components/Footer";
import Galeria from "@/components/Galeria";
import Hero from "@/components/Hero";
import Historia from "@/components/Historia";
import Idolos from "@/components/Idolos";
import Marquee from "@/components/Marquee";
import Nav from "@/components/Nav";
import Visitanos from "@/components/Visitanos";

export default function Home() {
  // Si el local aporta video propio de la hinchada, se suelta en public/hero.mp4
  const hasVideo = existsSync(join(process.cwd(), "public", "hero.mp4"));

  return (
    <>
      <Nav />
      <main>
        <Hero hasVideo={hasVideo} />
        <Marquee />
        <Historia />
        <Idolos />
        <Carta />
        <Galeria />
        <Visitanos />
      </main>
      <Footer />
    </>
  );
}
