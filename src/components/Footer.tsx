import React from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Twitter, 
  Linkedin, 
  ArrowUp,
  Award,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { SERVICES_DATA } from '../data';

interface FooterProps {
  onBookClick: () => void;
  tr: Record<string, string>;
}

export default function Footer({ onBookClick, tr }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="bg-stone-950 text-stone-400 pt-24 pb-8 relative overflow-hidden border-t border-white/5">
      {/* Decorative Gold overlay glow */}
      <div className="absolute right-[-10%] top-0 w-80 h-80 bg-gold/5 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute left-[-10%] bottom-0 w-[500px] h-[500px] bg-yellow-950/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Trust banners bottom full container */}
      <div className="max-w-7xl mx-auto px-6 mb-16 pb-16 border-b border-white/10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gold flex-shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-display font-bold text-white text-base">{tr.footerAgencyTitle}</h4>
            <p className="font-sans text-xs text-stone-400 mt-1">{tr.footerAgencyDesc}</p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gold flex-shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-display font-bold text-white text-base">{tr.footerQualityTitle}</h4>
            <p className="font-sans text-xs text-stone-400 mt-1">{tr.footerQualityDesc}</p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gold flex-shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-display font-bold text-white text-base">{tr.footerSpeedTitle}</h4>
            <p className="font-sans text-xs text-stone-400 mt-1">{tr.footerSpeedDesc}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* Brand Overview Column */}
        <div className="flex flex-col gap-6">
          <a href="#" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-gold/30 flex items-center justify-center">
              <span className="font-display font-bold text-lg text-gold">S</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-md text-white tracking-[0.05em] flex items-center gap-1">
                SWAPNIL <span className="text-gold"><Sparkles className="w-3 h-3" /></span>
              </span>
              <span className="text-[8px] font-semibold tracking-[0.25em] text-stone-500 uppercase">
                Graphics &amp; Printing
              </span>
            </div>
          </a>

          <p className="font-sans text-xs leading-relaxed text-stone-400">
            {tr.footerBrandDesc}
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-3.5 mt-2">
            <a href="#" className="p-2.5 rounded-full bg-white/5 hover:bg-gold hover:text-stone-950 border border-white/5 transition-all" aria-label="Instagram">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="p-2.5 rounded-full bg-white/5 hover:bg-gold hover:text-stone-950 border border-white/5 transition-all" aria-label="Twitter">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="p-2.5 rounded-full bg-white/5 hover:bg-gold hover:text-stone-950 border border-white/5 transition-all" aria-label="LinkedIn">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Navigate Column */}
        <div>
          <h4 className="font-display font-bold text-sm tracking-widest text-white uppercase mb-6 border-l-2 border-gold pl-3">
            {tr.footerCreativeServices}
          </h4>
          <ul className="space-y-3.5 font-sans text-xs">
            {SERVICES_DATA.slice(0, 5).map((srv) => (
              <li key={srv.id}>
                <a href="#services" className="hover:text-gold transition-colors font-semibold flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-700 group-hover:bg-gold" />
                  {srv.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Support Navigate Column */}
        <div>
          <h4 className="font-display font-bold text-sm tracking-widest text-white uppercase mb-6 border-l-2 border-gold pl-3">
            {tr.footerPrintScale}
          </h4>
          <ul className="space-y-3.5 font-sans text-xs">
            {SERVICES_DATA.slice(5, 10).map((srv) => (
              <li key={srv.id}>
                <a href="#services" className="hover:text-gold transition-colors font-semibold flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-700" />
                  {srv.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact and Inquiry Details Column */}
        <div className="flex flex-col gap-6">
          <h4 className="font-display font-bold text-sm tracking-widest text-white uppercase border-l-2 border-gold pl-3">
            {tr.footerTechLab}
          </h4>
          
          <div className="space-y-4 font-sans text-xs">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
              <p className="leading-relaxed text-stone-300 font-semibold">
                {tr.footerAddress}
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-gold flex-shrink-0" />
              <a href="tel:+919876543210" className="text-stone-300 hover:text-gold transition-colors font-bold text-xs">
                +91 98765 43210
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-gold flex-shrink-0" />
              <a href="mailto:swapnilkadam1064@gmail.com" className="text-stone-300 hover:text-gold transition-colors font-bold text-xs truncate">
                swapnilkadam1064@gmail.com
              </a>
            </div>
          </div>

          <button
            onClick={onBookClick}
            className="w-full py-3 bg-white/5 border border-white/10 text-white hover:bg-gold hover:text-stone-950 hover:border-gold font-sans font-bold text-xs rounded-xl transition-all"
          >
            {tr.footerScheduleBtn}
          </button>
        </div>

      </div>

      {/* Copyright Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-sans text-[11px] text-stone-500 font-bold tracking-wide">
          &copy; {new Date().getFullYear()} {tr.footerCopyright}
        </p>

        {/* Scroll back to top */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-1.5 text-[11px] font-bold text-white uppercase tracking-widest group"
        >
          <span>{tr.footerBackTop}</span>
          <div className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-stone-500 group-hover:text-gold group-hover:border-gold transition-colors">
            <ArrowUp className="w-3.5 h-3.5" />
          </div>
        </button>
      </div>
    </footer>
  );
}
