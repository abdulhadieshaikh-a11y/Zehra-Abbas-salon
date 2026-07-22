'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Sara Soomro',
    service: 'Bridal Makeup',
    rating: 5,
    text: "Totally satisfied with their services. Loved the ambiance and the staff was incredibly friendly. The bridal look was exactly what I wanted — natural yet glamorous. Must visit for quality services!",
  },
  {
    name: 'Omaima Khalid',
    service: 'Hair Highlights',
    rating: 5,
    text: "Best experience ever! The team was polite and professional from start to finish. My highlights came out exactly how I'd hoped. Will definitely come back again.",
  },
  {
    name: 'Dia Simsim',
    service: 'Keratin Treatment',
    rating: 5,
    text: "Booked a full round of hair treatments in one visit — the keratin and haircut were both outstanding. The whole team was warm and attentive throughout.",
  },
  {
    name: 'Hani Imran',
    service: 'Manicure & Pedicure',
    rating: 5,
    text: "Three different services from three different specialists, and every one was excellent. The room itself was spotless, elegant and genuinely calming.",
  },
  {
    name: 'Sonia Shahzad',
    service: 'Bridal Package',
    rating: 5,
    text: "My bridal artist understood exactly what I wanted — a flawless look that still felt like me. The whole team made the day feel effortless and beautiful.",
  },
  {
    name: 'Noemi Diop',
    service: 'Full Body Massage',
    rating: 5,
    text: "A spotless, professional salon with a manager who clearly runs a tight ship. The full-body massage was one of the most relaxing I have ever had.",
  },
  {
    name: 'Ayesha Farhan',
    service: 'Party Makeup',
    rating: 5,
    text: "Amazing experience! The makeup was flawless and lasted the entire evening. Everyone at the party complimented my look. Highly recommended!",
  },
  {
    name: 'Maha Zaib',
    service: 'Hair Colour',
    rating: 5,
    text: "Got my hair coloured here and the result was beyond my expectations. The colourist understood exactly what shade I wanted. Beautiful salon, beautiful service.",
  },
  {
    name: 'Khizra Usman',
    service: 'Facial Treatment',
    rating: 5,
    text: "I take service from them regularly and their staff are too cooperative and friendly. The facial left my skin glowing for days. Love this place!",
  },
];

export default function Reviews() {
  const [current, setCurrent] = useState(0);
  const itemsPerView = 3;
  const maxIndex = Math.ceil(reviews.length / itemsPerView) - 1;

  const next = () => setCurrent((prev) => Math.min(prev + 1, maxIndex));
  const prev = () => setCurrent((prev) => Math.max(prev - 1, 0));

  const visibleReviews = reviews.slice(
    current * itemsPerView,
    current * itemsPerView + itemsPerView
  );

  return (
    <section id="reviews" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-gold-500 text-xs uppercase tracking-[0.25em] font-medium mb-3">What Our Clients Say</p>
          <h2 className="font-heading text-4xl md:text-5xl text-black mb-4">
            Satisfied Clients
          </h2>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-6" />
          <p className="text-text-light max-w-xl mx-auto">
            Real reviews from real clients — see why they keep coming back
          </p>
        </div>

        {/* Reviews */}
        <div className="relative">
          <div className="grid md:grid-cols-3 gap-6">
            <AnimatePresence mode="wait">
              {visibleReviews.map((review, i) => (
                <motion.div
                  key={review.name + current}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-cream rounded-xl p-7 relative border border-gray-100"
                >
                  <Quote size={28} className="text-gold-500/20 absolute top-5 right-5" />
                  
                  {/* Stars */}
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} size={15} fill="#D4AF37" className="text-gold-500" />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-text-light text-sm leading-relaxed mb-6">
                    &ldquo;{review.text}&rdquo;
                  </p>

                  {/* Client Info - No Image */}
                  <div className="border-t border-gray-200 pt-4">
                    <p className="font-semibold text-black text-sm">{review.name}</p>
                    <p className="text-gold-500 text-xs mt-0.5">{review.service}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-6 mt-10">
            <button
              onClick={prev}
              disabled={current === 0}
              className="w-11 h-11 rounded-full border-2 border-gray-300 flex items-center justify-center text-black hover:bg-gold-500 hover:border-gold-500 hover:text-black transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={20} />
            </button>
            <span className="text-sm text-text-light">
              <span className="text-gold-500 font-semibold">{current + 1}</span>
              {' / '}
              <span>{maxIndex + 1}</span>
            </span>
            <button
              onClick={next}
              disabled={current === maxIndex}
              className="w-11 h-11 rounded-full border-2 border-gray-300 flex items-center justify-center text-black hover:bg-gold-500 hover:border-gold-500 hover:text-black transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
