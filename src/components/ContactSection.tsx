import { type FormEvent, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  ACADEMY_INFO,
  TRAINING_PILLARS,
  buildWhatsAppUrl,
} from '../data/academyData';
import { GoogleMapLocation } from './GoogleMapLocation';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [interest, setInterest] = useState(TRAINING_PILLARS[0].whatsappTopic);
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(
    null
  );

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(ACADEMY_INFO.phoneDisplay);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleBuildInquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = studentName.trim();
    if (!trimmedName) {
      setFormError('Please enter your name or student name to prepare the message.');
      setPreparedWhatsAppUrl(null);
      return;
    }

    setFormError(null);
    const trimmedNote = note.trim();
    const messageLines = [
      `Hello Master Moorthi,`,
      `My name is ${trimmedName}.`,
      `I would like to inquire about: ${interest}.`,
      trimmedNote ? `Note: ${trimmedNote}` : '',
      `Please share training details for Kadalarasan Silambam Sports & Martial Arts Academy.`,
    ].filter(Boolean);

    setPreparedWhatsAppUrl(buildWhatsAppUrl(messageLines.join('\n')));
  };

  const quickWhatsAppUrl = buildWhatsAppUrl(
    'Hello Master Moorthi, I would like to know more about Silambam training at Kadalarasan Silambam Sports & Martial Arts Academy.'
  );

  return (
    <section
      id="contact"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-[#C69214]">
            Contact & Visit
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1B3B] tracking-tight leading-tight text-balance">
            Connect With {ACADEMY_INFO.masterName} & Visit the Academy
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Reach out directly by phone or WhatsApp for admissions, training
            timings, and academy visits, or locate Kadalarasan Silambam on
            Google Maps.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact Cards + WhatsApp Inquiry Builder */}
          <div className="lg:col-span-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Clickable Phone Card */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    Direct Phone
                  </p>
                  <a
                    href={ACADEMY_INFO.phoneHref}
                    className="mt-2 block font-display text-3xl font-bold text-[#0B1B3B] hover:text-[#C69214] transition-colors tabular-nums"
                  >
                    {ACADEMY_INFO.phoneDisplay}
                  </a>
                  <p className="mt-1 text-xs text-slate-600">
                    Speak directly with {ACADEMY_INFO.masterName}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <a
                    href={ACADEMY_INFO.phoneHref}
                    className="flex-1 inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-[#0B1B3B] text-white text-sm font-semibold hover:bg-[#13294B] transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-[#E7C36A]" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyNumber}
                    aria-label="Copy phone number"
                    className="min-h-[42px] min-w-[42px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors inline-flex items-center justify-center"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {/* Direct WhatsApp Card */}
              <div className="p-5 rounded-2xl bg-[#0B1B3B] text-white border border-[#0B1B3B] flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#E7C36A]">
                    WhatsApp
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold text-white tabular-nums">
                    {ACADEMY_INFO.phoneDisplay}
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Fast message for parents & new students
                  </p>
                </div>

                <div className="mt-5">
                  <a
                    href={quickWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-[#C69214] text-[#0B1B3B] text-sm font-semibold hover:bg-[#D4A125] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Inquiry Message Builder */}
            <form
              onSubmit={handleBuildInquiry}
              noValidate
              className="p-6 sm:p-7 rounded-2xl bg-slate-50 border border-slate-200 space-y-4"
            >
              <div>
                <h3 className="font-display text-2xl font-bold text-[#0B1B3B]">
                  Send a Training Inquiry
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Compose your inquiry below to send directly to{' '}
                  {ACADEMY_INFO.masterName} via WhatsApp.
                </p>
              </div>

              <div>
                <label
                  htmlFor="inquiry-name"
                  className="block text-sm font-medium text-[#0B1B3B] mb-1.5"
                >
                  Your Name or Student Name
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  value={studentName}
                  onChange={(event) => {
                    setStudentName(event.target.value);
                    if (formError) setFormError(null);
                  }}
                  placeholder="Enter your name"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0B1B3B] focus:ring-2 focus:ring-[#0B1B3B]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-topic"
                  className="block text-sm font-medium text-[#0B1B3B] mb-1.5"
                >
                  Training Area of Interest
                </label>
                <select
                  id="inquiry-topic"
                  value={interest}
                  onChange={(event) => setInterest(event.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#0B1B3B] focus:ring-2 focus:ring-[#0B1B3B]/15"
                >
                  {TRAINING_PILLARS.map((pillar) => (
                    <option key={pillar.id} value={pillar.whatsappTopic}>
                      {pillar.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="inquiry-note"
                  className="block text-sm font-medium text-[#0B1B3B] mb-1.5"
                >
                  Questions or Preferred Visit Day (Optional)
                </label>
                <textarea
                  id="inquiry-note"
                  rows={3}
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="Ask about session timings, age suitability, or academy visit"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0B1B3B] focus:ring-2 focus:ring-[#0B1B3B]/15"
                />
              </div>

              {formError && (
                <p
                  role="alert"
                  className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2"
                >
                  {formError}
                </p>
              )}

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0B1B3B] text-white text-sm font-semibold hover:bg-[#13294B] transition-colors cursor-pointer"
                >
                  <MessageCircle
                    className="w-4 h-4 text-[#E7C36A]"
                    aria-hidden="true"
                  />
                  <span>Prepare WhatsApp Message</span>
                </button>

                {preparedWhatsAppUrl && (
                  <a
                    href={preparedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#C69214] text-[#0B1B3B] text-sm font-semibold hover:bg-[#D4A125] transition-colors"
                  >
                    <span>Send via WhatsApp</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </form>
          </div>

          {/* Right Column: Interactive Google Maps Integration */}
          <div className="lg:col-span-6">
            <GoogleMapLocation />
          </div>
        </div>
      </div>
    </section>
  );
}
