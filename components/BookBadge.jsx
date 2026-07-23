'use client';

import { motion } from 'framer-motion';
import { CalendarCheck, Phone } from 'lucide-react';

export default function BookBadge() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden min-h-[300px] flex items-center bg-black"
        >

          {/* Content */}
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-8 px-8 md:px-14 py-14 w-full">
            {/* Left: Icon + Text */}
            <div className="flex items-center gap-6">
              <div className="bg-gold-500/20 backdrop-blur-sm border border-gold-500/30 rounded-2xl flex items-center justify-center shrink-0 w-[72px] h-[72px]">
                <CalendarCheck size={34} className="text-gold-500" />
              </div>
              <div>
                <h3 className="font-heading text-3xl md:text-4xl text-white mb-2">
                  Book An Appointment
                </h3>
                <p className="text-white/60 text-base max-w-md">
                  Ready to transform your look? Schedule your visit today and let our experts create something beautiful for you.
                </p>
              </div>
            </div>

            {/* Right: CTAs */}
            <div className="flex items-center gap-4 shrink-0">
              <a
                href="/book"
                className="bg-gold-500 hover:bg-gold-600 text-black font-bold px-10 py-4 rounded-xl transition-all duration-300 text-sm uppercase tracking-wider whitespace-nowrap"
              >
                Book Now
              </a>
              <a
                href="tel:+923213314177"
                className="border-2 border-white/20 hover:border-gold-500 text-white hover:text-gold-400 font-semibold px-6 py-4 rounded-xl transition-all duration-300 whitespace-nowrap flex items-center gap-2"
              >
                <Phone size={16} />
                Call Us
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
