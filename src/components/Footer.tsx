import { ExternalLink, MessageCircle, Phone } from 'lucide-react';
import { ACADEMY_INFO, buildWhatsAppUrl } from '../data/academyData';
import { AcademyCrest } from './AcademyVisuals';

export function Footer() {
  const footerWhatsAppHref = buildWhatsAppUrl(
    'Hello Master Moorthi, I am contacting Kadalarasan Silambam Sports & Martial Arts Academy.'
  );

  return (
    <footer className="bg-[#071229] text-slate-300 border-t border-[#1E3A66]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Academy Identity */}
          <div className="md:col-span-5 flex items-start gap-4">
            <AcademyCrest size="md" />
            <div>
              <p className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                {ACADEMY_INFO.fullName}
              </p>
              <p className="mt-1.5 text-sm text-slate-400 leading-relaxed max-w-sm">
                Five years preserving and teaching traditional Indian Silambam
                under Three-time International Silambam Champion{' '}
                {ACADEMY_INFO.masterName}.
              </p>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-[#E7C36A]">
              Sections
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Academy
                </a>
              </li>
              <li>
                <a href="#master" className="hover:text-white transition-colors">
                  Master Profile & Achievements
                </a>
              </li>
              <li>
                <a
                  href="#training"
                  className="hover:text-white transition-colors"
                >
                  Training Programs
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact & Location
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Links */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-[#E7C36A]">
              Direct Contact
            </p>
            <div className="mt-3 space-y-2.5 text-sm">
              <a
                href={ACADEMY_INFO.phoneHref}
                className="flex items-center gap-2 text-white font-medium hover:text-[#E7C36A] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#E7C36A]" aria-hidden="true" />
                <span>{ACADEMY_INFO.phoneDisplay}</span>
              </a>
              <a
                href={footerWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
              >
                <MessageCircle
                  className="w-4 h-4 text-[#E7C36A]"
                  aria-hidden="true"
                />
                <span>WhatsApp Academy</span>
              </a>
              <a
                href={ACADEMY_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
              >
                <ExternalLink
                  className="w-4 h-4 text-[#E7C36A]"
                  aria-hidden="true"
                />
                <span>{ACADEMY_INFO.locationLabel}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {ACADEMY_INFO.fullName}. All rights
            reserved.
          </p>
          <p>Traditional Indian Silambam · Master {ACADEMY_INFO.masterName.replace('Master ', '')}</p>
        </div>
      </div>
    </footer>
  );
}
