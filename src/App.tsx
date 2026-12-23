import { Audiences } from "@/components/site/audiences";
import { Booth } from "@/components/site/booth";
import { Colleges, Faq, Footer, Partners } from "@/components/site/closing";
import { Hero, Ticker } from "@/components/site/hero";
import { Nav } from "@/components/site/nav";
import { Numbers } from "@/components/site/numbers";
import { Programs } from "@/components/site/programs";

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-paper"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Ticker />
        <Audiences />
        <Numbers />
        <Programs />
        <Booth />
        <Colleges />
        <Partners />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
