'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Menu, X, MapPin, Clock, ChevronDown } from 'lucide-react';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About Us' },
  { href: '#services', label: 'Our Services' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact Us' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-black text-white text-xs py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <p className="font-light tracking-wide">Welcome To Zehra Abbas Salon & Studio</p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Phone size={12} />
              <span>0321 3314177</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={12} />
              <span>Karachi · Lahore · Dubai</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={12} />
              <span>Mon - Sun: 11AM - 7PM</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white shadow-lg py-3'
            : 'bg-white/95 backdrop-blur-sm py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
              <span className="text-gold-500 font-heading text-xl">Z</span>
            </div>
            <div>
              <h1 className="font-heading text-xl text-black leading-tight">Zehra Abbas</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-text-light">Makeup · Hair · Spa</p>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-text-dark hover:text-gold-500 transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold-500 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="#appointment"
              className="hidden md:inline-flex bg-gold-500 hover:bg-gold-600 text-black font-semibold px-6 py-2.5 rounded text-sm transition-all duration-300"
            >
              Book Now!
            </a>
            <button
              aria-label="Toggle menu"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-black"
            >
              {mobileOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-100"
            >
              <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-sm font-medium text-text-dark hover:text-gold-500 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#appointment"
                  onClick={() => setMobileOpen(false)}
                  className="bg-gold-500 text-black font-semibold px-6 py-3 rounded text-sm text-center mt-2"
                >
                  Book Now!
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
