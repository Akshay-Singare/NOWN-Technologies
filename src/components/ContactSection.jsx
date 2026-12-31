import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { BRAND, BUSINESS_TYPES } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const DRAFT_KEY = 'nown_client_enquiry_draft_v1';

const EMPTY_FORM = {
  name: '',
  contact: '',
  businessType: BUSINESS_TYPES[0],
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...EMPTY_FORM, ...parsed };
      }
    } catch {
      // Ignore storage errors
    }
    return EMPTY_FORM;
  });

  const [copied, setCopied] = useState(false);
  const [statusNotice, setStatusNotice] = useState('');

  // Persist client's typed message automatically so it is never lost
  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(form));
    } catch {
      // Ignore storage errors
    }
  }, [form]);

  const plainBrief = [
    'Hello NOWN Technologies!',
    '',
    `Name: ${form.name.trim() || 'New Client'}`,
    `Contact: ${form.contact.trim() || 'Not provided'}`,
    `Business Type: ${form.businessType}`,
    `Project Details: ${
      form.message.trim() || 'I would like to enquire about a website or business software.'
    }`,
  ].join('\n');

  const emailSubject = `Project Enquiry — ${form.businessType} | NOWN Technologies`;
  const mailtoHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(plainBrief)}`;

  const whatsappHref = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    plainBrief
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(plainBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    window.open(whatsappHref, '_blank', 'noopener,noreferrer');
    // Keep the form state intact so the client never loses their typed message
    setStatusNotice(
      'WhatsApp chat opened with your message ready to send. Your draft is safely kept here in case you want to edit or email it too.'
    );
  };

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <div className="gradient-border-card overflow-hidden rounded-[2rem] p-5 sm:p-10 lg:p-12">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Info */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Contact Us"
                title="Let's Talk About Your"
                highlight="Next Project"
                description="Tell us about your shop or business idea. Message us on WhatsApp, send an email, or give us a quick call — we'll get back to you promptly."
              />

              <div className="mt-8 space-y-3.5">
                <a
                  href={mailtoHref}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-cyan-400/35 hover:bg-white/[0.05]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                      Email Enquiry
                    </div>
                    <div className="truncate text-sm font-semibold text-white">
                      {BRAND.email}
                    </div>
                  </div>
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-emerald-400/35 hover:bg-white/[0.05]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                      WhatsApp Direct
                    </div>
                    <div className="text-sm font-semibold text-white">
                      {BRAND.phoneDisplay}
                    </div>
                  </div>
                </a>

                <a
                  href={`tel:${BRAND.phoneTel}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-blue-400/35 hover:bg-white/[0.05]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                      Call Us Directly
                    </div>
                    <div className="text-sm font-semibold text-white">
                      {BRAND.phoneDisplay}
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                      Service Area
                    </div>
                    <div className="text-sm font-semibold text-white">{BRAND.location}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <motion.form
            onSubmit={handleWhatsAppSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="rounded-3xl border border-white/10 bg-[#080d1e]/85 p-5 sm:p-7 lg:col-span-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Rajesh Sharma"
                  className="w-full rounded-xl border border-white/10 bg-[#0c1329] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Phone / WhatsApp or Email
                </label>
                <input
                  type="text"
                  required
                  value={form.contact}
                  onChange={(e) => setForm((prev) => ({ ...prev, contact: e.target.value }))}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full rounded-xl border border-white/10 bg-[#0c1329] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-2 block text-xs font-semibold text-slate-300">
                What Type of Business or Project?
              </label>
              <div className="flex flex-wrap gap-2">
                {BUSINESS_TYPES.map((type) => {
                  const selected = form.businessType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, businessType: type }))}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                        selected
                          ? 'border-cyan-400/50 bg-cyan-500/20 text-cyan-200'
                          : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-slate-200'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                Tell Us What You Need
              </label>
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                placeholder="Example: We want simple billing, stock tracking, customer pending balance, and WhatsApp bill sharing for our shop..."
                className="w-full resize-none rounded-xl border border-white/10 bg-[#0c1329] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15"
              />
              <p className="mt-1.5 text-[11px] text-slate-500">
                Your message is auto-saved right here while you type, so you won&apos;t lose it when opening WhatsApp or Email.
              </p>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-600 to-cyan-600 px-4 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(16,185,129,0.55)] transition hover:-translate-y-0.5 hover:brightness-110"
              >
                <Send className="h-4 w-4" />
                Send WhatsApp
              </button>

              <a
                href={mailtoHref}
                onClick={() =>
                  setStatusNotice(
                    'Email app opened with our email address, enquiry subject, and your typed message pre-filled.'
                  )
                }
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 px-4 py-3.5 text-sm font-semibold text-white shadow-glow-brand transition hover:-translate-y-0.5 hover:brightness-110"
              >
                <Mail className="h-4 w-4" />
                Send Email
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/40 hover:bg-white/10"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy Message
                  </>
                )}
              </button>
            </div>

            {statusNotice && (
              <p className="mt-4 rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-3.5 py-2.5 text-center text-xs text-emerald-200">
                {statusNotice}
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
