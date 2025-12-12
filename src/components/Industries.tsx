const industries = [
  "CPA Firms",
  "Software & IT",
  "Restaurants",
  "E-commerce & Retail",
  "Digital Agencies",
  "Healthcare Clinics",
];

const Industries = () => {
  return (
    <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
      <p className="text-xs uppercase tracking-[0.25em] text-emerald-200/80">Industries</p>
      <h2 className="text-3xl font-semibold text-white">Specialized support, built in.</h2>
      <p className="text-slate-200/90">
        Each industry gets a tailored control stack—from revenue recognition to payroll and
        compliance nuances.
      </p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {industries.map((industry) => (
          <div
            key={industry}
            className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm font-semibold text-white/90"
          >
            {industry}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Industries;
