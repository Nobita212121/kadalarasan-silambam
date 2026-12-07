import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { ACADEMY_INFO } from '../data/academyData';
import { AcademyCrest } from './AcademyVisuals';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Master', href: '#master' },
  { label: 'Training', href: '#training' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark + single-line wordmark */}
        <a
          href="#top"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1B3B] rounded-lg"
        >
          <AcademyCrest size="sm" />
          <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0B1B3B] whitespace-nowrap shrink-0">
            {ACADEMY_INFO.shortName}
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 text-slate-700 hover:text-[#0B1B3B] border-b-2 border-transparent hover:border-[#C69214] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1B3B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action on desktop + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={ACADEMY_INFO.phoneHref}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0B1B3B] hover:bg-[#13294B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69214]"
          >
            <Phone className="w-4 h-4 text-[#C69214]" aria-hidden="true" />
            <span className="tabular-nums">{ACADEMY_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#0B1B3B] hover:bg-slate-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1B3B]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-1 shadow-lg"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center min-h-[44px] px-3 rounded-lg text-base font-medium text-[#0B1B3B] hover:bg-slate-50 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 mt-2 border-t border-slate-200">
            <a
              href={ACADEMY_INFO.phoneHref}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 min-h-[44px] w-full px-4 py-2.5 rounded-lg bg-[#0B1B3B] text-white font-semibold text-sm hover:bg-[#13294B] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#C69214]" aria-hidden="true" />
              <span className="tabular-nums">
                Call {ACADEMY_INFO.phoneDisplay}
              </span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
