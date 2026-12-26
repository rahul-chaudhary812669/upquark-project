 
import { useEffect, useState } from "react";
import { FaArrowRight, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const slides = [
  {
    image: "/images/businesses/consumer-products.webp",
    title: "Building Better Businesses",
  },
  {
    image: "/images/businesses/solar-panel.webp",
    title: "Innovation for Tomorrow",
  },
  {
    image: "/images/businesses/manufacturing.webp",
    title: "Growing Together",
  },
  {
    image: "/images/businesses/distribution.webp",
    title: "Growing Together",
  },
  {
    image: "/images/businesses/technology.webp",
    title: "Growing Together",
  },
];

const companies = [
  "Bharat Sellers",
  "Entoric Energy",
  "Gluonce Lighting",
  "Makhava Foods",
  "Quarco Digital",
  "Cretono Industries",
  "Upquarko Technology"
];

export default function About() {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="about"
      className="flex min-h-screen items-center bg-slate-950 px-5 py-20 text-white lg:px-12"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">

        {/* LEFT SIDE - ABOUT CONTENT */}
        <div>
          <span className="mb-5 inline-block rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-400">
            ABOUT UPQUARK GROUP
          </span>

          <h1 className="text-4xl font-bold leading-tight sm:text-5xl xl:text-6xl">
            Building Businesses.
            <span className="mt-2 block text-blue-400">
              Creating Possibilities.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-slate-300">
            Upquark Group brings together a diverse family of businesses
            driven by ambition, innovation, and a commitment to growth.
            Through our group companies, we aim to create meaningful
            opportunities, deliver value, and build a stronger future.
          </p>

          <p className="mt-4 max-w-xl text-base leading-8 text-slate-400">
            Each company contributes to our larger vision of building
            sustainable businesses and creating long-term value across
            different industries.
          </p>

          {/* COMPANY NAMES */}
          <div className="mt-8">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate-400">
              Our Group Companies
            </h3>

            <div className="flex flex-wrap gap-3">
              {companies.map((company) => (
                <span
                  key={company}
                  className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-200 transition hover:border-blue-500 hover:text-blue-400"
                >
                  {company}
                </span>
              ))}
            </div>
          </div>

          <a
            href="#businesses"
            className="mt-9 inline-flex items-center gap-3 rounded-lg bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-500"
          >
            Explore Our Businesses
            <FaArrowRight />
          </a>
        </div>

        {/* RIGHT SIDE - IMAGE SLIDER */}
        <div className="relative mx-auto w-full max-w-xl">
          <div className="relative h-[350px] overflow-hidden rounded-3xl border border-white/10 shadow-2xl sm:h-[450px]">

            {slides.map((slide, index) => (
              <div
                key={slide.image}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  activeSlide === index
                    ? "z-10 opacity-100"
                    : "z-0 opacity-0"
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-transparent" />

                <div className="absolute bottom-10 left-8 right-8">
                  <p className="text-2xl font-bold sm:text-3xl">
                    {slide.title}
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    A vision of growth, quality and innovation.
                  </p>
                </div>
              </div>
            ))}

            {/* PREVIOUS BUTTON */}
            <button
              onClick={prevSlide}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur transition hover:bg-blue-600"
            >
              <FaChevronLeft />
            </button>

            {/* NEXT BUTTON */}
            <button
              onClick={nextSlide}
              aria-label="Next image"
              className="absolute right-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur transition hover:bg-blue-600"
            >
              <FaChevronRight />
            </button>
          </div>

          {/* SLIDER DOTS */}
          <div className="mt-6 flex justify-center gap-3">
            {slides.map((slide, index) => (
              <button
                key={slide.image}
                onClick={() => setActiveSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeSlide === index
                    ? "w-9 bg-blue-500"
                    : "w-2.5 bg-slate-600 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
