'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, ArrowUpRight, Sparkles, Star } from 'lucide-react';
import BrushDivider from './BrushDivider';

const hours = [
  ['Monday', '11 AM – 7 PM'],
  ['Tuesday', '11 AM – 7 PM'],
  ['Wednesday', '11 AM – 7 PM'],
  ['Thursday', '11 AM – 7 PM'],
  ['Friday', '11 AM – 7 PM'],
  ['Saturday', '11 AM – 7 PM'],
  ['Sunday', '11 AM – 7 PM'],
];

export default function Locations() {
  return (
    <section id="locations" className="relative bg-gradient-to-br from-maroon-950 via-rose-950/80 to-purple-950/80 py-24 overflow-hidden">
      <div className="absolute inset-0 bg-grain opacity-[0.04] mix-blend-overlay pointer-events-none" />
      
      {/* Background decorative elements */}
      <div className="absolute top-20 left-20 w-48 h-48 bg-rose-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Sparkles size={18} className="text-rose-400 animate-sparkle" />
            <p className="eyebrow text-rose-300">Visit Us</p>
            <Sparkles size={18} className="text-purple-400 animate-sparkle" style={{ animationDelay: '0.5s' }} />
          </div>
          <h2 className="font-display italic text-4xl md:text-5xl text-ivory mt-3">
            Three cities, one standard
          </h2>
          <div className="w-40 mx-auto mt-5">
            <BrushDivider />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Karachi - flagship, full detail */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 rounded-3xl bg-white p-8 md:p-10 shadow-xl border-2 border-rose-100"
          >
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs eyebrow text-green-700 bg-green-100 rounded-full px-3 py-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  Open Now
                </span>
                <h3 className="font-display italic text-3xl text-maroon-900 mt-3">
                  Karachi — P.E.C.H.S.
                </h3>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Zehra+Abbas+Salon+Z173+Block+2+PECHS+Karachi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-white bg-gradient-to-r from-rose-500 to-purple-500 hover:from-rose-600 hover:to-purple-600 rounded-full px-4 py-2 transition-all duration-300 shadow-lg shadow-rose-500/25 hover:shadow-xl"
              >
                Get Directions <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="grid sm:grid-cols-2 gap-8 mt-8">
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-rose-500 mt-0.5 shrink-0" />
                  <p className="text-ink/70 text-sm leading-relaxed">
                    Z173, Block 2, P.E.C.H.S.,
                    <br /> Karachi, Pakistan
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <Phone size={18} className="text-purple-500 mt-0.5 shrink-0" />
                  <a
                    href="tel:+923213314177"
                    className="text-ink/70 text-sm hover:text-rose-600 transition-colors"
                  >
                    0321 3314177
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex items-center gap-0.5 text-rose-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                    ))}
                  </div>
                  <p className="text-ink/70 text-sm leading-relaxed">
                    4.8 rating from 1,063 verified reviews
                  </p>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 text-maroon-900 text-sm font-medium mb-3">
                  <Clock size={16} className="text-teal-500" />
                  Weekly Hours
                </div>
                <ul className="text-sm divide-y divide-rose-100">
                  {hours.map(([day, time]) => (
                    <li
                      key={day}
                      className="flex justify-between py-1.5 text-ink/65"
                    >
                      <span>{day}</span>
                      <span className="text-ink/85 font-medium">{time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Lahore + Dubai - coming soon */}
          <div className="flex flex-col gap-6">
            {[
              { city: 'Lahore', gradient: 'from-purple-500/20 to-violet-500/20', border: 'border-purple-400/30', accent: 'text-purple-300' },
              { city: 'Dubai', gradient: 'from-teal-500/20 to-emerald-500/20', border: 'border-teal-400/30', accent: 'text-teal-300' },
            ].map(({ city, gradient, border, accent }, i) => (
              <motion.div
                key={city}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.15 + i * 0.1 }}
                className={`flex-1 rounded-3xl border ${border} bg-gradient-to-br ${gradient} backdrop-blur-sm p-8 flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300`}
              >
                <div>
                  <span className={`eyebrow ${accent} text-xs`}>
                    Opening Soon
                  </span>
                  <h3 className="font-display italic text-3xl text-ivory mt-3">
                    {city}
                  </h3>
                  <p className="text-ivory/60 text-sm mt-3 leading-relaxed">
                    The Zehra Abbas experience is coming to {city}. Reach out
                    to be the first to know when we open.
                  </p>
                </div>
                <a
                  href="tel:+923213314177"
                  className={`mt-6 inline-flex items-center gap-1.5 text-sm ${accent} hover:text-white font-medium transition-colors`}
                >
                  Register your interest <ArrowUpRight size={15} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
