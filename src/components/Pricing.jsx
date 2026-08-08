import { motion } from 'framer-motion';
import { Check, Gift, IndianRupee, Star, ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { PricingCalculator } from '@/components/PricingCalculator';
import { PLANS, COMPANY } from '@/lib/constants';

export function Pricing() {
  return (
    <section id="pricing" className="section-pad relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-brand-green/10 blur-3xl" />
      <div className="container-x relative max-w-7xl">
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
          className="mx-auto mt-8 max-w-3xl overflow-hidden rounded-2xl border border-brand-green/30 bg-gradient-to-r from-brand-green/10 to-brand-bright/10 p-5 sm:p-6"
        >
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-green to-brand-bright text-white shadow-glow">
              <Gift className="h-7 w-7" />
            </span>
            <div className="flex-1">
              <p className="text-base font-bold text-navy-800">Book a Free Demo & Get 1st Month Free</p>
              <p className="mt-1 text-sm text-navy-500">
                Full Access Per User · Registration <span className="font-semibold text-brand-green">₹99 Only</span>
              </p>
            </div>
            <span className="rounded-xl bg-navy-800 px-4 py-2 text-sm font-semibold text-white">₹99 Registration</span>
          </div>
        </motion.div>

        <p className="mx-auto mt-5 max-w-2xl text-center text-xs text-navy-400">
          All plans include 1st month free (full access) after ₹99 registration payment. Our plan starts at a minimum of {COMPANY.minUsers} users.
        </p>

        {/* plans */}
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className={`relative flex flex-col overflow-hidden rounded-3xl border bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card ${
                plan.popular ? 'border-brand-green ring-2 ring-brand-green/20' : 'border-navy-100'
              }`}
            >
              {plan.popular && (
                <span className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-brand-green px-3 py-1 text-[11px] font-bold text-white">
                  <Star className="h-3 w-3 fill-white" /> BEST VALUE
                </span>
              )}
              <p className="text-xs font-semibold uppercase tracking-wider text-navy-400">{plan.name}</p>
              <p className="mt-1 text-xs text-navy-400">Per User</p>

              <div className="mt-4 flex items-end gap-1">
                <IndianRupee className="mb-1.5 h-6 w-6 text-navy-700" />
                <span className="text-4xl font-bold text-navy-800 tabular-nums">{plan.total.toLocaleString('en-IN')}</span>
              </div>
              <p className="mt-1 text-sm text-navy-400">{plan.period}</p>

              {plan.save !== null && (
                <span className="mt-3 inline-flex w-fit items-center gap-1 rounded-lg bg-brand-green/10 px-2.5 py-1 text-[11px] font-semibold text-brand-green">
                  SAVE ₹{plan.save} VS MONTHLY PLAN
                </span>
              )}

              {/* bifurcation for multi-month */}
              {plan.perMonthCost !== plan.total && (
                <div className="mt-4 space-y-1.5 rounded-xl border border-navy-100 bg-brand-light p-3 text-xs">
                  <div className="flex justify-between">
                    <span className="text-navy-400">Total Amount</span>
                    <span className="font-semibold text-navy-700">₹{plan.total.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-navy-400">Per Month Cost</span>
                    <span className="font-semibold text-navy-700">₹{plan.perMonthCost.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              )}

              <ul className="mt-5 space-y-2.5">
                <li className="flex items-center gap-2 text-sm text-navy-600">
                  <Check className="h-4 w-4 text-brand-green" /> Full Access
                </li>
                <li className="flex items-center gap-2 text-sm text-navy-600">
                  <Check className="h-4 w-4 text-brand-green" /> All Features Included
                </li>
              </ul>

              <a
                href="#contact"
                className={`mt-7 w-full ${plan.popular ? 'btn-primary' : 'btn-secondary'}`}
              >
                {plan.cta} <ArrowRight className="h-4 w-4" />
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
