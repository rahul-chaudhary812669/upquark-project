

const businessCategories = [
  { icon: "🏭", name: "Manufacturing" },
  { icon: "⚡", name: "Energy" },
  { icon: "🛍️", name: "Consumer Products" },
  { icon: "🧱", name: "Materials" },
  { icon: "💡", name: "Innovation" },
  { icon: "📈", name: "Business Development" },
];

function Hero() {
  return (
    <section
    id="home"
   className="relative min-h-screen overflow-hidden bg-cover bg-center bg-no-repeat"
  style={{
    backgroundImage: "url('/images/hero-image.webp')",
  }}
>
      {/* Overlay for readable text */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/75 to-transparent" />

      {/* Hero content */}
      <div className="relative z-10 mx-auto flex min-h-[85vh] max-w-7xl items-center px-6 pt-28 pb-16 lg:px-10">

        <div className="max-w-2xl">

          <div className="mb-3 flex items-center gap-3">
            <span className="h-0.5 w-9 bg-blue-600" />
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
              Diverse Businesses. A Stronger Tomorrow.
            </p>
          </div>
           
           <h1
          className="max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl" >
            Building Businesses
            <br />
            Creating Value.
            <br />
            Across Industries for
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text font-serif italic text-transparent">
              the Global Future.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600">
            Upquark Group is a diversified business group, driving
            innovation, sustainable growth and long-term value
            across manufacturing, energy, consumer products and more.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#businesses"
              className="rounded-full bg-linear-to-r from-blue-600 to-purple-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-1"
            >
              Explore Our Businesses →
            </a>

            <a
              href="#contact"
              className="rounded-full border border-slate-400 bg-white/80 px-7 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-blue-600 hover:text-blue-600"
            >
              Partner With Us
            </a>
          </div>

        </div>
      </div>

      
    </section>
  );
}

export default Hero;
