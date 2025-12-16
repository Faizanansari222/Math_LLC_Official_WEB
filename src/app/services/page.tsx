import Services from "@/components/Services";
import Industries from "@/components/Industries";
import Process from "@/components/Process";

export default function ServicesPage() {
  return (
    <div className="flex flex-col gap-20">
      <section className="pt-10">
        <h1 className="mb-6 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
          Our Services
        </h1>
        <p className="max-w-3xl text-lg text-slate-300">
          Comprehensive financial solutions designed to scale with your business. 
          From day-to-day bookkeeping to high-level CFO strategy, we handle the numbers so you can focus on the vision.
        </p>
      </section>

      <Services />

      <section>
        <h2 className="mb-8 text-3xl font-semibold text-white">How We Work</h2>
        <div className="grid gap-8 lg:grid-cols-2">
           <Process />
           <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10">
                <h3 className="text-xl font-semibold text-cyan-300 mb-2">Tailored Onboarding</h3>
                <p className="text-slate-300">We start by understanding your specific business model, pain points, and goals to configure the perfect financial stack.</p>
              </div>
              <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10">
                <h3 className="text-xl font-semibold text-emerald-300 mb-2">Dedicated Support</h3>
                <p className="text-slate-300">You get a dedicated account manager who knows your books inside out, ensuring continuity and context in every interaction.</p>
              </div>
              <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10">
                <h3 className="text-xl font-semibold text-blue-300 mb-2">Proactive Advisory</h3>
                <p className="text-slate-300">We don't just record history; we help you plan the future with cash flow forecasting and tax saving strategies.</p>
              </div>
           </div>
        </div>
      </section>

      <Industries />
      
      <section className="py-10 text-center">
        <h2 className="text-2xl font-semibold text-white mb-6">Ready to streamline your finances?</h2>
        <a
          href="/contact"
          className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-8 py-3 text-lg font-semibold text-white shadow-lg shadow-cyan-500/30 transition hover:-translate-y-1 hover:shadow-cyan-500/40"
        >
          Get a Custom Quote
        </a>
      </section>
    </div>
  );
}
