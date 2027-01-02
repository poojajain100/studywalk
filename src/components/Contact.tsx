import { useState, type FormEvent, type RefObject } from 'react';
import {
  AlertCircle,
  CalendarCheck,
  CheckCircle2,
  ExternalLink,
  Loader2,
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
  emailed: boolean;
  statusNote?: string;
}

interface ContactProps {
  selectedProgram: ProgramId | '';
  onProgramChange: (program: ProgramId | '') => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

const STORAGE_KEY = 'studywalk_last_demo_request';

const PROGRAM_LABELS: Record<ProgramId, string> = {
  'statistics-grad-pg': 'Statistics (Graduation & Post Graduation) · 12 weeks',
  'data-science': 'Data Science (Online 1:1) · 12 weeks',
  'ai-ml': 'Artificial Intelligence (Online 1:1) · 12 weeks',
};

function loadSavedRequest(): DemoRequest | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<DemoRequest>;
    if (
      parsed.name &&
      parsed.phone &&
      parsed.email &&
      parsed.program &&
      parsed.program in PROGRAM_LABELS
    ) {
      return {
        name: parsed.name,
        phone: parsed.phone,
        email: parsed.email,
        program: parsed.program,
        message: parsed.message ?? '',
        submittedAt: parsed.submittedAt ?? '',
        emailed: Boolean(parsed.emailed),
        statusNote:
          typeof parsed.statusNote === 'string' ? parsed.statusNote : undefined,
      };
    }
    return null;
  } catch {
    return null;
  }
}

function buildMailtoHref(record: DemoRequest): string {
  const subject = `Studywalk Enquiry: ${PROGRAM_LABELS[record.program]} — ${record.name}`;
  const body = [
    'Hi Studywalk,',
    '',
    `Name: ${record.name}`,
    `Phone: ${record.phone}`,
    `Email: ${record.email}`,
    `Course: ${PROGRAM_LABELS[record.program]}`,
    `Message: ${record.message || '—'}`,
  ].join('\n');
  return `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

interface FormSubmitResponse {
  success?: boolean | string;
  message?: string;
}

async function submitViaFormSubmit(payload: {
  name: string;
  phone: string;
  email: string;
  program: ProgramId;
  message: string;
  website: string;
}): Promise<{ ok: true; emailed: boolean; statusNote?: string } | { ok: false; error: string }> {
  const courseLabel = PROGRAM_LABELS[payload.program];
  const response = await fetch(
    `https://formsubmit.co/ajax/${CONTACT_INFO.email}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.name,
        phone: payload.phone,
        email: payload.email,
        course: courseLabel,
        message: payload.message || '—',
        _subject: `New Studywalk Enquiry: ${courseLabel} — ${payload.name}`,
        _replyto: payload.email,
        _template: 'table',
        _autoresponse: `Hi ${payload.name}, thank you for contacting Studywalk. We received your enquiry for ${courseLabel} and will follow up shortly to schedule your free 30-minute demo class. — Pooja Jain, Studywalk (${CONTACT_INFO.email} | ${CONTACT_INFO.phoneDisplay})`,
        _honey: payload.website,
      }),
    },
  );

  const result = (await response.json().catch(() => ({}))) as FormSubmitResponse;
  const succeeded = result.success === true || result.success === 'true';

  if (response.ok && succeeded) {
    return { ok: true, emailed: true };
  }

  const msg = typeof result.message === 'string' ? result.message : '';
  if (/activat/i.test(msg)) {
    return {
      ok: true,
      emailed: false,
      statusNote: `A one-time form activation link has been sent to ${CONTACT_INFO.email}. Please open that email and click Activate Form, then future enquiries will arrive automatically. You can also send this enquiry now using your email app below.`,
    };
  }

  return {
    ok: false,
    error:
      msg ||
      `Could not deliver your enquiry right now. Please send it directly to ${CONTACT_INFO.email} using the button below.`,
  };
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
  const [website, setWebsite] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState<DemoRequest | null>(
    () => loadSavedRequest(),
  );

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 8) {
      nextErrors.phone = 'Please enter a valid contact number.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email =
        'Please enter a valid email address so we can send your confirmation.';
    }
    if (!selectedProgram) {
      nextErrors.program = 'Please select a course.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError('');
    if (!validate() || !selectedProgram) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          program: selectedProgram,
          message: message.trim(),
          website,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        emailed?: boolean;
        error?: string;
        submittedAt?: string;
      };

      let emailed = false;
      let statusNote: string | undefined;
      let submittedAt = '';

      const isMissingBackend =
        response.status === 404 ||
        response.status === 405 ||
        (response.ok && data.ok === undefined);

      if (isMissingBackend) {
        const fallback = await submitViaFormSubmit({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          program: selectedProgram,
          message: message.trim(),
          website,
        });
        if (!fallback.ok) {
          setSubmitError(fallback.error);
          return;
        }
        emailed = fallback.emailed;
        statusNote = fallback.statusNote;
      } else if (!response.ok || !data.ok) {
        setSubmitError(
          data.error ||
            `Could not send your enquiry right now (HTTP ${response.status}). Please try sending via your email app below.`,
        );
        return;
      } else {
        emailed = Boolean(data.emailed);
        submittedAt = data.submittedAt ?? '';
      }

      const record: DemoRequest = {
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        program: selectedProgram,
        message: message.trim(),
        submittedAt:
          submittedAt ||
          new Date().toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          }),
        emailed,
        statusNote,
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
      setWebsite('');
      setErrors({});
    } catch {
      setSubmitError(
        'Network error while sending your enquiry. Please check your connection or email studywalk@gmail.com directly.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedRequest(null);
    setSubmitError('');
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
              Enquire &amp; book a free demo class
            </h2>
            <p className="mt-4 max-w-lg text-[16px] leading-[1.65] text-slate-600">
              Send your enquiry directly to{' '}
              <a
                href={CONTACT_INFO.emailHref}
                className="font-semibold text-brand-blue underline-offset-4 hover:underline"
              >
                {CONTACT_INFO.email}
              </a>
              . We&apos;ll also send a confirmation email to your inbox and
              follow up to schedule your free trial session.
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
            <div className="rounded-3xl border border-brand-navy/10 bg-white p-6 shadow-[0_14px_40px_rgba(20,35,94,0.06)] sm:p-8">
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
                    .{' '}
                    {submittedRequest.emailed ? (
                      <>
                        Your enquiry has been sent to{' '}
                        <span className="font-semibold text-brand-navy">
                          {CONTACT_INFO.email}
                        </span>{' '}
                        and a confirmation email has been sent to{' '}
                        <span className="font-semibold text-brand-navy">
                          {submittedRequest.email}
                        </span>
                        .
                      </>
                    ) : submittedRequest.statusNote ? (
                      <>{submittedRequest.statusNote}</>
                    ) : (
                      <>
                        Your details are saved below. Automated email delivery
                        isn&apos;t connected on the server yet—click below to
                        send this enquiry directly to{' '}
                        <span className="font-semibold text-brand-navy">
                          {CONTACT_INFO.email}
                        </span>
                        .
                      </>
                    )}
                  </p>

                  <dl className="mt-6 divide-y divide-brand-navy/8 rounded-xl border border-brand-navy/10 bg-brand-pale px-5 py-1 text-[14.5px]">
                    <div className="flex flex-wrap justify-between gap-2 py-3">
                      <dt className="text-slate-600">Course</dt>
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
                    <div className="flex flex-wrap justify-between gap-2 py-3">
                      <dt className="text-slate-600">Email</dt>
                      <dd className="font-semibold text-brand-navy">
                        {submittedRequest.email}
                      </dd>
                    </div>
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

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    {!submittedRequest.emailed && (
                      <a
                        href={buildMailtoHref(submittedRequest)}
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand-pink px-6 text-[14px] font-bold text-white transition-colors hover:bg-brand-pink-hover focus-visible:outline-2 focus-visible:outline-brand-blue"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        Send via Email App
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-brand-navy/20 bg-white px-5 text-[14px] font-semibold text-brand-navy transition-colors hover:bg-brand-pale focus-visible:outline-2 focus-visible:outline-brand-blue"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      Send another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="demo-website">Website</label>
                    <input
                      id="demo-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="demo-name"
                        className="mb-1.5 block text-[13.5px] font-semibold text-brand-navy"
                      >
                        Name <span className="text-brand-pink">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="demo-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: '' }));
                          }
                        }}
                        placeholder="Full name"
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
                        Phone <span className="text-brand-pink">*</span>
                      </label>
                      <input
                        id="demo-phone"
                        type="tel"
                        required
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
                      Email <span className="text-brand-pink">*</span>
                    </label>
                    <input
                      id="demo-email"
                      type="email"
                      required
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
                      Course <span className="text-brand-pink">*</span>
                    </label>
                    <select
                      id="demo-program"
                      required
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
                      <option value="">Select a course</option>
                      <option value="statistics-grad-pg">
                        Statistics (Graduation &amp; Post Graduation) — 12 weeks
                      </option>
                      <option value="data-science">
                        Data Science (Online 1:1) — 12 weeks
                      </option>
                      <option value="ai-ml">
                        Artificial Intelligence (Online 1:1) — 12 weeks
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
                      placeholder="Your background, country/timezone, goals, and preferred schedule..."
                      className="w-full resize-y rounded-xl border border-brand-navy/15 bg-white px-3.5 py-2.5 text-[14.5px] text-brand-navy placeholder:text-slate-400 focus:outline-2 focus:outline-brand-blue"
                    />
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] text-red-800"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
                          aria-hidden="true"
                        />
                        <span>{submitError}</span>
                      </div>
                      {selectedProgram && (
                        <a
                          href={buildMailtoHref({
                            name: name.trim(),
                            phone: phone.trim(),
                            email: email.trim(),
                            program: selectedProgram,
                            message: message.trim(),
                            submittedAt: '',
                            emailed: false,
                          })}
                          className="mt-3 inline-flex h-9 items-center gap-2 rounded-full border border-red-300 bg-white px-4 text-[13px] font-semibold text-brand-navy transition-colors hover:bg-brand-pale focus-visible:outline-2 focus-visible:outline-brand-blue"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          Send via Email App
                        </a>
                      )}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-pink px-6 text-[15px] font-bold text-white shadow-[0_8px_24px_rgba(230,30,110,0.28)] transition-all duration-150 hover:scale-[1.01] hover:bg-brand-pink-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue disabled:cursor-not-allowed disabled:opacity-75"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Sending Enquiry...
                      </>
                    ) : (
                      <>
                        Send Enquiry
                        <Send className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-[12.5px] text-slate-500">
                    Your enquiry goes to studywalk@gmail.com and you&apos;ll
                    receive a confirmation email right away.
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
                className="group flex flex-col justify-between gap-4 rounded-xl border border-brand-navy/10 bg-white p-5 transition-all duration-150 hover:border-brand-blue/40 hover:shadow-[0_8px_24px_rgba(20,35,94,0.06)] focus-visible:outline-2 focus-visible:outline-brand-blue"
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
