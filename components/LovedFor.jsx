'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import BrushDivider from './BrushDivider';

const tags = [
  { label: 'Cooperative Staff', count: 175, color: 'from-rose-500/20 to-pink-500/20', border: 'border-rose-400/30', text: 'text-rose-300' },
  { label: 'Cooperative Team', count: 94, color: 'from-purple-500/20 to-violet-500/20', border: 'border-purple-400/30', text: 'text-purple-300' },
  { label: 'Bridal Makeup', count: 50, color: 'from-teal-500/20 to-emerald-500/20', border: 'border-teal-400/30', text: 'text-teal-300' },
  { label: 'Keratin Treatment', count: 45, color: 'from-amber-500/20 to-orange-500/20', border: 'border-amber-400/30', text: 'text-amber-300' },
  { label: 'Hair Dye', count: 40, color: 'from-cyan-500/20 to-blue-500/20', border: 'border-cyan-400/30', text: 'text-cyan-300' },
  { label: 'Waxing', count: 40, color: 'from-fuchsia-500/20 to-pink-500/20', border: 'border-fuchsia-400/30', text: 'text-fuchsia-300' },
  { label: 'Party Makeup', count: 39, color: 'from-lime-500/20 to-green-500/20', border: 'border-lime-400/30', text: 'text-lime-300' },
  { label: 'Balayage', count: 30, color: 'from-rose-500/20 to-red-500/20', border: 'border-rose-400/30', text: 'text-rose-300' },
  { label: 'Valima Makeup', count: 14, color: 'from-purple-500/20 to-pink-500/20', border: 'border-purple-400/30', text: 'text-purple-300' },
  { label: 'Dupatta Setting', count: 10, color: 'from-teal-500/20 to-cyan-500/20', border: 'border-teal-400/30', text: 'text-teal-300' },
];

const loopTags = [...tags, ...tags];

export default function LovedFor() {
  return (
    <section id="loved-for" className="relative bg-gradient-to-br from-maroon-950 via-rose-950/50 to-purple-950/50 py-20 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 text-center mb-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-2 mb-2"
        >
          <Sparkles size={16} className="text-rose-400 animate-sparkle" />
          <p className="eyebrow text-rose-300">
            What clients keep mentioning
          </p>
          <Sparkles size={16} className="text-purple-400 animate-sparkle" style={{ animationDelay: '0.5s' }} />
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-display italic text-4xl md:text-5xl text-ivory mt-3"
        >
          Loved, by the numbers
        </motion.h2>
        <div className="w-40 mx-auto mt-5">
          <BrushDivider />
        </div>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-maroon-950 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-maroon-950 to-transparent z-10" />

        <div className="flex w-max animate-marquee">
          {loopTags.map((t, i) => (
            <div
              key={i}
              className={`flex items-center gap-3 mx-3 shrink-0 rounded-full border ${t.border} bg-gradient-to-r ${t.color} backdrop-blur-sm px-6 py-3 hover:scale-105 transition-transform duration-300`}
            >
              <span className={`font-display italic ${t.text} text-xl`}>
                {t.count}
              </span>
              <span className="text-ivory/75 text-sm eyebrow">{t.label}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="text-center text-ivory/40 text-xs mt-8">
        Mentions pulled from verified Google reviews
      </p>
    </section>
  );
}
