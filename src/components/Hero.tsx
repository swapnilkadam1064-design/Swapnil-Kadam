import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

interface HeroProps {
  onBookDemoClick: () => void;
  tr: Record<string, string>;
}

export default function Hero({ onBookDemoClick, tr }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white pt-24 pb-16">
      {/* Background with Ken Burns Zoom Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Soft Luxurious Gradient of clean light-gold hue */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white via-stone-50/40 to-yellow-50/20 z-10" />
        
        {/* Real-world high quality creative studio backdrop */}
        <div className="absolute inset-0 ken-burns opacity-[0.25] mix-blend-multiply bg-center bg-cover bg-no-repeat" style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1920&q=80')`
        }} />

        {/* Ambient Gold glow circles */}
        <div className="absolute right-[-10%] top-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-br from-gold/15 to-transparent blur-[120px]" />
        <div className="absolute left-[-5%] bottom-[-5%] w-[40%] h-[50%] rounded-full bg-gradient-to-tr from-gold/10 to-transparent blur-[100px]" />
      </div>

      {/* Floating 3D Parallax Graphic Elements */}
      <div className="absolute inset-0 z-10 pointer-events-none hidden lg:block">
        {/* Gold Textured Palette Accent */}
        <motion.div
          animate={{
            y: [0, -15, 0],
            rotate: [2, 5, 2],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute right-[12%] top-[18%] w-48 h-32 bg-gradient-to-tr from-gold/20 to-gold-light/40 border border-gold/30 rounded-2xl p-4 shadow-xl shadow-gold/5 backdrop-blur-[4px] opacity-80"
        >
          <div className="w-10 h-1 bg-gold/50 rounded-full mb-12" />
          <div className="flex justify-between items-end">
            <div className="w-16 h-4 bg-gray-200/50 rounded" />
            <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-gold" />
            </div>
          </div>
        </motion.div>

        {/* White Matte Laminated Luxury Visiting card representation */}
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [-4, -2, -4],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute left-[10%] bottom-[25%] w-60 h-36 bg-white/70 border border-stone-200 rounded-xl p-5 shadow-lg shadow-black/5 backdrop-blur-[6px]"
        >
          <div className="flex justify-between items-start mb-6">
            <div className="w-8 h-8 rounded-lg bg-stone-900 flex items-center justify-center text-white font-serif font-semibold text-sm">S</div>
            <div className="w-12 h-2.5 bg-gray-300/60 rounded" />
          </div>
          <div className="space-y-2">
            <div className="w-full h-2 bg-gray-200/50 rounded" />
            <div className="w-4/5 h-2 bg-gray-200/50 rounded" />
          </div>
        </motion.div>
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        {/* Fine premium top label */}
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-50 border border-stone-200 shadow-sm mb-6"
        >
          <Sparkles className="w-4 h-4 text-gold animate-spin-slow" />
          <span className="font-sans text-xs font-bold tracking-[0.08em] text-stone-600 uppercase">
            {tr.heroLabel}
          </span>
        </motion.div>

        {/* Dynamic Staggered Heading */}
        <h1 className="font-display font-extrabold text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.08] tracking-[-0.03em] text-stone-900 mb-6">
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="block"
          >
            {tr.heroTitle1}
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="block text-gold/90 drop-shadow-sm filter mt-1"
          >
            {tr.heroTitle2}
          </motion.span>
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="font-sans text-lg md:text-xl text-gray-500 max-w-2xl font-medium tracking-wide mb-12"
        >
          {tr.heroSubtitle}
        </motion.p>

        {/* Interactive Double CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center gap-5 mb-16 relative"
        >
          <button
            onClick={onBookDemoClick}
            className="group relative px-8 py-4 bg-charcoal text-white hover:bg-gold hover:shadow-[0_15px_45px_rgba(212,175,55,0.25)] font-sans font-bold text-base rounded-full transition-all duration-300 active:scale-95 flex items-center gap-2 overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span>{tr.heroCta1}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-gold group-hover:bg-white animate-pulse" />
          </button>

          <a
            href="#services"
            className="px-8 py-4 bg-white hover:bg-gray-50 border border-gray-200/80 font-sans font-bold text-base rounded-full transition-all duration-300 flex items-center gap-2 text-stone-800"
          >
            <span>{tr.heroCta2}</span>
          </a>
        </motion.div>

        {/* Floating Mouse Animated Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0], y: [0, 10, 0] }}
          transition={{
            opacity: { delay: 1, duration: 1 },
            y: { duration: 2, repeat: Infinity, ease: 'easeInOut' }
          }}
          className="absolute bottom-6 flex flex-col items-center gap-1.5 cursor-pointer pointer-events-all"
          onClick={() => {
            const nextSec = document.getElementById('services');
            nextSec?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <div className="w-6 h-10 border-2 border-stone-400 rounded-full flex justify-center p-1.5">
            <div className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce" />
          </div>
          <span className="font-sans text-[10px] font-bold tracking-[0.2em] text-stone-500 uppercase">
            {tr.heroScroll}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
