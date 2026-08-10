import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Gift, Users } from 'lucide-react';
import { DashboardPreview } from '@/components/DashboardPreview';
import { COMPANY } from '@/lib/constants';

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-brand-light px-4 pb-16 pt-24 sm:px-6 sm:pb-20 sm:pt-28 lg:px-12 lg:pb-28 lg:pt-36">
      {/* background pattern */}<br/>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-dot-navy opacity-60" />
      <div className="pointer-events-none hidden md:block absolute -top-40 right-0 -z-10 h-[36rem] w-[36rem] rounded-full bg-gradient-to-br from-brand-green/15 to-navy-300/10 blur-3xl" />
      <div className="pointer-events-none hidden md:block absolute -bottom-40 -left-20 -z-10 h-[32rem] w-[32rem] rounded-full bg-gradient-to-tr from-navy-500/10 to-brand-green/10 blur-3xl" />

      <div className="container-x mx-auto grid max-w-7xl items-center gap-8 px-0 sm:gap-10 lg:grid-cols-2 lg:gap-10">
        {/* left */}
        <div className="mx-auto max-w-xl text-center sm:mx-0 sm:max-w-none sm:text-left">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow mx-auto inline-flex sm:mx-0"
          >
            <Sparkles className="h-3.5 w-3.5 text-brand-green" />
            Real Estate Business Management Software
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-5 text-3xl font-bold leading-[1.05] tracking-tight text-navy-800 text-balance sm:text-4xl sm:leading-[1.08] lg:text-[3.4rem]"
          >
            Complete Real Estate{' '}
            <span className="relative inline-block text-brand-green sm:whitespace-nowrap">
              Business Management
              <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 300 12" fill="none" preserveAspectRatio="none">
                <path d="M2 9C70 3 230 2 298 6" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>{' '}
            Platform
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-5 text-base font-semibold text-navy-700 sm:text-lg"
          >
            Everything You Need. All in One Platform.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="mt-3 max-w-xl text-sm leading-relaxed text-navy-400 sm:text-base"
          >
            Manage your complete real estate business from one powerful platform — leads, projects, associates,
            inventory, bookings, payments, customers, commissions and more.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-7 flex flex-col gap-3 sm:flex-row"
          >
            <a href="#contact" className="btn-primary w-full justify-center sm:w-auto">
              Book a Free Demo <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#features" className="btn-secondary w-full justify-center sm:w-auto">
              Explore Features
            </a>
          </motion.div>

          {/* offer badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:items-center"
          >
            <span className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-brand-green/30 bg-brand-green/10 px-4 py-2.5 text-sm font-semibold text-brand-green sm:w-auto sm:justify-start">
              <Gift className="h-4 w-4" /> GET 1ST MONTH FREE
            </span>
            <span className="text-center text-sm text-navy-400 sm:text-left">
              Full Access Per User with <span className="font-semibold text-navy-700">₹99 Registration</span>
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-navy-400 sm:justify-start"
          >
            <Users className="h-3.5 w-3.5" /> Our plan starts at a minimum of 5 users.
          </motion.p>
        </div>

        {/* right: dashboard */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="w-full"
        >
          <DashboardPreview />
        </motion.div>
      </div>

      {/* bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-navy-100 to-transparent" />
      <div className="sr-only">{COMPANY.tagline}</div>
    </section>
  );
}
