'use client';

import { MapPin, Phone, Instagram, Facebook, Mail, ArrowUp, Clock, Heart, Sparkles } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-14">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Sparkles size={18} className="text-gold-500" />
                <span className="text-gold-500 text-xs uppercase tracking-[0.2em] font-medium">Stay Connected</span>
              </div>
              <h3 className="font-heading text-2xl md:text-3xl text-white mb-2">
                Want to get updates on Hair & Wellness news?
              </h3>
              <p className="text-white/50 text-sm">Subscribe to our newsletter for exclusive offers, beauty tips & seasonal promotions.</p>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 md:w-80 bg-white/5 border border-white/20 rounded-lg px-5 py-4 text-white placeholder-white/40 focus:outline-none focus:border-gold-500 transition-colors"
              />
              <button className="bg-gold-500 hover:bg-gold-600 text-black font-bold px-8 py-4 rounded-lg transition-all duration-300 text-sm uppercase tracking-wider shrink-0">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-[1.5fr_1fr_1fr_1.2fr] gap-14">
          {/* Brand */}
          <div>
            <div className="mb-5">
              <img
                src="/zehra abass logo.jpg"
                alt="Zehra Abbas Salon"
                className="h-16 md:h-20 w-auto object-contain"
              />
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              A women-owned salon known for bridal artistry, hair colour and calm,
              attentive service in the heart of Karachi. We believe every woman
              deserves to feel beautiful, confident and pampered.
            </p>
            <div className="flex gap-3 mb-6">
              <a href="#" className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 hover:text-black transition-all duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 hover:text-black transition-all duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 hover:text-black transition-all duration-300">
                <Mail size={18} />
              </a>
            </div>
            <div className="flex items-center gap-2 text-white/40 text-xs">
              <Heart size={12} className="text-gold-500" />
              <span>Made with love for beauty</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg text-white mb-5 relative">
              Quick Links
              <div className="w-8 h-0.5 bg-gold-500 mt-2" />
            </h4>
            <ul className="space-y-3.5">
              <li><a href="#home" className="text-white/50 text-sm hover:text-gold-500 transition-colors duration-300 flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-gold-500/50" /> Home</a></li>
              <li><a href="#about" className="text-white/50 text-sm hover:text-gold-500 transition-colors duration-300 flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-gold-500/50" /> About Us</a></li>
              <li><a href="#services" className="text-white/50 text-sm hover:text-gold-500 transition-colors duration-300 flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-gold-500/50" /> Our Services</a></li>
              <li><a href="#reviews" className="text-white/50 text-sm hover:text-gold-500 transition-colors duration-300 flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-gold-500/50" /> Client Reviews</a></li>
              <li><a href="/book" className="text-white/50 text-sm hover:text-gold-500 transition-colors duration-300 flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-gold-500/50" /> Book Appointment</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg text-white mb-5 relative">
              Our Services
              <div className="w-8 h-0.5 bg-gold-500 mt-2" />
            </h4>
            <ul className="space-y-3.5">
              <li><a href="#services" className="text-white/50 text-sm hover:text-gold-500 transition-colors duration-300 flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-gold-500/50" /> Bridal Makeup</a></li>
              <li><a href="#services" className="text-white/50 text-sm hover:text-gold-500 transition-colors duration-300 flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-gold-500/50" /> Party Makeup</a></li>
              <li><a href="#services" className="text-white/50 text-sm hover:text-gold-500 transition-colors duration-300 flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-gold-500/50" /> Hair Colour & Balayage</a></li>
              <li><a href="#services" className="text-white/50 text-sm hover:text-gold-500 transition-colors duration-300 flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-gold-500/50" /> Hair Styling & Treatments</a></li>
              <li><a href="#services" className="text-white/50 text-sm hover:text-gold-500 transition-colors duration-300 flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-gold-500/50" /> Facials & Hydrafacial</a></li>
              <li><a href="#services" className="text-white/50 text-sm hover:text-gold-500 transition-colors duration-300 flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-gold-500/50" /> Our Studio</a></li>
            </ul>
          </div>

          {/* Branch & Contact */}
          <div>
            <h4 className="font-heading text-lg text-white mb-5 relative">
              Visit Us
              <div className="w-8 h-0.5 bg-gold-500 mt-2" />
            </h4>

            {/* Branch */}
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10 mb-5">
              <div className="flex items-center gap-2 mb-2">
                <MapPin size={16} className="text-gold-500" />
                <p className="text-gold-500 text-sm font-semibold">Karachi — P.E.C.H.S.</p>
              </div>
              <p className="text-white/50 text-sm leading-relaxed">Z173, Block 2, P.E.C.H.S., Karachi</p>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center">
                <Phone size={16} className="text-gold-500" />
              </div>
              <div>
                <p className="text-white/40 text-xs">Call Us</p>
                <a href="tel:+923213314177" className="text-white text-sm font-medium hover:text-gold-500 transition-colors">0321 3314177</a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center">
                <Clock size={16} className="text-gold-500" />
              </div>
              <div>
                <p className="text-white/40 text-xs">Working Hours</p>
                <p className="text-white text-sm">Mon – Sun: 11AM – 7PM</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center">
                <Mail size={16} className="text-gold-500" />
              </div>
              <div>
                <p className="text-white/40 text-xs">Email Us</p>
                <a href="mailto:info@zehraabbassalon.com" className="text-white text-sm hover:text-gold-500 transition-colors">info@zehraabbassalon.com</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            © {new Date().getFullYear()} Zehra Abbas Salon. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <p className="text-white/30 text-sm">Cash payments only · Appointment recommended</p>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 hover:text-black transition-all duration-300"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
