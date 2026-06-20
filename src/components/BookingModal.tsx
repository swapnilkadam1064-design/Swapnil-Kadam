import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Heart, Sparkles, Send, Loader2 } from 'lucide-react';
import { SERVICES_DATA } from '../data';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preferredServiceName?: string;
  tr: Record<string, string>;
}

export default function BookingModal({ isOpen, onClose, preferredServiceName = '', tr }: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [service, setService] = useState(preferredServiceName);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  // Shake trigger state for inline validation errors
  const [shouldShake, setShouldShake] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Sync state if preferredService changes while open
  React.useEffect(() => {
    if (preferredServiceName) {
      setService(preferredServiceName);
    }
  }, [preferredServiceName, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Custom Validation bounds
    if (!name.trim()) {
      triggerError(tr.errName);
      return;
    }
    if (phone.trim().length < 8) {
      triggerError(tr.errPhone);
      return;
    }
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      triggerError(tr.errEmail);
      return;
    }
    if (!service) {
      triggerError(tr.errService);
      return;
    }

    // Success Sequence simulation
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Construct structured WhatsApp message text
      const formattedMessage = `*New Booking Request - Swapnil Graphics & Printing*%0A` +
        `----------------------------------------%0A` +
        `👤 *Name:* ${name.trim()}%0A` +
        `📞 *Contact Phone:* ${phone.trim()}%0A` +
        `✉️ *Email:* ${email.trim()}%0A` +
        `🎨 *Service / Template:* ${service}%0A` +
        `📝 *Message / Dimensions:* ${message.trim() || 'No additional details'}%0A` +
        `----------------------------------------%0A` +
        `🕒 Sent on: ${new Date().toLocaleString()}`;

      // Open WhatsApp to send message to the owner (9975549631)
      window.open(`https://wa.me/919975549631?text=${formattedMessage}`, '_blank');
      
      // Clear values
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
      
      // Auto-close modal after 3 seconds
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 3000);
    }, 1200);
  };

  const triggerError = (msg: string) => {
    setErrorMessage(msg);
    setShouldShake(true);
    setTimeout(() => setShouldShake(false), 500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-55 bg-black/45 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          {/* Main Backdrop Click Cover */}
          <div className="absolute inset-0" onClick={onClose} />

          {/* Modal Board */}
          <motion.div
            initial={{ scale: 0.94, y: 15 }}
            animate={
              shouldShake 
                ? { x: [-8, 8, -6, 6, -3, 3, 0], scale: 1, y: 0 } 
                : { scale: 1, y: 0 }
            }
            exit={{ scale: 0.94, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="bg-white/95 border border-stone-200 shadow-2xl rounded-[32px] w-full max-w-lg p-8 relative overflow-hidden backdrop-blur-xl z-20"
          >
            {/* Elegant Background Glow */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-gold/10 rounded-full blur-[80px] pointer-events-none" />

            {/* Close Button Trigger */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-stone-100 text-stone-500 hover:text-stone-900 transition-colors"
              aria-label="Close form"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Interactive Inner States */}
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.div
                  key="booking-form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex items-center gap-2 text-gold mb-2">
                    <Sparkles className="w-5 h-5" />
                    <span className="font-sans text-xs font-bold uppercase tracking-wider">{tr.modalLabel}</span>
                  </div>
                  
                  <h3 className="font-display font-extrabold text-2xl text-stone-900 mb-6 tracking-tight">
                    {tr.modalTitle}
                  </h3>

                  {errorMessage && (
                    <div className="mb-4 p-3.5 bg-red-50 border border-red-200/60 rounded-xl text-red-600 font-sans text-xs font-bold">
                      {errorMessage}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Full Name */}
                    <div>
                      <label className="block font-sans text-[11px] font-bold tracking-wider text-stone-600 uppercase mb-1.5 pl-1">
                        {tr.modalName} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder={tr.modalName}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3.5 bg-stone-50 border border-stone-200 hover:border-stone-300 focus:border-gold focus:outline-none rounded-xl font-sans text-sm font-medium text-stone-900 transition-colors placeholder-gray-400"
                        required
                      />
                    </div>

                    {/* Contact Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Phone Number */}
                      <div>
                        <label className="block font-sans text-[11px] font-bold tracking-wider text-stone-600 uppercase mb-1.5 pl-1">
                          {tr.modalPhone} <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          placeholder="+91 98765 43210"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full px-4 py-3.5 bg-stone-50 border border-stone-200 hover:border-stone-300 focus:border-gold focus:outline-none rounded-xl font-sans text-sm font-medium text-stone-900 transition-colors placeholder-gray-400"
                          required
                        />
                      </div>

                      {/* Email Address */}
                      <div>
                        <label className="block font-sans text-[11px] font-bold tracking-wider text-stone-600 uppercase mb-1.5 pl-1">
                          {tr.modalEmail} <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          placeholder="example@gmail.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-4 py-3.5 bg-stone-50 border border-stone-200 hover:border-stone-300 focus:border-gold focus:outline-none rounded-xl font-sans text-sm font-medium text-stone-900 transition-colors placeholder-gray-400"
                          required
                        />
                      </div>
                    </div>

                    {/* Service Selection Dropdown */}
                    <div>
                      <label className="block font-sans text-[11px] font-bold tracking-wider text-stone-600 uppercase mb-1.5 pl-1">
                        {tr.modalService} <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-4 py-3.5 bg-stone-50 border border-stone-200 hover:border-stone-300 focus:border-gold focus:outline-none rounded-xl font-sans text-sm font-semibold text-stone-900 transition-all cursor-pointer"
                      >
                        <option value="">{tr.modalServicePlaceholder}</option>
                        {SERVICES_DATA.map((srv) => (
                          <option key={srv.id} value={srv.title}>
                            {srv.title}
                          </option>
                        ))}
                        <option value="Custom Graphic Bundle">Custom Bundle Request</option>
                      </select>
                    </div>

                    {/* Textarea details */}
                    <div>
                      <label className="block font-sans text-[11px] font-bold tracking-wider text-stone-600 uppercase mb-1.5 pl-1">
                        {tr.modalMessage}
                      </label>
                      <textarea
                        rows={3}
                        placeholder={tr.modalMessagePlaceholder}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full px-4 py-3 bg-stone-50 border border-stone-200 hover:border-stone-300 focus:border-gold focus:outline-none rounded-xl font-sans text-sm font-medium text-stone-900 transition-colors placeholder-gray-400 resize-none"
                      />
                    </div>

                    {/* Submit Pill Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 mt-4 bg-charcoal text-white hover:bg-gold hover:shadow-[0_12px_30px_rgba(212,175,55,0.25)] font-sans font-bold text-sm rounded-full transition-all duration-300 active:scale-95 flex items-center justify-center gap-2 disabled:bg-stone-400 disabled:shadow-none"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-white" />
                          <span>{tr.modalSubmitting}</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>{tr.modalSubmit}</span>
                        </>
                      )}
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="booking-success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex flex-col items-center text-center py-12 px-4"
                >
                  {/* Styled Checkmarks */}
                  <motion.div
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: [0, 1.2, 1], rotate: 0 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="w-20 h-20 bg-gold/10 text-gold border border-gold/30 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-gold/10"
                  >
                    <Check className="w-10 h-10 stroke-[2.5]" />
                  </motion.div>

                  <h3 className="font-display font-extrabold text-2xl text-stone-900 mb-3 tracking-tight">
                    {tr.modalSuccessTitle}
                  </h3>
                  <p className="font-sans text-sm text-gray-500 font-medium leading-relaxed max-w-sm">
                    {tr.modalSuccessMsg}
                  </p>

                  <div className="mt-8 flex items-center gap-2 text-stone-400 text-xs">
                    <Heart className="w-4 h-4 text-rose-500 animate-pulse fill-rose-500" />
                    <span>{tr.modalAutoClose}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
