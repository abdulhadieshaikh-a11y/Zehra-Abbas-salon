'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const services = [
  {
    title: 'Bridal Makeup',
    image: 'https://images.unsplash.com/photo-1596178060671-7a80dc8059ea?auto=format&fit=crop&w=800&h=600&q=80',
    features: [
      'Complete Nikkah, Mehndi, Baraat & Valima looks',
      'Long-wearing 12+ hour formula',
      'HD & Airbrush makeup available',
      'Custom look consultation included',
      'Touch-up kit provided',
    ],
  },
  {
    title: 'Party Makeup',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&h=600&q=80',
    features: [
      'Soft-glam to full glam options',
      'Eid, birthday & event ready',
      'Professional contouring & highlighting',
      'Eye makeup from natural to dramatic',
      'Premium branded products only',
    ],
  },
  {
    title: 'Hair Colour & Balayage',
    image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&h=600&q=80',
    features: [
      'Root touch-ups & full colour',
      'Hand-painted balayage highlights',
      'Fashion colours & pastels',
      'Ammonia-free options available',
      'Colour consultation included',
    ],
  },
  {
    title: 'Keratin & Smoothening',
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&h=600&q=80',
    features: [
      'Frizz-free results for 3-5 months',
      'Brazilian & Japanese treatments',
      'Hair-friendly keratin formulas',
      'Aftercare guidance provided',
      'All hair types welcome',
    ],
  },
  {
    title: 'Facials & Hydrafacial',
    image: 'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=800&h=600&q=80',
    features: [
      'Deep cleansing & hydration facials',
      'Hydrafacial for instant glow',
      'Anti-aging & acne treatments',
      'Face massage & lymphatic drainage',
      'Customised for your skin type',
    ],
  },
  {
    title: 'Waxing & Hair Removal',
    image: 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=800&h=600&q=80',
    features: [
      'Full body waxing services',
      'Rica wax for sensitive skin',
      'Eyebrow shaping & threading',
      'Upper lip & face threading',
      'Hygienic private rooms',
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-warm-gray">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-gold-500 text-xs uppercase tracking-[0.25em] font-medium mb-3">Explore Our Services</p>
          <h2 className="font-heading text-4xl md:text-5xl text-black mb-4">
            We Are Proud Of Our Service
          </h2>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-6" />
          <p className="text-text-light max-w-2xl mx-auto leading-relaxed">
            From bridal artistry to everyday pampering — we offer a complete range of beauty 
            services using premium products and experienced professionals who truly care about 
            your look.
          </p>
        </div>

        {/* Services */}
        <div className="space-y-16">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className={`grid md:grid-cols-2 gap-12 items-center`}
            >
              {/* Image */}
              <div className={`relative rounded-2xl overflow-hidden shadow-2xl ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-80 md:h-[26rem] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="bg-gold-500 text-black text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                    Popular Service
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className={`${i % 2 === 1 ? 'md:order-1' : ''}`}>
                <h3 className="font-heading text-3xl md:text-4xl text-black mb-3">{service.title}</h3>
                <div className="w-12 h-0.5 bg-gold-500 mb-6" />
                <ul className="space-y-3.5 mb-8">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-gold-500 flex items-center justify-center mt-0.5 shrink-0">
                        <Check size={12} className="text-black" />
                      </div>
                      <span className="text-text-light text-[15px] leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#appointment"
                  className="inline-flex items-center gap-2 bg-black hover:bg-gold-500 hover:text-black text-white font-bold px-8 py-3.5 rounded transition-all duration-300 text-sm uppercase tracking-wider"
                >
                  Book This Service
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
