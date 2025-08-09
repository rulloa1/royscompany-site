// RoysCompany landing page – aggregates all UI sections

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Showreel from "@/components/Showreel";
import FeaturedWorks from "@/components/FeaturedWorks";
import Services from "@/components/Services";
import About from "@/components/About";
import Clients from "@/components/Clients";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Showreel />
        <FeaturedWorks />
        <Services />
        <About />
        <Clients />
        <Testimonials />
        <FAQ />
      </main>

      <Footer />
    </>
  );
}
