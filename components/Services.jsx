'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'Bridal Makeup',
    desc: 'Nikkah, Mehndi, Baraat and Valima looks built around your features.',
    image: 'https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=600&h=400&q=80',
    icon: '💄',
  },
  {
    title: 'Party Makeup',
    desc: 'Soft-glam or full glitter finish for your next celebration.',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&h=400&q=80',
    icon: '✨',
  },
  {
    title: 'Hair Colour & Balayage',
    desc: 'Fashion colours, root touch-ups and hand-painted balayage.',
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=600&h=400&q=80',
    icon: '🎨',
  },
  {
    title: 'Keratin Treatment',
    desc: 'Frizz-free, salon-fresh hair that lasts for months.',
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=600&h=400&q=80',
    icon: '💇',
  },
  {
    title: 'Facials & Hydrafacial',
    desc: 'Deep-cleansing facials to leave your skin glowing.',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&h=400&q=80',
    icon: '🌸',
  },
  {
    title: 'Body Waxing',
    desc: 'Gentle, professional hair removal in private rooms.',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&h=400&q=80',
    icon: '🧴',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="section-subtitle text-gold-500 mb-3">Our Services</p>
          <h2 className="section-title">We Are Proud Of Our Service</h2>
          <p className="text-text-light mt-4 max-w-2xl mx-auto">
            Explore our comprehensive range of beauty services designed to enhance your natural beauty
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative h-80 rounded-xl overflow-hidden cursor-pointer"
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 transform transition-transform duration-300">
                <div className="text-3xl mb-3">{service.icon}</div>
                <h3 className="font-heading text-2xl text-white mb-2">{service.title}</h3>
                <p className="text-white/70 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {service.desc}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-gold-500 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  Read More <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
