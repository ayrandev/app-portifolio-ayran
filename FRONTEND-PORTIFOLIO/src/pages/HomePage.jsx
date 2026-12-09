import Navbar from "../features/site/Navbar";
import Hero from "../features/site/Hero";
import Services from "../features/site/Services";
import Projects from "../features/site/Projects";
import AfipeHighlight from "../features/site/AfipeHighlight";
import About from "../features/site/About";
import Contact from "../features/site/Contact";
import Footer from "../features/site/Footer";
import TechBackground from "../components/ui/TechBackground";
import { useEffect } from "react";
import useScrollReveal from "../hooks/useScrollReveal";

export default function HomePage() {
  useScrollReveal();
  // chegando de outra página por "/#secao": rola até a seção depois de montar
  useEffect(() => {
    const alvo = window.location.hash && document.querySelector(window.location.hash);
    if (alvo) alvo.scrollIntoView();
  }, []);

  return (
    <div className="relative min-h-screen bg-canvas overflow-clip">
      <TechBackground />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Services />
          <Projects />
          <AfipeHighlight />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
