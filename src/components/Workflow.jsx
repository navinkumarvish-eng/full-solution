import { motion } from 'framer-motion';
import { UserPlus, PhoneCall, MapPin, Building2, Boxes, CalendarCheck, Wallet, UserCheck } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';

const STAGES = [
  { icon: UserPlus, title: 'Lead', desc: 'Capture leads from every channel instantly.' },
  { icon: PhoneCall, title: 'Follow-up', desc: 'Track and schedule timely follow-ups.' },
  { icon: MapPin, title: 'Site Visit', desc: 'Plan and confirm site visits effortlessly.' },
  { icon: Building2, title: 'Project', desc: 'Match leads to the right projects fast.' },
  { icon: Boxes, title: 'Inventory', desc: 'Check live availability and unit status.' },
  { icon: CalendarCheck, title: 'Booking', desc: 'Lock bookings with digital records.' },
  { icon: Wallet, title: 'Payment', desc: 'Record payments and generate receipts.' },
  { icon: UserCheck, title: 'Customer', desc: 'Maintain complete customer ledgers.' },
];

export function Workflow() {
  return (
    <section className="section-pad bg-brand-light">
      <div className="container-x max-w-7xl">
        <SectionHeading
          eyebrow="Real Estate Workflow"
          title="Manage Your Entire Real Estate Journey in One Place"
          subtitle="From the first lead to a happy customer — every stage connected and tracked."
        />

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-8 lg:gap-3">
          {STAGES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="relative flex flex-col items-center text-center"
            >
              {/* connector */}
              {i < STAGES.length - 1 && (
                <span className="absolute left-[calc(50%+1.75rem)] top-7 hidden h-px w-[calc(100%-3.5rem)] bg-gradient-to-r from-brand-green/40 to-navy-200 lg:block" />
              )}
              <span
                className={`relative grid h-14 w-14 place-items-center rounded-2xl border shadow-soft transition-transform duration-300 hover:scale-110 ${
                  i % 2 === 0
                    ? 'border-brand-green/30 bg-gradient-to-br from-brand-green to-brand-bright text-white'
                    : 'border-navy-200 bg-gradient-to-br from-navy-500 to-navy-700 text-white'
                }`}
              >
                <s.icon className="h-6 w-6" />
              </span>
              <p className="mt-3 text-sm font-bold text-navy-800">{s.title}</p>
              <p className="mt-1 text-[11px] leading-snug text-navy-400">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
