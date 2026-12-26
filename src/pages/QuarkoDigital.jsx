
import { Link } from "react-router-dom";

function QuarkoDigital() {
  const topics = [
    {
      number: "01",
      title: "Technology Updates",
      description:
        "Stay informed with the latest technology developments, digital innovations, emerging trends and industry advancements.",
      icon: "💻",
    },
    {
      number: "02",
      title: "Business & Industry News",
      description:
        "Explore business developments, company updates, market trends and important stories shaping different industries.",
      icon: "📊",
    },
    {
      number: "03",
      title: "Digital Media",
      description:
        "Discover informative digital content, online publications and stories shared across our website and social media platforms.",
      icon: "🌐",
    },
    {
      number: "04",
      title: "Digital Marketing",
      description:
        "Support online brand visibility through digital content, social media presence and modern digital communication.",
      icon: "🚀",
    },
  ];

  const platforms = [
    { icon: "🌐", title: "Website", text: "Digital publishing" },
    { icon: "📱", title: "Social Media", text: "Online communities" },
    { icon: "📰", title: "News & Updates", text: "Industry stories" },
    { icon: "✨", title: "Digital Content", text: "Ideas & insights" },
  ];

  return (
    <main className="overflow-hidden bg-[#080d1b] text-white">

      {/* Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-6 lg:px-10">
        <Link
          to="/"
          className="shrink-0 text-sm font-medium text-slate-400 transition hover:text-cyan-400"
        >
          ← Back to Home
        </Link>

        <p className="text-right text-xs text-slate-500 sm:text-sm">
          Upquark Group <span className="mx-2">/</span> Our Businesses
        </p>
      </div>

      {/* Hero Section */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-24 pt-8 lg:grid-cols-2 lg:gap-14 lg:px-10 lg:pb-32">

        {/* Hero Content */}
        <div className="order-2 min-w-0 lg:order-1">

          <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            A Part of Upquark Group
          </span>

          {/* Large Heading */}
          <h1 className="mb-6 whitespace-nowrap text-[clamp(2.7rem,5.5vw,5.2rem)] font-extrabold leading-[1.08] tracking-tight">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Quarko Digital
            </span>
          </h1>

          <div className="mb-8 h-1 w-24 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" />

          <p className="mb-6 text-base leading-8 text-slate-300 md:text-lg">
            Quarko Digital is a digital media and marketing platform
            bringing technology, business and industry stories closer
            to audiences. Through its website and social media
            platforms, it shares informative updates, industry news
            and insights from the evolving digital world.
          </p>

          

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#digital-focus"
              className="rounded-xl bg-cyan-500 px-7 py-4 font-semibold text-[#07111f] transition hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20"
            >
              Explore What We Do →
            </a>

        
          </div>

          {/* Tags */}
          <div className="mt-9 flex flex-wrap gap-2">
            {["Technology", "Business News", "Digital Media", "Marketing"].map(
              (tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-400"
                >
                  {tag}
                </span>
              )
            )}
          </div>
        </div>

        {/* Hero Visual */}
        <div className="group relative order-1 min-w-0 overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#102746] via-[#102039] to-[#080d1b] shadow-2xl lg:order-2">

          {/* Background Glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-500/20 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-blue-600/20 blur-[100px]" />

          <div className="relative flex flex-col p-5 sm:p-7 md:p-9">

            {/* Top Header */}
            <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm font-bold tracking-[0.2em] text-cyan-400">
                QUARKO DIGITAL
              </span>

              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-[10px] font-semibold tracking-wider text-cyan-300 sm:text-xs">
                DIGITAL MEDIA
              </span>
            </div>

            {/* Visual Cards */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">

              <div className="flex min-h-[150px] flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-white/10 sm:min-h-[165px] sm:p-5">
                <span className="text-3xl">💻</span>
                <div>
                  <h3 className="text-base font-bold sm:text-lg">Technology</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    Innovation & Trends
                  </p>
                </div>
              </div>

              <div className="flex min-h-[150px] flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-white/10 sm:min-h-[165px] sm:p-5">
                <span className="text-3xl">📈</span>
                <div>
                  <h3 className="text-base font-bold sm:text-lg">Business</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    Industry Insights
                  </p>
                </div>
              </div>

              <div className="flex min-h-[150px] flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-white/10 sm:min-h-[165px] sm:p-5">
                <span className="text-3xl">📰</span>
                <div>
                  <h3 className="text-base font-bold sm:text-lg">Media</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    News & Stories
                  </p>
                </div>
              </div>

              <div className="flex min-h-[150px] flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-white/10 sm:min-h-[165px] sm:p-5">
                <span className="text-3xl">📱</span>
                <div>
                  <h3 className="text-base font-bold sm:text-lg">Digital</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    Online Presence
                  </p>
                </div>
              </div>

            </div>

            {/* Bottom Highlight */}
            <div className="mt-5 rounded-2xl border border-cyan-400/20 bg-gradient-to-r from-cyan-400/10 to-blue-500/10 p-5 sm:p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-400 sm:text-xs">
                Our Perspective
              </p>

              <h2 className="mt-2 text-xl font-bold leading-snug text-white sm:text-2xl md:text-3xl">
                Stories That Inform.
                <span className="block text-cyan-400">
                  Digital That Connects.
                </span>
              </h2>
            </div>

          </div>
        </div>
      </section>

      {/* Digital Focus Section */}
      <section
        id="digital-focus"
        className="border-t border-white/10 bg-[#0c1425] px-6 py-24 lg:px-10 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-16 max-w-2xl">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-cyan-400">
              What We Cover
            </p>

            <h2 className="text-4xl font-bold leading-tight md:text-5xl">
              Bringing the Digital
              <span className="text-cyan-400"> World Closer.</span>
            </h2>

            <p className="mt-6 leading-8 text-slate-400">
              We focus on the stories, developments and digital
              experiences shaping technology, business and modern
              industries.
            </p>
          </div>

          {/* Equal Height Cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {topics.map((topic) => (
              <div
                key={topic.number}
                className="group flex min-h-[300px] flex-col rounded-2xl border border-white/10 bg-[#111d31] p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50 hover:bg-[#14243c]"
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-4xl">{topic.icon}</span>
                  <span className="text-sm font-semibold text-slate-600">
                    {topic.number}
                  </span>
                </div>

                <h3 className="mb-4 text-xl font-bold transition group-hover:text-cyan-400">
                  {topic.title}
                </h3>

                <p className="flex-1 text-sm leading-7 text-slate-400">
                  {topic.description}
                </p>

                <div className="mt-7 h-1 w-10 rounded-full bg-cyan-500 transition-all duration-300 group-hover:w-20" />
              </div>
            ))}
          </div>
        </div>
      </section>

      
      {/* Final CTA */}
      <section className="relative overflow-hidden border-t border-white/10 bg-gradient-to-br from-[#102746] to-[#080d1b] px-6 py-24 text-center lg:py-28">

        <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[100px]" />

        <div className="relative mx-auto max-w-3xl">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-cyan-400">
            A Digital World of Possibilities
          </p>

          <h2 className="text-4xl font-bold leading-tight md:text-5xl">
            Discover What's
            <span className="block text-cyan-400">
              Happening in the Digital World.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
            Explore technology updates, business developments and
            industry stories with Quarko Digital — where information
            meets the digital world.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <a
             href="https://QuarkoDigital"
              target="_blank"
                rel="noopener noreferrer"
              className="rounded-xl border border-white/20 px-8 py-4 font-semibold transition hover:border-cyan-400 hover:text-cyan-400"
            >
              Visit Website ↗
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}

export default QuarkoDigital;
