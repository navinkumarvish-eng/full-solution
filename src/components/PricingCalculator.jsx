import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Minus, Plus, Users, IndianRupee } from 'lucide-react';
import { PLANS, COMPANY } from '@/lib/constants';

export function PricingCalculator() {
  const [users, setUsers] = useState(COMPANY.minUsers);
  const [planId, setPlanId] = useState(PLANS[0].id);

  const plan = useMemo(() => PLANS.find((p) => p.id === planId) ?? PLANS[0], [planId]);

  const total = users * plan.total;
  const perMonth = users * plan.perMonthCost;

  const dec = () => setUsers((u) => Math.max(COMPANY.minUsers, u - 1));
  const inc = () => setUsers((u) => u + 1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6 }}
      className="mx-auto mt-14 max-w-3xl overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-card"
    >
      <div className="grid gap-0 md:grid-cols-2">
        {/* left: controls */}
        <div className="bg-gradient-to-br from-navy-700 to-navy-800 p-7 text-white">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent">Pricing Calculator</p>
          <p className="mt-2 text-lg font-bold">Estimate your plan total</p>
          <p className="mt-1 text-xs text-navy-100">Minimum {COMPANY.minUsers} users per plan.</p>

          <div className="mt-6">
            <label className="text-xs font-medium text-navy-100">Number of Users</label>
            <div className="mt-2 flex items-center gap-3">
              <button
                onClick={dec}
                disabled={users <= COMPANY.minUsers}
                aria-label="Decrease users"
                className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-white/10 text-white transition hover:bg-white/20 disabled:opacity-40"
              >
                <Minus className="h-4 w-4" />
              </button>
              <div className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 py-2.5">
                <Users className="h-4 w-4 text-brand-bright" />
                <span className="text-2xl font-bold tabular-nums">{users}</span>
              </div>
              <button
                onClick={inc}
                aria-label="Increase users"
                className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-6">
            <label className="text-xs font-medium text-navy-100">Choose Plan</label>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {PLANS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPlanId(p.id)}
                  className={`rounded-xl border px-2 py-2.5 text-center text-[11px] font-semibold transition ${
                    planId === p.id
                      ? 'border-brand-bright bg-brand-green text-white'
                      : 'border-white/15 bg-white/5 text-navy-100 hover:bg-white/10'
                  }`}
                >
                  {p.duration}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* right: estimate */}
        <div className="flex flex-col justify-center p-7">
          <p className="text-xs font-medium text-navy-400">Estimated Total</p>
          <div className="mt-2 flex items-end gap-1">
            <IndianRupee className="mb-1 h-6 w-6 text-navy-700" />
            <span className="text-4xl font-bold text-navy-800 tabular-nums">{total.toLocaleString('en-IN')}</span>
          </div>
          <p className="mt-1 text-xs text-navy-400">
            {users} users × ₹{plan.total.toLocaleString('en-IN')} ({plan.duration})
          </p>

          {plan.perMonthCost !== plan.total && (
            <div className="mt-4 rounded-xl border border-navy-100 bg-brand-light p-3">
              <p className="text-xs text-navy-400">Per month cost</p>
              <p className="text-lg font-bold text-navy-800">
                ₹{perMonth.toLocaleString('en-IN')}
                <span className="text-xs font-medium text-navy-400"> /month</span>
              </p>
            </div>
          )}

          <a href="#contact" className="btn-primary mt-5 w-full">
            Book Free Demo
          </a>
        </div>
      </div>
    </motion.div>
  );
}
