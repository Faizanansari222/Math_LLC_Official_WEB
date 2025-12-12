const Footer = () => {
  return (
    <footer
      id="contact"
      className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-cyan-500/20 via-emerald-400/15 to-blue-500/20 p-10 shadow-2xl shadow-cyan-500/20 backdrop-blur"
    >
      <div className="grid gap-8 lg:grid-cols-[1.2fr,0.8fr] lg:items-center">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.3em] text-white/80">Let’s talk</p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Ready for audit-proof books, timely filings, and CFO clarity?
          </h2>
          <p className="text-lg text-white/90">
            Tell us your goals—we will design a lean, compliant finance stack you can rely on.
          </p>
          <div className="flex flex-col gap-3 text-base text-white/90">
            <span className="font-semibold text-white">Phone</span>
            <a className="text-lg font-semibold" href="tel:+12138432800">
              +1 (213) 843 2800
            </a>
            <span className="font-semibold text-white">Email</span>
            <a className="text-lg font-semibold" href="mailto:info@mathllcs.com">
              info@mathllcs.com
            </a>
            <span className="font-semibold text-white">Offices</span>
            <p>1432 Sherman Street Apt Alameda, CA 94501</p>
            <p>5900 Balcones Dr Ste 15916 Austin, TX 78731</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row mt-6">
            <a
              href="https://wa.me/+923140074676"
              className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-emerald-500/40 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-500/50"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
        
        {/* Optional: Add a map or image here if needed, or keep it clean as per design */}
        <div className="hidden lg:block relative h-64 w-full rounded-2xl bg-white/5 border border-white/10 overflow-hidden">
             {/* Abstract shape or placeholder */}
             <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10" />
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/20">
                <svg className="h-24 w-24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
             </div>
        </div>
      </div>
      <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-slate-400">
        &copy; {new Date().getFullYear()} MATH LLC. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
