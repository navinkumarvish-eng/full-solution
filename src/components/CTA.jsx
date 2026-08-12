import { motion } from 'framer-motion';
import { Layers, Rocket, ShieldCheck, TrendingUp, ArrowRight, Phone } from 'lucide-react';
import { COMPANY } from '@/lib/constants';

const PILLARS = [
  { icon: Layers, title: 'ONE PLATFORM', desc: 'All Business Operations in One Place' },
  { icon: Rocket, title: 'BOOST PRODUCTIVITY', desc: 'Save Time. Close More.' },
  { icon: ShieldCheck, title: '100% SECURE', desc: 'Your Data. Our Priority.' },
  { icon: TrendingUp, title: 'SCALE YOUR BUSINESS', desc: 'Powerful Tools for Growth.' },
];

export function CTA() {
  return (
    <section className="relative overflow-hidden bg-[#12041f]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(139,92,246,0.45),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(236,72,153,0.35),transparent_25%)]" />
      <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-fuchsia-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-violet-500/15 blur-3xl" />

      <div className="container-x relative max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-18">
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-accent"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-bright" /> Built to Help Your Business Grow
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-5 text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
          >
            Ready to Transform Your Real Estate Business?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-4 text-base text-navy-100 sm:text-lg"
          >
            Book a free demo and experience the complete power of FULL SOLUTION.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a href="#contact" className="btn-primary !px-7 !py-4 text-base">
              Book a Free Demo Now <ArrowRight className="h-5 w-5" />
            </a>
            <a href={`tel:${COMPANY.phoneIntl}`} className="btn-ghost-light !px-7 !py-4 text-base">
              <Phone className="h-5 w-5" /> Call {COMPANY.phone}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-navy-100"
          >
            <span className="flex items-center gap-1.5"><span className="font-bold text-brand-accent">₹99</span> Registration</span>
            <span className="hidden sm:inline text-navy-300">·</span>
            <span className="flex items-center gap-1.5">1st Month Free</span>
            <span className="hidden sm:inline text-navy-300">·</span>
            <span className="flex items-center gap-1.5">Full Access Per User</span>
          </motion.div>
        </div>

        {/* pillars */}
        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group flex flex-col items-center rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:bg-white/10"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand-green to-brand-bright text-white shadow-glow transition-transform duration-300 group-hover:scale-110">
                <p.icon className="h-5 w-5" />
              </span>
              <p className="mt-3 text-sm font-bold text-white">{p.title}</p>
              <p className="mt-1 text-xs text-navy-100">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
