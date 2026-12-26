

import { Link } from "react-router-dom";

const websiteUrl = "https://www.cretono.com";

function CretonoIndustries() {
  return (
    <main className="bg-white text-gray-900">

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#f7f8fa] px-6 py-10 md:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

          <div>
            <Link
              to="/"
              className="mb-12 inline-flex items-center gap-2 rounded-full border border-gray-300 px-5 py-2 text-sm font-semibold transition hover:bg-gray-900 hover:text-white"
            >
              ← Go to Home
            </Link>

            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-red-600">
              Cretono Industries
            </p>

            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              Complete Piping Solutions
              <span className="block text-red-600">
                For Modern India.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
              Cretono Industries brings together dependable piping products
              for electrical protection, plumbing, drainage and water supply.
              Our product portfolio is designed to support residential,
              commercial, industrial, agricultural and infrastructure projects.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">

              <a
                href={websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-red-600 px-7 py-3 font-semibold text-white transition hover:bg-red-700"
              >
                Visit Official Website ↗
              </a>
            </div>
          </div>

          <div className="relative">
            <img
              src="/images/businesses/cretono.webp"
              alt="Cretono pipes and fittings"
              className="h-[350px] w-full rounded-3xl object-cover shadow-xl md:h-[500px]"
            />

            <div className="absolute -bottom-5 left-5 right-5 rounded-2xl bg-gray-950 p-5 text-white shadow-xl md:left-10 md:right-10">
              <p className="text-sm font-semibold tracking-wide">
                OUR PRODUCT SYSTEMS
              </p>
              <p className="mt-2 text-sm text-gray-300">
                uPVC Conduit • CPVC Plumbing • uPVC SWR • uPVC Pressure
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* Contact */}
      <section className="bg-[#171717] px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <p className="font-bold uppercase tracking-widest text-red-500">
                Connect With Cretono
              </p>

              <h2 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
                Build With Confidence.
                <span className="block text-red-500">
                  Connect With Cretono.
                </span>
              </h2>

              <p className="mt-6 max-w-lg leading-8 text-gray-400">
                A product partner for projects, trade and installation.
                Connect with us for product enquiries and business
                opportunities.
              </p>

              <a
                href="https://www.cretono.com"
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-block rounded-full bg-red-600 px-7 py-3 font-semibold transition hover:bg-red-700"
              >
                Visit Cretono Website ↗
              </a>
            </div>

            <div className="space-y-6">

              <div className="rounded-2xl bg-white/5 p-7">
                <p className="font-bold uppercase tracking-widest text-red-500">
                  Corporate Office
                </p>
                <p className="mt-4 leading-7 text-gray-300">
                  119 C, 1st Floor, Vipul Business Park,
                  Sector-48, Gurugram, Haryana - 122018
                </p>
              </div>

              <div className="rounded-2xl bg-white/5 p-7">
                <p className="font-bold uppercase tracking-widest text-red-500">
                  Manufacturing Unit
                </p>
                <p className="mt-4 leading-7 text-gray-300">
                  Godown No. MJ-10-A, J. R Complex, Gate No. 2,
                  Sewadham Road, Mandoli, New Delhi,
                  Delhi - 110093
                </p>
              </div>

              <div className="rounded-2xl bg-white/5 p-7">
                <p className="font-bold uppercase tracking-widest text-red-500">
                  Contact
                </p>

                <a
                  href="tel:+917827927033"
                  className="mt-4 block text-xl font-semibold text-white transition hover:text-red-400"
                >
                  +91-7827927033
                </a>

                <a
                  href={websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block text-gray-400 hover:text-white"
                >
                  www.cretono.com ↗
                </a>
              </div>

            </div>
          </div>

          <div className="mt-16 border-t border-white/10 pt-8 text-center text-sm text-gray-500">
            © {new Date().getFullYear()} Cretono Industries. All rights reserved.
          </div>

        </div>
      </section>

      {/* Back to Upquark */}
      <div className="bg-black px-6 py-5 text-center">
        <Link
          to="/"
          className="font-semibold text-white transition hover:text-red-400"
        >
          ← Back to Upquark Group
        </Link>
      </div>

    </main>
  );
}

export default CretonoIndustries;
