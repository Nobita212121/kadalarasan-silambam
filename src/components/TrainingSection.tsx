import { useState } from 'react';
import { Check, MessageCircle, Phone } from 'lucide-react';
import {
  ACADEMY_INFO,
  TRAINING_PILLARS,
  buildWhatsAppUrl,
} from '../data/academyData';

export function TrainingSection() {
  const [activeId, setActiveId] = useState<string>(TRAINING_PILLARS[0].id);

  const activePillar =
    TRAINING_PILLARS.find((pillar) => pillar.id === activeId) ??
    TRAINING_PILLARS[0];

  const inquiryHref = buildWhatsAppUrl(
    `Hello Master Moorthi, I would like to ask about ${activePillar.whatsappTopic} and current training timings at Kadalarasan Silambam Sports & Martial Arts Academy.`
  );

  return (
    <section
      id="training"
      className="bg-white border-b border-slate-200 py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-[#C69214]">
            Training Programs
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1B3B] tracking-tight leading-tight text-balance">
            Core Pillars of Traditional Silambam Training
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Our training emphasizes authentic Silambam technique, physical
            conditioning, and martial arts discipline. Select a training area
            below to explore the focus or contact Master Moorthi directly for
            batch timings.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Pillar Selector */}
          <div
            role="tablist"
            aria-label="Silambam training areas"
            className="lg:col-span-5 space-y-2.5"
          >
            {TRAINING_PILLARS.map((pillar) => {
              const isSelected = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(pillar.id)}
                  className={`w-full text-left p-5 rounded-xl border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1B3B] ${
                    isSelected
                      ? 'bg-[#0B1B3B] border-[#0B1B3B] text-white'
                      : 'bg-slate-50 border-slate-200 text-[#0B1B3B] hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span
                      className={`font-display text-xl font-bold tabular-nums shrink-0 ${
                        isSelected ? 'text-[#E7C36A]' : 'text-[#C69214]'
                      }`}
                    >
                      {pillar.index}.
                    </span>
                    <div className="min-w-0">
                      <span className="block font-display text-xl sm:text-2xl font-bold leading-snug">
                        {pillar.title}
                      </span>
                      <span
                        className={`block text-xs mt-0.5 ${
                          isSelected ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {pillar.subtitle}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Pillar Detail Card */}
          <div
            role="tabpanel"
            aria-label={activePillar.title}
            className="lg:col-span-7 p-6 sm:p-8 lg:p-10 rounded-2xl bg-slate-50 border border-slate-200"
          >
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <span className="font-semibold text-[#C69214] tabular-nums">
                {activePillar.index}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activePillar.subtitle}</span>
            </div>

            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0B1B3B]">
              {activePillar.title}
            </h3>

            <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed">
              {activePillar.description}
            </p>

            <div className="mt-6 pt-6 border-t border-slate-200">
              <p className="text-sm font-semibold text-slate-500">
                Training Focus
              </p>
              <ul className="mt-4 space-y-3">
                {activePillar.focusPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 w-5 h-5 rounded-md bg-[#0B1B3B] text-[#E7C36A] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-sm sm:text-base text-slate-700">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-slate-600 max-w-md">
                Contact {ACADEMY_INFO.masterName} directly to confirm current
                session timings and student onboarding.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={inquiryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0B1B3B] text-white text-sm font-semibold hover:bg-[#13294B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69214]"
                >
                  <MessageCircle
                    className="w-4 h-4 text-[#E7C36A]"
                    aria-hidden="true"
                  />
                  <span>Inquire on WhatsApp</span>
                </a>
                <a
                  href={ACADEMY_INFO.phoneHref}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-[#0B1B3B] text-sm font-semibold hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4 text-[#C69214]" aria-hidden="true" />
                  <span className="tabular-nums">
                    {ACADEMY_INFO.phoneDisplay}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
