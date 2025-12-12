const About = () => {
  return (
    <section id="about" className="grid gap-8 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-slate-900/30 backdrop-blur lg:grid-cols-[1.2fr,0.8fr]">
      <div className="space-y-4">
        <p className="text-xs uppercase tracking-[0.25em] text-cyan-200/70">About</p>
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          Trusted finance partner for scaling teams.
        </h2>
        <p className="text-lg text-slate-200/90">
          MATH LLC blends bookkeeping accuracy, payroll reliability, and tax strategy into one
          unified back office. We design controls, own deadlines, and keep leaders informed with
          crisp, CFO-ready reporting.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            "US tax expertise with offshore compliance baked in",
            "Automation-first workflows that stay audit-ready",
            "Board-quality reporting for investors and leadership",
            "Dedicated channel for filings, payroll, and urgent notices",
          ].map((point) => (
            <div
              key={point}
              className="flex items-start gap-3 rounded-2xl border border-white/10 bg-slate-900/50 p-4 text-sm text-slate-100"
            >
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan-300" />
              <span>{point}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-slate-900/60 p-6 text-slate-200">
        <p className="text-xs uppercase tracking-[0.25em] text-emerald-200/70">At a glance</p>
        <div className="space-y-3 text-sm">
          <p>
            <span className="font-semibold text-white">Founded:</span> Over a decade of US tax &
            finance delivery
          </p>
          <p>
            <span className="font-semibold text-white">Coverage:</span> Bookkeeping, payroll, tax
            filings, and CFO advisory
          </p>
          <p>
            <span className="font-semibold text-white">Industries:</span> CPA firms, tech, restaurants,
            e-commerce, agencies, healthcare
          </p>
          <p>
            <span className="font-semibold text-white">Approach:</span> Playbooks, KPIs, and continuous
            optimization
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
