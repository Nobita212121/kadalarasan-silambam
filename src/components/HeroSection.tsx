import { ArrowDownRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import {
  ACADEMY_INFO,
  buildWhatsAppUrl,
} from '../data/academyData';
import { AcademyCrest } from './AcademyVisuals';

const CREDENTIAL_STRIP = [
  {
    value: '3×',
    label: 'International Silambam Champion',
    detail: 'Master Moorthi’s Championship Record',
  },
  {
    value: 'Nearly 30 Years',
    label: 'Silambam & Martial Arts Experience',
    detail: 'Traditional Lineage & Coaching Depth',
  },
  {
    value: '5 Years',
    label: 'Dedicated Academy Operation',
    detail: 'Preserving Traditional Indian Silambam',
  },
];

export function HeroSection() {
  const heroWhatsAppHref = buildWhatsAppUrl(
    'Hello Master Moorthi, I would like to inquire about Silambam training at Kadalarasan Silambam Sports & Martial Arts Academy.'
  );

  return (
    <section id="top" className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* 2-Column Balanced Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Core Headline, Introduction & Contact CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between py-2"
          >
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-slate-600 mb-5">
                <span className="text-[#0B1B3B] font-semibold">
                  {ACADEMY_INFO.fullName}
                </span>
                <span aria-hidden="true" className="text-[#C69214]">
                  ·
                </span>
                <span>Est. 5 Years</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0B1B3B] leading-[1.03] text-balance">
                Mastering the Heritage of Traditional Indian Silambam
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Guided by{' '}
                <span className="font-semibold text-[#0B1B3B]">
                  {ACADEMY_INFO.masterName}
                </span>
                —Three-time International Silambam Champion with nearly 30 years
                of martial arts experience—our academy builds discipline,
                agility, and authentic Silambam skill for students of all ages.
              </p>
            </div>

            <div className="mt-8 pt-2">
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href={ACADEMY_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[46px] px-6 py-3 rounded-lg bg-[#0B1B3B] text-white font-semibold text-sm sm:text-base hover:bg-[#13294B] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69214]"
                >
                  <Phone
                    className="w-4 h-4 text-[#C69214]"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">
                    Call {ACADEMY_INFO.phoneDisplay}
                  </span>
                </a>

                <a
                  href={heroWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[46px] px-6 py-3 rounded-lg bg-[#C69214] text-[#0B1B3B] font-semibold text-sm sm:text-base hover:bg-[#D4A125] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1B3B]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 font-medium text-[#0B1B3B] hover:text-[#C69214] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#C69214]" aria-hidden="true" />
                  <span>View Location on Google Maps</span>
                </a>
                <a
                  href="#training"
                  className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-[#0B1B3B] transition-colors"
                >
                  <span>Explore Training Pillars</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Official Academy Crest Seal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative rounded-2xl overflow-hidden bg-[#0B1B3B] border border-[#1E3A66] min-h-[280px] sm:min-h-[360px] lg:min-h-[440px] flex flex-col items-center justify-center p-8 text-center"
          >
            <AcademyCrest size="xl" className="shadow-xl" />
            <div className="mt-6 text-white">
              <p className="font-display text-2xl sm:text-3xl font-bold leading-tight">
                {ACADEMY_INFO.shortName}
              </p>
              <p className="mt-1 text-sm sm:text-base text-slate-300">
                Sports & Martial Arts Academy
              </p>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 3-Column Verified Credential Strip */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {CREDENTIAL_STRIP.map((item) => (
            <div key={item.label} className="flex flex-col">
              <span className="font-display text-3xl sm:text-4xl font-bold text-[#0B1B3B] tabular-nums tracking-tight">
                {item.value}
              </span>
              <span className="mt-1 text-sm font-semibold text-[#0B1B3B]">
                {item.label}
              </span>
              <span className="mt-0.5 text-xs text-slate-500">
                {item.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
