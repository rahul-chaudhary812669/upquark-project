
import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {

const whatsappNumber = "917827927033";
const [menuOpen, setMenuOpen] = useState(false);
const [businessMenuOpen, setBusinessMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Our Businesses", href: "/", dropdown: true,
      dropdownItems:[
      { name: "Entoric Energy" , href:"/EntoricEnergy" },
      { name: "Gluonce Lighting" , href:"/GluonceLighting" },
      { name: "Bharat Sellers" , href:"/BharatSellers" },
      { name: "Upquarko Technology" , href:"/UpquarkoTechnology" },
      { name: "Cretono Industries" , href:"/CretonoIndustries" },
      { name: "Makhava Foods" , href:"/MakhavaFoods" },
      { name: "Quarko Digital" , href:"/QuarkoDigital" } ]
     },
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
          <div key={link.name} className="group relative">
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

             {link.dropdown && (
            <div className="invisible absolute left-0 top-full z-50 mt-2 w-64 translate-y-2 rounded-lg border border-slate-200 bg-white py-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              {link.dropdownItems.map((item) => (
              <Link
              to= {item.href}
              key={item.name}
              className="block px-5 py-3 text-sm font-medium text-slate-700 transition-colors duration-200 hover:bg-blue-50 hover:text-blue-700"
            >
              {item.name} 

              </Link>
              ))}
              </div>
            )}

          </div>

          ))}
        </div>



        {/* CONNECT BUTTON */}
        <a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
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
              <div key={link.name}>
            

          
          {link.dropdown ? (
            <button
              onClick={() => setBusinessMenuOpen(!businessMenuOpen)}
              className="flex w-full items-center justify-between text-sm font-semibold text-slate-800 transition hover:text-blue-600"
            >
              {link.name}

              <span className={`transition-transform duration-200 ${
                businessMenuOpen ? "rotate-180" : ""
              }`}>
                ▼
              </span>
            </button>
          ) : (
            <a
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-sm font-semibold text-slate-800 transition hover:text-blue-600"
            >
              {link.name}
            </a>
          )}

          {/* Dropdown Items */}
          {link.dropdown && businessMenuOpen && (
            <div className="mt-3 ml-3 flex flex-col gap-3 border-l-2 border-blue-100 pl-4">

              {link.dropdownItems.map((item) => (
                <Link
                to= {item.href}
                  key={item.name}
                  onClick={() => {
                    setMenuOpen(false);
                    setBusinessMenuOpen(false);
                  }}
                  className="text-sm text-slate-600 transition hover:text-blue-600"
                >
                  {item.name}
                </Link>
               ))}

            </div>
          )}

          </div>
          ))}

    
        {/* CONNECT BUTTON */}
          <a
            onClick={() => setMenuOpen(false)}
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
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
