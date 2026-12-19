
function OurVision() {
  return (
    <section
      id="vision"
      className="relative overflow-hidden bg-slate-950 px-6 py-20 text-white lg:px-10 lg:py-28"
    >
      {/* Background decoration */}
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

        {/* Left Content */}
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="h-0.5 w-8 bg-cyan-400" />
            <p className="text-xs font-bold uppercase tracking-[3px] text-cyan-400">
              Our Vision
            </p>
          </div>

          <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Shaping Tomorrow,
            <span className="block text-cyan-400">
              Today.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
            To build a forward-thinking group of businesses that
            creates meaningful opportunities, encourages innovation
            and contributes to a better, more sustainable future.
          </p>

          <a
            href="#businesses"
            className="mt-8 inline-flex items-center gap-3 rounded-lg bg-cyan-500 px-7 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-400"
          >
            Explore Our Businesses
            <span>→</span>
          </a>
        </div>

        {/* Right Content */}
        <div className="relative">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm sm:p-12">
            <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/10 text-3xl">
              🌍
            </div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-cyan-400">
              Our Purpose
            </p>

            <h3 className="mt-4 text-3xl font-bold leading-snug sm:text-4xl">
              Creating Value.
              <span className="block text-slate-400">
                Inspiring Progress.
              </span>
            </h3>

            <div className="mt-8 h-1 w-20 rounded-full bg-cyan-400" />
          </div>
        </div>

      </div>
    </section>
  );
}

export default OurVision;
