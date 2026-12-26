
import { Link } from "react-router-dom";

const websiteUrl = "https://makhava.com";
const email = "business.makhava@gmail.com";
const phone = "+919205866157";


function Makhava() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#faf9f4] pt-6">

      {/* HERO SECTION */}
      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10">

        {/* TOP NAVIGATION */}
        <div className="mb-12 flex items-center justify-between">

          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#dce2d2] bg-[#526b45] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3e5535]"
          >
            <span>←</span> Back to Home
          </Link>

          <span className="hidden text-xs font-semibold uppercase tracking-[3px] text-[#929b87] sm:block">
            Upquark Group / Our Businesses
          </span>

        </div>

        {/* MAIN HERO */}
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">

          {/* IMAGE LEFT */}
          <div className="relative">

            <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-[#dce7cb] blur-3xl" />

            <div className="relative overflow-hidden rounded-[28px] bg-[#e8e9dd] shadow-2xl">

              <img
                src="/images/businesses/makhana-foods.png"
                alt="Makhava premium makhana manufacturing and products"
                className="h-[380px] w-full object-cover sm:h-[480px] lg:h-[550px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#182b1d]/75 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 p-7 text-white sm:p-10">

                <p className="text-xs font-semibold uppercase tracking-[4px] text-[#d5e5bd]">
                  Food Manufacturing & Solutions
                </p>

                <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
                  Your Brand.
                  <br />
                  Our Expertise.
                </h2>

              </div>
            </div>

            {/* IMAGE DECORATION */}
            <div className="absolute -bottom-5 -right-5 -z-10 h-36 w-36 rounded-3xl bg-[#879a69]/15" />

          </div>

          {/* CONTENT RIGHT */}
          <div className="lg:pl-5">

            <div className="mb-6 inline-flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#788d59]" />

              <span className="text-xs font-bold uppercase tracking-[4px] text-[#788d59]">
                A Part of Upquark Group
              </span>
            </div>

            <h1 className="font-serif text-5xl font-bold leading-[1.12] tracking-tight text-[#26372b] sm:text-6xl">

              Makhava

              <span className="mt-2 block text-[#819365]">
                Foods.
              </span>

            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-[#687467]">
              Your trusted partner in makhana manufacturing,
              customized branding and wholesale supply.
              Makhava brings together food production,
              product customization and business solutions
              to help brands and businesses grow.
            </p>

            <p className="mt-5 max-w-xl leading-8 text-[#7c8578]">
              From makhana-based products to private-label
              opportunities and bulk supply, we aim to
              create flexible solutions for businesses,
              distributors and retail partners.
            </p>

            {/* BUTTONS */}
            <div className="mt-9 flex flex-wrap gap-4">

              <a
                href="https://makhava.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-[#526b45] px-8 py-4 text-sm font-bold text-white shadow-lg shadow-[#526b45]/20 transition hover:-translate-y-1 hover:bg-[#3e5535]"
              >
                Visit Website
                <span>↗</span>
              </a>
              

            </div>

          </div>

        </div>
      </section>


      {/* FINAL CTA */}
      <section className="px-6 py-20 lg:px-10">

        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-[#263b2c] px-8 py-16 text-center text-white sm:px-16">

          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#9bad73]/20 blur-3xl" />

          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#8ba46a]/15 blur-3xl" />

          <div className="relative z-10">

            <p className="text-xs font-bold uppercase tracking-[4px] text-[#c3d5a7]">
              Partner With Makhava
            </p>

            <h2 className="mx-auto mt-5 max-w-3xl font-serif text-3xl font-bold leading-tight sm:text-5xl">
              Your Vision.
              <span className="block text-[#c3d5a7]">
                Our Manufacturing Partnership.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-white/70">
              Let's discuss your manufacturing,
              private-label, customized branding
              or wholesale requirements.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">

              <a
              href="https://makhava.com"
                target="_blank"
                rel="noopener noreferrer"
              className="rounded-full bg-[#c3d5a7] px-9 py-4 text-sm font-bold text-[#263b2c] transition hover:-translate-y-1 hover:bg-white"
              >
                Visit Website ↗
              </a>

              <a
                href={`https://wa.me/${phone.replace("+", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/30 px-9 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                WhatsApp Us
              </a>

            </div>

            <p className="mt-8 text-xs tracking-wider text-white/50">
              {email} &nbsp; | &nbsp; {phone}
            </p>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Makhava;
