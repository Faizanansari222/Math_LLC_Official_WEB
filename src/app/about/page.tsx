import About from "@/components/About";
import Testimonials from "@/components/Testimonials";

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-20">
      <section className="pt-10">
        <h1 className="mb-6 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
          Who We Are
        </h1>
        <p className="max-w-3xl text-lg text-slate-300">
          At MATH LLC, we believe that financial clarity is the foundation of business growth. 
          We are not just accountants; we are strategic partners dedicated to ensuring your 
          books are audit-proof, your filings are timely, and your financial future is secure.
        </p>
      </section>

      <About />

      {/* Mission & Values Section */}
      <section className="grid gap-10 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-8 backdrop-blur">
          <h2 className="mb-4 text-2xl font-semibold text-white">Our Mission</h2>
          <p className="text-slate-300">
            To empower businesses with precise, reliable, and forward-thinking financial solutions 
            that eliminate administrative burdens and unlock true growth potential.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-8 backdrop-blur">
          <h2 className="mb-4 text-2xl font-semibold text-white">Our Values</h2>
          <ul className="space-y-3 text-slate-300">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              Accuracy & Integrity
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              Proactive Communication
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              Technology-Driven Efficiency
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              Client-Centric Growth
            </li>
          </ul>
        </div>
      </section>

      <section>
        <h2 className="mb-10 text-3xl font-semibold text-white">Why Choose MATH LLC?</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Expertise",
              desc: "Years of experience in US tax laws, compliance, and financial management across various industries.",
            },
            {
              title: "Technology",
              desc: "We leverage modern accounting tech stacks to ensure real-time visibility and efficiency.",
            },
            {
              title: "Partnership",
              desc: "We act as your internal finance team, available when you need us, invested in your success.",
            },
          ].map((item) => (
            <div key={item.title} className="group p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition">
              <h3 className="text-xl font-medium text-cyan-200 mb-2">{item.title}</h3>
              <p className="text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Testimonials />
    </div>
  );
}
