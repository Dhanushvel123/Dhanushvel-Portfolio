import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import About from "../components/About.jsx";
import Skills from "../components/Skills.jsx";
import Experience from "../components/Experience.jsx";
import Projects from "../components/Projects.jsx";
import Education from "../components/Education.jsx";
import Contact from "../components/Contact.jsx";
import Footer from "../components/Footer.jsx";
import { SiteProvider } from "../context/SiteContext.jsx";

export default function Home() {
  return (
    <SiteProvider>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </SiteProvider>
  );
}