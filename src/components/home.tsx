import Navbar from "./Navbar";
import Cover from "./Cover";
import Hero from "./Hero";
import About from "./About";
import Services from "./Services";
import Solutions from "./Solutions";
import Contact from "./Contact";
import Footer from "./Footer";

function Home() {
  return (
    <div className="w-full min-h-screen bg-white">
      <Navbar />
      <Cover />
      <Hero />
      <About />
      <Services />
      <Solutions />
      <Contact />
      <Footer />
    </div>
  );
}

export default Home;