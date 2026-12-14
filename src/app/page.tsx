import { Faq } from "@/components/faq";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { Insurers } from "@/components/insurers";
import { Navbar } from "@/components/navbar";
import { Pillars } from "@/components/pillars";
import { ProductDemo } from "@/components/product-demo";
import { WaitlistSection } from "@/components/waitlist-section";

export default function Home() {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink focus:shadow"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido">
        <Hero />
        <Insurers />
        <Pillars />
        <HowItWorks />
        <Faq />
        <ProductDemo />
        <WaitlistSection />
      </main>
      <Footer />
    </>
  );
}
