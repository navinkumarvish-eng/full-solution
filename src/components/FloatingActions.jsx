import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Phone, CalendarArrowUp } from 'lucide-react';
import { COMPANY } from '@/lib/constants';

export function FloatingActions() {
  const [showDemo, setShowDemo] = useState(false);

  return (
    <>
      {/* Desktop: WhatsApp + Call */}
      <div className="fixed bottom-6 right-6 z-40 hidden flex-col gap-3 sm:flex">
        <a
          href={`https://wa.me/${COMPANY.phoneIntl.replace('+', '')}?text=Hi%20NexoraTech,%20I'd%20like%20to%20book%20a%20free%20demo%20of%20FULL%20SOLUTION.`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="group grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white shadow-card transition-all hover:scale-110 hover:shadow-glow"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-lg bg-navy-800 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
            WhatsApp Us
          </span>
        </a>
        <a
          href={`tel:${COMPANY.phoneIntl}`}
          aria-label="Call NexoraTech"
          className="group relative grid h-12 w-12 place-items-center rounded-full bg-brand-green text-white shadow-card transition-all hover:scale-110 hover:shadow-glow"
        >
          <Phone className="h-5 w-5" />
          <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-lg bg-navy-800 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
            Call {COMPANY.phone}
          </span>
        </a>
      </div>

      {/* Mobile: floating Book Demo CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 sm:hidden">
        <AnimatePresence>
          {showDemo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-navy-900/60 backdrop-blur-sm"
              onClick={() => setShowDemo(false)}
            />
          )}
        </AnimatePresence>
        <AnimatePresence>
          {showDemo && (
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute bottom-20 left-4 right-4 z-50 rounded-2xl border border-navy-100 bg-white p-5 shadow-card"
            >
              <p className="text-sm font-semibold text-navy-800">Book your free demo</p>
              <p className="mt-1 text-xs text-navy-400">Get 1st month free with ₹99 registration.</p>
              <div className="mt-4 flex gap-2">
                <a href={`https://wa.me/${COMPANY.phoneIntl.replace('+', '')}`} target="_blank" rel="noopener noreferrer" className="btn-primary flex-1 !py-3 text-xs">
                  WhatsApp
                </a>
                <a href={`tel:${COMPANY.phoneIntl}`} className="btn-secondary flex-1 !py-3 text-xs">
                  Call
                </a>
              </div>
              <a href="#contact" onClick={() => setShowDemo(false)} className="btn-secondary mt-2 w-full !py-3 text-xs">
                Fill Demo Form
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center gap-2 border-t border-navy-100 bg-white/95 px-4 py-3 backdrop-blur-xl">
          <a
            href={`https://wa.me/${COMPANY.phoneIntl.replace('+', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#25D366] text-white"
            aria-label="WhatsApp"
          >
            <MessageCircle className="h-5 w-5" />
          </a>
          <a
            href={`tel:${COMPANY.phoneIntl}`}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-green text-white"
            aria-label="Call"
          >
            <Phone className="h-5 w-5" />
          </a>
          <button
            onClick={() => setShowDemo((v) => !v)}
            className="btn-primary flex-1 !py-2.5 text-sm"
          >
            <CalendarArrowUp className="h-4 w-4" /> Book Free Demo
          </button>
        </div>
      </div>
    </>
  );
}
