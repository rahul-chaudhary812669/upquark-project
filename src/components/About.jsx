
function About() {
  return (
    <section
      id="about"
      className="bg-white px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

        {/* LEFT CONTENT */}
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="h-0.5 w-9 bg-blue-600" />

            <p className="text-xs font-bold uppercase tracking-[3px] text-blue-600">
              About Us
            </p>
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Building a Better Future Through
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {" "}Diversified Businesses.
            </span>
          </h2>

          <p className="mt-6 text-base leading-7 text-slate-600">
            Upquark Group is a diversified business group focused on
            creating sustainable growth and long-term value across
            multiple industries.
          </p>

          <p className="mt-4 text-base leading-7 text-slate-600">
            Through innovation, strategic thinking and a commitment
            to quality, we aim to build meaningful business
            opportunities and contribute to a stronger future.
          </p>

          <a
            href="#businesses"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-1"
          >
            Explore Our Businesses
            <span>→</span>
          </a>
        </div>

        {/* RIGHT VISUAL */}
        <div className="relative">
          <div className="absolute -right-4 -top-4 h-full w-full rounded-3xl bg-gradient-to-br from-blue-200 to-purple-200" />

          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-100 via-blue-100 to-indigo-200 p-8 sm:p-12">

            <div className="flex min-h-[340px] flex-col justify-between">

              <div>
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-md">
                  <span className="text-3xl">🌐</span>
                </div>

                <h3 className="max-w-sm text-3xl font-extrabold leading-tight text-slate-900">
                  Diverse Businesses.
                  <br />
                  Shared Vision.
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-6 text-slate-600">
                  Connecting opportunities, ideas and industries
                  to create lasting value.
                </p>
              </div>

              <div className="mt-10 flex items-center justify-between border-t border-blue-300/60 pt-6">
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    UPQUARK GROUP
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Building possibilities
                  </p>
                </div>

                <span className="text-4xl text-blue-600">↗</span>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
