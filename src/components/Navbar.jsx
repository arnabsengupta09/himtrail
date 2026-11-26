import React, { useState } from 'react';
import { Menu, X, Mountain, BookmarkCheck } from 'lucide-react';

export default function Navbar({ savedBookingsCount, onOpenAuth, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Tour', href: '#packages' },
    { label: 'Destinations', href: '#destinations' },
    { label: 'Trip Planner', href: '#planner' },
    { label: 'About Us', href: '#about' },
    { label: 'Contact Us', href: '#contact' },
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    if (onNavigate) onNavigate(href);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="relative z-30 mx-auto w-full max-w-[1320px] px-5 pt-5 sm:px-8 sm:pt-7 lg:px-10">
      <div className="flex items-center justify-between">
        {/* Brand Mark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="group flex items-center gap-2.5 text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#111315] transition-transform duration-300 group-hover:scale-105">
            <Mountain className="h-4 w-4 stroke-[2.4]" />
          </span>
          <span className="text-xl font-bold tracking-tight lowercase">himtrail</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-sm font-medium text-white/85 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenAuth}
            className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur-md transition hover:border-white/70 hover:bg-white/20 sm:px-5 sm:text-sm"
          >
            {savedBookingsCount > 0 ? (
              <>
                <BookmarkCheck className="h-4 w-4 text-amber-300" />
                <span>My Trips ({savedBookingsCount})</span>
              </>
            ) : (
              <span>Sign In</span>
            )}
          </button>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mt-3 rounded-2xl border border-white/15 bg-[#111315]/95 p-4 text-white shadow-2xl backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-white/90 transition hover:bg-white/10"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
