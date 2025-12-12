import Link from 'next/link';

const Hero = () => {
  return (
    <div id="home" className="pt-28">
      <header className="flex flex-col gap-10 rounded-3xl border border-white/10 bg-white/5 p-10 shadow-2xl shadow-cyan-500/10 backdrop-blur">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/80">
              Financial & Tax Outsourcing
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              Streamline your business through a dedicated MATH LLC finance team.
            </h1>
            <p className="text-lg text-slate-200/90 sm:text-xl">
              We deliver bookkeeping, payroll, tax, and CFO-grade insights so you can scale with
              confidence—without building an in-house department.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-base font-semibold text-slate-900 shadow-lg shadow-cyan-400/40 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-cyan-400/50"
                href="#contact"
              >
                Book a consultation
              </Link>
              <Link
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-base font-semibold text-white/90 transition hover:border-cyan-200 hover:text-cyan-100"
                href="#services"
              >
                Explore services
              </Link>
            </div>
          </div>
          <div className="flex w-full max-w-sm flex-col gap-3 rounded-2xl border border-white/10 bg-slate-900/40 p-6 text-sm text-slate-200 backdrop-blur lg:w-80">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200/80">
              Why MATH LLC
            </div>
            <p className="text-lg font-semibold text-white">
              Offshore-compliant, US tax savvy, and built for fast-moving teams.
            </p>
            <div className="space-y-2 text-slate-300">
              <p>• 10+ years across bookkeeping, tax, payroll, and CFO support</p>
              <p>• Specialists in multi-entity & cross-border compliance</p>
              <p>• Executive-ready reporting for stakeholders and boards</p>
            </div>
            <div className="rounded-xl bg-white/5 p-4 text-slate-200">
              <p className="text-xs uppercase tracking-[0.2em] text-emerald-200/80">Contact</p>
              <p className="font-semibold text-white">+1 (213) 843 2800</p>
              <p>info@mathllcs.com</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { value: "10+ yrs", label: "Financial & US tax expertise" },
            { value: "24/7", label: "Responsive support" },
            { value: "One-window", label: "Bookkeeping • Payroll • Tax" },
            { value: "CFO-grade", label: "Reporting & forecasting" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center text-sm text-slate-200"
            >
              <p className="text-xl font-semibold text-white">{stat.value}</p>
              <p className="text-slate-300">{stat.label}</p>
            </div>
          ))}
        </div>
      </header>
    </div>
  );
};

export default Hero;
