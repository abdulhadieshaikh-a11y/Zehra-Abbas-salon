'use client';

import { motion } from 'framer-motion';
import { Award, Users, Smile, Calendar } from 'lucide-react';

const stats = [
  { icon: Award, number: '10+', label: 'Years experience' },
  { icon: Users, number: '50+', label: 'Expert artists' },
  { icon: Smile, number: '10K+', label: 'Happy clients' },
  { icon: Calendar, number: '5K+', label: 'Events done' },
];

export default function Stats() {
  return (
    <section className="py-16 bg-warm-gray">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-gold-500/10 rounded-full flex items-center justify-center">
                <stat.icon size={28} className="text-gold-500" />
              </div>
              <p className="font-heading text-4xl md:text-5xl text-black mb-2">{stat.number}</p>
              <p className="text-text-light text-sm uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
