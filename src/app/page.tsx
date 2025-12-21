import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import Industries from "@/components/Industries";
import Process from "@/components/Process";
import LogoCarousel from "@/components/LogoCarousel";

export default function Home() {
  return (
    <div className="flex flex-col gap-20">
      <Hero />
      <About />
      <Services />
      
      <section className="grid gap-8 lg:grid-cols-[1.2fr,0.8fr]">
        <Industries />
        <Process />
      </section>

<LogoCarousel/>
      <Testimonials />
      <Footer />
    </div>
  );
}
