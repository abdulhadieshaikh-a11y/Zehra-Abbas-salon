'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, MapPin } from 'lucide-react';

const slides = [
  {
    image: '/pic 1.jpeg',
    imageMobile: '/pic 2 mobile responsive.jpeg',
    tag: 'Bridal Collection',
    title: 'Royal Bridal Makeup',
    subtitle: 'Step into a world of timeless beauty',
    detail: 'Nikkah · Mehndi · Baraat · Valima',
    rating: '4.8',
    reviews: '1,063+',
  },
  {
    image: '/pic 2.jpeg',
    imageMobile: '/pic 1 mobile responsive.jpeg',
    tag: 'Party Season',
    title: 'Party Makeup',
    subtitle: 'Look stunning at every celebration',
    detail: 'Soft-Glam · Full-Glam · Editorial',
    rating: '4.8',
    reviews: '1,063+',
  },
  {
    image: '/pic 3.jpeg',
    imageMobile: '/pic 3.jpeg',
    tag: 'Hair Studio',
    title: 'Hair & Styling',
    subtitle: 'Transform your look with expert hands',
    detail: 'Colour · Keratin · Balayage · Cut',
    rating: '4.8',
    reviews: '1,063+',
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section id="home" className="relative h-[85vh] md:h-[92vh] overflow-hidden">
      {/* Background Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <img
            src={slides[current].image}
            alt={slides[current].title}
            className="hidden md:block w-full h-full object-cover object-top"
          />
          <img
            src={slides[current].imageMobile}
            alt={slides[current].title}
            className="block md:hidden w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="max-w-2xl"
            >
              {/* Tag */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="inline-flex items-center gap-2 bg-gold-500/20 backdrop-blur-sm border border-gold-500/30 rounded-full px-4 py-1.5 mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-gold-500 animate-pulse" />
                <span className="text-gold-500 text-xs font-semibold uppercase tracking-wider">{slides[current].tag}</span>
              </motion.div>

              {/* Title */}
              <h2 className="font-heading text-5xl md:text-7xl lg:text-8xl text-white mb-4 leading-[1.1]">
                {slides[current].title}
              </h2>

              {/* Subtitle */}
              <p className="text-white/70 text-lg md:text-xl font-light mb-3">
                {slides[current].subtitle}
              </p>

              {/* Service Tags */}
              <p className="text-gold-400 text-sm font-medium tracking-wide mb-6">
                {slides[current].detail}
              </p>

              {/* Rating & Location */}
              <div className="flex items-center gap-6 mb-8">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={14} fill="#D4AF37" className="text-gold-500" />
                    ))}
                  </div>
                  <span className="text-white text-sm font-semibold">{slides[current].rating}</span>
                  <span className="text-white/50 text-sm">({slides[current].reviews} reviews)</span>
                </div>
                <div className="w-px h-4 bg-white/30" />
                <div className="flex items-center gap-1.5 text-white/60 text-sm">
                  <MapPin size={14} className="text-gold-500" />
                  <span>P.E.C.H.S., Karachi</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4">
                <a
                  href="/book"
                  className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-black font-bold px-8 py-4 rounded transition-all duration-300 text-sm uppercase tracking-wider"
                >
                  Book an Appointment
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 border-2 border-white/30 hover:border-gold-500 text-white hover:text-gold-400 font-semibold px-8 py-4 rounded transition-all duration-300 text-sm uppercase tracking-wider"
                >
                  Our Services
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prev}
        className="absolute left-6 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-gold-500 hover:border-gold-500 hover:text-black transition-all duration-300"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={next}
        className="absolute right-6 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-gold-500 hover:border-gold-500 hover:text-black transition-all duration-300"
      >
        <ChevronRight size={24} />
      </button>

      {/* Bottom Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-black/40 backdrop-blur-sm border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Slide Indicators */}
          <div className="flex items-center gap-3">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === current ? 'bg-gold-500 w-10' : 'bg-white/30 w-6 hover:bg-white/50'
                }`}
              />
            ))}
          </div>

          {/* Slide Counter */}
          <div className="flex items-center gap-2 text-white/60 text-sm">
            <span className="text-gold-500 font-bold text-lg">0{current + 1}</span>
            <span className="text-white/30">/</span>
            <span>0{slides.length}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
