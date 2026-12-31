import { useState, type FormEvent, type RefObject } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  ExternalLink,
  Mail,
  Phone,
  RotateCcw,
  Send,
} from 'lucide-react';
import {
  CONTACT_INFO,
  DEMO_BENEFITS,
  REVIEW_LINKS,
  SOCIAL_LINKS,
  type ProgramId,
  type SocialPlatform,
} from '../data/studywalk';
import {
  FacebookIcon,
  InstagramIcon,
  PinterestIcon,
  XIcon,
  YouTubeIcon,
} from './SocialIcons';
import { StarRating } from './StarRating';

function renderSocialIcon(platform: SocialPlatform) {
  switch (platform) {
    case 'instagram':
      return <InstagramIcon className="h-[18px] w-[18px]" />;
    case 'x':
      return <XIcon className="h-[16px] w-[16px]" />;
    case 'pinterest':
      return <PinterestIcon className="h-[18px] w-[18px]" />;
    case 'facebook':
      return <FacebookIcon className="h-[18px] w-[18px]" />;
    case 'youtube':
      return <YouTubeIcon className="h-[18px] w-[18px]" />;
  }
}

interface DemoRequest {
  name: string;
  phone: string;
  email: string;
  program: ProgramId;
  message: string;
  submittedAt: string;
}

interface ContactProps {
  selectedProgram: ProgramId | '';
  onProgramChange: (program: ProgramId | '') => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

const STORAGE_KEY = 'studywalk_last_demo_request';

const PROGRAM_LABELS: Record<ProgramId, string> = {
  'nursery-8': 'NURSERY – 8TH · All Subjects',
  'class-9-12': '9TH – 12TH · Mathematics',
  'grad-pg': 'GRADUATION – POST GRADUATION · Statistics',
};

function loadSavedRequest(): DemoRequest | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<DemoRequest>;
    if (parsed.name && parsed.phone && parsed.program) {
      return {
        name: parsed.name,
        phone: parsed.phone,
        email: parsed.email ?? '',
        program: parsed.program,
        message: parsed.message ?? '',
        submittedAt: parsed.submittedAt ?? '',
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function Contact({
  selectedProgram,
  onProgramChange,
  nameInputRef,
}: ContactProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRequest, setSubmittedRequest] = useState<DemoRequest | null>(
    () => loadSavedRequest(),
  );

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter the parent or student name.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 8) {
      nextErrors.phone = 'Please enter a valid contact number.';
    }
    if (email.trim().length > 0) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email.trim())) {
        nextErrors.email = 'Please enter a valid email address.';
      }
    }
    if (!selectedProgram) {
      nextErrors.program = 'Please select a program or class.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate() || !selectedProgram) return;

    const record: DemoRequest = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      program: selectedProgram,
      message: message.trim(),
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }

    setSubmittedRequest(record);
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setErrors({});
  };

  const handleReset = () => {
    setSubmittedRequest(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-brand-navy/8 bg-brand-pale py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <p className="text-[12.5px] font-bold uppercase tracking-[0.08em] text-brand-pink">
              Get in touch
            </p>
            <h2 className="mt-2.5 text-balance font-display text-[clamp(1.95rem,3.2vw,2.65rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-brand-navy">
              Book a free demo class
            </h2>
            <p className="mt-4 max-w-lg text-[16px] leading-[1.65] text-slate-600">
              Tell us a little about the student and what they need help with.
              We&apos;ll get back to you to schedule a free trial session — no
              commitment needed.
            </p>

            <ul className="mt-8 space-y-3.5">
              {DEMO_BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-center gap-3 text-[15px] text-slate-700"
                >
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-brand-pink"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 rounded-2xl bg-brand-navy px-6 py-5 text-white">
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-3 text-[15px] font-semibold text-white transition-colors hover:text-brand-pink-soft tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-pink-soft"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/12 text-brand-pink-soft">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                {CONTACT_INFO.phoneDisplay}
              </a>
              <a
                href={CONTACT_INFO.emailHref}
                className="inline-flex items-center gap-3 text-[15px] font-semibold text-white transition-colors hover:text-brand-pink-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-pink-soft"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/12 text-brand-pink-soft">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                {CONTACT_INFO.email}
              </a>
            </div>

            <div
              className="mt-6 flex items-center gap-2.5"
              aria-label="Studywalk social media links"
            >
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Studywalk on ${item.label}`}
                  title={item.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brand-navy/15 bg-white text-brand-navy transition-colors hover:border-brand-blue hover:bg-brand-blue hover:text-white focus-visible:outline-2 focus-visible:outline-brand-blue"
                >
                  {renderSocialIcon(item.id)}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-brand-navy/10 bg-white p-6 shadow-[0_14px_40px_rgba(7,16,74,0.06)] sm:p-8">
              {submittedRequest ? (
                <div className="py-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-pale text-brand-blue">
                    <CalendarCheck className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-[24px] font-bold text-brand-navy">
                    Enquiry received
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
                    Thank you,{' '}
                    <span className="font-semibold text-brand-navy">
                      {submittedRequest.name}
                    </span>
                    . Your free 30-minute demo class details have been saved.
                  </p>

                  <dl className="mt-6 divide-y divide-brand-navy/8 rounded-xl border border-brand-navy/10 bg-brand-pale px-5 py-1 text-[14.5px]">
                    <div className="flex flex-wrap justify-between gap-2 py-3">
                      <dt className="text-slate-600">Program</dt>
                      <dd className="font-semibold text-brand-navy">
                        {PROGRAM_LABELS[submittedRequest.program]}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 py-3">
                      <dt className="text-slate-600">Phone</dt>
                      <dd className="font-semibold text-brand-navy tabular-nums">
                        {submittedRequest.phone}
                      </dd>
                    </div>
                    {submittedRequest.email && (
                      <div className="flex flex-wrap justify-between gap-2 py-3">
                        <dt className="text-slate-600">Email</dt>
                        <dd className="font-semibold text-brand-navy">
                          {submittedRequest.email}
                        </dd>
                      </div>
                    )}
                    {submittedRequest.message && (
                      <div className="py-3">
                        <dt className="text-slate-600">Message</dt>
                        <dd className="mt-1 text-brand-navy">
                          {submittedRequest.message}
                        </dd>
                      </div>
                    )}
                    {submittedRequest.submittedAt && (
                      <div className="flex flex-wrap justify-between gap-2 py-3">
                        <dt className="text-slate-600">Submitted</dt>
                        <dd className="text-brand-navy tabular-nums">
                          {submittedRequest.submittedAt}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-brand-navy/20 bg-white px-5 py-2.5 text-[14px] font-semibold text-brand-navy transition-colors hover:bg-brand-pale focus-visible:outline-2 focus-visible:outline-brand-blue"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="demo-name"
                        className="mb-1.5 block text-[13.5px] font-semibold text-brand-navy"
                      >
                        Name <span className="text-brand-blue">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="demo-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: '' }));
                          }
                        }}
                        placeholder="Parent or student name"
                        className={`h-11 w-full rounded-xl border px-3.5 text-[14.5px] text-brand-navy placeholder:text-slate-400 focus:outline-2 focus:outline-brand-blue ${
                          errors.name
                            ? 'border-red-600 bg-red-50/40'
                            : 'border-brand-navy/15 bg-white'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-[12.5px] font-medium text-red-700">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="demo-phone"
                        className="mb-1.5 block text-[13.5px] font-semibold text-brand-navy"
                      >
                        Phone <span className="text-brand-blue">*</span>
                      </label>
                      <input
                        id="demo-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: '' }));
                          }
                        }}
                        placeholder="Contact number"
                        className={`h-11 w-full rounded-xl border px-3.5 text-[14.5px] text-brand-navy placeholder:text-slate-400 focus:outline-2 focus:outline-brand-blue tabular-nums ${
                          errors.phone
                            ? 'border-red-600 bg-red-50/40'
                            : 'border-brand-navy/15 bg-white'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-[12.5px] font-medium text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="demo-email"
                      className="mb-1.5 block text-[13.5px] font-semibold text-brand-navy"
                    >
                      Email{' '}
                      <span className="font-normal text-slate-400">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="demo-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: '' }));
                        }
                      }}
                      placeholder="you@example.com"
                      className={`h-11 w-full rounded-xl border px-3.5 text-[14.5px] text-brand-navy placeholder:text-slate-400 focus:outline-2 focus:outline-brand-blue ${
                        errors.email
                          ? 'border-red-600 bg-red-50/40'
                          : 'border-brand-navy/15 bg-white'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-[12.5px] font-medium text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="demo-program"
                      className="mb-1.5 block text-[13.5px] font-semibold text-brand-navy"
                    >
                      Program / Class <span className="text-brand-blue">*</span>
                    </label>
                    <select
                      id="demo-program"
                      value={selectedProgram}
                      onChange={(e) => {
                        onProgramChange(e.target.value as ProgramId | '');
                        if (errors.program) {
                          setErrors((prev) => ({ ...prev, program: '' }));
                        }
                      }}
                      className={`h-11 w-full rounded-xl border bg-white px-3.5 text-[14.5px] focus:outline-2 focus:outline-brand-blue ${
                        selectedProgram ? 'text-brand-navy' : 'text-slate-500'
                      } ${
                        errors.program
                          ? 'border-red-600 bg-red-50/40'
                          : 'border-brand-navy/15'
                      }`}
                    >
                      <option value="">Select a program</option>
                      <option value="nursery-8">
                        NURSERY – 8TH · All Subjects
                      </option>
                      <option value="class-9-12">9TH – 12TH · Mathematics</option>
                      <option value="grad-pg">
                        GRADUATION – POST GRADUATION · Statistics
                      </option>
                    </select>
                    {errors.program && (
                      <p className="mt-1.5 text-[12.5px] font-medium text-red-700">
                        {errors.program}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="demo-message"
                      className="mb-1.5 block text-[13.5px] font-semibold text-brand-navy"
                    >
                      Message{' '}
                      <span className="font-normal text-slate-400">
                        (optional)
                      </span>
                    </label>
                    <textarea
                      id="demo-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Subjects, current challenges, preferred timings..."
                      className="w-full resize-y rounded-xl border border-brand-navy/15 bg-white px-3.5 py-2.5 text-[14.5px] text-brand-navy placeholder:text-slate-400 focus:outline-2 focus:outline-brand-blue"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-pink px-6 text-[15px] font-bold text-white shadow-[0_8px_24px_rgba(230,30,110,0.28)] transition-all duration-150 hover:scale-[1.01] hover:bg-brand-pink-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
                  >
                    Send Enquiry
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <p className="text-center text-[12.5px] text-slate-500">
                    We&apos;ll only use your details to respond to this enquiry.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-brand-navy/10 pt-10">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <h3 className="font-display text-[19px] font-bold text-brand-navy">
              Reviews &amp; listings
            </h3>
            <p className="text-[13.5px] text-slate-600">
              Latest public ratings where available · click any card to view
              live reviews.
            </p>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {REVIEW_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between gap-4 rounded-xl border border-brand-navy/10 bg-white p-5 transition-all duration-150 hover:border-brand-blue/40 hover:shadow-[0_8px_24px_rgba(7,16,74,0.06)] focus-visible:outline-2 focus-visible:outline-brand-blue"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="font-display text-[16px] font-bold text-brand-navy group-hover:text-brand-blue">
                    {item.name}
                  </div>
                  <ExternalLink
                    className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-brand-blue"
                    aria-hidden="true"
                  />
                </div>

                {typeof item.rating === 'number' ? (
                  <div>
                    <div className="flex items-center gap-2">
                      <StarRating rating={item.rating} size={16} />
                      <span className="font-display text-[15px] font-bold text-brand-navy tabular-nums">
                        {item.rating.toFixed(1)}
                        <span className="font-sans text-[13px] font-normal text-slate-500">
                          /5
                        </span>
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13px] text-slate-600 tabular-nums">
                      {item.reviewCount
                        ? `${item.reviewCount} · ${item.description}`
                        : item.description}
                    </p>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center gap-2">
                      <StarRating
                        rating={5}
                        size={16}
                        label={`Open ${item.name} ratings`}
                      />
                    </div>
                    <p className="mt-1.5 text-[13px] text-slate-600">
                      {item.description}
                    </p>
                  </div>
                )}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
