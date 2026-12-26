
import { Link } from "react-router-dom";

const websiteUrl = "https://your-gluonce-website.com";
// Replace this with Gluonce Lighting's actual website URL.

const products = [
  {
    number: "01",
    name: "Lighting",
    description: "Lighting solutions designed for modern homes and commercial spaces.",
    image: "/images/businesses/gluonce-lighting.webp",
  },
  {
    number: "02",
    name: "Fans",
    description: "Modern fan products that combine everyday comfort and functionality.",
    image: "/images/businesses/gluonce-fans.webp",
  },
  {
    number: "03",
    name: "Switches",
    description: "Electrical switches designed for contemporary spaces.",
    image: "/images/businesses/gluonce-switches.webp",
  },
   {
    number: "04",
    name: "Wires&Cables",
    description: "Reliable electrical wiring and cable solutions designed to support safe and efficient power distribution across residential and commercial spaces.",
    image: "/images/businesses/gluonce-wires-cables.webp",
  }
];

function GluonceLighting() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f9fc] pt-6">

      {/* HERO SECTION */}
      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10">

        {/* TOP NAVIGATION */}
        <div className="mb-12 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:border-blue-500 hover:text-blue-600"
          >
            <span>←</span> Back to Home
          </Link>

          <span className="hidden text-xs font-semibold uppercase tracking-[3px] text-slate-400 sm:block">
            Upquark Group / Our Businesses
          </span>
        </div>

        {/* MAIN HERO */}
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">

          {/* IMAGE LEFT */}
          <div className="relative">
            <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-blue-100 blur-3xl" />

            <div className="relative overflow-hidden rounded-[28px] bg-slate-200 shadow-2xl">
              <img
                src="/images/businesses/gluonce-lighting.webp"
                alt="Gluonce Lighting showroom displaying lights, fans and switches"
                className="h-[380px] w-full object-cover sm:h-[480px] lg:h-[550px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 p-7 text-white sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[4px] text-blue-200">
                  Consumer Electricals
                </p>
                <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                  Lighting Up
                  <br />
                  Modern Living.
                </h2>
              </div>
            </div>

            {/* IMAGE DECORATION */}
            <div className="absolute -bottom-5 -right-5 -z-10 h-36 w-36 rounded-3xl bg-blue-600/10" />
          </div>

          {/* CONTENT RIGHT */}
          <div className="lg:pl-5">

            <div className="mb-6 inline-flex items-center gap-3">
              <span className="h-[2px] w-10 bg-blue-600" />
              <span className="text-xs font-bold uppercase tracking-[4px] text-blue-600">
                A Part of Upquark Group
              </span>
            </div>

            <h1 className="text-5xl font-extrabold leading-[1.12] tracking-tight text-[#101d35] sm:text-6xl">
              Gluonce
              <span className="block text-blue-600">
                Lighting.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              Bringing together lighting, fans, electrical switches , wires&cables and more 
              for modern homes and businesses. Gluonce Lighting represents
              the consumer electrical products segment of the Upquark Group.
            </p>

            <p className="mt-5 max-w-xl leading-8 text-slate-500">
              With a focus on essential electrical product categories,
              the brand aims to serve the evolving needs of contemporary
              living and working spaces.
            </p>

            {/* BUTTONS */}
            <div className="mt-9 flex flex-wrap gap-4">

              <a
                href={websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-blue-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Visit Official Website
                <span>↗</span>
              </a>

              <a
                href="#products"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-8 py-4 text-sm font-bold text-slate-700 transition hover:border-blue-500 hover:text-blue-600"
              >
                Explore Products
                <span>↓</span>
              </a>

            </div>

            {/* BRAND TAGS */}
            <div className="mt-12 flex flex-wrap gap-3 border-t border-slate-200 pt-7">
              {["Lighting", "Fans", "Switches","wires&cables"].map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-blue-50 px-5 py-2 text-sm font-semibold text-blue-700"
                >
                  {item}
                </span>
              ))}
            </div>

          </div>
        </div>
      </section>

      
      

      {/* PRODUCTS SECTION */}
      <section
        id="products"
        className="mx-auto max-w-7xl px-6 py-24 lg:px-10"
      >

        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[4px] text-blue-600">
              Explore Our Range
            </p>

            <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-[#101d35] sm:text-5xl">
              Products That
              <span className="text-blue-600"> Power Living.</span>
            </h2>
          </div>

          <p className="max-w-md leading-7 text-slate-500">
            Explore the key product categories that define the
            Gluonce Lighting brand.
          </p>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-3">

          {products.map((product) => (
            <article
              key={product.number}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-xl"
            >

              <div className="relative h-64 overflow-hidden bg-slate-100">
                <img
                  src={product.image}
                  alt={`Gluonce ${product.name}`}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <span className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-blue-600 backdrop-blur">
                  {product.number}
                </span>
              </div>

              <div className="p-7">
                <h3 className="text-2xl font-bold text-[#101d35]">
                  {product.name}
                </h3>

                <p className="mt-3 min-h-14 leading-7 text-slate-500">
                  {product.description}
                </p>

                <div className="mt-6 h-[2px] w-12 bg-blue-600 transition-all duration-300 group-hover:w-full" />
              </div>

            </article>
          ))}

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 pb-20 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-[#071827] px-8 py-16 text-center text-white sm:px-16">

          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="relative z-10">
            <p className="text-xs font-bold uppercase tracking-[4px] text-sky-400">
              Discover Gluonce Lighting
            </p>

            <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">
              Explore the Brand.
              <span className="block text-blue-400">
                Experience the Products.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-300">
              Visit the official Gluonce Lighting website to
              discover more about its products and brand.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">

              <a
                href={websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-blue-600 px-9 py-4 text-sm font-bold text-white transition hover:bg-blue-500"
              >
                Visit Gluonce Website ↗
              </a>

              <Link
                to="/"
                className="rounded-full border border-white/30 px-9 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Back to Home
              </Link>

            </div>
          </div>

        </div>
      </section>

    </main>
  );
}

export default GluonceLighting;