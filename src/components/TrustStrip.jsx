import { motion } from 'framer-motion';
import { Layers, Rocket, ShieldCheck, TrendingUp } from 'lucide-react';

const ITEMS = [
  { icon: Layers, title: 'ONE PLATFORM', desc: 'All Business Operations in One Place' },
  { icon: Rocket, title: 'BOOST PRODUCTIVITY', desc: 'Save Time. Close More.' },
  { icon: ShieldCheck, title: '100% SECURE', desc: 'Your Data. Our Priority.' },
  { icon: TrendingUp, title: 'SCALE YOUR BUSINESS', desc: 'Powerful Tools for Growth.' },
];

export function TrustStrip() {
  return (
    <section className="relative border-b border-navy-100 bg-white">
      <div className="container-x mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-navy-400"
        >
          One Platform for Your Complete Real Estate Business
        </motion.p>

        <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {ITEMS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group flex flex-col items-center rounded-2xl border border-navy-100 bg-brand-light/50 p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-brand-green/30 hover:bg-white hover:shadow-soft"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-navy-500 to-navy-700 text-white shadow-soft transition-transform duration-300 group-hover:scale-110">
                <item.icon className="h-5 w-5" />
              </span>
              <p className="mt-3 text-sm font-bold text-navy-800">{item.title}</p>
              <p className="mt-1 text-xs text-navy-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
