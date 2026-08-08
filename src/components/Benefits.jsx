import { motion } from 'framer-motion';
import { Gauge, Zap, Database, Users, Eye, Layers } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';

const BENEFITS = [
  { icon: Gauge, title: 'Complete Business Control', desc: 'Run every operation from a single command centre.' },
  { icon: Zap, title: 'Faster Sales Operations', desc: 'Cut manual work and close deals quicker.' },
  { icon: Database, title: 'Centralized Customer Data', desc: 'All customer records in one secure place.' },
  { icon: Users, title: 'Better Team Productivity', desc: 'Empower your team with the right tools.' },
  { icon: Eye, title: 'Real-Time Business Visibility', desc: 'Live dashboards for every metric that matters.' },
  { icon: Layers, title: 'Scalable Technology', desc: 'Grow from 5 users to hundreds without friction.' },
];

export function Benefits() {
  return (
    <section id="benefits" className="section-pad bg-brand-light">
      <div className="container-x max-w-7xl">
        <SectionHeading
          eyebrow="Why FULL SOLUTION"
          title="Why Businesses Choose FULL SOLUTION"
          subtitle="The advantages that make real estate teams switch and stay."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-navy-100 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card"
            >
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-green to-brand-bright text-white shadow-soft transition-transform duration-300 group-hover:scale-110">
                  <b.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="flex items-center gap-1.5 text-base font-bold text-navy-800">
                    <span className="text-brand-green">✓</span> {b.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-navy-400">{b.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
