
import { Link } from "react-router-dom";

function UpquarkoTechnology() {
  return (
    <main className="bg-[#f5f8ff] text-slate-900">

      {/* Top Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Link
            to="/"
            className="rounded-xl bg-blue-700 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-700/20 transition hover:-translate-y-1 hover:bg-blue-800"
          >
            <span>←</span> Back to Home
          </Link>

        <p className="text-sm text-slate-500">
          Upquark Group <span className="mx-2">/</span> Our Businesses
        </p>
      </div>

      {/* Hero Section */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-8 lg:grid-cols-2 lg:px-10 lg:pb-28">

        {/* Hero Image */}
        <div className="group relative h-[420px] overflow-hidden rounded-[2rem] bg-[#071a35] shadow-2xl md:h-[520px]">
          <img
            src="/images/businesses/upquarko.webp"
            alt="Upquarko Technology business software solutions"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#061329]/95 via-[#061329]/30 to-transparent" />

          <div className="absolute bottom-10 left-8 right-8 text-white md:left-10">
            <span className="mb-4 inline-block rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200 backdrop-blur-md">
              Business Technology & Innovation
            </span>

            <h2 className="text-4xl font-bold leading-tight md:text-5xl">
              Smarter Software.
              <span className="block text-cyan-300">
                Better Business.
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
            Upquarko
            <span className="block text-blue-700">Technology</span>
          </h1>

          <div className="mb-8 h-1.5 w-20 rounded-full bg-gradient-to-r from-blue-700 to-cyan-400" />

          <p className="mb-5 text-lg leading-8 text-slate-600">
            Upquarko Technology delivers intelligent software
            solutions designed to simplify business operations,
            improve productivity and support digital transformation.
            From customer relationship management and business
            operations to finance, automation and custom applications,
            we help businesses work smarter through technology.
          </p>

          <p className="mb-9 leading-8 text-slate-600">
            Inspired by modern business software ecosystems such as
            Zoho, our approach focuses on bringing essential business
            processes together through connected, customizable and
            scalable digital solutions.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="https://upquarkoTechnology"
              target="_blank"
                rel="noopener noreferrer"
              className="rounded-xl bg-blue-700 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-700/20 transition hover:-translate-y-1 hover:bg-blue-800"
            >
              Visit Website ↗
            </a>

          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            {[
              "Business Software",
              "Digital Solutions",
              "Automation",
              "Custom Applications",
            ].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-800"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section
        id="technology-contact"
        className="bg-gradient-to-r from-blue-800 to-blue-600 px-6 py-20 text-center text-white lg:px-10"
      >
        <div className="mx-auto max-w-3xl">

          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-blue-200">
            Let's Build Something Better
          </p>

          <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">
            Ready to Transform
            <span className="block text-cyan-200">
              Your Business?
            </span>
          </h2>

          <p className="mt-6 leading-8 text-blue-100">
            Discover how the right software, connected systems
            and intelligent automation can help your business
            become more organized, productive and future-ready.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              to="/#contact"
              className="rounded-xl bg-white px-8 py-4 font-bold text-blue-800 transition hover:-translate-y-1 hover:bg-blue-50"
            >
              Visit Website ↗
            </Link>
          </div>

        </div>
      </section>

    </main>
  );
}

export default UpquarkoTechnology;
