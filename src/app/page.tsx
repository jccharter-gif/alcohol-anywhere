import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import Services from "@/components/Services";
import EventTypes from "@/components/EventTypes";
import HowItWorks from "@/components/HowItWorks";
import About from "@/components/About";
import Trust from "@/components/Trust";
import Faq from "@/components/Faq";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <Services />
        <EventTypes />
        <HowItWorks />
        <About />
        <Trust />
        <Faq />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
