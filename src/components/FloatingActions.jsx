import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarArrowUp, PhoneCall } from 'lucide-react';
import { COMPANY } from '@/lib/constants';

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M12.04 2a9.97 9.97 0 0 0-8.54 15.16L2 22l4.93-1.48A9.97 9.97 0 1 0 12.04 2Zm0 18.1a8.14 8.14 0 0 1-4.14-1.15l-.3-.18-2.93.88.88-2.85-.19-.29A8.14 8.14 0 1 1 12.04 20.1Zm4.83-6.13c-.26-.13-1.53-.75-1.77-.84-.24-.09-.42-.13-.59.13-.18.26-.7.84-.86 1.01-.16.17-.32.19-.59.06-.26-.13-1.1-.4-2.09-1.29-.77-.69-1.29-1.54-1.44-1.8-.15-.26-.01-.4.11-.53.12-.12.26-.31.39-.47.13-.16.17-.27.26-.45.09-.18.04-.34-.02-.47-.06-.13-.59-1.43-.81-1.96-.21-.51-.42-.44-.59-.45-.15-.01-.32-.01-.5-.01-.17 0-.45.06-.68.3-.23.24-.88.86-.88 2.1 0 1.24.9 2.43 1.02 2.6.13.17 1.76 2.68 4.27 3.76.6.26 1.07.41 1.44.52.6.19 1.15.17 1.58.1.48-.07 1.53-.63 1.75-1.24.22-.61.22-1.14.16-1.25-.06-.11-.24-.18-.5-.31Z" />
    </svg>
  );
}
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
          <WhatsAppIcon />
          <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-lg bg-navy-800 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
            WhatsApp Us
          </span>
        </a>
        <a
          href={`tel:${COMPANY.phoneIntl}`}
          aria-label="Call NexoraTech"
          className="group relative grid h-12 w-12 place-items-center rounded-full bg-brand-green text-white shadow-card transition-all hover:scale-110 hover:shadow-glow"
        >
          <PhoneCall className="h-5 w-5" />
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
            <WhatsAppIcon />
          </a>
          <a
            href={`tel:${COMPANY.phoneIntl}`}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-green text-white"
            aria-label="Call"
          >
            <PhoneCall className="h-5 w-5" />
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
