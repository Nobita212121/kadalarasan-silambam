import { ACADEMY_INFO } from '../data/academyData';
import { AcademyCrest } from './AcademyVisuals';

const ACADEMY_COMMITMENTS = [
  {
    number: '01',
    title: 'Preserving Traditional Lineage',
    description:
      'Teaching authentic Indian Silambam footwork, staff control, and classical forms passed down through disciplined practice.',
  },
  {
    number: '02',
    title: 'Five Years of Steady Growth',
    description:
      'Successfully operating for five years as a trusted home for students and families seeking structured martial arts training.',
  },
  {
    number: '03',
    title: 'Character Beyond Technique',
    description:
      'Cultivating focus, self-discipline, physical agility, and mutual respect in every training session.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-slate-50 border-b border-slate-200 py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Crest & Section Identity */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold tracking-wide text-[#C69214]">
              About The Academy
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1B3B] tracking-tight leading-tight text-balance">
              Five Years Dedicated to Traditional Indian Silambam
            </h2>

            <div className="mt-8 p-6 bg-white rounded-2xl border border-slate-200 flex items-center gap-5">
              <AcademyCrest size="lg" />
              <div>
                <h3 className="font-display text-xl font-bold text-[#0B1B3B]">
                  {ACADEMY_INFO.fullName}
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Five years of continuous operation · Led by{' '}
                  {ACADEMY_INFO.masterName}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Core Institutional Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              {ACADEMY_INFO.fullName} has been successfully operating for five
              years with a clear purpose: preserving and teaching the
              traditional Indian martial art of Silambam in an encouraging,
              disciplined training environment.
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              Rooted in classical South Indian martial arts heritage, training
              at the academy combines rhythmic bamboo staff work, grounded
              footwork, balance, and conditioning—helping young learners and
              adults alike build physical confidence and mental composure.
            </p>

            <div className="pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {ACADEMY_COMMITMENTS.map((item) => (
                <div key={item.number} className="space-y-2">
                  <span className="font-display text-xl font-bold text-[#C69214] tabular-nums">
                    {item.number}.
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#0B1B3B] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
