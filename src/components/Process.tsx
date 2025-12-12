const processSteps = [
  { title: "Discover", text: "We map your goals, systems, and compliance requirements." },
  { title: "Design", text: "A tailored playbook for accounting, payroll, and tax workflows." },
  { title: "Deploy", text: "We implement tools, controls, and reporting cadences." },
  { title: "Optimize", text: "Continuous improvements as your business grows." },
];

const Process = () => {
  return (
    <div className="space-y-4 rounded-3xl border border-white/10 bg-slate-900/50 p-8 backdrop-blur">
      <p className="text-xs uppercase tracking-[0.25em] text-cyan-200/80">Process</p>
      <h3 className="text-2xl font-semibold text-white">Transparent delivery.</h3>
      <div className="space-y-4">
        {processSteps.map((step, index) => (
          <div key={step.title} className="flex gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-white">
              {index + 1}
            </div>
            <div>
              <p className="text-base font-semibold text-white">{step.title}</p>
              <p className="text-sm text-slate-300">{step.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Process;
