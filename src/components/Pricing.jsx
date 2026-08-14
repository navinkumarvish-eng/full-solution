import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Check, Gift, IndianRupee, Star, ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { PricingCalculator } from '@/components/PricingCalculator';
import { PLANS, COMPANY } from '@/lib/constants';

export function Pricing() {
  const [deadline] = useState(() => Date.now() + 60 * 24 * 60 * 60 * 1000); // 60 days from now
  const [remaining, setRemaining] = useState(deadline - Date.now());

  useEffect(() => {
    const iv = setInterval(() => {
      setRemaining(Math.max(0, deadline - Date.now()));
    }, 1000);
    return () => clearInterval(iv);
  }, [deadline]);

  const days = Math.floor(remaining / (1000 * 60 * 60 * 24));
  const hours = Math.floor((remaining / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((remaining / (1000 * 60)) % 60);
  const seconds = Math.floor((remaining / 1000) % 60);

  const two = (n) => String(n).padStart(2, '0');

  return (
    <section id="pricing" className="section-pad relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-brand-green/10 blur-3xl" />
      <div className="container-x relative max-w-7xl px-4 sm:px-6 lg:px-12">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple, Transparent Pricing"
          subtitle="Start with ₹99 registration and get your 1st month free — full access per user."
        />

        {/* offer banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mt-8 max-w-3xl overflow-hidden rounded-2xl border border-brand-green/30 bg-gradient-to-r from-brand-green/10 to-brand-bright/10 p-4 sm:p-6"
        >
          <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:text-left">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-green to-brand-bright text-white shadow-glow">
              <Gift className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-navy-800">Book a Free Demo & Get 1st Month Free</p>
              <p className="mt-1 text-xs text-navy-500 break-words">
                Full Access Per User · Registration <span className="font-semibold text-brand-green">₹99 Only</span>
              </p>
            </div>
            <span className="shrink-0 rounded-xl bg-navy-800 px-3 py-1.5 text-xs font-semibold text-white">₹99 Registration</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          animate={{ scale: [1, 1.01, 1] }}
          transition={{ duration: 6, repeat: Infinity, repeatType: 'mirror' }}
          className="relative mx-auto mt-5 max-w-2xl"
        >
          <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-500 via-cyan-400 to-sky-600 opacity-80 blur-lg" />

          <div className="relative z-20 flex flex-col items-center gap-3 rounded-xl bg-gradient-to-r from-emerald-600 to-sky-700 px-4 py-3 shadow-xl ring-1 ring-white/10 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <div className="text-center sm:text-left">
              <p className="text-xs font-semibold uppercase text-white">Limited Time Offer</p>
              <p className="mt-1 text-sm font-bold text-white">Plan For Minimum {COMPANY.minUsers} users — hurry!</p>
            </div>

            <div className="flex items-center justify-center gap-1.5 sm:gap-2">
              <div className="flex min-w-[44px] flex-col items-center rounded-md bg-white px-2 py-1 text-center text-navy-900 sm:min-w-0 sm:px-3">
                <span className="text-[9px] sm:text-[10px]">Days</span>
                <span className="text-xs font-bold tabular-nums sm:text-sm">{String(days)}</span>
              </div>
              <div className="flex min-w-[44px] flex-col items-center rounded-md bg-white px-2 py-1 text-center text-navy-900 sm:min-w-0 sm:px-3">
                <span className="text-[9px] sm:text-[10px]">Hours</span>
                <span className="text-xs font-bold tabular-nums sm:text-sm">{two(hours)}</span>
              </div>
              <div className="flex min-w-[44px] flex-col items-center rounded-md bg-white px-2 py-1 text-center text-navy-900 sm:min-w-0 sm:px-3">
                <span className="text-[9px] sm:text-[10px]">Mins</span>
                <span className="text-xs font-bold tabular-nums sm:text-sm">{two(minutes)}</span>
              </div>
              <div className="flex min-w-[44px] flex-col items-center rounded-md bg-white px-2 py-1 text-center text-navy-900 sm:min-w-0 sm:px-3">
                <span className="text-[9px] sm:text-[10px]">Secs</span>
                <span className="text-xs font-bold tabular-nums sm:text-sm">{two(seconds)}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* plans */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 auto-rows-max justify-items-center">
          {PLANS.filter((plan) => !plan.lifetime).map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className={`relative flex h-full w-full max-w-sm flex-col overflow-hidden rounded-[28px] border bg-white p-5 shadow-soft transition-all duration-300 hover:shadow-card sm:p-6 ${
                plan.popular ? 'border-brand-green bg-gradient-to-b from-white via-emerald-50 to-white ring-2 ring-brand-green/20' : 'border-navy-100 bg-white'
              }`}
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-r from-brand-green/15 via-brand-bright/10 to-sky-500/15" />

              <div className="relative z-10 flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-navy-400">{plan.duration}</p>
                  <h4 className="mt-2 text-xl font-black text-navy-900 sm:text-[1.75rem]">{plan.name}</h4>
                </div>

                {plan.popular && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-green px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                    <Star className="h-3 w-3 fill-white" /> Popular
                  </span>
                )}
              </div>
<br/>
              <div className="relative z-10 mt-6 flex items-end gap-2">
                <div className="flex items-center gap-1 text-navy-500">
                  <IndianRupee className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span className="text-3xl font-black text-navy-900 sm:text-[2.1rem] tabular-nums">₹{(plan.salePrice ?? plan.total).toLocaleString('en-IN')}</span>
                </div>
                <span className="mb-1 text-xs font-medium text-navy-400 line-through sm:text-sm">₹{(plan.regularPrice ?? plan.total).toLocaleString('en-IN')}</span>
              </div>

              <p className="relative z-10 mt-2 text-xs font-medium text-navy-500 sm:text-sm">{plan.period}</p>

              {plan.save !== null && (
                <span className="relative z-10 mt-3 inline-flex w-fit items-center gap-1 rounded-lg bg-brand-green/10 px-2.5 py-1 text-[9px] sm:text-[10px] font-semibold text-brand-green">
                  SAVE ₹{plan.save}
                </span>
              )}

              <div className="relative z-10 mt-5 rounded-2xl border border-navy-100 bg-white/80 p-3 sm:p-4">
                <div className="flex items-center justify-between gap-3 text-xs sm:text-sm">
                  <span className="text-navy-500">Access Type</span>
                  <span className="font-bold text-navy-800">{plan.unlimited ? 'Unlimited Users' : 'Per User'}</span>
                </div>
                <div className="mt-2 flex items-center justify-between gap-3 text-xs sm:text-sm">
                  <span className="text-navy-500">Support</span>
                  <span className="font-bold text-navy-800">{plan.id === 'pro' ? 'Priority Support' : 'Standard Support'}</span>
                </div>
              </div>

              <ul className="relative z-10 mt-5 space-y-2 text-xs text-navy-600 sm:text-sm">
                <li className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-green" />
                  <span>Full platform access with all modules enabled</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-green" />
                  <span>{plan.unlimited ? 'Unlimited users and scalable team access' : 'Per-user access for your team'}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-green" />
                  <span>{plan.id === 'pro' ? 'Automation, commissions, and advanced tool access' : 'Core operations with essential business tools'}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-green" />
                  <span>{plan.period} plan with flexible monthly, quarterly or yearly commitment</span>
                </li>
              </ul>

              {plan.perMonthCost !== plan.total && (
                <div className="relative z-10 mt-4 space-y-1.5 rounded-xl border border-navy-100 bg-brand-light p-3 text-[11px]">
                  <div className="flex justify-between gap-2">
                    <span className="text-navy-400">Total Amount</span>
                    <span className="font-semibold text-navy-700">₹{plan.total.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-navy-400">Per Month</span>
                    <span className="font-semibold text-navy-700">₹{plan.perMonthCost.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              )}

              <a
                href="#contact"
                className={`relative z-10 mt-auto flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                  plan.popular
                    ? 'bg-brand-green text-white hover:bg-brand-green/90'
                    : 'border border-navy-200 bg-navy-900 text-white hover:bg-navy-800'
                }`}
              >
                <span>{plan.cta}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>
          ))}
        </div>

        <div className="mt-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center"
          >
            <motion.div
              animate={{ y: [0, -7, 0, 6, 0] }}
              transition={{ duration: 2.7, repeat: Infinity, ease: 'easeInOut' }}
              className="relative inline-flex items-center justify-center"
            >
              <span className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-400 via-brand-green to-sky-400 opacity-35 blur-md" />
              <motion.span
                animate={{
                  boxShadow: [
                    '0 0 0 rgba(16, 185, 129, 0.18)',
                    '0 0 18px rgba(16, 185, 129, 0.42)',
                    '0 0 0 rgba(16, 185, 129, 0.18)',
                  ],
                  scale: [1, 1.04, 1],
                }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="relative inline-flex items-center gap-2 rounded-full border border-brand-green/40 bg-gradient-to-r from-emerald-50 via-white to-sky-50 px-4 py-2 text-[10px] font-black uppercase tracking-[0.26em] text-brand-green shadow-sm ring-1 ring-brand-green/10 sm:text-[11px]"
              >
                <motion.span
                  animate={{ scale: [0.9, 1.2, 0.9], opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-2.5 w-2.5 rounded-full bg-brand-green shadow-[0_0_14px_rgba(16,185,129,0.9)]"
                />
                <span>Lifetime Access</span>
              </motion.span>
            </motion.div>
            <h3 className="mt-4 text-2xl font-black text-navy-900 sm:text-3xl">One-time investment. Unlimited growth.</h3>
            <p className="mt-3 text-sm text-navy-500 sm:text-base">Choose the lifetime option that matches your scale and keep full access forever without recurring fees.</p>
          </motion.div>

          <div className="mt-8 mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2 md:justify-items-center">
            {PLANS.filter((plan) => plan.lifetime).map((plan, i) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className={`relative flex h-full w-full max-w-xl flex-col overflow-hidden rounded-[28px] border bg-white p-5 shadow-soft transition-all duration-300 hover:shadow-card sm:p-6 ${
                  plan.popular ? 'border-brand-green bg-gradient-to-b from-white via-emerald-50 to-white ring-2 ring-brand-green/20' : 'border-navy-100 bg-white'
                }`}
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-r from-brand-green/15 via-brand-bright/10 to-sky-500/15" />

                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-navy-400">{plan.id === 'lifetime-pro' ? 'Premium' : 'Core'}</p>
                    <h4 className="mt-2 text-2xl font-black text-navy-900 sm:text-[2rem]">{plan.name}</h4>
                  </div>

                  {plan.popular && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-brand-green px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                      <Star className="h-3 w-3 fill-white" /> Popular
                    </span>
                  )}
                </div>
<br/>
                <div className="relative z-10 mt-6 flex items-end gap-2">
                  <div className="flex items-center gap-1 text-navy-500">
                    <IndianRupee className="h-4 w-4 sm:h-5 sm:w-5" />
                    <span className="text-4xl font-black text-navy-900 sm:text-1xl tabular-nums">{(plan.salePrice ?? plan.total).toLocaleString('en-IN')}</span>
                  </div>
                  <span className="mb-1 text-sm font-medium text-navy-400 line-through">₹{(plan.regularPrice ?? plan.total).toLocaleString('en-IN')}</span>
                </div>

                <p className="relative z-10 mt-2 text-sm font-medium text-navy-500">{plan.period} • {plan.duration}</p>

                <div className="relative z-10 mt-5 rounded-2xl border border-navy-100 bg-white/80 p-3 sm:p-4">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-navy-500">Access Type</span>
                    <span className="font-bold text-navy-800">{plan.unlimited ? 'Unlimited Users' : 'Per User'}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-3 text-sm">
                    <span className="text-navy-500">Support</span>
                    <span className="font-bold text-navy-800">{plan.id === 'lifetime-pro' ? 'Priority Support' : 'Lifetime Service'}</span>
                  </div>
                </div>

                <ul className="relative z-10 mt-5 space-y-2.5 text-sm text-navy-600">
                  <li className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-green" />
                    <span>Full platform access with all modules enabled</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-green" />
                    <span>Unlimited users and no recurring monthly fees</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-green" />
                    <span>{plan.id === 'lifetime-pro' ? 'Automation, commissions, and advanced app features' : 'Core business operations and long-term support'}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-green" />
                    <span>One-time purchase with lifetime access</span>
                  </li>
                </ul>

                <a
                  href="#contact"
                  className={`relative z-10 mt-auto flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold transition ${
                    plan.popular
                      ? 'bg-brand-green text-white hover:bg-brand-green/90'
                      : 'border border-navy-200 bg-navy-900 text-white hover:bg-navy-800'
                  }`}
                >
                  <span>{plan.cta}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>

        {/* calculator */}
        <PricingCalculator />
      </div>
    </section>
  );
}

