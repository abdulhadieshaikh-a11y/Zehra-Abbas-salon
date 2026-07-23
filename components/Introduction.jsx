'use client';

import { motion } from 'framer-motion';
import { Award, Users, Heart, ArrowRight, CalendarCheck, Star } from 'lucide-react';

export default function Introduction() {
  return (
    <section className="py-24 bg-warm-gray">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content Side (Left) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-5 py-2 mb-6">
              <Star size={14} className="text-gold-500" fill="#D4AF37" />
              <span className="text-gold-500 text-xs font-semibold uppercase tracking-wider">Rated 4.8/5 from 1,063+ reviews</span>
            </div>

            <h2 className="font-heading text-4xl md:text-5xl lg:text-[3.4rem] text-black mb-6 leading-[1.15]">
              Where Beauty Meets{' '}
              <span className="text-gold-500">Elegance</span>
            </h2>
            <div className="w-20 h-1 bg-gold-500 mb-8" />

            <p className="text-text-light leading-relaxed mb-5 text-[17px]">
              Zehra Abbas Salon is Karachi's premier beauty destination — a luxury space
              where artistry, premium products, and genuine care come together to create
              looks that turn heads and boost confidence.
            </p>
            <p className="text-text-light leading-relaxed mb-10 text-[17px]">
              From bridal artistry that lasts all day to everyday glam that makes you feel
              your best — our team of 50+ expert artists is dedicated to making every visit
              a truly memorable experience.
            </p>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-6 mb-10">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="w-11 h-11 bg-gold-500/10 rounded-full flex items-center justify-center mb-3">
                  <Award size={20} className="text-gold-500" />
                </div>
                <p className="font-heading text-2xl text-black">4.8<span className="text-sm text-text-light">/5</span></p>
                <p className="text-text-light text-xs mt-0.5">1,063 reviews</p>
              </div>
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="w-11 h-11 bg-gold-500/10 rounded-full flex items-center justify-center mb-3">
                  <Users size={20} className="text-gold-500" />
                </div>
                <p className="font-heading text-2xl text-black">50+</p>
                <p className="text-text-light text-xs mt-0.5">Expert artists</p>
              </div>
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="w-11 h-11 bg-gold-500/10 rounded-full flex items-center justify-center mb-3">
                  <Heart size={20} className="text-gold-500" />
                </div>
                <p className="font-heading text-2xl text-black">10K+</p>
                <p className="text-text-light text-xs mt-0.5">Happy clients</p>
              </div>
            </div>

            {/* Two CTAs */}
            <div className="flex flex-wrap gap-4">
              <a
                href="/about"
                className="inline-flex items-center gap-2.5 bg-black hover:bg-gold-500 hover:text-black text-white font-semibold px-8 py-4 rounded transition-all duration-300 text-sm"
              >
                Learn More
                <ArrowRight size={16} />
              </a>
              <a
                href="/book"
                className="inline-flex items-center gap-2.5 bg-gold-500 hover:bg-gold-600 text-black font-semibold px-8 py-4 rounded transition-all duration-300 text-sm"
              >
                <CalendarCheck size={16} />
                Book Appointment
              </a>
            </div>
          </motion.div>

          {/* Image Side (Right) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              {/* Main large image */}
              <div className="col-span-2 relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&h=500&q=80"
                  alt="Zehra Abbas Salon Interior"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                  <div>
                    <p className="text-white/60 text-xs uppercase tracking-wider mb-1">Est.</p>
                    <p className="font-heading text-3xl text-white">2014</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white/60 text-xs uppercase tracking-wider mb-1">Location</p>
                    <p className="text-white font-medium text-sm">P.E.C.H.S., Karachi</p>
                  </div>
                </div>
              </div>
              {/* Two smaller images */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                <img
                  src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=400&h=300&q=80"
                  alt="Makeup Artist at Work"
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                <img
                  src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=400&h=300&q=80"
                  alt="Hair Styling"
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
            {/* Experience badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-7 right-8 bg-black text-white px-8 py-5 rounded-xl shadow-2xl border border-gold-500/20"
            >
              <p className="font-heading text-4xl text-gold-500">10+</p>
              <p className="text-xs uppercase tracking-wider text-white/70">Years Experience</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
