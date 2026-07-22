'use client';

import { motion } from 'framer-motion';
import { Award, Users, Heart } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Images Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              {/* Main large image */}
              <div className="col-span-2 relative rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&h=500&q=80"
                  alt="Zehra Abbas Salon Interior"
                  className="w-full h-72 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              {/* Two smaller images */}
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=400&h=300&q=80"
                  alt="Makeup Artist at Work"
                  className="w-full h-52 object-cover"
                />
              </div>
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=400&h=300&q=80"
                  alt="Hair Styling"
                  className="w-full h-52 object-cover"
                />
              </div>
            </div>
            {/* Experience badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-6 right-8 bg-black text-white px-8 py-5 rounded-xl shadow-2xl"
            >
              <p className="font-heading text-4xl text-gold-500">10+</p>
              <p className="text-xs uppercase tracking-wider text-white/70">Years Experience</p>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-gold-500 text-xs uppercase tracking-[0.25em] font-medium mb-4">About Us</p>
            <h2 className="font-heading text-4xl md:text-5xl text-black mb-6 leading-tight">
              Your Satisfaction Is Our Priority
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mb-6" />
            <p className="text-text-light leading-relaxed mb-5">
              We perform a full spectrum of beauty treatments — bridal & party makeup,
              hair colour, keratin, facials and spa rituals. Every service is customised
              to suit your specific needs and preferences.
            </p>
            <p className="text-text-light leading-relaxed mb-5">
              Women-owned and run by a team that has spent years perfecting bridal artistry,
              colour and skincare. Clients keep coming back for the same reason: a relaxing,
              elegant space, careful consultations, and staff who genuinely care how you leave feeling.
            </p>
            <p className="text-text-light leading-relaxed mb-8">
              Our salon uses only premium international brands — Huda Beauty, MAC, Charlotte Tilbury,
              Olaplex, and L'Oréal Professional — ensuring every look is flawless and every treatment
              is gentle yet effective. From your first visit, you'll feel the difference.
            </p>

            {/* Stats Row */}
            <div className="flex gap-8 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gold-500/10 rounded-full flex items-center justify-center">
                  <Award size={22} className="text-gold-500" />
                </div>
                <div>
                  <p className="font-heading text-3xl text-black">4.8<span className="text-base">/5</span></p>
                  <p className="text-text-light text-xs">1,063 reviews</p>
                </div>
              </div>
              <div className="w-px bg-gray-200" />
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gold-500/10 rounded-full flex items-center justify-center">
                  <Users size={22} className="text-gold-500" />
                </div>
                <div>
                  <p className="font-heading text-3xl text-black">50+</p>
                  <p className="text-text-light text-xs">Expert artists</p>
                </div>
              </div>
              <div className="w-px bg-gray-200" />
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gold-500/10 rounded-full flex items-center justify-center">
                  <Heart size={22} className="text-gold-500" />
                </div>
                <div>
                  <p className="font-heading text-3xl text-black">10K+</p>
                  <p className="text-text-light text-xs">Happy clients</p>
                </div>
              </div>
            </div>

            <a
              href="#services"
              className="inline-flex items-center gap-2 bg-black hover:bg-gold-500 hover:text-black text-white font-semibold px-8 py-3.5 rounded transition-all duration-300"
            >
              Explore Our Services
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
