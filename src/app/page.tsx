import { AltitudeRail } from "@/components/AltitudeRail";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Nav } from "@/components/Nav";
import { Snowfall } from "@/components/Snowfall";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Destinations } from "@/components/sections/Destinations";
import { Experiences } from "@/components/sections/Experiences";
import { Footer } from "@/components/sections/Footer";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { WhyAshiq } from "@/components/sections/WhyAshiq";

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="label sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:bg-alpine focus:px-5 focus:py-3 focus:text-[11px] focus:text-snow"
      >
        Skip to content
      </a>

      <Nav />
      <AltitudeRail />

      <main id="main">
        <Hero />
        <About />
        <Experiences />
        <Destinations />
        <Gallery />
        <WhyAshiq />
        <Contact />
      </main>

      <Footer />
      <FloatingWhatsApp />
      <Snowfall />
    </>
  );
}
