import { motion } from 'framer-motion';
import { Check, Smartphone, Bell, UserCheck, CalendarCheck, Wallet, Users, ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';

const PERKS = [
  { icon: Smartphone, label: 'Mobile Access' },
  { icon: Bell, label: 'Real-time Updates' },
  { icon: UserCheck, label: 'Customer Management' },
  { icon: CalendarCheck, label: 'Booking Management' },
  { icon: Wallet, label: 'Payment Tracking' },
  { icon: Users, label: 'Sales Team Management' },
];

function PhoneMockup({ offset = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: offset }}
      className="relative mx-auto w-[15rem] rounded-[2.5rem] border-[6px] border-navy-800 bg-navy-800 p-2 shadow-card"
    >
      <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-navy-800" />
      <div className="overflow-hidden rounded-[2rem] bg-brand-light">
        <div className="bg-gradient-to-br from-navy-700 to-navy-800 px-4 pb-4 pt-7 text-white">
          <p className="text-[10px] text-navy-100">Good morning</p>
          <p className="text-sm font-bold">NexoraTech</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-white/10 p-2">
              <p className="text-[9px] text-navy-100">Leads</p>
              <p className="text-sm font-bold">1,284</p>
            </div>
            <div className="rounded-lg bg-white/10 p-2">
              <p className="text-[9px] text-navy-100">Bookings</p>
              <p className="text-sm font-bold">92</p>
            </div>
          </div>
        </div>
        <div className="space-y-2 p-3">
          {['New booking · Skyline', 'Payment ₹4.8L', 'Lead converted', 'Site visit today'].map((t, i) => (
            <div key={i} className="flex items-center gap-2 rounded-lg border border-navy-100 bg-white p-2">
              <span className="grid h-6 w-6 place-items-center rounded-md bg-brand-green/10 text-brand-green">
                <Check className="h-3.5 w-3.5" />
              </span>
              <span className="text-[10px] font-medium text-navy-600">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function MobileApp() {
  return (
    // <section className="section-pad relative overflow-hidden bg-navy-800">
    //   <div className="pointer-events-none absolute inset-0 bg-grid-navy opacity-50" />
    //   <div className="pointer-events-none absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-brand-green/20 blur-3xl" />
    //   <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-navy-500/30 blur-3xl" />


        <section className="section-pad relative overflow-hidden bg-[url('/02.png')] bg-cover bg-center bg-no-repeat">
      <div className="container-x relative max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Mobile App"
              light
              title="Your Business. Anywhere. Anytime."
              subtitle="Stay connected with your real estate operations through the FULL SOLUTION mobile experience."
            />

            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
              {PERKS.map((p, i) => (
                <motion.div
                  key={p.label}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-green/20 text-brand-bright">
                    <p.icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-medium text-white">{p.label}</span>
                </motion.div>
              ))}
            </div>

            <a href="#contact" className="btn-primary mt-8">
              Book Free Demo <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="relative flex items-end justify-center gap-4">
            <div className="hidden sm:block">
              <PhoneMockup offset={0.1} />
            </div>
            <div className="-mt-8">
              <PhoneMockup offset={0.2} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
