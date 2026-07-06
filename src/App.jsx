import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/services";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Testimonials from "./components/testimonials";
import Stats from "./components/stats";
import Contact from "./components/Contact";
import Footer from "./components/footer";
import profileImage from "../assest/img/picofme (3).webp";

function App() {
  return (
    <>
      <Hero imageSrc={profileImage} />
      <About />
      <Services />
      <Skills />
      <Projects />
      <Education />
      <Testimonials />
      <Stats />
      <Contact />
      <Footer />
    </>
  );
}

export default App;