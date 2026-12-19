
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Our Businesses", href: "#businesses", dropdown: true },
    { name: "Our Values", href: "#values" },
    { name: "Our Vision", href: "#vision" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed left-0 top-0 z-50 w-full px-5 pt-4">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-sky-200/70 bg-sky-100/90 px-6 py-3 shadow-md lg:px-8">

        {/* LOGO */}
        <a href="#home" className="shrink-0">
          <img
            src="/images/upquark-logo.png"
            alt="Upquark Group"
            className="h-12 w-auto object-contain"
          />
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-7 xl:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`flex items-center gap-1 whitespace-nowrap border-b-2 py-2 text-sm font-semibold transition-colors duration-200 ${
                link.name === "Home"
                  ? "border-blue-600 text-blue-700"
                  : "border-transparent text-slate-900 hover:border-blue-500 hover:text-blue-700"
              }`}
            >
              {link.name}

              {link.dropdown && (
                <span className="text-xs">v</span>
              )}
            </a>
          ))}
        </div>

        {/* CONNECT BUTTON */}
        <a
          href="#contact"
          className="hidden shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-7 py-3 text-sm font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:shadow-xl xl:inline-flex"
        >
          Connect
          <span>→</span>
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-3xl text-slate-900 xl:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="mx-5 rounded-2xl border border-white/60 bg-white/95 p-6 shadow-xl backdrop-blur-lg xl:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-semibold text-slate-800 transition hover:text-blue-600"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Connect →
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
