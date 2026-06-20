import React from 'react';
import { motion } from 'motion/react';
import { MessageSquareShare } from 'lucide-react';

export default function FloatingWhatsApp() {
  const whatsappUrl = 'https://wa.me/919876543210?text=Hello%20Swapnil%20Graphics%20%26%20Printing%2C%20I%20am%20interested%20in%20high-quality%20custom%20graphics%20and%20printing%20services.%20Could%20we/discuss%20a%20project%3F';

  return (
    <div className="fixed bottom-6 right-6 z-40 group">
      {/* Absolute Pulsing Glow Rings */}
      <motion.div
        animate={{
          scale: [1, 1.35, 1],
          opacity: [0.6, 0, 0.6],
        }}
        transition={{
          duration: 2.2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute inset-0 bg-[#25D366] rounded-full blur-[6px] -z-10"
      />
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute inset-0 bg-[#25D366]/40 rounded-full -z-10"
      />

      {/* Floating Tooltip Label */}
      <span className="absolute right-16 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-stone-900 border border-white/10 text-white text-[11px] font-bold tracking-wider rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap uppercase">
        Enquire on WhatsApp
      </span>

      {/* Actual WhatsApp link anchor */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 active:scale-90"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquareShare className="w-6 h-6 stroke-[2.25]" />
      </a>
    </div>
  );
}
