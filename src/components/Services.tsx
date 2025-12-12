const services = [
  {
    title: "Business Formation",
    desc: "Entity selection, registrations, and EIN issuance with compliance-first guidance.",
    items: ["Name selection & bylaws", "Articles of incorporation", "Federal & state registrations"],
  },
  {
    title: "Accounting & Bookkeeping",
    desc: "Clean, audit-ready financials with proactive reporting for confident decisions.",
    items: ["Bank + card reconciliations", "Income & expense tracking", "Monthly financial statements"],
  },
  {
    title: "Payroll Management",
    desc: "Hassle-free payroll, filings, and employee compliance from onboarding to quarter close.",
    items: ["Time tracking & approvals", "Payroll processing", "941/940 filings & W-2/W-3"],
  },
  {
    title: "Tax Strategy & Filing",
    desc: "Plan ahead, file accurately, and stay compliant with year-round guidance.",
    items: ["1040/1065/1120/1120S", "Quarterly estimates", "Notice resolution"],
  },
  {
    title: "All-in-One CFO",
    desc: "Executive-level finance support without adding headcount.",
    items: ["Budgeting & forecasting", "Cash flow modeling", "Board-ready reporting"],
  },
  {
    title: "Back Office Support",
    desc: "A one-window team that keeps operations lean and compliant.",
    items: ["Workflow automation", "AP/AR oversight", "Policy & controls"],
  },
];

const Services = () => {
  return (
    <section id="services" className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-cyan-200/70">Services</p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">Built for accuracy.</h2>
          <p className="text-slate-200/90">
            From formation to filings, we keep every process compliant and audit-ready.
          </p>
        </div>
        <a
          href="#contact"
          className="hidden rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-cyan-100 transition hover:border-cyan-200 hover:text-white sm:inline-flex"
        >
          Talk to us
        </a>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <div
            key={service.title}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 p-6 shadow-xl shadow-slate-900/30 backdrop-blur transition hover:-translate-y-1 hover:border-cyan-200/50"
          >
            <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-cyan-300/10 blur-3xl transition group-hover:bg-cyan-300/20" />
            <h3 className="text-xl font-semibold text-white">{service.title}</h3>
            <p className="mt-2 text-sm text-slate-300">{service.desc}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              {service.items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-cyan-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
