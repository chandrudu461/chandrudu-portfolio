import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import SelectedSystems from "@/components/SelectedSystems";
import HowIWork from "@/components/HowIWork";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import DSAStats from "@/components/DSAStats";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Index() {
  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Experience />
        <SelectedSystems />
        <HowIWork />
        <Skills />
        <Projects />
        <Achievements />
        <DSAStats />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
