'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, Award, Users, Heart, Star, Scissors, Sparkles, Shield, Gem, ArrowRight, Phone } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const values = [
  {
    icon: Scissors,
    title: 'Artistry Excellence',
    desc: 'Every look is crafted with precision, passion, and years of trained expertise — from subtle everyday glam to show-stopping bridal transformations.',
  },
  {
    icon: Sparkles,
    title: 'Premium Products Only',
    desc: "We exclusively use international brands — Huda Beauty, MAC, Charlotte Tilbury, Olaplex, L'Oréal Professional, Dermalogica — because your skin and hair deserve nothing but the best.",
  },
  {
    icon: Heart,
    title: 'Genuine Care',
    desc: "We don't just do hair and makeup — we build relationships. Every consultation is personal, every treatment is tailored, and every client leaves feeling truly cared for.",
  },
  {
    icon: Shield,
    title: 'Hygiene & Safety',
    desc: 'Sanitised tools, single-use disposables where needed, and the highest hygiene standards — because your health and safety are non-negotiable.',
  },
];

const timeline = [
  { year: '2014', title: 'The Beginning', desc: 'Zehra Abbas started with a small studio in P.E.C.H.S., Karachi, driven by a passion for bridal artistry and a vision to create a luxury beauty experience accessible to every woman.' },
  { year: '2016', title: 'Growing Reputation', desc: 'Word spread fast. Our bridal work started getting featured on social media, and we expanded to a larger space with dedicated sections for hair, skin, and makeup.' },
  { year: '2019', title: 'Team of 30+', desc: 'We grew from a solo artist to a team of 30+ trained professionals — each handpicked for their skill, warmth, and dedication to the craft.' },
  { year: '2022', title: '50+ Artists & Counting', desc: "With over 10,000 happy clients and a team of 50+ artists, Zehra Abbas Salon became one of Karachi's most trusted names in beauty." },
  { year: '2024', title: 'The Legacy Continues', desc: 'Today, we continue to push boundaries — introducing new treatments, mentoring upcoming artists, and making every client feel like the best version of themselves.' },
];

const stats = [
  { icon: Award, num: '4.8/5', label: 'Average Rating' },
  { icon: Users, num: '50+', label: 'Expert Artists' },
  { icon: Heart, num: '10K+', label: 'Happy Clients' },
  { icon: Star, num: '1,063', label: 'Reviews' },
];

export default function AboutPage() {
  return (
    <main className="relative">
      <Header />

      {/* Hero Banner */}
      <section className="relative h-[60vh] min-h-[480px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1920&h=900&q=80"
            alt="Zehra Abbas Salon"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 w-full pb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-gold-500 hover:text-gold-400 text-sm font-medium mb-8 transition-colors group"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>
            <div className="inline-flex items-center gap-2 bg-gold-500/20 backdrop-blur-sm border border-gold-500/30 rounded-full px-5 py-2 mb-6">
              <Gem size={14} className="text-gold-500" />
              <span className="text-gold-500 text-xs font-semibold uppercase tracking-wider">Since 2014</span>
            </div>
            <h1 className="font-heading text-5xl md:text-7xl text-white mb-5 leading-[1.1]">
              Our <span className="text-gold-500">Story</span>
            </h1>
            <div className="w-20 h-1 bg-gold-500 mb-6" />
            <p className="text-white/60 text-lg max-w-xl leading-relaxed">
              More than a salon — a journey of passion, artistry, and empowering women to feel their absolute best.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-5 py-2 mb-6">
                <span className="text-gold-500 text-xs font-semibold uppercase tracking-wider">How it all started</span>
              </div>
              <h2 className="font-heading text-4xl md:text-5xl text-black mb-6 leading-[1.15]">
                It All Started With <span className="text-gold-500">A Dream</span>
              </h2>
              <div className="w-20 h-1 bg-gold-500 mb-8" />
              <div className="space-y-5">
                <p className="text-text-light leading-relaxed text-[17px]">
                  Zehra Abbas Salon was born from a simple yet powerful belief — that every woman
                  deserves to feel beautiful, confident, and cared for. What started as a small
                  studio in the heart of P.E.C.H.S., Karachi, has now grown into one of the
                  city's most beloved beauty destinations.
                </p>
                <p className="text-text-light leading-relaxed text-[17px]">
                  Our founder, Zehra Abbas, began her journey as a self-taught makeup artist with
                  a passion for bridal artistry. She spent years perfecting her craft — learning
                  from international artists, experimenting with techniques, and understanding
                  what truly makes a woman feel her best. Her vision was clear: create a space
                  where luxury meets warmth, where every client is treated like family, and where
                  artistry speaks for itself.
                </p>
                <p className="text-text-light leading-relaxed text-[17px]">
                  Today, that vision lives on through our team of 50+ dedicated professionals who
                  share the same passion, the same attention to detail, and the same commitment
                  to making every visit a transformative experience. We've had the honour of
                  being part of thousands of weddings, celebrations, and special moments — and
                  each one holds a special place in our hearts.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&h=1000&q=80"
                  alt="Zehra Abbas - Founder"
                  className="w-full h-[550px] object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-black text-white px-10 py-7 rounded-xl shadow-2xl border border-gold-500/20">
                <p className="font-heading text-4xl text-gold-500">10+</p>
                <p className="text-xs uppercase tracking-wider text-white/70 mt-1">Years of Excellence</p>
              </div>
              {/* Floating accent */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-gold-500/10 rounded-2xl -z-10" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gold-500/5 rounded-full -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 bg-warm-gray">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-5 py-2 mb-6">
              <span className="text-gold-500 text-xs font-semibold uppercase tracking-wider">What we stand for</span>
            </div>
            <h2 className="font-heading text-4xl md:text-5xl text-black mb-4">Our Values</h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, i) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-2xl p-10 shadow-lg hover:shadow-xl transition-all duration-300 group border border-gray-100 hover:border-gold-500/20"
                >
                  <div className="w-16 h-16 bg-gold-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gold-500/20 transition-colors">
                    <Icon size={28} className="text-gold-500" />
                  </div>
                  <h3 className="font-heading text-2xl text-black mb-4">{value.title}</h3>
                  <p className="text-text-light leading-relaxed text-[15px]">{value.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-5 py-2 mb-6">
              <span className="text-gold-500 text-xs font-semibold uppercase tracking-wider">Our journey</span>
            </div>
            <h2 className="font-heading text-4xl md:text-5xl text-black mb-4">Milestones That Matter</h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto" />
          </div>

          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold-500/40 via-gold-500/20 to-transparent -translate-x-1/2" />

            <div className="space-y-16">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-start gap-8 ${
                    i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-6 md:left-1/2 w-5 h-5 bg-gold-500 rounded-full -translate-x-1/2 mt-1 z-10 ring-4 ring-white shadow-lg" />

                  {/* Content */}
                  <div className={`ml-14 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-14 md:text-right' : 'md:pl-14'}`}>
                    <span className="inline-block bg-black text-gold-500 text-sm font-bold px-5 py-1.5 rounded-full mb-4 border border-gold-500/20">
                      {item.year}
                    </span>
                    <h3 className="font-heading text-2xl text-black mb-3">{item.title}</h3>
                    <p className="text-text-light leading-relaxed text-[15px]">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-20 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="w-14 h-14 bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon size={24} className="text-gold-500" />
                  </div>
                  <p className="font-heading text-3xl md:text-4xl text-white mb-1">{stat.num}</p>
                  <p className="text-white/50 text-sm">{stat.label}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-5 py-2 mb-8">
              <span className="text-gold-500 text-xs font-semibold uppercase tracking-wider">Ready to glow?</span>
            </div>
            <h2 className="font-heading text-4xl md:text-5xl text-black mb-6 leading-[1.15]">
              Experience The <span className="text-gold-500">Difference</span>
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-8" />
            <p className="text-text-light text-lg mb-12 leading-relaxed max-w-2xl mx-auto">
              Whether it's your wedding day, a special celebration, or just a day you want to
              feel your best — we're here to make it happen. Book your appointment and let our
              team of experts create something beautiful for you.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/book"
                className="inline-flex items-center gap-2.5 bg-gold-500 hover:bg-gold-600 text-black font-bold px-10 py-4 rounded transition-all duration-300 text-sm uppercase tracking-wider"
              >
                Book Appointment
                <ArrowRight size={16} />
              </a>
              <Link
                href="/#services"
                className="inline-flex items-center gap-2.5 bg-black hover:bg-gold-500 hover:text-black text-white font-bold px-10 py-4 rounded transition-all duration-300 text-sm uppercase tracking-wider"
              >
                View Services
              </Link>
              <a
                href="tel:+923213314177"
                className="inline-flex items-center gap-2.5 border-2 border-gray-300 hover:border-gold-500 text-black hover:text-gold-600 font-bold px-10 py-4 rounded transition-all duration-300 text-sm uppercase tracking-wider"
              >
                <Phone size={16} />
                Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
