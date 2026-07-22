'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Clock } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&h=600&q=80"
                alt="Zehra Abbas Salon"
                className="rounded-xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-gold-500 text-black p-6 rounded-xl shadow-lg">
                <p className="font-heading text-4xl">10+</p>
                <p className="text-sm font-medium">Years Experience</p>
              </div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="section-subtitle text-gold-500 mb-3">About Us</p>
            <h2 className="section-title mb-6">We Will Change Your Out Looks</h2>
            <p className="text-text-light leading-relaxed mb-6">
              We believe in delivering nothing but the best. Immerse yourself in a world of 
              unparalleled beauty treatments and rejuvenation. Experience the epitome of 
              excellence with us. Your pampering awaits.
            </p>
            <p className="text-text-light leading-relaxed mb-8">
              Women-owned and run by a team that has spent years perfecting bridal artistry, 
              colour and skincare. Clients keep coming back for the same reason: a relaxing, 
              elegant space, careful consultations, and staff who genuinely care how you leave feeling.
            </p>

            {/* Stats */}
            <div className="flex gap-8 mb-8">
              <div>
                <p className="font-heading text-4xl text-black">4.8<span className="text-lg">/5</span></p>
                <p className="text-text-light text-sm">1,063 reviews</p>
              </div>
              <div className="w-px bg-gray-300" />
              <div>
                <p className="font-heading text-4xl text-black">50+</p>
                <p className="text-text-light text-sm">Expert artists</p>
              </div>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-black font-semibold px-8 py-3 rounded transition-all duration-300"
            >
              Location & Hours
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
