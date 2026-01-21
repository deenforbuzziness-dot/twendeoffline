
import React, { useState, useEffect } from 'react';
import { Icons, WHATSAPP_NUMBER } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync body scroll with menu state
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen(prev => !prev);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  const navLinks = [
    { name: 'DISCOVER', href: '#discover' },
    { name: 'ADVENTURES', href: '#trips' },
    { name: 'THE ETHOS', href: '#about' },
    { name: 'CONTACT', href: '#contact' },
  ];

  const registerUrl = `https://wa.me/${+254716357721}?text=I%20am%20ready%20to%20go%20offline.`;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${
      scrolled ? 'bg-brand-black/90 backdrop-blur-xl py-4 border-b border-white/5 shadow-2xl' : 'bg-transparent py-8'
    }`}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group" onClick={closeMenu}>
          <div className="w-10 h-10 bg-brand-orange rounded-full flex items-center justify-center transition-transform group-hover:rotate-12">
            <span className="text-white font-black">T</span>
          </div>
          <span className={`font-display font-black text-2xl tracking-tighter transition-colors ${
            scrolled || isOpen ? 'text-white' : 'text-brand-black md:text-white'
          }`}>
            TWENDE OFFLINE<span className="text-brand-orange">.</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-12">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-display font-bold text-xs tracking-widest text-white/70 hover:text-brand-orange transition-all hover:tracking-[0.2em]"
            >
              {link.name}
            </a>
          ))}
          <a
            href={registerUrl}
            className="bg-brand-orange px-8 py-3 rounded-full font-display font-bold text-xs tracking-widest text-white hover:bg-white hover:text-brand-orange transition-all shadow-lg hover:scale-105 active:scale-95"
          >
            START ADVENTURE
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={toggleMenu}
          className={`lg:hidden transition-colors z-[1002] ${scrolled || isOpen ? 'text-white' : 'text-brand-black md:text-white'}`}
          aria-label={isOpen ? "Close Menu" : "Open Menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <Icons.X /> : <Icons.Menu />}
        </button>
      </div>

      {/* Fullscreen Mobile Menu Drawer */}
      <div className={`fixed inset-0 bg-brand-black z-[1001] transition-all duration-700 ease-[cubic-bezier(0.85, 0, 0.15, 1)] ${
        isOpen ? 'opacity-100 pointer-events-auto scale-100' : 'opacity-0 pointer-events-none scale-110'
      } flex flex-col items-center justify-center`}>
        <div className="flex flex-col items-center gap-6">
          {navLinks.map((link, idx) => (
            <a
              key={link.name}
              href={link.href}
              onClick={closeMenu}
              className={`font-display text-5xl md:text-7xl font-black text-white hover:text-brand-orange transition-all transform ${
                isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {link.name}
            </a>
          ))}
          <a
            href={registerUrl}
            onClick={closeMenu}
            className={`mt-10 bg-brand-orange text-white px-12 py-5 rounded-full font-display font-bold text-xl transition-all hover:bg-white hover:text-brand-orange ${
              isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
            style={{ transitionDelay: '500ms' }}
          >
            BOOK NOW
          </a>
        </div>
        
        <div className="absolute bottom-12 text-white/20 font-display font-black text-[15vw] select-none pointer-events-none">
          TWENDE OFFLINE
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
