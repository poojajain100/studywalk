import { useState, type FormEvent, type RefObject } from 'react';
import {
  CalendarCheck,
  Check,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
} from 'lucide-react';
import {
  CONTACT_INFO,
  DEMO_BENEFITS,
  REVIEW_LINKS,
  SOCIAL_LINKS,
  type DeliveryModeId,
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
  email: string;
  phone: string;
  program: ProgramId;
  mode: DeliveryModeId;
  timing: string;
  notes: string;
  submittedAt: string;
}

interface ContactProps {
  selectedProgram: ProgramId;
  selectedMode: DeliveryModeId;
  onProgramChange: (program: ProgramId) => void;
  onModeChange: (mode: DeliveryModeId) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

const STORAGE_KEY = 'studywalk_last_demo_request';

const PROGRAM_LABELS: Record<ProgramId, string> = {
  'nursery-8': 'Nursery–8th · All Subjects',
  'class-9-12': '9th–12th · Mathematics',
  'grad-pg': 'Graduation & PG · Statistics',
};

const MODE_LABELS: Record<DeliveryModeId, string> = {
  'face-to-face': 'Face to face (Ashok Vihar, Delhi)',
  online: 'Online (Live 1:1)',
};

const TIMINGS = [
  'Weekday evening',
  'Weekday afternoon',
  'Weekend morning',
  'Weekend evening',
  'Flexible timing',
];

function loadSavedRequest(): DemoRequest | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<DemoRequest>;
    if (parsed.name && parsed.email && parsed.program && parsed.mode) {
      return parsed as DemoRequest;
    }
    return null;
  } catch {
    return null;
  }
}

export function Contact({
  selectedProgram,
  selectedMode,
  onProgramChange,
  onModeChange,
  nameInputRef,
}: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [timing, setTiming] = useState(TIMINGS[0]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRequest, setSubmittedRequest] = useState<DemoRequest | null>(
    () => loadSavedRequest(),
  );

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter the student or parent name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 8) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    const record: DemoRequest = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      program: selectedProgram,
      mode: selectedMode,
      timing,
      notes: notes.trim(),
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
    setEmail('');
    setPhone('');
    setNotes('');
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
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-semibold tracking-wide text-brand-blue">
              Contact
            </p>
            <h2 className="mt-2.5 text-balance font-display text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.02em] text-brand-navy">
              Book a free demo class
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-slate-700">
              Start with a relaxed conversation and live sample lesson. Share
              your class level and preferred schedule to arrange a trial slot
              with Pooja Jain.
            </p>

            <ul className="mt-8 space-y-4">
              {DEMO_BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-center gap-3 text-[15.5px] font-medium text-brand-navy"
                >
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand-blue text-white">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.75} aria-hidden="true" />
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 space-y-3.5 border-t border-brand-navy/10 pt-7 text-[14.5px] text-slate-700">
              <div className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-semibold text-brand-navy">Phone:</span>{' '}
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="font-medium text-brand-navy underline-offset-4 hover:text-brand-blue hover:underline tabular-nums"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-semibold text-brand-navy">Email:</span>{' '}
                  <a
                    href={CONTACT_INFO.emailHref}
                    className="font-medium text-brand-navy underline-offset-4 hover:text-brand-blue hover:underline"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-semibold text-brand-navy">
                    Face to face classes:
                  </span>{' '}
                  {CONTACT_INFO.location}
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Globe
                  className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-semibold text-brand-navy">
                    Online &amp; website:
                  </span>{' '}
                  {CONTACT_INFO.website}
                </div>
              </div>
            </div>

            <div className="mt-7 flex items-center gap-2.5" aria-label="Studywalk social media links">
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

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-brand-navy/10 bg-white p-6 shadow-[0_14px_40px_rgba(7,16,74,0.06)] sm:p-8">
              {submittedRequest ? (
                <div className="py-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-pale text-brand-blue">
                    <CalendarCheck className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-[24px] font-bold text-brand-navy">
                    Demo request received
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
                    Thank you,{' '}
                    <span className="font-semibold text-brand-navy">
                      {submittedRequest.name}
                    </span>
                    . Your free 30-minute trial details have been saved for
                    scheduling review.
                  </p>

                  <dl className="mt-6 divide-y divide-brand-navy/8 rounded-xl border border-brand-navy/10 bg-brand-pale px-5 py-1 text-[14.5px]">
                    <div className="flex flex-wrap justify-between gap-2 py-3">
                      <dt className="text-slate-600">Program</dt>
                      <dd className="font-semibold text-brand-navy">
                        {PROGRAM_LABELS[submittedRequest.program]}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 py-3">
                      <dt className="text-slate-600">Class mode</dt>
                      <dd className="font-semibold text-brand-navy">
                        {MODE_LABELS[submittedRequest.mode]}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 py-3">
                      <dt className="text-slate-600">Preferred timing</dt>
                      <dd className="font-semibold text-brand-navy">
                        {submittedRequest.timing}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 py-3">
                      <dt className="text-slate-600">Contact</dt>
                      <dd className="font-semibold text-brand-navy tabular-nums">
                        {submittedRequest.email} · {submittedRequest.phone}
                      </dd>
                    </div>
                    {submittedRequest.notes && (
                      <div className="py-3">
                        <dt className="text-slate-600">Notes</dt>
                        <dd className="mt-1 text-brand-navy">
                          {submittedRequest.notes}
                        </dd>
                      </div>
                    )}
                    <div className="flex flex-wrap justify-between gap-2 py-3">
                      <dt className="text-slate-600">Submitted</dt>
                      <dd className="text-brand-navy tabular-nums">
                        {submittedRequest.submittedAt}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-brand-navy/20 bg-white px-5 py-2.5 text-[14px] font-semibold text-brand-navy transition-colors hover:bg-brand-pale focus-visible:outline-2 focus-visible:outline-brand-blue"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Book another demo class
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="demo-name"
                        className="mb-1.5 block text-[13.5px] font-semibold text-brand-navy"
                      >
                        Student or parent name *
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
                        placeholder="e.g. Ananya Sharma"
                        className={`h-11 w-full rounded-lg border px-3.5 text-[15px] text-brand-navy placeholder:text-slate-400 focus:outline-2 focus:outline-brand-blue ${
                          errors.name
                            ? 'border-red-600 bg-red-50/40'
                            : 'border-brand-navy/20 bg-white'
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
                        Phone / WhatsApp *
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
                        placeholder="+91 98XXX XXXXX"
                        className={`h-11 w-full rounded-lg border px-3.5 text-[15px] text-brand-navy placeholder:text-slate-400 focus:outline-2 focus:outline-brand-blue tabular-nums ${
                          errors.phone
                            ? 'border-red-600 bg-red-50/40'
                            : 'border-brand-navy/20 bg-white'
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
                      Email address *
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
                      placeholder="name@example.com"
                      className={`h-11 w-full rounded-lg border px-3.5 text-[15px] text-brand-navy placeholder:text-slate-400 focus:outline-2 focus:outline-brand-blue ${
                        errors.email
                          ? 'border-red-600 bg-red-50/40'
                          : 'border-brand-navy/20 bg-white'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-[12.5px] font-medium text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <span className="mb-2 block text-[13.5px] font-semibold text-brand-navy">
                      Class mode
                    </span>
                    <div
                      role="group"
                      aria-label="Class mode"
                      className="grid gap-2.5 sm:grid-cols-2"
                    >
                      {(['face-to-face', 'online'] as DeliveryModeId[]).map(
                        (modeId) => {
                          const active = selectedMode === modeId;
                          return (
                            <button
                              key={modeId}
                              type="button"
                              onClick={() => onModeChange(modeId)}
                              aria-pressed={active}
                              className={`h-11 cursor-pointer rounded-lg border px-4 text-[13.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-brand-blue ${
                                active
                                  ? 'border-brand-blue bg-brand-blue text-white'
                                  : 'border-brand-navy/20 bg-white text-brand-navy hover:bg-brand-pale'
                              }`}
                            >
                              {modeId === 'face-to-face'
                                ? 'Face to face (Ashok Vihar)'
                                : 'Online (Live 1:1)'}
                            </button>
                          );
                        },
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="demo-program"
                        className="mb-1.5 block text-[13.5px] font-semibold text-brand-navy"
                      >
                        Program level
                      </label>
                      <select
                        id="demo-program"
                        value={selectedProgram}
                        onChange={(e) =>
                          onProgramChange(e.target.value as ProgramId)
                        }
                        className="h-11 w-full rounded-lg border border-brand-navy/20 bg-white px-3 text-[14.5px] text-brand-navy focus:outline-2 focus:outline-brand-blue"
                      >
                        <option value="nursery-8">
                          Nursery–8th · All Subjects
                        </option>
                        <option value="class-9-12">
                          9th–12th · Mathematics
                        </option>
                        <option value="grad-pg">
                          Graduation &amp; PG · Statistics
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="demo-timing"
                        className="mb-1.5 block text-[13.5px] font-semibold text-brand-navy"
                      >
                        Preferred timing
                      </label>
                      <select
                        id="demo-timing"
                        value={timing}
                        onChange={(e) => setTiming(e.target.value)}
                        className="h-11 w-full rounded-lg border border-brand-navy/20 bg-white px-3 text-[14.5px] text-brand-navy focus:outline-2 focus:outline-brand-blue"
                      >
                        {TIMINGS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="demo-notes"
                      className="mb-1.5 block text-[13.5px] font-semibold text-brand-navy"
                    >
                      Grade, board, or topics (optional)
                    </label>
                    <textarea
                      id="demo-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share the current class, school board or university syllabus, and any focus areas."
                      className="w-full resize-y rounded-lg border border-brand-navy/20 bg-white px-3.5 py-2.5 text-[14.5px] text-brand-navy placeholder:text-slate-400 focus:outline-2 focus:outline-brand-blue"
                    />
                  </div>

                  <button
                    type="submit"
                    className="h-12 w-full cursor-pointer rounded-lg bg-brand-orange px-6 text-[15px] font-bold text-brand-navy transition-colors duration-150 hover:bg-brand-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
                  >
                    Book My Free Demo Class
                  </button>

                  <p className="text-center text-[12.5px] text-slate-500">
                    No obligation · 30-minute live trial with a personalised
                    study plan.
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
              Latest public ratings where available · click any card to view live reviews.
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
