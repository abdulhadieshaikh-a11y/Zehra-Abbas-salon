'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function FloatingContact() {
  return (
    <motion.a
      href="https://wa.me/923213314177"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 0.5 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white pl-4 pr-5 py-3.5 shadow-[0_10px_30px_-8px_rgba(37,211,102,0.5)] hover:shadow-[0_10px_40px_-8px_rgba(37,211,102,0.7)] transition-all duration-300"
      aria-label="Message on WhatsApp"
    >
      <motion.div
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <MessageCircle size={20} fill="white" className="text-[#25D366]" />
      </motion.div>
      <span className="text-sm font-semibold hidden sm:inline">WhatsApp</span>
    </motion.a>
  );
}
