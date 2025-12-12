const testimonials = [
  {
    name: "Asghar Ali Ansari",
    quote:
      "Their tailored strategies streamlined our financial processes and freed up time to innovate.",
  },
  {
    name: "Ambreen Shah",
    quote:
      "We focus on our core business knowing tax and financial needs are handled with precision.",
  },
  {
    name: "Sanesh Kumar",
    quote:
      "Proactive, professional, and comprehensive—accounting and tax management is now frictionless.",
  },
];

const Testimonials = () => {
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-cyan-200/70">Testimonials</p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Trusted partners in finance.
          </h2>
          <p className="text-slate-200/90">
            Clients count on us to own the details—so they can focus on growth.
          </p>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.name}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 text-slate-200 shadow-xl shadow-slate-900/30 backdrop-blur"
          >
            <p className="text-sm leading-relaxed text-slate-100">“{testimonial.quote}”</p>
            <p className="mt-4 text-sm font-semibold text-cyan-100">{testimonial.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
