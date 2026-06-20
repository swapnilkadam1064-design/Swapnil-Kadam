import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sparkles, PhoneCall, Globe } from 'lucide-react';
import { Lang } from '../i18n';

interface NavbarProps {
  onBookDemoClick: () => void;
  lang: Lang;
  onToggleLang: () => void;
  tr: Record<string, string>;
}

export default function Navbar({ onBookDemoClick, lang, onToggleLang, tr }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: tr.navServices, href: '#services' },
    { name: tr.navAbout, href: '#footer' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'py-4 bg-white/70 backdrop-blur-md border-b border-gray-200/50 shadow-sm'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group relative z-50">
            <div className="relative w-10 h-10 rounded-xl bg-orange-50 border border-gold/40 flex items-center justify-center transition-all duration-300 group-hover:scale-110 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-gold to-yellow-100 opacity-20" />
              <span className="font-display font-medium text-lg text-gold tracking-tight">S</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg leading-tight tracking-[0.05em] text-charcoal flex items-center gap-1.5">
                SWAPNIL
                <span className="text-gold"><Sparkles className="w-3.5 h-3.5 animate-pulse" /></span>
              </span>
              <span className="text-[9px] font-semibold tracking-[0.25em] text-gray-500 uppercase">
                {lang === 'mr' ? 'ग्राफिक्स व प्रिंटिंग' : 'Graphics & Printing'}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-sans text-sm font-semibold text-charcoal/80 hover:text-gold transition-colors relative group py-2"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop Call to Action */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={onToggleLang}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-gold/30 bg-gold/5 hover:bg-gold/15 text-stone-700 font-sans font-bold text-xs transition-all duration-200 active:scale-95"
              title="Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-gold" />
              <span>{tr.navLang}</span>
            </button>
            <button
              onClick={onBookDemoClick}
              className="px-6 py-2.5 bg-charcoal text-white hover:bg-gold hover:shadow-lg hover:shadow-gold/20 font-sans font-semibold text-sm rounded-full transition-all duration-300 active:scale-95"
            >
              {tr.navBookDemo}
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-charcoal hover:text-gold transition-colors z-50"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Glass Overlay Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-45 bg-[#FFFFFF]/90 backdrop-blur-xl flex flex-col justify-start pt-28 px-8 md:hidden"
          >
            {/* Background art details */}
            <div className="absolute top-1/4 right-0 w-72 h-72 bg-gold/5 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-10 left-0 w-48 h-48 bg-gold/10 rounded-full blur-3xl -z-10" />

            <div className="flex flex-col gap-6">
              {navLinks.map((link, index) => (
                <motion.a
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{ delay: index * 0.08, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-display font-semibold text-2xl text-charcoal hover:text-gold transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ delay: navLinks.length * 0.08, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="pt-6 border-t border-gray-200/50 flex flex-col gap-4"
              >
                {/* Mobile Language Toggle */}
                <button
                  onClick={() => {
                    onToggleLang();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full py-3 border border-gold/30 bg-gold/5 text-stone-800 hover:bg-gold/15 flex items-center justify-center gap-2 font-sans font-bold text-sm rounded-full transition-all"
                >
                  <Globe className="w-4 h-4 text-gold" />
                  {tr.navLang}
                </button>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onBookDemoClick();
                  }}
                  className="w-full py-4 bg-charcoal text-white hover:bg-gold text-center font-sans font-semibold text-base rounded-full shadow-md transition-all duration-300"
                >
                  {tr.navBookDemo}
                </button>
                <a
                  href="tel:+919876543210"
                  className="w-full py-4 bg-gray-50 border border-gray-200 text-charcoal hover:bg-gray-100 flex items-center justify-center gap-2 font-sans font-semibold text-base rounded-full transition-colors"
                >
                  <PhoneCall className="w-4 h-4 text-gold" />
                  {tr.navCallDirect}
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
