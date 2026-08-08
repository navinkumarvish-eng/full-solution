import { motion } from 'framer-motion';
import { MessageCircle, Mail, PhoneCall, Smartphone, Bot, ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';

const INTEGRATIONS = [
  { icon: MessageCircle, name: 'WhatsApp Integration', desc: 'Automated messages and follow-ups' },
  { icon: Mail, name: 'Email Integration', desc: 'Notifications and campaigns' },
  { icon: PhoneCall, name: 'IVR Calling & Recording', desc: 'Track every call with recordings' },
  { icon: Smartphone, name: 'Mobile App', desc: 'Android & iOS on the go' },
  { icon: Bot, name: 'AI Chat Bot', desc: 'Intelligent customer assistance' },
];

export function Integrations() {
  return (
    <section className="section-pad bg-brand-light">
      <div className="container-x max-w-7xl">
        <SectionHeading
          eyebrow="Integrations"
          title="Connect Everything. Manage Everything."
          subtitle="A connected ecosystem that keeps your business in sync across every channel."
        />

        <div className="relative mt-14">
          {/* central hub */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-brand-green/15 to-navy-300/10 blur-2xl lg:block" />

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
            {INTEGRATIONS.map((it, i) => (
              <motion.div
                key={it.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative flex flex-col items-center rounded-2xl border border-navy-100 bg-white p-6 text-center shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-green/30 hover:shadow-card"
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-navy-500 to-navy-700 text-white shadow-soft transition-transform duration-300 group-hover:scale-110">
                  <it.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-sm font-bold text-navy-800">{it.name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-navy-400">{it.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex justify-center"
        >
          <a href="#contact" className="btn-secondary">
            See it in action <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
