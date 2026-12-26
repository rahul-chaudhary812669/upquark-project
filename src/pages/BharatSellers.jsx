

import { Link } from "react-router-dom";

const websiteUrl = "https://bharatsellers.com";

const categories = [
  {
    number: "01",
    name: "Solar Mounting Solutions",
    description:
      "Explore solar mounting structures, mounting accessories and installation essentials designed to support reliable and efficient solar energy systems.",
    image: "/images/businesses/bharat-seller-1.webp",
  },
  {
    number: "02",
    name: "PVC Products",
    description:
      "Discover a range of PVC products and accessories designed for practical applications across residential, commercial and industrial requirements.",
    image: "/images/businesses/bharat-sellers-3.webp",
  },
  {
    number: "03",
    name: "Lighting & Electrical",
    description:
      "Find essential electrical products, including LED lights, fans, switches, wires and cables for modern homes and commercial spaces.",
    image: "/images/businesses/bharat-sellers-4.webp",
  },
  {
    number: "04",
    name: "Makhana & Food Products",
    description:
      "Explore quality makhana and food products, bringing traditional food choices and everyday snacking essentials to customers.",
    image: "/images/businesses/bharat-seller-2.webp",
  },
];

function BharatSellers() {
  return (
    <main className="bg-[#f7f9fc] text-slate-900">

      {/* Top Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Link
          to="/"
          className="rounded-xl bg-blue-700 px-5 py-2 font-semibold text-white shadow-lg shadow-blue-700/20 transition hover:-translate-y-1 hover:bg-blue-800"
        >
          ← Back to Home
        </Link>

        <p className="text-sm text-slate-500">
          Upquark Group <span className="mx-2">/</span> Our Businesses
        </p>
      </div>

      {/* Hero Section */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-8 lg:grid-cols-2 lg:px-10 lg:pb-28">

        {/* Hero Image */}
        <div className="group relative h-[420px] overflow-hidden rounded-[2rem] bg-blue-950 shadow-xl md:h-[520px]">
          <img
            src="/images/businesses/bharat-sellers.webp"
            alt="Bharat Sellers shopping and product categories"
            className="h-full w-full object-contain transition duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-950/20 to-transparent" />

          <div className="absolute bottom-10 left-8 right-8 text-white md:left-10">
            <span className="mb-4 inline-block rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] backdrop-blur-md">
              A Smarter Shopping Destination
            </span>

            <h2 className="text-4xl font-bold leading-tight md:text-5xl">
              Everything You Need,
              <span className="block text-blue-300">
                All in One Place.
              </span>
            </h2>
          </div>
        </div>

        {/* Hero Content */}
        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-blue-700">
            A Part of Upquark Group
          </p>

          <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-slate-950 md:text-6xl">
            Bharat
            <span className="text-blue-700"> Sellers</span>
          </h1>

          <div className="mb-8 h-1.5 w-20 rounded-full bg-blue-700" />

          

          

          <div className="mt-9 flex flex-wrap gap-3">
            <p className="mb-5 text-lg leading-8 text-slate-600">
          Bharat Sellers brings together a diverse portfolio of products
        across solar energy, electrical solutions, PVC products and food
         essentials. From solar mounting structures and accessories to
        lighting, fans, switches, wires and premium makhana foods, we
         offer products that serve a wide range of everyday and industrial
          needs.
        </p>

       <p className="mb-9 leading-8 text-slate-600">
       With a focus on product variety, quality and reliable solutions,
      Bharat Sellers connects customers and businesses with essential
       products across multiple categories, supporting homes, commercial
        spaces and renewable energy applications.
    </p>
    
    <div className="flex flex-wrap gap-4">
            <a
              href={websiteUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-blue-700 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-700/20 transition hover:-translate-y-1 hover:bg-blue-800"
            >
              Visit Official Website ↗
            </a>

          </div>
      
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section
        id="bharat-categories"
        className="bg-white px-6 py-20 lg:px-10 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 max-w-2xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-blue-700">
              Explore Bharat Sellers
            </p>

            <h2 className="text-4xl font-extrabold tracking-tight text-slate-950 md:text-5xl">
              Discover Our
              <span className="text-blue-700"> Categories.</span>
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Explore a wide selection of products across categories
              designed to serve different everyday needs.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <div
                key={category.number}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-[#f8faff] transition duration-500 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/10"
              >
                <div className="relative h-56 overflow-hidden bg-slate-100">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <span className="absolute left-4 top-4 rounded-lg bg-blue-700 px-3 py-2 text-sm font-bold text-white">
                    {category.number}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="mb-3 text-xl font-bold text-slate-900 transition group-hover:text-blue-700">
                    {category.name}
                  </h3>

                  <p className="text-sm leading-7 text-slate-600">
                    {category.description}
                  </p>

                  <a
                    href={websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-700 transition group-hover:gap-3"
                  >
                    Explore Products <span>↗</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Bharat Sellers */}
<section className="relative overflow-hidden bg-[#071a35] px-6 py-24 text-white lg:px-10 lg:py-28">

  {/* Background Effects */}
  <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
  <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

  <div className="relative z-10 mx-auto max-w-7xl">
    <div className="mx-auto max-w-4xl text-center">

      <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-blue-300">
        The Bharat Sellers Advantage
      </p>

      <h2 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
        Diverse Products.
        <span className="block bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">
          Reliable Solutions.
        </span>
      </h2>

      <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-slate-300 md:text-lg">
        From solar mounting solutions and PVC products to lighting,
        fans, switches, wires, cables and quality makhana foods,
        Bharat Sellers brings together a diverse range of products
        to meet the evolving needs of homes, businesses and industries.
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <a
          href={websiteUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-xl bg-white px-8 py-4 font-bold text-blue-900 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-blue-500/20"
        >
          Visit Bharat Sellers
          <span className="ml-2">↗</span>
        </a>
      </div>

    </div>
  </div>
</section>

      
    </main>
  );
}

export default BharatSellers;
