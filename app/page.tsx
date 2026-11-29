import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Work from "./components/Work";
import Services from "./components/Services";
import Process from "./components/Process";
import About from "./components/About";
import Certs from "./components/Certs";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Effects from "./components/Effects";

export default function Home() {
  return (
    <>
      <Effects />
      <Nav />
      <main id="main">
        <Hero />
        <Work />
        <Services />
        <Process />
        <About />
        <Certs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
