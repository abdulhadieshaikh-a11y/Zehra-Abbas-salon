'use client';

import { motion } from 'framer-motion';
import { Clock, Phone, MapPin, CalendarCheck } from 'lucide-react';

const hours = [
  { day: 'Monday - Friday', time: '11:00 AM – 7:00 PM' },
  { day: 'Saturday', time: '11:00 AM – 8:00 PM' },
  { day: 'Sunday', time: '11:00 AM – 7:00 PM' },
];

const branches = [
  { city: 'Karachi', phone: '0321 3314177', address: 'Z173, Block 2, P.E.C.H.S.' },
  { city: 'Lahore', phone: 'Coming Soon', address: 'Opening Soon' },
  { city: 'Dubai', phone: 'Coming Soon', address: 'Opening Soon' },
];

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
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Working Hours */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-gold-500 text-sm uppercase tracking-widest mb-3">Working Hours</p>
            <h2 className="font-heading text-4xl md:text-5xl text-white mb-8">
              Opening Hours
            </h2>
            
            <div className="space-y-4">
              {hours.map((schedule) => (
                <div
                  key={schedule.day}
                  className="flex items-center justify-between py-4 border-b border-white/10"
                >
                  <div className="flex items-center gap-3">
                    <Clock size={18} className="text-gold-500" />
                    <span className="text-white font-medium">{schedule.day}</span>
                  </div>
                  <span className="text-white/70">{schedule.time}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Appointment Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-gold-500 text-sm uppercase tracking-widest mb-3">Get In Touch</p>
            <h2 className="font-heading text-4xl md:text-5xl text-white mb-8">
              Book An Appointment
            </h2>

            <div className="space-y-6 mb-8">
              {branches.map((branch) => (
                <div
                  key={branch.city}
                  className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10"
                >
                  <h3 className="font-heading text-xl text-gold-500 mb-2">{branch.city}</h3>
                  <div className="flex items-center gap-2 text-white/70 text-sm mb-1">
                    <Phone size={14} />
                    <span>{branch.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/70 text-sm">
                    <MapPin size={14} />
                    <span>{branch.address}</span>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="tel:+923213314177"
              className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-black font-semibold px-8 py-4 rounded transition-all duration-300"
            >
              <CalendarCheck size={18} />
              Book an Appointment
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
