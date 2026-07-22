'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const pricing = [
  {
    name: 'Haircut With Blow Dry',
    price: 'Rs. 2,000',
    features: ['Professional consultation', 'Shampoo & conditioning', 'Precision cut', 'Blow dry styling'],
  },
  {
    name: 'Blow Dry & Curl',
    price: 'Rs. 2,000',
    features: ['Professional consultation', 'Shampoo & conditioning', 'Blow dry styling', 'Curl setting'],
  },
  {
    name: 'Shampoo & Set',
    price: 'Rs. 2,000',
    features: ['Deep cleansing shampoo', 'Conditioner treatment', 'Hair setting', 'Finishing products'],
  },
  {
    name: 'Haircut With Highlights',
    price: 'Rs. 2,000',
    features: ['Professional consultation', 'Precision cut', 'Color highlights', 'Styling included'],
  },
];

export default function Pricing() {
  return (
    <section className="py-20 bg-warm-gray">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="section-subtitle text-gold-500 mb-3">The Best Pricing</p>
          <h2 className="section-title">Pricing That Suits Your Needs</h2>
        </div>

        {/* Pricing Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pricing.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              <h3 className="font-heading text-xl text-black mb-2">{plan.name}</h3>
              <p className="font-heading text-3xl text-gold-500 mb-6">{plan.price}</p>
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-text-light">
                    <Check size={16} className="text-gold-500" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#appointment"
                className="block text-center bg-black hover:bg-gold-500 text-white hover:text-black font-semibold py-3 rounded transition-all duration-300"
              >
                Book Now
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
