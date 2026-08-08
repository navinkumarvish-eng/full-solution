import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Gift, Users } from 'lucide-react';
import { DashboardPreview } from '@/components/DashboardPreview';
import { COMPANY } from '@/lib/constants';

export function Hero() {
  return (
    
    <section id="home" className="relative overflow-hidden bg-brand-light pt-28 sm:pt-32 lg:pt-36">
      {/* background pattern */}<br/>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-dot-navy opacity-60" />
      <div className="pointer-events-none hidden md:block absolute -top-40 right-0 -z-10 h-[36rem] w-[36rem] rounded-full bg-gradient-to-br from-brand-green/15 to-navy-300/10 blur-3xl" />
      <div className="pointer-events-none hidden md:block absolute -bottom-40 -left-20 -z-10 h-[32rem] w-[32rem] rounded-full bg-gradient-to-tr from-navy-500/10 to-brand-green/10 blur-3xl" />

      <div className="container-x mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 sm:px-8 lg:grid-cols-2 lg:gap-10 lg:px-12 lg:pb-28">
        {/* left */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow"
          >
            <Sparkles className="h-3.5 w-3.5 text-brand-green" />
            Real Estate Business Management Software
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-navy-800 text-balance sm:text-5xl lg:text-[3.4rem]"
          >
            Complete Real Estate{' '}
            <span className="relative whitespace-nowrap text-brand-green">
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
            className="mt-5 text-lg font-semibold text-navy-700"
          >
            Everything You Need. All in One Platform.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="mt-3 max-w-xl text-base leading-relaxed text-navy-400"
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
            <a href="#contact" className="btn-primary">
              Book a Free Demo <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#features" className="btn-secondary">
              Explore Features
            </a>
          </motion.div>

          {/* offer badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-xl border border-brand-green/30 bg-brand-green/10 px-4 py-2.5 text-sm font-semibold text-brand-green">
              <Gift className="h-4 w-4" /> GET 1ST MONTH FREE
            </span>
            <span className="text-sm text-navy-400">
              Full Access Per User with <span className="font-semibold text-navy-700">₹99 Registration</span>
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-4 flex items-center gap-2 text-xs font-medium text-navy-400"
          >
            <Users className="h-3.5 w-3.5" /> Our plan starts at a minimum of 5 users.
          </motion.p>
        </div>

        {/* right: dashboard */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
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
