
import { Link } from "react-router-dom";

const websiteUrl = "https://entoricenergy.com";
// Replace this if the official website uses a different URL.


function EntoricEnergy() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f9fc] pt-6">

      {/* HERO SECTION */}
      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10">

        <div className="mb-12 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-green-600 hover:text-green-700"
          >
            ← Back to Upquark
          </Link>

          <span className="hidden text-xs font-semibold uppercase tracking-[3px] text-slate-400 sm:block">
            Upquark Group / Our Businesses
          </span>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">

          {/* LEFT IMAGE */}
          <div className="relative">
            <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-green-100 blur-3xl" />

            <div className="relative overflow-hidden rounded-[28px] bg-slate-200 shadow-2xl">
              <img
                src="/images/businesses/entoric-energy.webp"
                alt="Entoric Energy solar energy solutions"
                className="h-[380px] w-full object-cover sm:h-[480px] lg:h-[550px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 p-7 text-white sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[4px] text-green-300">
                  Solar & Renewable Energy
                </p>

                <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                  Powering a
                  <br />
                  Sustainable Future.
                </h2>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-5 -z-10 h-36 w-36 rounded-3xl bg-green-600/10" />
          </div>

          {/* RIGHT CONTENT */}
          <div className="lg:pl-5">

            <div className="mb-6 inline-flex items-center gap-3">
              <span className="h-[2px] w-10 bg-green-600" />

              <span className="text-xs font-bold uppercase tracking-[4px] text-green-700">
                A Part of Upquark Group
              </span>
            </div>

            <h1 className="text-5xl font-extrabold leading-[1.12] tracking-tight text-[#101d35] sm:text-6xl">
              Entoric
              <span className="block text-green-600">
                Energy.
              </span>
            </h1>

            <div className="mt-6 h-1 w-16 rounded-full bg-green-600" />

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              Entoric Energy specializes in manufacturing reliable solar installation
            products and electrical accessories that support efficient and safe solar
           power system installations. Our product range includes Solar DC Cables,
           ACDB/DCDB, MC4 Connectors, Earthing Solutions, and Mounting Accessories,
          designed to meet the needs of solar dealers, distributors, and installation
            professionals.
            </p>

            {/* BUTTONS */}
            <div className="mt-9 flex flex-wrap gap-4">

              <a
                href={websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-green-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-green-600/20 transition hover:-translate-y-1 hover:bg-green-700"
              >
                Visit Official Website ↗
              </a>

              <a
                href="#products"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-8 py-4 text-sm font-bold text-slate-700 transition hover:border-green-600 hover:text-green-700"
              >
                Explore Products ↓
              </a>

            </div>

          </div>
        </div>
      </section>



      {/* FINAL CTA */}
      <section className="px-6 pb-20 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-[#071827] px-8 py-16 text-center text-white sm:px-16">

          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-green-600/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="relative z-10">

            <p className="text-xs font-bold uppercase tracking-[4px] text-green-400">
              Entoric Energy
            </p>

            <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">
              Building Connections.
              <span className="block text-green-400">
                Powering Possibilities.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-300">
              Discover Entoric Energy's solar product portfolio
              and renewable energy solutions.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">

              <a
                href={websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-green-600 px-9 py-4 text-sm font-bold text-white transition hover:bg-green-500"
              >
                Visit Entoric Website ↗
              </a>

              <Link
                to="/"
                className="rounded-full border border-white/30 px-9 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Back to Upquark
              </Link>

            </div>
          </div>

        </div>
      </section>

    </main>
  );
}

export default EntoricEnergy;
