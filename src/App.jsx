import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Projects from "./components/Projects.jsx";
import CareerJourney from "./components/CareerJourney.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-ink text-slate-100">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,rgba(52,211,238,0.16),transparent_32%),radial-gradient(circle_at_80%_5%,rgba(167,139,250,0.1),transparent_28%),linear-gradient(180deg,#05070d_0%,#08111d_48%,#05070d_100%)]" />
      <div className="fixed inset-0 -z-10 bg-[linear-gradient(rgba(141,162,184,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(141,162,184,0.045)_1px,transparent_1px)] bg-[size:44px_44px]" />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <CareerJourney />
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
