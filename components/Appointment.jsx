'use client';

import { motion } from 'framer-motion';
import { Clock, Phone, MapPin, CalendarCheck, Scissors, Star, CreditCard, CheckCircle2 } from 'lucide-react';

const hours = [
  { day: 'Monday – Friday', time: '11:00 AM – 7:00 PM' },
  { day: 'Saturday', time: '11:00 AM – 8:00 PM' },
  { day: 'Sunday', time: '11:00 AM – 7:00 PM' },
];

const timeSlots = [
  ['11:00 AM', '12:00 PM', '1:00 PM'],
  ['2:00 PM', '3:00 PM', '4:00 PM'],
  ['5:00 PM', '6:00 PM'],
];

const steps = [
  { icon: Scissors, title: 'Select Service', desc: 'Choose from makeup, hair, skincare & more' },
  { icon: Clock, title: 'Pick a Time', desc: 'Select a date and time that suits you' },
  { icon: CreditCard, title: 'Confirm Booking', desc: 'Get instant confirmation via WhatsApp' },
  { icon: Star, title: 'Visit & Glow', desc: 'Walk in, relax, and leave looking stunning' },
];

const branch = {
  city: 'Karachi — P.E.C.H.S.',
  phone: '0321 3314177',
  address: 'Z173, Block 2, P.E.C.H.S., Karachi',
};

export default function Appointment() {
  return (
    <section id="appointment" className="py-20 bg-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-gold-500 text-xs uppercase tracking-[0.25em] font-medium mb-3">Book Your Visit</p>
          <h2 className="font-heading text-4xl md:text-5xl text-white mb-4">How It Works</h2>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-6" />
          <p className="text-white/50 max-w-xl mx-auto">
            Booking your appointment is quick and easy — just follow these simple steps
          </p>
        </div>

        {/* 4-Step Process */}
        <div className="grid md:grid-cols-4 gap-6 mb-20">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-7 border border-white/10 text-center group hover:bg-white/10 transition-all duration-300"
              >
                {/* Step number */}
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-gold-500 rounded-full flex items-center justify-center text-black text-sm font-bold">
                  {i + 1}
                </div>
                {/* Connector line */}
                {i < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-px bg-gold-500/40" />
                )}
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gold-500/10 flex items-center justify-center group-hover:bg-gold-500/20 transition-colors">
                  <Icon size={24} className="text-gold-500" />
                </div>
                <h3 className="font-heading text-lg text-white mb-2">{step.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Section: Time Slots + Working Hours + Branch */}
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Time Slots */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10"
          >
            <div className="flex items-center gap-2 mb-6">
              <CalendarCheck size={20} className="text-gold-500" />
              <h3 className="font-heading text-xl text-white">Available Time Slots</h3>
            </div>
            <p className="text-white/40 text-sm mb-5">Today — {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</p>
            <div className="space-y-3">
              {timeSlots.flat().map((slot) => (
                <button
                  key={slot}
                  className="w-full py-3 px-4 rounded-lg border border-white/10 bg-white/5 text-white/70 hover:border-gold-500 hover:text-gold-500 hover:bg-gold-500/5 transition-all duration-300 text-sm font-medium"
                >
                  {slot}
                </button>
              ))}
            </div>
            <div className="mt-6 pt-5 border-t border-white/10">
              <a
                href="tel:+923213314177"
                className="w-full inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-600 text-black font-bold py-3.5 rounded-lg transition-all duration-300 text-sm uppercase tracking-wider"
              >
                <Phone size={16} />
                Call to Book Now
              </a>
            </div>
          </motion.div>

          {/* Working Hours */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10"
          >
            <div className="flex items-center gap-2 mb-6">
              <Clock size={20} className="text-gold-500" />
              <h3 className="font-heading text-xl text-white">Working Hours</h3>
            </div>
            <div className="space-y-4">
              {hours.map((schedule) => (
                <div
                  key={schedule.day}
                  className="flex items-center justify-between py-4 border-b border-white/10 last:border-b-0"
                >
                  <span className="text-white/80 font-medium text-sm">{schedule.day}</span>
                  <span className="text-gold-500 font-semibold text-sm">{schedule.time}</span>
                </div>
              ))}
            </div>

            {/* Branch Info */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <MapPin size={16} className="text-gold-500" />
                <h4 className="font-heading text-base text-white">{branch.city}</h4>
              </div>
              <p className="text-white/40 text-sm mb-1">{branch.address}</p>
              <div className="flex items-center gap-2 text-white/40 text-sm">
                <Phone size={12} />
                <span>{branch.phone}</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative overflow-hidden rounded-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=600&h=800&q=80"
              alt="Salon interior"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <h3 className="font-heading text-2xl text-white mb-2">Ready to Glow?</h3>
              <p className="text-white/60 text-sm mb-6 leading-relaxed">
                Walk in or call us — our team is ready to make you look and feel your absolute best.
              </p>
              <div className="space-y-3">
                <a
                  href="tel:+923213314177"
                  className="w-full inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-600 text-black font-bold py-3.5 rounded-lg transition-all duration-300 text-sm uppercase tracking-wider"
                >
                  <Phone size={16} />
                  0321 3314177
                </a>
                <a
                  href="https://wa.me/923213314177"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 border-2 border-white/20 hover:border-gold-500 text-white hover:text-gold-400 font-semibold py-3.5 rounded-lg transition-all duration-300 text-sm uppercase tracking-wider"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
