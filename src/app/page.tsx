import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import Industries from "@/components/Industries";
import Process from "@/components/Process";

export default function Home() {
  return (
    <div className="relative overflow-hidden min-h-screen bg-slate-950">
      {/* Background Gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-10 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-400/20 blur-[120px]" />
        <div className="absolute left-10 bottom-0 h-72 w-72 rounded-full bg-emerald-400/10 blur-[140px]" />
        <div className="absolute right-10 top-1/3 h-80 w-80 rounded-full bg-blue-500/10 blur-[160px]" />
        {/* New Red and Blue Accents */}
        <div className="absolute left-1/4 top-1/4 h-56 w-56 rounded-full bg-red-500/10 blur-[130px]" />
        <div className="absolute right-1/4 bottom-1/4 h-64 w-64 rounded-full bg-blue-600/15 blur-[150px]" />
      </div>

      <Navbar />

      <main className="relative mx-auto flex max-w-6xl flex-col gap-20 px-6 pb-16 pt-10 sm:px-10 lg:px-14 lg:pb-20">
        <Hero />
        <About />
        <Services />
        
        <section className="grid gap-8 lg:grid-cols-[1.2fr,0.8fr]">
          <Industries />
          <Process />
        </section>

        <Testimonials />
        <Footer />
      </main>
    </div>
  );
}
