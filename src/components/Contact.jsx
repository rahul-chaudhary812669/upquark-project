
function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-50 px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-14 text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-blue-600">
            Get In Touch
          </p>

          <h2 className="text-3xl font-extrabold text-slate-950 sm:text-4xl lg:text-5xl">
            Let's Build Something
            <span className="block text-blue-600">Together.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600">
            Have a business enquiry or partnership opportunity?
            We'd love to hear from you.
          </p>
        </div>

        <div className="grid overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-2">
          {/* Left Side */}
          <div className="bg-slate-950 p-8 text-white sm:p-12">
            <h3 className="text-2xl font-bold">
              Contact Information
            </h3>

            <p className="mt-4 leading-7 text-slate-300">
              Connect with our team to discuss opportunities,
              partnerships and business enquiries.
            </p>

            <div className="mt-10 space-y-8">
              <div className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/20 text-xl">
                  ✉️
                </span>
                <div>
                  <h4 className="font-semibold">Email</h4>
                  <p className="mt-1 text-sm text-slate-300">
                    Add official email address
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/20 text-xl">
                  📞
                </span>
                <div>
                  <h4 className="font-semibold">Phone</h4>
                  <p className="mt-1 text-sm text-slate-300">
                    Add official phone number
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/20 text-xl">
                  📍
                </span>
                <div>
                  <h4 className="font-semibold">Address</h4>
                  <p className="mt-1 text-sm text-slate-300">
                    Add official office address
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <form
            className="p-8 sm:p-12"
            onSubmit={(event) => {
              event.preventDefault();
              alert("Thank you! Your message form is ready for backend integration.");
            }}
          >
            <h3 className="text-2xl font-bold text-slate-950">
              Send Us a Message
            </h3>

            <div className="mt-8 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="Enter subject"
                  required
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Message
                </label>
                <textarea
                  rows="4"
                  placeholder="Write your message..."
                  required
                  className="w-full resize-none rounded-lg border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-blue-600 px-6 py-3.5 font-bold text-white transition hover:bg-blue-700"
              >
                Send Message →
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
