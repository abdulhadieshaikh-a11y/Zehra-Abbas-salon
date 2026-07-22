'use client';

import { MapPin, Phone, Instagram, Facebook, Mail, ArrowUp } from 'lucide-react';

const branches = [
  {
    city: 'Karachi — P.E.C.H.S.',
    address: 'Z173, Block 2, P.E.C.H.S., Karachi',
    phone: '0321 3314177',
  },
  {
    city: 'Lahore',
    address: 'Opening Soon',
    phone: 'Coming Soon',
  },
  {
    city: 'Dubai',
    address: 'Opening Soon',
    phone: 'Coming Soon',
  },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-heading text-2xl text-white mb-2">
                Want to get updates on Hair & Wellness news?
              </h3>
              <p className="text-white/60 text-sm">Newsletter Signup</p>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-72 bg-white/10 border border-white/20 rounded px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-gold-500"
              />
              <button className="bg-gold-500 hover:bg-gold-600 text-black font-semibold px-6 py-3 rounded transition-all duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center">
                <span className="text-black font-heading text-xl">Z</span>
              </div>
              <div>
                <h3 className="font-heading text-xl text-white">Zehra Abbas</h3>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">Makeup · Hair · Spa</p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              A women-owned salon known for bridal artistry, hair colour and calm, 
              attentive service — in Karachi, with Lahore and Dubai opening soon.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 hover:text-black transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 hover:text-black transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 hover:text-black transition-all">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg text-white mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-white/60 text-sm hover:text-gold-500 transition-colors">Home</a></li>
              <li><a href="#about" className="text-white/60 text-sm hover:text-gold-500 transition-colors">About Us</a></li>
              <li><a href="#services" className="text-white/60 text-sm hover:text-gold-500 transition-colors">Our Services</a></li>
              <li><a href="#reviews" className="text-white/60 text-sm hover:text-gold-500 transition-colors">Reviews</a></li>
              <li><a href="#contact" className="text-white/60 text-sm hover:text-gold-500 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg text-white mb-4">Our Services</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="text-white/60 text-sm hover:text-gold-500 transition-colors">Bridal Makeup</a></li>
              <li><a href="#services" className="text-white/60 text-sm hover:text-gold-500 transition-colors">Party Makeup</a></li>
              <li><a href="#services" className="text-white/60 text-sm hover:text-gold-500 transition-colors">Hair Colour</a></li>
              <li><a href="#services" className="text-white/60 text-sm hover:text-gold-500 transition-colors">Keratin Treatment</a></li>
              <li><a href="#services" className="text-white/60 text-sm hover:text-gold-500 transition-colors">Facials & Spa</a></li>
            </ul>
          </div>

          {/* Branches */}
          <div>
            <h4 className="font-heading text-lg text-white mb-4">Our Branches</h4>
            <div className="space-y-4">
              {branches.map((branch) => (
                <div key={branch.city}>
                  <p className="text-gold-500 text-sm font-medium">{branch.city}</p>
                  <p className="text-white/60 text-xs mt-1">{branch.address}</p>
                  <p className="text-white/60 text-xs">{branch.phone}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Zehra Abbas Salon. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <p className="text-white/40 text-sm">Cash payments only · Appointment recommended</p>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 hover:text-black transition-all"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
