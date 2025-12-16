export default function ContactPage() {
  return (
    <div className="flex flex-col gap-20">
      <section className="pt-10">
        <h1 className="mb-6 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
          Get in Touch
        </h1>
        <p className="max-w-2xl text-lg text-slate-300">
          Ready to take control of your finances? We are here to help. 
          Reach out to us for a consultation, a quote, or just to ask a question.
        </p>
      </section>

      <div className="grid gap-12 lg:grid-cols-2">
        {/* Contact Information */}
        <div className="space-y-8">
          <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-8 backdrop-blur">
            <h3 className="mb-6 text-2xl font-semibold text-white">Contact Info</h3>
            <div className="space-y-6">
              <div>
                <p className="text-sm text-slate-400 uppercase tracking-wider mb-1">Phone</p>
                <a href="tel:+12138432800" className="text-xl text-cyan-200 hover:text-white transition">
                  +1 (213) 843 2800
                </a>
              </div>
              <div>
                <p className="text-sm text-slate-400 uppercase tracking-wider mb-1">Email</p>
                <a href="mailto:info@mathllcs.com" className="text-xl text-cyan-200 hover:text-white transition">
                  info@mathllcs.com
                </a>
              </div>
              <div>
                <p className="text-sm text-slate-400 uppercase tracking-wider mb-1">WhatsApp</p>
                <a 
                  href="https://wa.me/+12138432800" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xl text-emerald-400 hover:text-white transition flex items-center gap-2"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-8 backdrop-blur">
            <h3 className="mb-6 text-2xl font-semibold text-white">Our Offices</h3>
            <div className="space-y-6">
              <div>
                <p className="text-lg font-medium text-white">California</p>
                <p className="text-slate-300">1432 Sherman Street Apt Alameda, CA 94501</p>
              </div>
              <div>
                <p className="text-lg font-medium text-white">Texas</p>
                <p className="text-slate-300">5900 Balcones Dr Ste 15916 Austin, TX 78731</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form Placeholder */}
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 p-8 lg:p-10">
          <h3 className="mb-6 text-2xl font-semibold text-white">Send us a Message</h3>
          <form className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="firstName" className="text-sm font-medium text-slate-300">First Name</label>
                <input 
                  type="text" 
                  id="firstName" 
                  className="w-full rounded-lg border border-white/10 bg-slate-950 px-4 py-3 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                  placeholder="John"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="lastName" className="text-sm font-medium text-slate-300">Last Name</label>
                <input 
                  type="text" 
                  id="lastName" 
                  className="w-full rounded-lg border border-white/10 bg-slate-950 px-4 py-3 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                  placeholder="Doe"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-slate-300">Email</label>
              <input 
                type="email" 
                id="email" 
                className="w-full rounded-lg border border-white/10 bg-slate-950 px-4 py-3 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                placeholder="john@example.com"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-slate-300">Message</label>
              <textarea 
                id="message" 
                rows={4}
                className="w-full rounded-lg border border-white/10 bg-slate-950 px-4 py-3 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                placeholder="Tell us about your business needs..."
              />
            </div>

            <button 
              type="button"
              className="mt-2 w-full rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-400 hover:shadow-cyan-500/30"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
