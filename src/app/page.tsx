import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import OtherProjects from "@/components/OtherProjects";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <Projects />
      <OtherProjects />
      <About />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}
