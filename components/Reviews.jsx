'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sara Soomro',
    role: 'Bridal Client',
    text: "Totally satisfied with their services. Loved ambiance and specifically manager is very friendly. Must go place for quality services.",
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
  },
  {
    name: 'Omaima Khalid',
    role: 'Hair Treatment Client',
    text: "Best Experience ever! Too much satisfied with their services. The PECHS team was polite and professional from start to finish.",
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80',
  },
  {
    name: 'dia simsim',
    role: 'Regular Client',
    text: "Booked a full round of hair and nail treatments in one visit — the keratin and haircut were both outstanding, and the whole team was warm and attentive.",
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80',
  },
  {
    name: 'Hani Imran',
    role: 'Makeup Client',
    text: "Three different services from three different specialists, and every one was excellent. The room itself was spotless, elegant and genuinely calming.",
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
  },
  {
    name: 'Sonia Shahzad',
    role: 'Bridal Client',
    text: "My bridal artist understood exactly what I wanted — a flawless look that still felt like me. The whole team made the day feel effortless.",
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
  },
  {
    name: 'Noemi Diop',
    role: 'Spa Client',
    text: "A spotless, professional salon with a manager who clearly runs a tight ship. The full-body massage was one of the most relaxing I have had.",
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150&q=80',
  },
];

export default function Reviews() {
  const [current, setCurrent] = useState(0);
  const itemsPerView = 3;
  const maxIndex = Math.ceil(testimonials.length / itemsPerView) - 1;

  const next = () => setCurrent((prev) => Math.min(prev + 1, maxIndex));
  const prev = () => setCurrent((prev) => Math.max(prev - 1, 0));

  const visibleTestimonials = testimonials.slice(
    current * itemsPerView,
    current * itemsPerView + itemsPerView
  );

  return (
    <section id="reviews" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="section-subtitle text-gold-500 mb-3">Our Happy Clients</p>
          <h2 className="section-title">Here&apos;s What Our Satisfied Clients Are Saying</h2>
        </div>

        {/* Testimonials Grid */}
        <div className="relative">
          <div className="grid md:grid-cols-3 gap-6">
            <AnimatePresence mode="wait">
              {visibleTestimonials.map((testimonial, i) => (
                <motion.div
                  key={testimonial.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-warm-gray rounded-xl p-6 relative"
                >
                  <Quote size={30} className="text-gold-500/30 absolute top-4 right-4" />
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} size={14} fill="#D4AF37" className="text-gold-500" />
                    ))}
                  </div>
                  <p className="text-text-light text-sm leading-relaxed mb-6">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold text-black text-sm">{testimonial.name}</p>
                      <p className="text-text-light text-xs">{testimonial.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              disabled={current === 0}
              className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-black hover:bg-gold-500 hover:border-gold-500 hover:text-black transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              disabled={current === maxIndex}
              className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-black hover:bg-gold-500 hover:border-gold-500 hover:text-black transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
