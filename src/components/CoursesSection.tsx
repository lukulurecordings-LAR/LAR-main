import { useMemo, useState } from 'react';
import { ArrowUpRightIcon, ChevronDownIcon, Music2Icon } from 'lucide-react';
import { ALL_COURSES, type DawKey } from '../data/academyData';

interface CoursesSectionProps {
  onSelectTrackForApplication?: (track: string) => void;
}

export function CoursesSection({ onSelectTrackForApplication }: CoursesSectionProps) {
  const [selectedDaw, setSelectedDaw] = useState<DawKey>('FL Studio');
  const [showFullCatalog, setShowFullCatalog] = useState(false);

  const activeDawCourses = useMemo(
    () => ALL_COURSES.filter((c) => c.track === selectedDaw),
    [selectedDaw],
  );

  const businessCourses = useMemo(
    () => ALL_COURSES.filter((c) => c.track === 'Music Business'),
    [],
  );

  return (
    <section id="courses" className="lukulu-courses-surface py-20 sm:py-24 px-5 sm:px-8 border-b border-ink/10">
      {/* Subtle Geometric Brand Watermarks in Top-Left & Bottom-Right */}
      <div className="lukulu-pattern-corner-tl" aria-hidden="true" />
      <div className="lukulu-pattern-corner-br" aria-hidden="true" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header (Matches Mockup 2: 01 / OUR COURSES — ONE ACADEMY. TWO WAYS TO GROW.) */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-terracotta mb-3">
            01 / Our Courses
          </p>
          <h2 className="font-heading font-bold uppercase text-4xl sm:text-6xl leading-[1.02] tracking-tight text-ink">
            ONE ACADEMY.
            <span className="block">TWO WAYS TO GROW.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-ink-soft">
            Learn to create your sound. Understand the business behind it.
          </p>
        </div>

        {/* Two Main Track Cards */}
        <div className="grid lg:grid-cols-2 gap-7 items-stretch">
          {/* CARD 01: MUSIC PRODUCTION */}
          <article className="lukulu-course-card p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <span className="w-11 h-11 rounded-full bg-terracotta text-ivory flex items-center justify-center shadow-md">
                    <Music2Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-bronze">
                    Create Your Sound
                  </span>
                </div>
                <span className="text-xs font-semibold text-ink-muted tracking-widest">01</span>
              </div>

              <h3 className="font-heading font-bold uppercase text-3xl sm:text-4xl text-ink tracking-tight">
                MUSIC PRODUCTION
              </h3>

              <p className="mt-3 text-sm sm:text-base text-ink-soft leading-relaxed">
                From a first beat to a finished track. Learn the core skills through your
                preferred software, with an approach rooted in Afro House culture.
              </p>

              {/* DAW Dropdown Selector */}
              <div className="mt-7">
                <label
                  htmlFor="daw-software-select"
                  className="block text-xs font-semibold text-ink mb-2"
                >
                  Choose your software
                </label>
                <div className="relative">
                  <select
                    id="daw-software-select"
                    value={selectedDaw}
                    onChange={(e) => setSelectedDaw(e.target.value as DawKey)}
                    className="w-full appearance-none bg-white border border-ink/20 rounded-xl px-4 py-3.5 pr-10 text-sm font-medium text-ink shadow-inner focus:outline-none focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 transition"
                  >
                    <option value="FL Studio">FL Studio</option>
                    <option value="Cubase">Cubase</option>
                    <option value="Reason">Reason</option>
                  </select>
                  <ChevronDownIcon
                    className="w-4 h-4 text-ink-muted absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2.5 text-xs text-ink-muted">
                  FL Studio · Cubase · Reason. Same foundations, different tools.
                </p>
              </div>

              {/* Dynamic Syllabus Preview for Selected DAW */}
              <div className="mt-6 pt-5 border-t border-ink/10">
                <div className="flex items-center justify-between text-xs font-semibold text-ink mb-3">
                  <span>{selectedDaw} Pathway Modules</span>
                  <span className="text-terracotta">{activeDawCourses.length} modules</span>
                </div>
                <ul className="space-y-2">
                  {activeDawCourses.map((mod) => (
                    <li
                      key={mod.code}
                      className="flex items-center justify-between text-xs sm:text-sm bg-cream/70 px-3.5 py-2 rounded-lg border border-ink/5"
                    >
                      <span className="font-medium text-ink">
                        <strong className="text-terracotta font-semibold mr-2">{mod.code}</strong>
                        {mod.title}
                      </span>
                      <span className="text-xs text-ink-muted whitespace-nowrap ml-2">
                        {mod.level} · {mod.duration}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 pt-4 flex items-center justify-between gap-3">
              <a
                href="#apply"
                onClick={() => onSelectTrackForApplication?.(`Music Production (${selectedDaw})`)}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-terracotta hover:text-terracotta-dark"
              >
                Apply for {selectedDaw} track <ArrowUpRightIcon className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => setShowFullCatalog((v) => !v)}
                className="text-xs font-medium text-ink-muted underline underline-offset-4 hover:text-ink"
              >
                {showFullCatalog ? 'Hide full syllabus' : 'View all 14 modules'}
              </button>
            </div>
          </article>

          {/* CARD 02: MUSIC BUSINESS */}
          <article className="lukulu-course-card p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <span className="w-11 h-11 rounded-full bg-[#d48b3b] text-ink flex items-center justify-center shadow-md">
                    <ArrowUpRightIcon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-bronze">
                    Know Your Business
                  </span>
                </div>
                <span className="text-xs font-semibold text-ink-muted tracking-widest">02</span>
              </div>

              <h3 className="font-heading font-bold uppercase text-3xl sm:text-4xl text-ink tracking-tight">
                MUSIC BUSINESS
              </h3>

              <p className="mt-3 text-sm sm:text-base text-ink-soft leading-relaxed">
                Understand your rights, organise your music and plan your releases. Build
                practical knowledge for an independent music career.
              </p>

              {/* Callout Box (Matches Mockup 2: FOR ARTISTS, PRODUCERS & DJs) */}
              <div className="mt-7 bg-[#efe8dc] border-l-4 border-terracotta rounded-xl p-4 sm:p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink">
                  For Artists, Producers &amp; DJs
                </p>
                <p className="mt-1.5 text-sm text-ink-soft">
                  Start with the essentials. Apply what you learn to your own music.
                </p>
              </div>

              {/* Business Modules Breakdown */}
              <div className="mt-6 pt-5 border-t border-ink/10">
                <div className="flex items-center justify-between text-xs font-semibold text-ink mb-3">
                  <span>Core Business &amp; Release Modules</span>
                  <span className="text-terracotta">{businessCourses.length} modules</span>
                </div>
                <ul className="space-y-2">
                  {businessCourses.map((mod) => (
                    <li
                      key={mod.code}
                      className="flex items-center justify-between text-xs sm:text-sm bg-cream/70 px-3.5 py-2 rounded-lg border border-ink/5"
                    >
                      <span className="font-medium text-ink">
                        <strong className="text-terracotta font-semibold mr-2">{mod.code}</strong>
                        {mod.title}
                      </span>
                      <span className="text-xs text-ink-muted whitespace-nowrap ml-2">
                        {mod.duration}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 pt-4 flex items-center justify-between gap-3">
              <a
                href="#apply"
                onClick={() => onSelectTrackForApplication?.('Music Business & Release Strategy')}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-terracotta hover:text-terracotta-dark"
              >
                Apply for Music Business track <ArrowUpRightIcon className="w-4 h-4" />
              </a>
              <span className="text-xs text-ink-muted">SAMRO · CAPASSO · Label-ready</span>
            </div>
          </article>
        </div>

        {/* Expandable 14-Module Detailed Syllabus Drawer */}
        {showFullCatalog && (
          <div className="mt-10 bg-white/90 border border-ink/12 rounded-2xl p-6 sm:p-8 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-ink/10">
              <div>
                <h3 className="font-heading font-bold uppercase text-2xl text-ink">
                  Complete 14-Module Academy Curriculum
                </h3>
                <p className="text-sm text-ink-soft mt-1">
                  Structured PDF booklets, interactive HTML lessons, module quizzes and practical production tasks.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowFullCatalog(false)}
                className="px-4 py-2 rounded-full text-xs font-semibold border border-ink/15 hover:bg-cream"
              >
                Close catalogue
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {ALL_COURSES.map((course) => (
                <div
                  key={course.code}
                  className="p-4 rounded-xl bg-ivory border border-ink/10 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-terracotta mb-1.5">
                      <span>{course.code} · {course.track}</span>
                      <span className="text-ink-muted">{course.duration}</span>
                    </div>
                    <h4 className="font-bold text-base text-ink">{course.title}</h4>
                    <p className="text-xs text-ink-soft mt-1.5 leading-relaxed">
                      {course.description}
                    </p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-ink/10 text-[11px] text-ink-muted">
                    <strong className="text-ink">Outcome:</strong> {course.outcome}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
