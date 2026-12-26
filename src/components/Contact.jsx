

import React from "react";
import {
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";

const Contact = () => {
  const whatsappNumber = "917827927033";
  const emailAddress = "group.upquark@gmail.com";
  const phoneNumber = "+91 9310264509";

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-slate-950 px-5 py-16 lg:px-10"
    >
      {/* Background Decorations */}
      <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-blue-600/20 blur-[100px]" />
      <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-cyan-500/20 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="mb-12 text-center">
          <span className="inline-block rounded-full border border-blue-400/30 bg-blue-500/10 px-5 py-2 text-xs font-bold uppercase tracking-[3px] text-blue-400">
            Contact Us
          </span>

          <h2 className="mt-5 text-3xl font-bold text-white md:text-5xl">
            Let's Start a{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Conversation
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400">
            Connect with Upquark Group for business enquiries,
            collaborations, and opportunities.
          </p>
        </div>

        {/* Main Two Column Layout */}
        <div className="grid items-center gap-8 rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl md:grid-cols-2 md:gap-12 md:p-12">

          {/* LEFT SIDE - Modern Message Cards */}
          <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-[#080f20] p-6 sm:p-10">

            {/* Background Gradient Effects */}
            <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-green-500/15 blur-[90px]" />
            <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-blue-500/20 blur-[90px]" />

            {/* Decorative Background Rings */}
            <div className="absolute h-80 w-80 rounded-full border border-white/[0.04]" />
            <div className="absolute h-64 w-64 rounded-full border border-white/[0.05]" />
            <div className="absolute h-44 w-44 rounded-full border border-white/[0.06]" />

            {/* Contact Cards */}
            <div className="relative z-10 grid w-full max-w-md grid-cols-2 gap-4 sm:gap-6">

              {/* WhatsApp Card */}
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                className="group relative flex min-h-[210px] flex-col items-center justify-center overflow-hidden rounded-3xl border border-green-400/20 bg-gradient-to-b from-green-400/[0.12] to-white/[0.02] p-5 text-center backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-green-400/60 hover:shadow-[0_15px_45px_rgba(37,211,102,0.15)] sm:min-h-[240px]"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-green-400/10 blur-3xl transition-all duration-500 group-hover:bg-green-400/25" />

                <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-green-400/30 bg-green-500/10 shadow-[0_0_30px_rgba(37,211,102,0.12)] transition-all duration-500 group-hover:scale-110 group-hover:border-green-400/60 group-hover:bg-green-500/20 group-hover:shadow-[0_0_45px_rgba(37,211,102,0.3)] sm:h-24 sm:w-24">
                  <FaWhatsapp className="text-5xl text-[#25D366] sm:text-6xl" />
                </div>

                <h3 className="relative mt-6 text-base font-bold text-white sm:text-lg">
                  WhatsApp
                </h3>

                <p className="relative mt-2 text-xs text-slate-500">
                  Chat with us
                </p>

                <div className="absolute bottom-0 h-1 w-0 rounded-full bg-[#25D366] transition-all duration-500 group-hover:w-1/2" />
              </a>

              {/* Email Card */}
              <a
                href={`mailto:${emailAddress}`}
                aria-label="Send us an email"
                className="group relative flex min-h-[210px] flex-col items-center justify-center overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-b from-blue-400/[0.12] to-white/[0.02] p-5 text-center backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-blue-400/60 hover:shadow-[0_15px_45px_rgba(59,130,246,0.15)] sm:min-h-[240px]"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-400/10 blur-3xl transition-all duration-500 group-hover:bg-blue-400/25" />

                <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-blue-400/30 bg-blue-500/10 shadow-[0_0_30px_rgba(59,130,246,0.12)] transition-all duration-500 group-hover:scale-110 group-hover:border-blue-400/60 group-hover:bg-blue-500/20 group-hover:shadow-[0_0_45px_rgba(59,130,246,0.3)] sm:h-24 sm:w-24">
                  <FaEnvelope className="text-4xl text-blue-400 sm:text-5xl" />
                </div>

                <h3 className="relative mt-6 text-base font-bold text-white sm:text-lg">
                  Email Us
                </h3>

                <p className="relative mt-2 text-xs text-slate-500">
                  Send an email
                </p>

                <div className="absolute bottom-0 h-1 w-0 rounded-full bg-blue-400 transition-all duration-500 group-hover:w-1/2" />
              </a>

            </div>
          </div>

          {/* RIGHT SIDE - Company Information */}
          <div className="space-y-8 md:border-l md:border-white/10 md:pl-12">

            <div>
              <span className="text-xs font-bold uppercase tracking-[3px] text-blue-400">
                Get In Touch
              </span>

              <h3 className="mt-3 text-3xl font-bold text-white">
                Contact Information
              </h3>
            </div>

            {/* Location */}
            <div className="flex items-start gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-400">
                <FaMapMarkerAlt className="text-xl" />
              </div>

              <div>
                <h4 className="font-semibold text-white">
                  Corporate Office
                </h4>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  [119 C, 1st Floor Vipul Business Park , Sector-48]
                  <br />
                  [Gurugram, Haryana, 122018]
                  <br />
                  India
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-400">
                <FaEnvelope className="text-xl" />
              </div>

              <div>
                <h4 className="font-semibold text-white">
                  Email Address
                </h4>

                <div
                  className="mt-2 inline-block text-sm text-slate-400 transition hover:text-blue-400"
                >
                  {emailAddress}
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-400">
                <FaPhoneAlt className="text-lg" />
              </div>

              <div>
                <h4 className="font-semibold text-white">
                  Phone Number
                </h4>

                <div
                  className="mt-2 inline-block text-sm text-slate-400 transition hover:text-blue-400"
                >
                  {phoneNumber}
                </div>
              </div>
            </div>

          </div>
        </div>


        {/* Footer */}
        <div className="mt-10 border-t border-white/10 pt-6 text-center">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Upquark Group. All rights reserved.
          </p>
        </div>


      </div>
    </section>
  );
};

export default Contact;
