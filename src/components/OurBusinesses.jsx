import { Link } from "react-router-dom";

const businesses = [
  {
    number: "01",
    id: "GluonceLighting",
    icon: "💡",
    title: "Electrical & Consumer Electrical Products",
    description:
      "Gluonce Lighting focuses on electrical and consumer electrical products designed for modern homes, commercial spaces and everyday applications.",
    services: [
      "LED Lights & Lighting Products",
      "Fans",
      "Electrical Switches",
      "Wires & Cables",
    ],
    image: "/images/businesses/gluonce-lighting.png",
  },
  {
    number: "02",
    id: "EntoricEnergy",
    icon: "☀️",
    title: "Solar Installation Products",
    description:
      "Entoric Energy manufactures solar installation products and electrical accessories that support solar system installation, connectivity and protection.",
    services: [
      "Solar DC & Earthing Cables",
      "ACDB, DCDB, MCB & MCCB",
      "Solar Mounting Structures & Connectors",
      "Earthing Compounds & Accessories",
      "Solar Inverters & LFP Batteries",
    ],
    image: "/images/businesses/solar-panel.png",
  },
  {
    number: "03",
    id: "CretonoIndustries",
    icon: "🔧",
    title: "PVC Pipes & Piping Solutions",
    description:
      "Cretono Industries offers complete piping solutions for electrical protection, plumbing, drainage and water supply across residential, commercial and infrastructure applications.",
    services: [
      "uPVC Electrical Conduit Pipes & Accessories",
      "CPVC Pipes & Fittings",
      "uPVC SWR Pipes & Fittings",
      "uPVC Pressure Pipes & Fittings",
    ],
    image: "/images/businesses/cretono-hero.jpg",
  },
  {
    number: "04",
    id: "MakhavaFoods",
    icon: "🍃",
    title: "Food & Consumer Products",
    description:
      "Makhava Foods represents the group's food business, focused on serving consumer needs through food products.",
    services: [
      "Food Products",
      "Consumer Food Categories",
      "Food Business & Market Opportunities",
    ],
    image: "/images/businesses/makhava-foods.png",
  },
  {
    number: "05",
    id: "BharatSellers",
    icon: "📦",
    title: "Trading & Product Distribution",
    description:
      "Bharat Sellers represents the group's product-selling and distribution business, connecting products with customers and market opportunities.",
    services: [
      "Product Sales",
      "Product Distribution",
      "Market Reach",
      "Business Partnerships",
    ],
    image: "/images/businesses/bharat-sellers.png",
  },
  {
    number: "06",
    id: "UpquarkoTechnologies",
    icon: "💻",
    title: "Technology Solutions",
    description:
      "Upquarko Technology represents the group's technology-focused business, exploring technology-driven solutions and digital opportunities.",
    services: [
      "Technology Solutions",
      "Digital Innovation",
      "Technology-Based Opportunities",
    ],
    image: "/images/businesses/technology.png",
  },
  {
    number: "07",
    id: "QuarkoDigital",
    icon: "🌐",
    title: "Digital Solutions & Platforms",
    description:
      "Quarko Digital focuses on digital business opportunities, platforms and technology-enabled services.",
    services: [
      "Digital Platforms",
      "Online Business Solutions",
      "Digital Innovation",
    ],
    image: "/images/businesses/quarko-digital.png",
  },
];


// function OurBusinesses() {
//   return (
//     <section
//       id="businesses"
//       className="bg-slate-200 px-6 py-20 lg:px-10 lg:py-28"
//     >
//       <div className="mx-auto max-w-7xl">

//         {/* Section Heading */}
//         <div className="mx-auto mb-16 max-w-3xl text-center">
//           <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-blue-600">
//             What We Do
//           </p>

//           <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
//             Our Businesses &
//             <span className="block text-blue-600">
//               Solutions.
//             </span>
//           </h2>

//           <p className="mt-5 text-base leading-7 text-slate-600">
//             From manufacturing and renewable energy to consumer
//             products and digital innovation, Upquark Group
//             explores opportunities across diverse industries.
//           </p>
//         </div>

//         {/* Business Cards */}
//         <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
//           {businesses.map((business) => (
//             <div
//               id={business.id}
//               key={business.number}
//               className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-500 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl"
//             >
//               {/* Background Image */}
//               <img
//                 src={business.image}
//                 alt=""
//                 className="absolute inset-0 h-full w-full object-cover opacity-60 transition duration-500 group-hover:scale-110 group-hover:opacity-70"
//               />

//               {/* Darker White Overlay */}
//               <div className="absolute inset-0 bg-gradient-to-br from-white/55 via-white/45 to-white/35" />

//               {/* Card Content */}
//               <div className="relative z-10 flex flex-1 flex-col">

//                 {/* Card Header */}
//                 <div className="mb-6 flex items-center justify-between">
//                   <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-3xl text-white shadow-md transition group-hover:scale-110">
//                     {business.icon}
//                   </div>

//                   <span className="text-3xl font-bold text-slate-300">
//                     {business.number}
//                   </span>
//                 </div>

//                 {/* Title */}
//                 <h3 className="text-xl font-bold text-slate-900 transition group-hover:text-blue-700">
//                   {business.title}
//                 </h3>

//                 {/* Description */}
//                 <p className="mt-3 text-sm leading-7 text-slate-700">
//                   {business.description}
//                 </p>

//                 {/* Services */}
//                 <div className="mt-6 border-t border-slate-300/80 pt-5">
//                   <p className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-600">
//                     Our Capabilities
//                   </p>

//                   <ul className="space-y-3">
//                     {business.services.map((service) => (
//                       <li
//                         key={service}
//                         className="flex items-center gap-3 text-sm text-slate-800"
//                       >
//                         <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
//                         {service}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>

//                 {/* Card Footer */}
//                 <a
//                   href="#contact"
//                   className="mt-auto flex items-center gap-2 pt-7 text-sm font-bold text-blue-700 transition group-hover:gap-3"
//                 >
//                   Business Enquiry <span>→</span>
//                 </a>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Bottom CTA */}
//         <div className="mt-16 rounded-3xl bg-blue-700 px-7 py-10 text-center text-white sm:px-12">
//           <h3 className="text-2xl font-bold sm:text-3xl">
//             Looking for the Right Business Partner?
//           </h3>

//           <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-blue-100">
//             Let's explore opportunities, build partnerships
//             and create long-term business value together.
//           </p>

//           <a
//             href="#contact"
//             className="mt-7 inline-flex items-center gap-3 rounded-lg bg-white px-7 py-3.5 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
//           >
//             Connect With Us <span>→</span>
//           </a>
//         </div>

//       </div>
//     </section>
//   );
// }

// export default OurBusinesses;



function OurBusinesses() {
  return (
    <section
      id="businesses"
      className="bg-[#071525] px-6 py-20 text-white lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-cyan-400">
            What We Do
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Our Businesses &
            <span className="block text-cyan-400">Solutions.</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-300">
            From manufacturing and renewable energy to consumer
            products and digital innovation, Upquark Group
            explores opportunities across diverse industries.
          </p>
        </div>

        {/* Business Cards */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {businesses.map((business) => (
            <div
              id={business.id}
              key={business.number}
              className="group flex flex-col rounded-2xl border border-slate-700 bg-[#10243a] p-7 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:bg-[#142d47] hover:shadow-[0_15px_40px_rgba(34,211,238,0.15)]"
            >
              {/* Card Header */}
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/15 text-3xl transition-all duration-300 group-hover:scale-110 group-hover:bg-cyan-400 group-hover:shadow-lg">
                  {business.icon}
                </div>

                <span className="text-3xl font-bold text-slate-600 transition group-hover:text-cyan-400">
                  {business.number}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white transition-colors group-hover:text-cyan-300">
                {business.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-sm leading-7 text-slate-300">
                {business.description}
              </p>

              {/* Services */}
              <div className="mt-6 border-t border-slate-700 pt-5">
                <p className="mb-4 text-xs font-bold uppercase tracking-wider text-cyan-400">
                  Our Capabilities
                </p>

                <ul className="space-y-3">
                  {business.services.map((service) => (
                    <li
                      key={service}
                      className="flex items-center gap-3 text-sm text-slate-300 transition-colors group-hover:text-white"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      {service}
                    </li>
                  ))}
                </ul>
              </div>

            {/* Card Footer */}
<div className="mt-auto pt-7">
  <Link
    to={`/${business.id}`}
    className="inline-flex items-center justify-center gap-3 rounded-lg border border-cyan-400/60 bg-cyan-400/10 px-6 py-3 text-sm font-bold text-cyan-400 transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-400 hover:text-[#071525] hover:shadow-lg hover:shadow-cyan-400/20"
  >
    Know More <span>→</span>
  </Link>
</div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 rounded-3xl border border-cyan-400/20 bg-gradient-to-r from-[#102c49] to-[#123b5a] px-7 py-10 text-center shadow-xl sm:px-12">
          <h3 className="text-2xl font-bold text-white sm:text-3xl">
            Looking for the Right Business Partner?
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300">
            Let's explore opportunities, build partnerships
            and create long-term business value together.
          </p>

          <a
            href="#contact"
            className="mt-7 inline-flex items-center gap-3 rounded-lg bg-cyan-400 px-7 py-3.5 text-sm font-bold text-[#071525] transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-300 hover:shadow-lg hover:shadow-cyan-400/20"
          >
            Connect With Us <span>→</span>
          </a>
        </div>

      </div>
    </section>
  );
}

export default OurBusinesses;
