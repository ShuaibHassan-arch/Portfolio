import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';

export type InquiryCategory =
  | 'AI & Automation'
  | 'Software Development'
  | 'Web Development'
  | 'Vibe Coding'
  | 'DevOps Engineer'
  | 'Other';

const CATEGORIES: InquiryCategory[] = [
  'AI & Automation',
  'Software Development',
  'Web Development',
  'Vibe Coding',
  'DevOps Engineer',
  'Other',
];

interface ContactSectionProps {
  preselectedCategory?: InquiryCategory;
  preselectedSubject?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedCategory,
  preselectedSubject,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState<InquiryCategory>(
    preselectedCategory || 'AI & Automation'
  );
  const [subject, setSubject] = useState(preselectedSubject || '');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot
  const formLoadedAtRef = useRef<number>(Date.now());

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (preselectedCategory) setCategory(preselectedCategory);
  }, [preselectedCategory]);

  useEffect(() => {
    if (preselectedSubject) setSubject(preselectedSubject);
  }, [preselectedSubject]);

  const validateClient = () => {
    const errors: Record<string, string> = {};
    if (name.trim().length < 2) errors.name = 'Please enter at least 2 characters.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) errors.subject = 'Subject must be at least 3 characters.';
    if (message.trim().length < 10) errors.message = 'Message must be at least 10 characters.';
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback('');

    if (!validateClient()) {
      setStatus('error');
      setFeedback('Please correct the highlighted fields below.');
      return;
    }

    setStatus('loading');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          category,
          subject: subject.trim(),
          message: message.trim(),
          website,
          formLoadedAt: formLoadedAtRef.current,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        if (data.details) {
          const nextErrors: Record<string, string> = {};
          for (const [key, val] of Object.entries(data.details)) {
            if (Array.isArray(val) && val[0]) nextErrors[key] = val[0];
          }
          setFieldErrors(nextErrors);
        }
        setStatus('error');
        setFeedback(data.error || 'Unable to send your message. Please try again.');
        return;
      }

      setStatus('success');
      setFeedback(data.message || 'Your inquiry has been securely saved.');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setFieldErrors({});
      formLoadedAtRef.current = Date.now();
    } catch {
      setStatus('error');
      setFeedback('Network error while contacting the server. Please ensure the API server is running.');
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#0a0c0e] text-neutral-100 py-24 sm:py-32 border-t border-white/8 overflow-hidden"
    >
      {/* Atmospheric subtle radial light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 25% 30%, rgba(255,255,255,0.06) 0%, rgba(10,12,14,0) 55%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Reference-aligned Editorial Heading */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-neutral-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Available for work</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl xl:text-[56px] font-semibold tracking-[-0.035em] leading-[1.06] text-white">
              Got a project?
              <br />
              Let’s build it together.
            </h2>

            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed max-w-lg">
              Whether you have a software idea, an AI project, a web development opportunity or need guidance with IELTS preparation, I’d love to hear from you.
            </p>
          </div>

          {/* Right: Validated Contact Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[24px] bg-[#12151a] border border-white/10 p-6 sm:p-8 space-y-4 shadow-2xl"
            >
              {/* Honeypot field hidden from real users */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs text-neutral-300 mb-1.5">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-xl bg-white/[0.04] border border-white/12 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-white/40"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1 text-[11px] text-rose-400">{fieldErrors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs text-neutral-300 mb-1.5">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-white/[0.04] border border-white/12 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-white/40"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 text-[11px] text-rose-400">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-category" className="block text-xs text-neutral-300 mb-1.5">
                    Inquiry Category
                  </label>
                  <select
                    id="contact-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as InquiryCategory)}
                    className="w-full rounded-xl bg-[#181c22] border border-white/12 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-white/40"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs text-neutral-300 mb-1.5">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Project or mentoring topic"
                    className="w-full rounded-xl bg-white/[0.04] border border-white/12 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-white/40"
                  />
                  {fieldErrors.subject && (
                    <p className="mt-1 text-[11px] text-rose-400">{fieldErrors.subject}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs text-neutral-300 mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about what you're building or how I can help..."
                  className="w-full rounded-xl bg-white/[0.04] border border-white/12 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-white/40 resize-y"
                />
                {fieldErrors.message && (
                  <p className="mt-1 text-[11px] text-rose-400">{fieldErrors.message}</p>
                )}
              </div>

              {status !== 'idle' && feedback && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 rounded-xl px-4 py-3 text-xs ${
                    status === 'success'
                      ? 'bg-emerald-500/15 border border-emerald-400/30 text-emerald-200'
                      : status === 'error'
                        ? 'bg-rose-500/15 border border-rose-400/30 text-rose-200'
                        : 'bg-white/5 text-neutral-300'
                  }`}
                >
                  {status === 'success' && <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />}
                  {status === 'error' && <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />}
                  <span>{feedback}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-neutral-950 text-sm font-semibold hover:bg-neutral-200 disabled:opacity-60 transition-colors cursor-pointer"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending…</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
