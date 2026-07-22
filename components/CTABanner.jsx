'use client';

import { motion } from 'framer-motion';
import { Phone, MessageCircle, Sparkles } from 'lucide-react';
import BrushDivider from './BrushDivider';

export default function CTABanner() {
  return (
    <section className="relative bg-ivory py-8">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[2rem] px-8 py-16 md:px-16 md:py-20 text-center"
        >
          {/* Background image */}
          <img
            src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1200&h=600&q=80"
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
          {/* Colorful overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-maroon-950/85 via-rose-600/40 to-purple-700/50" />
          <div className="absolute inset-0 bg-grain opacity-[0.05] mix-blend-overlay pointer-events-none" />
          
          {/* Animated decorative elements */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-10 left-10 w-20 h-20 border-2 border-rose-400/20 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-10 right-10 w-32 h-32 border border-purple-400/20 rounded-full"
          />
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 right-20 w-4 h-4 bg-teal-400/30 rounded-full"
          />

          <div className="relative z-10">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles size={18} className="text-rose-300 animate-sparkle" />
              <p className="eyebrow text-rose-300">Reserve Your Slot</p>
              <Sparkles size={18} className="text-purple-300 animate-sparkle" style={{ animationDelay: '0.5s' }} />
            </div>
            <h2 className="font-display italic text-4xl md:text-6xl text-ivory mt-4 max-w-2xl mx-auto leading-tight">
              Let&apos;s get you ready for the day that matters
            </h2>
            <div className="w-40 mx-auto mt-6">
              <BrushDivider />
            </div>
            <p className="text-ivory/70 font-light mt-6 max-w-md mx-auto">
              Appointments are recommended — call ahead or message us on
              WhatsApp and we&apos;ll find you a slot.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://wa.me/923213314177"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:from-[#128C7E] hover:to-[#075E54] text-white font-semibold px-8 py-4 transition-all duration-300 shadow-lg shadow-[#25D366]/25 hover:shadow-xl hover:scale-105"
              >
                <MessageCircle size={17} />
                Message on WhatsApp
              </a>
              <a
                href="tel:+923213314177"
                className="inline-flex items-center gap-2 rounded-full border-2 border-ivory/25 hover:border-rose-400 text-ivory px-8 py-4 transition-all duration-300 hover:bg-ivory/10"
              >
                <Phone size={16} />
                Call the Salon
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
