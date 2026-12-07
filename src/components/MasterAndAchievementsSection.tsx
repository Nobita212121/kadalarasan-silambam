import { Award, Phone, ShieldCheck } from 'lucide-react';
import { ACADEMY_ASSETS, ACADEMY_INFO } from '../data/academyData';
import { ImageWithFallback } from './AcademyVisuals';

const MASTER_ACHIEVEMENTS = [
  {
    code: '01',
    metric: '3× International Champion',
    title: 'Three-Time International Silambam Champion',
    description:
      'Proven excellence on the international martial arts stage, bringing championship-caliber precision and competitive standards directly to students.',
  },
  {
    code: '02',
    metric: 'Nearly 30 Years',
    title: 'Decades of Silambam & Martial Arts Experience',
    description:
      'Nearly three decades immersed in traditional Silambam practice, weapon control, and martial arts pedagogy across generations of learners.',
  },
  {
    code: '03',
    metric: '5 Years Operating',
    title: 'Founder & Lead Instructor at Kadalarasan Silambam',
    description:
      'Five consecutive years leading Kadalarasan Silambam Sports & Martial Arts Academy in preserving and passing on classical Silambam.',
  },
];

export function MasterAndAchievementsSection() {
  return (
    <section
      id="master"
      className="bg-[#0B1B3B] text-white border-b border-[#1E3A66] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Master Portrait Column */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[380px] sm:min-h-[460px] rounded-2xl overflow-hidden bg-[#071229] border border-[#C69214]/35">
              <ImageWithFallback
                src={ACADEMY_ASSETS.masterPortrait}
                alt="Master Moorthi, Three-time International Silambam Champion, performing a high kick with twin bamboo Silambam staves"
                loading="lazy"
                className="w-full h-full object-cover object-center scale-[1.08] lg:absolute lg:inset-0"
                fallbackTitle={ACADEMY_INFO.masterName}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#071229]/90 via-[#071229]/20 to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-xs font-medium tracking-wide text-[#E7C36A]">
                  Chief Instructor · Three-time International Champion
                </p>
                <p className="font-display text-2xl sm:text-3xl font-bold text-white mt-0.5">
                  {ACADEMY_INFO.masterName}
                </p>
              </div>
            </div>
          </div>

          {/* Master Profile & Championship Achievements Column */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-sm font-semibold tracking-wide text-[#E7C36A]">
                Master Profile & Achievements
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight text-balance">
                Train Under {ACADEMY_INFO.masterName}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                With nearly 30 years of Silambam training and martial arts
                experience, {ACADEMY_INFO.masterName} combines deep knowledge of
                traditional Indian Silambam with international championship
                recognition to mentor students safely and effectively.
              </p>
            </div>

            {/* Achievements Breakdown */}
            <div
              id="achievements"
              className="mt-8 space-y-4"
              aria-label="Master Moorthi Achievements"
            >
              {MASTER_ACHIEVEMENTS.map((achievement) => (
                <div
                  key={achievement.code}
                  className="p-5 sm:p-6 rounded-xl bg-[#13294B] border border-white/10"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Award
                        className="w-5 h-5 text-[#E7C36A] shrink-0"
                        aria-hidden="true"
                      />
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                        {achievement.title}
                      </h3>
                    </div>
                    <span className="text-xs font-semibold text-[#E7C36A] tabular-nums">
                      {achievement.metric}
                    </span>
                  </div>
                  <p className="mt-2 text-sm sm:text-base text-slate-200 leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-sm text-slate-200">
                <ShieldCheck
                  className="w-5 h-5 text-[#E7C36A] shrink-0"
                  aria-hidden="true"
                />
                <span>
                  Direct coaching & personal attention from{' '}
                  {ACADEMY_INFO.masterName}
                </span>
              </div>
              <a
                href={ACADEMY_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#C69214] text-[#0B1B3B] font-semibold text-sm hover:bg-[#D4A125] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">
                  Speak with Master Moorthi
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
