import { motion } from 'framer-motion';
import {
  Users,
  Building2,
  MapPin,
  CalendarCheck,
  IndianRupee,
  Wallet,
  Boxes,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { useCountUp, useInView } from '@/lib/hooks';

function Stat({
  icon: Icon,
  label,
  value,
  prefix = '',
  suffix = '',
  delta,
  up = true,
  delay,
  start,
}: {
  icon: typeof Users;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  delta: string;
  up?: boolean;
  delay: number;
  start: boolean;
}) {
  const v = useCountUp(value, 1600, start);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={start ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="rounded-xl border border-navy-100 bg-white p-4 shadow-soft"
    >
      <div className="flex items-center justify-between">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-light text-navy-500">
          <Icon className="h-4.5 w-4.5" />
        </span>
        <span className={`flex items-center gap-0.5 text-[11px] font-semibold ${up ? 'text-brand-green' : 'text-rose-500'}`}>
          {up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
          {delta}
        </span>
      </div>
      <p className="mt-3 text-xl font-bold text-navy-800">
        {prefix}
        {Math.round(v).toLocaleString('en-IN')}
        {suffix}
      </p>
      <p className="text-xs font-medium text-navy-400">{label}</p>
    </motion.div>
  );
}

export function DashboardPreview() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 });

  const bars = [42, 58, 35, 72, 64, 88, 76, 95, 68, 82];
  const months = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O'];

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[560px] lg:mx-0 lg:max-w-none">
      {/* glow */}
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-navy-500/20 via-brand-green/10 to-transparent blur-2xl" />

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card"
      >
        {/* browser bar */}
        <div className="flex items-center gap-2 border-b border-navy-100 bg-brand-light px-3 py-2.5 sm:px-4 sm:py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand-green" />
          <div className="ml-3 flex-1 rounded-md bg-white px-2.5 py-1 text-[10px] text-navy-300 sm:px-3 sm:text-[11px]">
            app.nexoratech.com/dashboard
          </div>
        </div>

        <div className="p-3 sm:p-4 lg:p-5">
          {/* header row */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-navy-800">Business Overview</p>
              <p className="text-[11px] text-navy-400">Real-time performance · Today</p>
            </div>
            <div className="flex items-center gap-1.5 rounded-lg bg-brand-light px-2.5 py-1.5 text-[11px] font-semibold text-navy-500">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-bright" /> Live
            </div>
          </div>

          {/* stats grid */}
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Stat icon={Users} label="Total Leads" value={1284} delta="12.4%" delay={0.1} start={inView} />
            <Stat icon={Building2} label="Active Projects" value={36} delta="8.1%" delay={0.18} start={inView} />
            <Stat icon={MapPin} label="Site Visits" value={428} delta="5.7%" delay={0.26} start={inView} />
            <Stat icon={CalendarCheck} label="Bookings" value={92} delta="3.2%" delay={0.34} start={inView} />
            <Stat icon={IndianRupee} label="Revenue" value={482} prefix="₹" suffix="L" delta="18.9%" delay={0.42} start={inView} />
            <Stat icon={Wallet} label="Payments" value={156} prefix="₹" suffix="L" delta="9.4%" delay={0.5} start={inView} />
            <Stat icon={Boxes} label="Inventory" value={742} delta="2.1%" up={false} delay={0.58} start={inView} />
            <Stat icon={TrendingUp} label="Sales Perf." value={87} suffix="%" delta="6.5%" delay={0.66} start={inView} />
          </div>

          {/* chart */}
          <div className="mt-4 rounded-xl border border-navy-100 bg-white p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-navy-700">Sales Performance</p>
              <p className="text-[11px] font-medium text-brand-green">+24% vs last cycle</p>
            </div>
            <div className="mt-4 flex h-24 items-end gap-1.5 sm:h-28">
              {bars.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={inView ? { height: `${h}%` } : {}}
                  transition={{ duration: 0.7, delay: 0.3 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-navy-500 to-brand-green"
                  style={{ minHeight: 4 }}
                />
              ))}
            </div>
            <div className="mt-2 flex gap-1.5">
              {months.map((m, i) => (
                <span key={i} className="flex-1 text-center text-[9px] font-medium text-navy-300">
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* floating cards */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.9 }}
        className="absolute -left-4 top-24 hidden animate-floaty rounded-xl border border-navy-100 bg-white p-3 shadow-card sm:block"
      >
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-green/10 text-brand-green">
            <CalendarCheck className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-bold text-navy-800">New Booking</p>
            <p className="text-[10px] text-navy-400">Skyline Residences · 3BHK</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5, delay: 1.1 }}
        className="absolute -right-4 top-48 hidden animate-floaty rounded-xl border border-navy-100 bg-white p-3 shadow-card sm:block"
        style={{ animationDelay: '1.5s' }}
      >
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-green/10 text-brand-green">
            <Wallet className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-bold text-navy-800">Payment Received</p>
            <p className="text-[10px] text-navy-400">₹4,80,000 · A-1204</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5, delay: 1.3 }}
        className="absolute -bottom-4 left-12 hidden animate-floaty rounded-xl border border-navy-100 bg-white p-3 shadow-card sm:block"
        style={{ animationDelay: '3s' }}
      >
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-green/10 text-brand-green">
            <Users className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-bold text-navy-800">Lead Converted</p>
            <p className="text-[10px] text-navy-400">Rahul S. · Hot lead</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
