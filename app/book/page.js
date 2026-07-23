'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowLeft, Phone, MapPin, Clock, CalendarCheck, Send,
  User, Mail, MessageSquare, CheckCircle2, Sparkles, Scissors
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const services = [
  'Bridal Makeup',
  'Party Makeup',
  'Hair Colour & Balayage',
  'Facials & Hydrafacial',
  'Hair Styling & Treatments',
];

const timeSlots = [
  '11:00 AM', '12:00 PM', '1:00 PM',
  '2:00 PM', '3:00 PM', '4:00 PM',
  '5:00 PM', '6:00 PM',
];

const hours = [
  { day: 'Monday – Friday', time: '11:00 AM – 7:00 PM' },
  { day: 'Saturday', time: '11:00 AM – 8:00 PM' },
  { day: 'Sunday', time: '11:00 AM – 7:00 PM' },
];

export default function BookPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `Assalam o Alaikum! I'd like to book an appointment.\n\n` +
      `Name: ${form.name}\n` +
      `Phone: ${form.phone}\n` +
      (form.email ? `Email: ${form.email}\n` : '') +
      `Service: ${form.service}\n` +
      `Date: ${form.date}\n` +
      `Time: ${form.time}\n` +
      (form.notes ? `Notes: ${form.notes}\n` : '') +
      `\nPlease confirm my booking. JazakAllah!`;

    const url = `https://wa.me/923213314177?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
    setSubmitted(true);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <>
      <Header />

      <main className="bg-warm-gray min-h-screen">
        {/* Hero Banner */}
        <section className="bg-black py-16 md:py-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }} />
          </div>
          <div className="max-w-7xl mx-auto px-6 relative">
            <Link href="/" className="inline-flex items-center gap-2 text-white/50 hover:text-gold-500 transition-colors text-sm mb-6">
              <ArrowLeft size={16} />
              Back to Home
            </Link>
            <div className="flex items-center gap-3 mb-3">
              <CalendarCheck size={20} className="text-gold-500" />
              <span className="text-gold-500 text-xs uppercase tracking-[0.25em] font-medium">Book Your Appointment</span>
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white mb-4">
              Let&apos;s Make You <span className="text-gold-500">Glow</span>
            </h1>
            <p className="text-white/50 max-w-lg text-base md:text-lg leading-relaxed">
              Fill in the details below and we&apos;ll confirm your booking via WhatsApp within minutes.
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12 md:py-20">
          <div className="max-w-7xl mx-auto px-6">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-lg mx-auto text-center py-20"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gold-500/10 flex items-center justify-center">
                  <CheckCircle2 size={40} className="text-gold-500" />
                </div>
                <h2 className="font-heading text-3xl text-black mb-3">Booking Sent!</h2>
                <p className="text-text-light mb-8 leading-relaxed">
                  Your appointment request has been sent via WhatsApp. We&apos;ll confirm your booking shortly. JazakAllah!
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', email: '', service: '', date: '', time: '', notes: '' }); }}
                  className="bg-black hover:bg-gold-500 hover:text-black text-white font-bold px-8 py-3.5 rounded transition-all duration-300 text-sm uppercase tracking-wider"
                >
                  Book Another
                </button>
              </motion.div>
            ) : (
              <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-14">
                {/* Left: Booking Form */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-10">
                    <div className="flex items-center gap-3 mb-8">
                      <div className="w-11 h-11 rounded-full bg-gold-500/10 flex items-center justify-center">
                        <Sparkles size={20} className="text-gold-500" />
                      </div>
                      <div>
                        <h2 className="font-heading text-2xl text-black">Booking Details</h2>
                        <p className="text-text-light text-sm">Fill in your information below</p>
                      </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      {/* Name + Phone Row */}
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-text-dark mb-1.5">
                            Full Name <span className="text-red-400">*</span>
                          </label>
                          <div className="relative">
                            <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-light" />
                            <input
                              type="text"
                              name="name"
                              required
                              value={form.name}
                              onChange={handleChange}
                              placeholder="Your name"
                              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-black text-sm focus:outline-none focus:border-gold-500 focus:bg-white transition-all"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-text-dark mb-1.5">
                            Phone Number <span className="text-red-400">*</span>
                          </label>
                          <div className="relative">
                            <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-light" />
                            <input
                              type="tel"
                              name="phone"
                              required
                              value={form.phone}
                              onChange={handleChange}
                              placeholder="03XX XXXXXXX"
                              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-black text-sm focus:outline-none focus:border-gold-500 focus:bg-white transition-all"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-sm font-medium text-text-dark mb-1.5">
                          Email <span className="text-text-light text-xs">(optional)</span>
                        </label>
                        <div className="relative">
                          <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-light" />
                          <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="you@example.com"
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-black text-sm focus:outline-none focus:border-gold-500 focus:bg-white transition-all"
                          />
                        </div>
                      </div>

                      {/* Service Selection */}
                      <div>
                        <label className="block text-sm font-medium text-text-dark mb-1.5">
                          Select Service <span className="text-red-400">*</span>
                        </label>
                        <div className="relative">
                          <Scissors size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-light" />
                          <select
                            name="service"
                            required
                            value={form.service}
                            onChange={handleChange}
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-black text-sm focus:outline-none focus:border-gold-500 focus:bg-white transition-all appearance-none cursor-pointer"
                          >
                            <option value="">Choose a service...</option>
                            {services.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Date + Time Row */}
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-text-dark mb-1.5">
                            Preferred Date <span className="text-red-400">*</span>
                          </label>
                          <div className="relative">
                            <CalendarCheck size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-light" />
                            <input
                              type="date"
                              name="date"
                              required
                              min={today}
                              value={form.date}
                              onChange={handleChange}
                              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-black text-sm focus:outline-none focus:border-gold-500 focus:bg-white transition-all cursor-pointer"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-text-dark mb-1.5">
                            Preferred Time <span className="text-red-400">*</span>
                          </label>
                          <div className="relative">
                            <Clock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-light" />
                            <select
                              name="time"
                              required
                              value={form.time}
                              onChange={handleChange}
                              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-black text-sm focus:outline-none focus:border-gold-500 focus:bg-white transition-all appearance-none cursor-pointer"
                            >
                              <option value="">Select time...</option>
                              {timeSlots.map((t) => (
                                <option key={t} value={t}>{t}</option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>

                      {/* Notes */}
                      <div>
                        <label className="block text-sm font-medium text-text-dark mb-1.5">
                          Special Requests <span className="text-text-light text-xs">(optional)</span>
                        </label>
                        <div className="relative">
                          <MessageSquare size={16} className="absolute left-3.5 top-3.5 text-text-light" />
                          <textarea
                            name="notes"
                            value={form.notes}
                            onChange={handleChange}
                            rows={3}
                            placeholder="Any special requests or preferences..."
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-black text-sm focus:outline-none focus:border-gold-500 focus:bg-white transition-all resize-none"
                          />
                        </div>
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        className="w-full bg-gold-500 hover:bg-gold-600 text-black font-bold py-4 rounded-xl transition-all duration-300 text-sm uppercase tracking-wider flex items-center justify-center gap-2"
                      >
                        <Send size={16} />
                        Send Booking via WhatsApp
                      </button>

                      <p className="text-center text-text-light text-xs">
                        You&apos;ll be redirected to WhatsApp to confirm your booking
                      </p>
                    </form>
                  </div>
                </motion.div>

                {/* Right: Map + Info */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  className="space-y-6"
                >
                  {/* Google Map */}
                  <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-100">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.0!2d67.0659!3d24.8607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33f0d9e4e6e6f%3A0x1234567890abcdef!2sP.E.C.H.S.%2C%20Karachi!5e0!3m2!1sen!2spk!4v1700000000000!5m2!1sen!2spk"
                      width="100%"
                      height="300"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Zehra Abbas Salon Location"
                      className="w-full"
                    />
                  </div>

                  {/* Location Card */}
                  <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-7">
                    <div className="flex items-center gap-2 mb-5">
                      <MapPin size={18} className="text-gold-500" />
                      <h3 className="font-heading text-xl text-black">Our Location</h3>
                    </div>
                    <p className="text-text-dark font-medium text-sm mb-1">Z173, Block 2, P.E.C.H.S.</p>
                    <p className="text-text-light text-sm mb-4">Karachi, Pakistan</p>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=P.E.C.H.S.+Karachi+Pakistan"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-gold-500 hover:text-gold-600 text-sm font-semibold transition-colors"
                    >
                      <MapPin size={14} />
                      Open in Google Maps
                    </a>
                  </div>

                  {/* Working Hours */}
                  <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-7">
                    <div className="flex items-center gap-2 mb-5">
                      <Clock size={18} className="text-gold-500" />
                      <h3 className="font-heading text-xl text-black">Working Hours</h3>
                    </div>
                    <div className="space-y-3">
                      {hours.map((h) => (
                        <div key={h.day} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                          <span className="text-text-dark text-sm font-medium">{h.day}</span>
                          <span className="text-gold-500 text-sm font-semibold">{h.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Call */}
                  <div className="bg-black rounded-2xl p-7 flex items-center gap-5">
                    <div className="w-14 h-14 rounded-full bg-gold-500/20 flex items-center justify-center shrink-0">
                      <Phone size={22} className="text-gold-500" />
                    </div>
                    <div>
                      <p className="text-white/50 text-xs uppercase tracking-wider mb-1">Prefer to call?</p>
                      <a href="tel:+923213314177" className="text-white text-lg font-heading hover:text-gold-500 transition-colors">
                        0321 3314177
                      </a>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
