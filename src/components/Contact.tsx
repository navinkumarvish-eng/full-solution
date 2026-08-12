import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { User, Building2, Phone, Mail, Users, MessageSquare, Send, CheckCircle2, Loader2, MapPin, Globe } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { COMPANY } from '@/lib/constants';
import { supabase } from '@/lib/supabase';

type FormState = {
  name: string;
  company: string;
  city: string;
  mobile: string;
  email: string;
  numUsers: string;
  message: string;
};

const EMPTY: FormState = { name: '', company: '', city: '', mobile: '', email: '', numUsers: '', message: '' };

export function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const validate = (): boolean => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) e.name = 'Please enter your name';
    if (!form.mobile.trim()) e.mobile = 'Please enter your mobile number';
    else if (!/^[0-9+\-\s]{7,15}$/.test(form.mobile.trim())) e.mobile = 'Enter a valid mobile number';
    if (!form.city.trim()) e.city = 'Please enter your city';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'Enter a valid email';
    if (form.numUsers && (Number(form.numUsers) < 1 || Number(form.numUsers) > 1000)) e.numUsers = 'Enter a valid number';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus('submitting');
    try {
      const payload = {
        name: form.name.trim(),
        company: form.company.trim() || null,
        city: form.city.trim() || null,
        mobile: form.mobile.trim(),
        email: form.email.trim() || null,
        num_users: form.numUsers ? Number(form.numUsers) : null,
        message: form.message.trim() || null,
      };
      if (supabase) {
        const { error } = await supabase.from('demo_requests').insert(payload);
        if (error) throw error;
      } else {
        // graceful fallback if Supabase is not configured
        await new Promise((r) => setTimeout(r, 900));
      }

      const whatsappText = [
        `Hi ${COMPANY.brand},`,
        `Name: ${payload.name}`,
        `Company: ${payload.company || 'N/A'}`,
        `City: ${payload.city || 'N/A'}`,
        `Mobile: ${payload.mobile}`,
        `Email: ${payload.email || 'N/A'}`,
        `Users: ${payload.num_users ?? 'N/A'}`,
        `Message: ${payload.message || 'N/A'}`,
      ].join('\n');
      const whatsappNumber = COMPANY.phoneIntl.replace(/\D/g, '');
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappText)}`;
      if (typeof window !== 'undefined') {
        window.open(whatsappUrl, '_blank');
      }

      setStatus('success');
      setForm(EMPTY);
    } catch {
      setStatus('error');
    }
  };

  const set = (k: keyof FormState) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: ev.target.value }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  return (
    <section id="contact" className="section-pad bg-brand-light">
      <div className="container-x max-w-7xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Grow Your Real Estate Business Together"
          subtitle="Book your free demo today. Our team will reach out and set you up with full access."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          {/* left: contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-navy-700 bg-gradient-to-br from-navy-700 to-navy-800 p-7 text-white shadow-card lg:p-9">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-brand-accent">{COMPANY.name}</p>
                <h3 className="mt-2 text-2xl font-bold">Talk to our team</h3>
                <p className="mt-2 text-sm text-navy-100">
                  Get a personalised walkthrough of FULL SOLUTION and see how it fits your business.
                </p>
              </div>

              <div className="mt-8 space-y-4">
                <a href={`tel:${COMPANY.phoneIntl}`} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5 transition hover:bg-white/10">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-green/20 text-brand-bright">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs text-navy-100">Mobile</p>
                    <p className="text-sm font-semibold">{COMPANY.phone}</p>
                  </div>
                </a>
                <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5 transition hover:bg-white/10">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-green/20 text-brand-bright">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs text-navy-100">Email</p>
                    <p className="text-sm font-semibold">{COMPANY.email}</p>
                  </div>
                </a>
                <a href={COMPANY.websiteUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5 transition hover:bg-white/10">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-green/20 text-brand-bright">
                    <Globe className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs text-navy-100">Website</p>
                    <p className="text-sm font-semibold">{COMPANY.website}</p>
                  </div>
                </a>
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-green/20 text-brand-bright">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs text-navy-100">Company</p>
                    <p className="text-sm font-semibold">{COMPANY.name}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* right: form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="rounded-3xl border border-navy-100 bg-white p-7 shadow-card lg:p-9">
              {status === 'success' ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 12 }}
                    className="grid h-16 w-16 place-items-center rounded-full bg-brand-green/10 text-brand-green"
                  >
                    <CheckCircle2 className="h-8 w-8" />
                  </motion.span>
                  <h3 className="mt-5 text-xl font-bold text-navy-800">Thank you!</h3>
                  <p className="mt-2 max-w-sm text-sm text-navy-400">
                    Our team will contact you shortly to schedule your free demo.
                  </p>
                  <button onClick={() => setStatus('idle')} className="btn-secondary mt-6">
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      icon={User}
                      label="Name"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={set('name')}
                      error={errors.name}
                      required
                    />
                    <Field
                      icon={Building2}
                      label="Company Name"
                      placeholder="Your company"
                      value={form.company}
                      onChange={set('company')}
                      error={errors.company}
                    />
                    <Field
                      icon={MapPin}
                      label="City"
                      placeholder="Your city"
                      value={form.city}
                      onChange={set('city')}
                      error={errors.city}
                      required
                    />
                    <Field
                      icon={Phone}
                      label="Mobile Number"
                      placeholder="10-digit mobile"
                      value={form.mobile}
                      onChange={set('mobile')}
                      error={errors.mobile}
                      type="tel"
                      required
                    />
                    <Field
                      icon={Mail}
                      label="Email"
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={set('email')}
                      error={errors.email}
                      type="email"
                    />
                    <Field
                      icon={Users}
                      label="Number of Users"
                      placeholder={`Min ${COMPANY.minUsers}`}
                      value={form.numUsers}
                      onChange={set('numUsers')}
                      error={errors.numUsers}
                      type="number"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-600">
                      <MessageSquare className="h-3.5 w-3.5" /> Message
                    </label>
                    <textarea
                      value={form.message}
                      onChange={set('message')}
                      rows={3}
                      placeholder="Tell us about your requirements..."
                      className="w-full resize-none rounded-xl border border-navy-100 bg-brand-light/50 px-4 py-3 text-sm text-navy-800 placeholder:text-navy-300 transition focus:border-brand-green focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                    />
                  </div>

                  {status === 'error' && (
                    <p className="rounded-lg bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-600">
                      Something went wrong. Please try again or call us at {COMPANY.phone}.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-primary w-full !py-4 disabled:opacity-70"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
                      </>
                    ) : (
                      <>
                        Request Free Demo <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-navy-300">
                    By submitting, you agree to be contacted by {COMPANY.brand}.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({
  icon: Icon,
  label,
  placeholder,
  value,
  onChange,
  error,
  type = 'text',
  required = false,
}: {
  icon: typeof User;
  label: string;
  placeholder: string;
  value: string;
  onChange: (ev: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy-600">
        <Icon className="h-3.5 w-3.5" /> {label} {required && <span className="text-brand-green">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded-xl border bg-brand-light/50 px-4 py-3 text-sm text-navy-800 placeholder:text-navy-300 transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-green/20 ${
          error ? 'border-rose-300 focus:border-rose-400 focus:ring-rose-200' : 'border-navy-100 focus:border-brand-green'
        }`}
      />
      {error && <p className="mt-1 text-xs text-rose-500">{error}</p>}
    </div>
  );
}
