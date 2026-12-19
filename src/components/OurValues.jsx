
const values = [
  {
    number: "01",
    icon: "🤝",
    title: "Integrity",
    description:
      "Building trust through honesty, transparency and responsible business practices.",
  },
  {
    number: "02",
    icon: "💡",
    title: "Innovation",
    description:
      "Embracing new ideas and technologies to create meaningful opportunities.",
  },
  {
    number: "03",
    icon: "⭐",
    title: "Excellence",
    description:
      "Maintaining high standards in everything we do and continuously improving.",
  },
  {
    number: "04",
    icon: "🌱",
    title: "Sustainability",
    description:
      "Focusing on responsible growth that creates long-term value for the future.",
  },
  {
    number: "05",
    icon: "👥",
    title: "Collaboration",
    description:
      "Growing together through strong partnerships, teamwork and shared goals.",
  },
  {
    number: "06",
    icon: "🎯",
    title: "Commitment",
    description:
      "Staying dedicated to our goals, our partners and the communities we serve.",
  },
];

function OurValues() {
  return (
    <section
      id="values"
      className="bg-white px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-blue-600">
            What Guides Us
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            The Values That
            <span className="block text-blue-600">
              Define Us.
            </span>
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600">
            Our values shape our decisions, strengthen our
            relationships and guide the way we grow.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <div
              key={value.number}
              className="group rounded-2xl border border-slate-200 bg-slate-50 p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:bg-white hover:shadow-xl"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl transition group-hover:bg-blue-600">
                  <span className="transition group-hover:scale-110">
                    {value.icon}
                  </span>
                </div>

                <span className="text-3xl font-bold text-slate-200">
                  {value.number}
                </span>
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                {value.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default OurValues;
