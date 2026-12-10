import { ArrowUpRightIcon } from 'lucide-react';
import { HOW_IT_WORKS_CARDS, LUKULU_LINKS } from '../data/academyData';

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="lukulu-hero-surface py-16 sm:py-20 px-5 sm:px-8 border-b border-ink/10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-terracotta mb-2">
              02 / How Remote Learning Works
            </p>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl text-ink tracking-tight">
              BUILT AROUND REAL LIFE IN SOUTH AFRICA.
            </h2>
          </div>
          <a
            href={LUKULU_LINKS.studentPortalGithub}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta hover:text-terracotta-dark"
          >
            Preview Curriculum Hub on GitHub <ArrowUpRightIcon className="w-4 h-4" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {HOW_IT_WORKS_CARDS.map((card) => (
            <article
              key={card.step}
              className="lukulu-step-card flex flex-col justify-between"
            >
              <div className="px-7 py-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta mb-3">
                  {card.step}
                </p>
                <p className="text-sm sm:text-base text-ink leading-relaxed">
                  {card.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
