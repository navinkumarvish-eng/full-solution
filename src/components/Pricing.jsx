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
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className={`relative flex flex-col min-w-0 overflow-hidden rounded-3xl border bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card ${
                plan.popular ? 'border-brand-green ring-2 ring-brand-green/20' : 'border-navy-100'
              }`}
            >
              {plan.popular && (
                <span className="absolute right-4 top-4 inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-brand-green px-2.5 py-1 text-[10px] font-bold text-white sm:right-5 sm:top-5 sm:px-3 sm:text-[11px]">
                  <Star className="h-3 w-3 flex-shrink-0 fill-white" /> BEST VALUE
                </span>
              )}
              <p className={`text-xs font-semibold uppercase tracking-wider text-navy-400 ${plan.popular ? 'max-w-[65%] sm:max-w-none' : ''}`}>
                {plan.name}
              </p>
              <p className="mt-1 text-[11px] text-navy-400">{plan.unlimited ? 'Unlimited Users' : 'Per User'}</p>

              <div className="mt-4 min-w-0">
                <div className="inline-flex max-w-full flex-wrap items-baseline gap-2 overflow-hidden rounded-md bg-white/5 px-3 py-2">
                  <span className="text-[11px] text-navy-400 line-through">₹{(plan.regularPrice ?? plan.total).toLocaleString('en-IN')}</span>
                  <div className="flex items-baseline gap-1 min-w-0">
                    <IndianRupee className="mb-0.5 h-4 w-4 flex-shrink-0 text-navy-700" />
                    <span className="break-all text-lg font-bold text-navy-800 tabular-nums sm:text-xl">₹{(plan.salePrice ?? plan.total).toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
              <p className="mt-1 text-xs text-navy-400">{plan.period}</p>

              {plan.save !== null && (
                <span className="mt-3 inline-flex w-fit items-center gap-1 rounded-lg bg-brand-green/10 px-2.5 py-1 text-[10px] font-semibold text-brand-green">
                  SAVE ₹{plan.save} VS MONTHLY PLAN
                </span>
              )}

              {/* bifurcation for multi-month */}
              {plan.perMonthCost !== plan.total && (
                <div className="mt-4 space-y-1.5 rounded-xl border border-navy-100 bg-brand-light p-3 text-[11px]">
                  <div className="flex justify-between gap-2">
                    <span className="text-navy-400">Total Amount</span>
                    <span className="font-semibold text-navy-700">₹{plan.total.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-navy-400">Per Month Cost</span>
                    <span className="font-semibold text-navy-700">₹{plan.perMonthCost.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              )}

              <ul className="mt-5 space-y-2">
                <li className="flex items-center gap-2 text-xs text-navy-600">
                  <Check className="h-4 w-4 flex-shrink-0 text-brand-green" /> Full Access
                </li>
                <li className="flex items-center gap-2 text-xs text-navy-600">
                  <Check className="h-4 w-4 flex-shrink-0 text-brand-green" /> All Features Included
                </li>
                {plan.unlimited && (
                  <li className="flex items-center gap-2 text-xs text-navy-600">
                    <Check className="h-4 w-4 flex-shrink-0 text-brand-green" /> Unlimited Users
                  </li>
                )}
                {plan.lifetime && (
                  <li className="flex items-center gap-2 text-xs text-navy-600">
                    <Check className="h-4 w-4 flex-shrink-0 text-brand-green" /> Lifetime Service
                  </li>
                )}
              </ul>

              <a
                href="#contact"
                className={`mt-5 flex w-full items-center justify-center rounded-2xl border border-navy-200 bg-navy-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-navy-800 ${
                  plan.popular ? 'bg-brand-green text-white border-brand-green' : ''
                }`}
              >
                <span className="truncate">{plan.cta}</span> <ArrowRight className="ml-2 h-4 w-4 flex-shrink-0" />
              </a>
            </motion.div>
          ))}
        </div>

        {/* calculator */}
        <PricingCalculator />
      </div>
    </section>
  );
}