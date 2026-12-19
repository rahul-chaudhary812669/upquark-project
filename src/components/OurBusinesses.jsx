

const businesses = [
  {
    number: "01",
    icon: "🏭",
    title: "Electrical Manufacturing",
    description:
      "Manufacturing electrical products designed to support modern infrastructure, industrial applications and everyday requirements.",
    services: [
      "Electrical Cables",
      "Electrical Products",
      "Utensils & Utility Products",
    ],
    image: "/images/businesses/manufacturing.png",
  },
  {
    number: "02",
    icon: "☀️",
    title: "Solar & Renewable Energy",
    description:
      "Supporting the renewable energy sector with solar balance-of-system products and energy-efficient electrical solutions.",
    services: [
      "Solar DC Cables",
      "ACDB & DCDB",
      "MC4 Connectors",
      "Earthing & Mounting Accessories",
    ],
    image: "/images/businesses/solar-panel.png",
  },
  {
    number: "03",
    icon: "🛍️",
    title: "Consumer Products",
    description:
      "Developing and offering products that serve everyday consumer needs across food, personal care and household categories.",
    services: [
      "Food Products",
      "Personal Care",
      "Household Products",
      "Nutrition-Rich Products",
    ],
    image: "/images/businesses/consumer-products.png",
  },
  {
    number: "04",
    icon: "⚙️",
    title: "Industrial Solutions",
    description:
      "Supporting industrial requirements through practical product solutions and business-focused capabilities.",
    services: [
      "Industrial Products",
      "Electrical Solutions",
      "Product Supply",
    ],
    image: "/images/businesses/industrial.png",
  },
  {
    number: "05",
    icon: "💻",
    title: "Technology & Digital Platforms",
    description:
      "Exploring technology-driven opportunities through digital platforms and emerging technologies.",
    services: [
      "Technology Platforms",
      "E-commerce",
      "Fintech",
      "AI-Based Solutions",
    ],
    image: "/images/businesses/technology.png",
  },
  {
    number: "06",
    icon: "🚚",
    title: "Distribution & Business Network",
    description:
      "Building distribution capabilities and business networks to improve product availability and market reach.",
    services: [
      "Dealer Networks",
      "Distributor Networks",
      "Regional Offices",
      "Fulfilment Centres",
    ],
    image:"/images/businesses/distribution.png",
  },
];

function OurBusinesses() {
  return (
    <section
      id="businesses"
      className="bg-slate-50 px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-blue-600">
            What We Do
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Our Businesses &
            <span className="block text-blue-600">
              Solutions.
            </span>
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600">
            From manufacturing and renewable energy to consumer
            products and digital innovation, Upquark Group
            explores opportunities across diverse industries.
          </p>
        </div>

        {/* Business Cards */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {businesses.map((business) => (
            <div
              key={business.number}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-500 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl"
            >
              {/* Background Image */}
              <img
                src={business.image}
                alt=""
                 className="absolute inset-0 h-full w-full object-cover opacity-50 transition duration-500 group-hover:scale-110 group-hover:opacity-60" 
              />

              {/* White Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/70 via-white/65 to-white/55" />

              {/* Card Content */}
              <div className="relative z-10 flex flex-1 flex-col">

                {/* Card Header */}
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-3xl text-white shadow-md transition group-hover:scale-110">
                    {business.icon}
                  </div>

                  <span className="text-3xl font-bold text-slate-300">
                    {business.number}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-slate-900 transition group-hover:text-blue-700">
                  {business.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {business.description}
                </p>

                {/* Services */}
                <div className="mt-6 border-t border-slate-200/80 pt-5">
                  <p className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Our Capabilities
                  </p>

                  <ul className="space-y-3">
                    {business.services.map((service) => (
                      <li
                        key={service}
                        className="flex items-center gap-3 text-sm text-slate-700"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer */}
                <a
                  href="#contact"
                  className="mt-auto flex items-center gap-2 pt-7 text-sm font-bold text-blue-600 transition group-hover:gap-3"
                >
                  Business Enquiry <span>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 rounded-3xl bg-blue-700 px-7 py-10 text-center text-white sm:px-12">
          <h3 className="text-2xl font-bold sm:text-3xl">
            Looking for the Right Business Partner?
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-blue-100">
            Let's explore opportunities, build partnerships
            and create long-term business value together.
          </p>

          <a
            href="#contact"
            className="mt-7 inline-flex items-center gap-3 rounded-lg bg-white px-7 py-3.5 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
          >
            Connect With Us <span>→</span>
          </a>
        </div>

      </div>
    </section>
  );
}

export default OurBusinesses;
