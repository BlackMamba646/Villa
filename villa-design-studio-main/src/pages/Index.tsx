import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Villas from "@/components/Villas";
import Features from "@/components/Features";
import Amenities from "@/components/Amenities";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Villas />
      <Features />
      <Amenities />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  );
};

export default Index;
