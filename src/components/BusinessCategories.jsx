

const categories = [
  {
    icon: "🏭",
    title: "Manufacturing",
    description: "Industrial excellence and production."
  },
  {
    icon: "⚡",
    title: "Energy",
    description: "Powering a sustainable future."
  },
  {
    icon: "🛍️",
    title: "Consumer Products",
    description: "Products designed for everyday life."
  },
  {
    icon: "🧱",
    title: "Materials",
    description: "Quality materials and solutions."
  },
  {
    icon: "💡",
    title: "Innovation",
    description: "Technology and new possibilities."
  },
  {
    icon: "📈",
    title: "Business Development",
    description: "Building opportunities for growth."
  }
];

function BusinessCategories() {
  return (
    <section
      className="border-y border-sky-100 bg-white/90"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-8 sm:grid-cols-3 lg:grid-cols-6 lg:px-10">

        {categories.map((category) => (
          <a
            href = {"#"+category.title}
            key={category.title}
            className="group flex cursor-pointer flex-col items-center text-center transition duration-300 hover:-translate-y-1"
          >
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-2xl transition group-hover:bg-blue-100">
              {category.icon}
            </div>

            <h3 className="text-sm font-bold text-slate-800">
              {category.title}
            </h3>

            <p className="mt-2 text-xs leading-5 text-slate-500">
              {category.description}
            </p>
          </a>
        ))}

      </div>
    </section>
  );
}

export default BusinessCategories;
