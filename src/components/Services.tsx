import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Heart, 
  Check,
} from 'lucide-react';
import { PROGRAM_CATEGORIES, PROGRAM_TEMPLATES_DATA } from '../data';
import { Lang, categoryTranslations } from '../i18n';

interface ServicesProps {
  onBookServiceClick: (serviceTitle: string) => void;
  lang: Lang;
  tr: Record<string, string>;
}

export default function Services({ onBookServiceClick, lang, tr }: ServicesProps) {
  const [selectedProgram, setSelectedProgram] = useState<string>("Wedding");

  const filteredTemplates = PROGRAM_TEMPLATES_DATA.filter(
    (tmpl) => tmpl.program === selectedProgram
  );

  return (
    <section id="services" className="py-20 bg-stone-55-custom relative overflow-hidden bg-stone-50">
      {/* Background Decorative Accents */}
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute left-10 top-20 w-80 h-80 bg-stone-200/40 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Block Section */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold/10 border border-gold/20 mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span className="font-sans text-xs font-bold tracking-[0.1em] text-gold uppercase">{tr.servicesLabel}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-extrabold text-[clamp(2rem,4vw,3.2rem)] leading-tight text-stone-900 tracking-tight mb-4"
          >
            {tr.servicesTitle}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-base md:text-lg text-gray-500 font-medium"
          >
            {tr.servicesSubtitle}
          </motion.p>
        </div>

        {/* Program Custom Filtration Layout */}
        <div className="space-y-12">
          {/* Program Selector Board */}
          <div className="bg-white border border-stone-200/80 rounded-[32px] p-6 md:p-10 text-center shadow-sm backdrop-blur-md max-w-5xl mx-auto">

            {/* Program Selector block */}
            <div>
              <h3 className="font-sans font-bold text-2xl md:text-3xl text-[#1E3A8A] mb-6 tracking-tight flex items-center justify-center gap-2">
                {tr.selectProgram}
                <Heart className="w-5 h-5 text-[#FF726F] fill-[#FF726F] animate-pulse" />
              </h3>

              {/* Coral Tags Grid list - Responsive swipeable pills on mobile */}
              <div className="relative">
                {/* Visual fade overlays on mobile to indicate scrollable categories */}
                <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-white to-transparent pointer-events-none md:hidden z-10" />
                <div className="absolute right-0 top-0 bottom-0 w-6 bg-gradient-to-l from-white to-transparent pointer-events-none md:hidden z-10" />

                <div className="flex flex-nowrap md:flex-wrap overflow-x-auto md:overflow-x-visible gap-2 md:gap-3 max-w-4xl mx-auto pb-4 md:pb-0 px-4 md:px-0 scrollbar-none snap-x snap-mandatory">
                  {PROGRAM_CATEGORIES.map((prog) => {
                    const isSelected = selectedProgram === prog;
                    const displayName = categoryTranslations[lang]?.[prog] || prog;
                    return (
                      <button
                        key={prog}
                        onClick={() => setSelectedProgram(prog)}
                        className={`snap-start flex-shrink-0 px-4 py-2.5 md:px-5 md:py-3 rounded-full font-sans font-bold text-xs md:text-sm transition-all duration-200 transform active:scale-95 cursor-pointer ${
                          isSelected
                            ? 'bg-[#FF726F] text-white shadow-md shadow-[#FF726F]/30 scale-102 border-b-2 border-red-600/20'
                            : 'bg-stone-100 hover:bg-stone-200 text-stone-700 hover:text-stone-900 border border-stone-200/50'
                        }`}
                      >
                        {displayName}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Related Design Templates */}
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-stone-200 pb-4">
              <div>
                <h4 className="font-display font-bold text-xl text-stone-900">
                  {tr.availableDesigns} "{categoryTranslations[lang]?.[selectedProgram] || selectedProgram}"
                </h4>
                <p className="text-xs text-gray-500 font-semibold mt-1">
                  {tr.showingDesigns}
                </p>
              </div>
              <span className="text-xs font-bold text-[#FF726F] bg-[#FF726F]/10 px-3 py-1 rounded-full">
                {filteredTemplates.length} {tr.templates}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredTemplates.map((template) => (
                  <motion.div
                    key={template.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35 }}
                    className="bg-white border border-stone-200 rounded-[28px] overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group"
                  >
                    {/* High Quality Design Image Card */}
                    <div className="relative aspect-[4/3] bg-stone-50/65 overflow-hidden flex items-center justify-center">
                      <img
                        src={template.imageUrl}
                        alt={template.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain p-3 transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      
                      {/* Code Accent Overlay */}
                      <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-gold px-3 py-1.5 rounded-lg text-xs font-bold tracking-wider border border-white/10">
                        {template.code}
                      </div>

                      <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    </div>

                    {/* Details and Ordering Interface */}
                    <div className="p-6 text-center bg-white flex flex-col justify-between flex-grow">
                      <div className="mb-4">
                        <h5 className="font-display font-extrabold text-base md:text-lg text-stone-900 group-hover:text-[#FF726F] transition-colors duration-200 line-clamp-1">
                          {template.title}
                        </h5>
                        <p className="text-xs font-bold text-stone-500 tracking-wider uppercase mt-1">
                          Code: {template.code}
                        </p>
                      </div>

                      {/* Direct Action buttons */}
                      <div className="flex flex-col gap-2 pt-2 border-t border-stone-100">
                        <button
                          onClick={() => onBookServiceClick(`${selectedProgram} (${template.code})`)}
                          className="w-full py-2.5 bg-[#FF726F] hover:bg-[#ff5d5a] text-white font-sans font-bold text-xs rounded-xl transition-all shadow-sm hover:shadow-md active:scale-95 text-center flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <span>{tr.customizeBook}</span>
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {filteredTemplates.length === 0 && (
              <div className="text-center py-16 bg-white border border-dashed border-stone-200 rounded-3xl">
                <p className="font-sans text-stone-400 font-semibold mb-2">
                  {tr.noTemplates} "{categoryTranslations[lang]?.[selectedProgram] || selectedProgram}"...
                </p>
                <button
                  onClick={() => onBookServiceClick(`Custom ${categoryTranslations[lang]?.[selectedProgram] || selectedProgram} project`)}
                  className="text-[#FF726F] font-bold text-sm underline hover:text-[#ff5d5a] cursor-pointer"
                >
                  {tr.inquireDirect}
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
