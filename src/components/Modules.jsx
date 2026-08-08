import { motion } from 'framer-motion';
import { Building2, Users, UserCheck, Boxes, ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';

const MODULES = [
  {
    icon: Building2,
    title: 'Project Management',
    desc: 'Manage projects, properties, units, pricing and availability — all from a single organised workspace.',
    href: '#features',
    accent: 'from-navy-500 to-navy-700',
  },
  {
    icon: Users,
    title: 'Associate Management',
    desc: 'Manage brokers, associates, teams, commissions and performance with full transparency.',
    href: '#features',
    accent: 'from-brand-green to-brand-bright',
  },
  {
    icon: UserCheck,
    title: 'Customer Management',
    desc: 'Track customers, follow-ups, bookings, payments and ledgers across the entire lifecycle.',
    href: '#features',
    accent: 'from-navy-500 to-navy-700',
  },
  {
    icon: Boxes,
    title: 'Inventory Management',
    desc: 'Manage property inventory, units, availability and booking status in real time.',
    href: '#features',
    accent: 'from-brand-green to-brand-bright',
  },
];

export function Modules() {
  return (
    <section id="modules" className="section-pad bg-white">
      <div className="container-x max-w-7xl">
        <SectionHeading
          eyebrow="Product Modules"
          title="Built for Every Part of Your Business"
          subtitle="Four powerful modules that work together as one complete platform."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {MODULES.map((m, i) => (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-3xl border border-navy-100 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card lg:p-9"
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-green/5 transition-transform duration-500 group-hover:scale-150" />
              <span className={`relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${m.accent} text-white shadow-soft`}>
                <m.icon className="h-6 w-6" />
              </span>
              <h3 className="relative mt-5 text-xl font-bold text-navy-800">{m.title}</h3>
              <p className="relative mt-2.5 max-w-md text-sm leading-relaxed text-navy-400">{m.desc}</p>
              <a
                href={m.href}
                className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green transition-colors hover:text-brand-bright"
              >
                Explore Module <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
