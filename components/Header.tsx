'use client';

import { useState, useEffect } from 'react';

interface HeaderProps {
  onConsult: () => void;
}

const NAV = [
  { label: 'Про нас', href: '#about' },
  { label: 'Країни', href: '#countries' },
  { label: 'Як ми працюємо', href: '#process' },
  { label: 'Послуги', href: '#services' },
  { label: 'Відгуки', href: '#testimonials' },
];

export default function Header({ onConsult }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0a1628]/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-white">
            Open<span className="text-[#c9a84c]">Visa</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-white/80 hover:text-[#c9a84c] text-sm font-medium transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          onClick={onConsult}
          className="hidden md:inline-flex items-center gap-2 bg-[#c9a84c] hover:bg-[#e2c47e] text-[#0a1628] font-semibold text-sm px-5 py-2.5 rounded-full transition-colors"
        >
          Отримати консультацію
        </button>

        {/* Mobile burger */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Меню"
        >
          <div className="w-6 h-0.5 bg-white mb-1.5 transition-all" />
          <div className="w-6 h-0.5 bg-white mb-1.5" />
          <div className="w-6 h-0.5 bg-white" />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0a1628] border-t border-white/10 px-4 py-4 flex flex-col gap-4">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-white/80 hover:text-[#c9a84c] font-medium transition-colors"
            >
              {item.label}
            </a>
          ))}
          <button
            onClick={() => { setMenuOpen(false); onConsult(); }}
            className="bg-[#c9a84c] text-[#0a1628] font-semibold px-5 py-2.5 rounded-full"
          >
            Отримати консультацію
          </button>
        </div>
      )}
    </header>
  );
}
