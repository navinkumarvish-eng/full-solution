import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { COMPANY } from '@/lib/constants';

const FAQS = [
  {
    q: 'What is FULL SOLUTION?',
    a: 'FULL SOLUTION is a complete real estate business management platform by NexoraTech that brings leads, projects, associates, inventory, bookings, payments, customers and commissions under one roof.',
  },
  {
    q: 'Who can use FULL SOLUTION?',
    a: 'It is designed for real estate companies, property dealers, builders and developers, agencies, property consultants, sales teams and real estate entrepreneurs.',
  },
  {
    q: 'What is the minimum number of users?',
    a: `Our plan starts at a minimum of ${COMPANY.minUsers} users. You can scale up at any time as your team grows.`,
  },
  {
    q: 'Is the first month really free?',
    a: 'Yes. After a one-time ₹99 registration payment, every plan includes the 1st month free with full access per user.',
  },
  {
    q: 'What is the ₹99 registration payment?',
    a: 'It is a one-time registration fee that activates your account and unlocks the 1st month free with full access.',
  },
  {
    q: 'Are all features included?',
    a: 'Yes. Every plan includes full access — all 16 features from dashboard and inventory to WhatsApp, IVR and AI chat bot.',
  },
  {
    q: 'Is mobile app access available?',
    a: 'Yes. FULL SOLUTION includes Android and iOS mobile apps so you can manage your business anywhere, anytime.',
  },
  {
    q: 'Does it support WhatsApp integration?',
    a: 'Yes. You can send automated updates and follow-ups to customers directly over WhatsApp.',
  },
  {
    q: 'Does it support IVR calling and recording?',
    a: 'Yes. IVR calling and recording is built in, so every call is logged and tracked automatically.',
  },
  {
    q: 'Can the platform be white-labelled?',
    a: 'Yes. White labeling lets you brand the entire platform as your own for your customers and associates.',
  },
  {
    q: 'Which pricing plan is best for my business?',
    a: 'For flexibility, start with the 1-month plan. For the best value, choose the 12-month plan and save ₹2,592 per user versus monthly. Use the pricing calculator to estimate your total.',
  },
  {
    q: 'How can I book a free demo?',
    a: `Fill the demo request form on this page, call us at ${COMPANY.phone}, or message us on WhatsApp. Our team will get back to you shortly.`,
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-pad bg-white">
      <div className="container-x max-w-3xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know before booking your free demo."
        />

        <div className="mt-12 space-y-3">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: (i % 6) * 0.04 }}
                className={`overflow-hidden rounded-2xl border bg-white transition-colors ${
                  isOpen ? 'border-brand-green/40 shadow-soft' : 'border-navy-100'
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-semibold text-navy-800 sm:text-base">{item.q}</span>
                  <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg transition-colors ${isOpen ? 'bg-brand-green text-white' : 'bg-brand-light text-navy-500'}`}>
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed text-navy-400">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
