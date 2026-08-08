import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Settings,
  Users,
  Building2,
  Boxes,
  CalendarCheck,
  Receipt,
  BookOpen,
  Smartphone,
  MessageCircle,
  Mail,
  PhoneCall,
  Palette,
  BadgePercent,
  Bot,
  Wheat,
} from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';

const FEATURES = [
  { icon: LayoutDashboard, name: 'Dashboard', desc: 'Live business overview with real-time KPIs and insights.' },
  { icon: Settings, name: 'Admin Setting Access', desc: 'Granular role-based controls for every team member.' },
  { icon: Users, name: 'Associate Management', desc: 'Manage brokers, teams and associate performance in one place.' },
  { icon: Building2, name: 'Project Management', desc: 'Organise projects, units, pricing and availability.' },
  { icon: Boxes, name: 'Inventory Management', desc: 'Track property inventory and booking status live.' },
  { icon: CalendarCheck, name: 'Booking Management', desc: 'Capture and track every booking from lead to close.' },
  { icon: Receipt, name: 'Receipt & Payment', desc: 'Generate receipts and record payments effortlessly.' },
  { icon: BookOpen, name: 'Customer Ledger', desc: 'Maintain accurate customer ledgers automatically.' },
  { icon: Smartphone, name: 'Mobile App (Android / iOS)', desc: 'Run your business on the go from any device.' },
  { icon: MessageCircle, name: 'WhatsApp Integration', desc: 'Send updates and follow-ups over WhatsApp.' },
  { icon: Mail, name: 'Email Integration', desc: 'Automated email communication and notifications.' },
  { icon: PhoneCall, name: 'IVR Calling & Recording', desc: 'Track every call with IVR logging and recordings.' },
  { icon: Palette, name: 'White Labeling', desc: 'Brand the platform entirely as your own.' },
  { icon: BadgePercent, name: 'Commission Management', desc: 'Calculate and manage commissions transparently.' },
  { icon: Bot, name: 'AI Chat Bot', desc: 'Automate customer queries with an intelligent assistant.' },
  { icon: Wheat, name: 'Farmer Ledger', desc: 'Maintain landowner and farmer ledger records.' },
];

export function Features() {
  return (
    <section id="features" className="section-pad bg-white">
      <div className="container-x max-w-7xl">
        <SectionHeading
          eyebrow="Features"
          title="Everything You Need — All in One Platform"
          subtitle="Powerful tools designed to simplify and scale your real estate business."
        />

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
              className="group relative overflow-hidden rounded-2xl border border-navy-100 bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-green/30 hover:shadow-card"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-brand-green/5 transition-transform duration-500 group-hover:scale-150" />
              <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-navy-500 to-navy-700 text-white shadow-soft transition-transform duration-300 group-hover:scale-110">
                <f.icon className="h-5 w-5" />
              </span>
              <h3 className="relative mt-4 text-sm font-bold text-navy-800">{f.name}</h3>
              <p className="relative mt-1.5 text-xs leading-relaxed text-navy-400">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
