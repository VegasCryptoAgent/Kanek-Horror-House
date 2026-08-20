import React, { useState, useEffect } from 'react';
import { Play, Menu, X } from 'lucide-react';
import { navLinks } from '../data';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handlePlayFilm = () => {
    const filmEl = document.getElementById('film');
    filmEl?.scrollIntoView({ behavior: 'smooth' });
    window.dispatchEvent(new Event('play-film'));
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'border-b border-line bg-bg/90 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#film" className="flex items-center gap-3">
          <span className="font-display text-lg tracking-widest text-fg">
            KANEK
          </span>
          <span className="hidden text-xs tracking-widest text-muted uppercase sm:inline">
            × UHU
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs tracking-widest text-muted uppercase transition-colors hover:text-fg"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <span className="text-xs tracking-widest text-muted uppercase">
              Confidential
            </span>
          </div>

          <button
            type="button"
            onClick={handlePlayFilm}
            className="inline-flex items-center gap-2 border border-hud/40 bg-hud-dim px-3 py-2 text-xs tracking-widest text-hud uppercase transition-colors hover:bg-hud hover:text-bg active:scale-[0.96] cursor-pointer"
          >
            <Play className="size-3 fill-current" />
            Play film
          </button>

          <button
            type="button"
            className="grid size-11 place-items-center text-fg lg:hidden cursor-pointer"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-line bg-bg lg:hidden">
          <nav className="flex flex-col px-4 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-line py-4 text-sm tracking-widest text-fg uppercase"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
