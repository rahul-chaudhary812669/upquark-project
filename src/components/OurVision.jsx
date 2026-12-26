

const OurVision = () => {
  return (
    <section
      id="vision"
      className="relative isolate overflow-hidden bg-[#071525]  py-28 text-center text-white pt-16 pb-20 lg:pt-20 lg:pb-24 "
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/[0.08] blur-[130px]" />

      <div className="mx-auto max-w-5xl">

        {/* Section Label */}
        <div className="mb-10 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-cyan-400" />

          <span className="text-[11px] font-bold uppercase tracking-[0.45em] text-cyan-400 sm:text-xs">
            Our Vision
          </span>

          <span className="h-px w-12 bg-gradient-to-l from-transparent to-cyan-400" />
        </div>

        {/* Main Heading */}
        <h2 className="text-4xl font-extrabold leading-[1.15] tracking-[-0.045em] sm:text-5xl md:text-7xl lg:text-[76px]">
          Great Businesses
          <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-blue-400 to-cyan-300 bg-clip-text pb-2 text-transparent">
            Build the Future.
          </span>
        </h2>

        {/* Vision Description */}
        <p className="mx-auto mt-9 max-w-3xl text-[15px] font-normal leading-8 tracking-wide text-slate-300 sm:text-lg sm:leading-9">
          We envision a future driven by innovation, powered by diverse
          industries and built on meaningful opportunities.
          Together, we aspire to create lasting value and shape
          a better tomorrow.
        </p>

        {/* Decorative Divider */}
        <div className="mx-auto mt-12 flex items-center justify-center gap-2">
          <span className="h-1 w-1 rounded-full bg-cyan-400/50" />
          <span className="h-px w-20 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
          <span className="h-px w-20 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
          <span className="h-1 w-1 rounded-full bg-cyan-400/50" />
        </div>

        {/* Bottom Tagline */}
        <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-300/90 sm:text-xs sm:tracking-[0.4em]">
          One Vision. Multiple Industries. Endless Possibilities.
        </p>

      </div>
    </section>
  );
};

export default OurVision;
