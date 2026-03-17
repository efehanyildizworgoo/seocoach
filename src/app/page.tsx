import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LogoBar from "@/components/LogoBar";
import WhatYouLearn from "@/components/WhatYouLearn";
import About from "@/components/About";
import Services from "@/components/Services";
import Bonuses from "@/components/Bonuses";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <LogoBar />
      <WhatYouLearn />
      <About />
      <Services />
      <Bonuses />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
