import { ArrowRightIcon, ArrowUpRightIcon } from 'lucide-react';
import { HERO_STEPS, LUKULU_LINKS } from '../data/academyData';

export function HeroSection() {
  return (
    <section id="top" className="lukulu-hero-surface pt-14 pb-16 sm:pt-20 sm:pb-24 px-5 sm:px-8 border-b border-ink/10">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-4xl">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-ink-soft mb-4">
            Rooted in Rhythm · Built for the World
          </p>

          <h1 className="font-heading font-bold uppercase text-5xl sm:text-7xl lg:text-[5.25rem] leading-[0.98] tracking-tight text-ink">
            MAKE MUSIC.{' '}
            <span className="text-terracotta">BUILD YOUR FUTURE.</span>
          </h1>

          <p className="mt-6 text-base sm:text-xl text-ink-soft max-w-2xl leading-relaxed">
            Music Production and Music Business, made approachable.
            <span className="block mt-1">
              Learn remotely, at your own pace, wherever life takes you.
            </span>
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#courses"
              className="inline-flex items-center gap-2 lukulu-btn-dark px-7 py-3.5 rounded-full text-sm font-semibold"
            >
              Explore Courses
              <ArrowRightIcon className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={LUKULU_LINKS.studentPortalGithub}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 lukulu-btn-outline-terracotta px-7 py-3.5 rounded-full text-sm font-semibold"
            >
              Open Student Hub
              <ArrowUpRightIcon className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 3 Geometric-Trimmed Pillar Cards (Matches Mockup 1) */}
        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {HERO_STEPS.map((item) => (
            <article key={item.num} className="lukulu-step-card flex flex-col justify-between">
              <div className="px-6 py-5">
                <h2 className="font-heading font-bold text-lg tracking-wide uppercase text-ink">
                  <span className="text-terracotta mr-1.5">{item.num} /</span>
                  {item.title}
                </h2>
                <p className="mt-2.5 text-sm text-ink-soft leading-relaxed">
                  {item.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
