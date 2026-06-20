import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, CalendarRange } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import BookingModal from './components/BookingModal';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import { Lang, useTranslation } from './i18n';

export default function App() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedServicePreset, setSelectedServicePreset] = useState('');
  const [lang, setLang] = useState<Lang>('mr'); // default Marathi

  const tr = useTranslation(lang);

  const handleOpenBookingWithPreset = (serviceName: string) => {
    setSelectedServicePreset(serviceName);
    setIsBookingModalOpen(true);
  };

  const handleOpenBookingGeneral = () => {
    setSelectedServicePreset('');
    setIsBookingModalOpen(true);
  };

  const toggleLang = () => setLang(prev => prev === 'en' ? 'mr' : 'en');

  return (
    <div className="relative min-h-screen bg-white text-stone-900 font-sans selection:bg-gold/30 selection:text-stone-900 antialiased overflow-x-hidden">
      
      {/* 1. Sticky Navigation Menu */}
      <Navbar
        onBookDemoClick={handleOpenBookingGeneral}
        lang={lang}
        onToggleLang={toggleLang}
        tr={tr}
      />

      {/* 2. Fullscreen Hero Header block */}
      <Hero onBookDemoClick={handleOpenBookingGeneral} tr={tr} />

      {/* 3. Luxury Premium Crafted Services section */}
      <Services onBookServiceClick={handleOpenBookingWithPreset} lang={lang} tr={tr} />

      {/* 5. Gold-tinted Call-to-Action banner block */}
      <section className="relative py-28 overflow-hidden z-10">
        {/* Full-width premium gold-tinted gradient section background */}
        <div className="absolute inset-0 bg-gradient-to-br from-stone-950 via-amber-950/90 to-stone-950" />
        
        {/* Soft elegant glowing ring background design */}
        <div className="absolute left-[35%] top-[-20%] w-[350px] h-[350px] bg-gold/15 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute right-[-10%] bottom-[-10%] w-[400px] h-[400px] bg-gold/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 flex flex-col items-center">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 text-gold border border-gold/25 mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span className="font-sans text-[10px] font-bold tracking-[0.12em] uppercase">{tr.ctaLabel}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-extrabold text-[clamp(2.2rem,5vw,3.6rem)] leading-tight text-white tracking-tight mb-6"
          >
            {tr.ctaTitle}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-sm md:text-base text-stone-300 leading-relaxed font-semibold max-w-xl mb-12"
          >
            {tr.ctaSubtitle}
          </motion.p>

          <motion.button
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            onClick={handleOpenBookingGeneral}
            className="relative px-10 py-4 bg-gradient-to-r from-gold via-gold-light to-gold hover:shadow-[0_20px_50px_rgba(212,175,55,0.35)] text-stone-950 font-sans font-extrabold text-sm rounded-full transition-all duration-300 active:scale-95 flex items-center gap-2 group animate-pulse-slow"
          >
            <CalendarRange className="w-4 h-4 fill-current text-stone-950" />
            <span>{tr.ctaButton}</span>
          </motion.button>
        </div>
      </section>

      {/* 7. WhatsApp Call floating widget bottom-right */}
      <FloatingWhatsApp />

      {/* 8. Elite Professional footer block */}
      <Footer onBookClick={handleOpenBookingGeneral} tr={tr} />

      {/* 9. Popup Inquiry dialogue details modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        preferredServiceName={selectedServicePreset}
        tr={tr}
      />
    </div>
  );
}
