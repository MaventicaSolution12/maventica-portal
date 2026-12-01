import React, { useState } from "react";
import { Menu, Search, X } from "lucide-react";

const NAV_LINKS = [
  { label: "SERVICES", href: "#services" },
  { label: "STAFFING", href: "#staffing" },
  { label: "INDUSTRIES", href: "#industries" },
  { label: "ABOUT", href: "#about" },
  { label: "CAREERS", href: "#jobs" },
  { label: "CONTACT US", href: "#contact" },
];

export default function Navbar({ searchQuery = "", onSearchChange }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-4 z-50 w-full px-4 sm:px-8 lg:px-14 pointer-events-none">
      <div className="max-w-[1320px] mx-auto bg-white text-slate-900 rounded-xl shadow-[0_14px_38px_rgba(0,0,0,0.4)] border border-slate-200/70 px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4 pointer-events-auto">
        {/* Left Brand Logo: Full Unclipped Image */}
        <a href="#home" className="flex items-center shrink-0">
          <img
            src="/logo.png"
            alt="Maventica Solutions"
            className="h-11 sm:h-18 w-auto max-w-[180px] sm:max-w-[220px] object-contain mix-blend-multiply select-none block"
          />
        </a>

        {/* Center Navigation Links */}
        <nav className="hidden xl:flex items-center gap-6 text-[11px] font-semibold tracking-[0.09em] text-slate-800">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-orange-500 transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Utility Control: Rectangle Box with Greyed-Out "Search" + Lens Icon */}
        <div className="hidden md:flex items-center shrink-0">
          <div className="w-44 lg:w-52 h-9 px-3 rounded-md border border-slate-200 bg-slate-50/70 flex items-center justify-between gap-2 focus-within:border-slate-300 focus-within:bg-white transition">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
              placeholder="Search"
              aria-label="Search"
              className="w-full bg-transparent text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none"
            />
            <Search className="w-4 h-4 text-slate-400 shrink-0 stroke-[2]" />
          </div>
        </div>

        {/* Mobile / Tablet Menu Toggle */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
          className="xl:hidden text-slate-900 hover:text-orange-500 cursor-pointer p-1.5"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile / Tablet Dropdown */}
      {open && (
        <div className="max-w-[1320px] mx-auto mt-2 bg-white text-slate-900 rounded-xl shadow-2xl border border-slate-200 px-6 py-5 space-y-3 pointer-events-auto">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-1.5 text-xs font-semibold tracking-[0.1em] text-slate-800 hover:text-orange-500"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3 border-t border-slate-100">
            <div className="w-full h-9 px-3 rounded-md border border-slate-200 bg-slate-50/70 flex items-center justify-between gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
                placeholder="Search"
                aria-label="Search"
                className="w-full bg-transparent text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none"
              />
              <Search className="w-4 h-4 text-slate-400 shrink-0 stroke-[2]" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}