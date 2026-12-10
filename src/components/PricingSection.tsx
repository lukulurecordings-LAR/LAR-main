import { useState } from 'react';
import { CheckIcon, LoaderCircleIcon } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/academyData';

interface PricingSectionProps {
  onSelectPlanForApplication?: (planName: string) => void;
}

export function PricingSection({ onSelectPlanForApplication }: PricingSectionProps) {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const handlePlanClick = async (planId: string, planName: string) => {
    if (planId === 'free') {
      document.getElementById('sound-demo')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    setLoadingPlan(planId);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemId: planId }),
      });
      if (res.ok) {
        const data = (await res.json()) as { url?: string };
        if (data.url) {
          window.location.assign(data.url);
          return;
        }
      }
    } catch {
      // Fallback smoothly to application form if Stripe env is not active
    } finally {
      setLoadingPlan(null);
    }

    onSelectPlanForApplication?.(`${planName} Membership`);
    document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="lukulu-courses-surface py-20 sm:py-24 px-5 sm:px-8 border-b border-ink/10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-terracotta mb-3">
            03 / Pricing &amp; Memberships
          </p>
          <h2 className="font-heading font-bold uppercase text-4xl sm:text-5xl text-ink tracking-tight">
            STRAIGHTFORWARD MONTHLY ACCESS.
          </h2>
          <p className="mt-3 text-base text-ink-soft">
            Transparent South African Rand (ZAR) pricing. Start with the essentials and upgrade as your music grows.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MEMBERSHIP_PLANS.map((plan) => {
            const isFeatured = 'featured' in plan && Boolean(plan.featured);
            return (
              <article
                key={plan.id}
                className={`rounded-2xl p-6 flex flex-col justify-between border transition ${
                  isFeatured
                    ? 'bg-ink text-ivory border-ink shadow-2xl ring-2 ring-terracotta'
                    : 'bg-white/90 text-ink border-ink/12 shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-xs font-bold uppercase tracking-widest ${
                        isFeatured ? 'text-[#ff8357]' : 'text-terracotta'
                      }`}
                    >
                      {plan.name}
                    </span>
                    {isFeatured && (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-terracotta text-ivory">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline gap-1 mt-2">
                    <strong className="font-heading font-bold text-4xl">{plan.price}</strong>
                    <span className={`text-xs ${isFeatured ? 'text-ivory/70' : 'text-ink-muted'}`}>
                      {plan.period}
                    </span>
                  </div>

                  <p className={`mt-2 text-xs leading-relaxed ${isFeatured ? 'text-ivory/80' : 'text-ink-soft'}`}>
                    {plan.tagline}
                  </p>

                  <ul className="mt-6 space-y-2.5 text-xs">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <CheckIcon
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isFeatured ? 'text-[#ff8357]' : 'text-terracotta'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  disabled={loadingPlan === plan.id}
                  onClick={() => void handlePlanClick(plan.id, plan.name)}
                  className={`mt-7 w-full py-3 px-4 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-2 transition ${
                    isFeatured
                      ? 'bg-terracotta text-ivory hover:bg-terracotta-dark'
                      : 'lukulu-btn-dark'
                  }`}
                >
                  {loadingPlan === plan.id ? (
                    <>
                      <LoaderCircleIcon className="w-4 h-4 animate-spin" /> Connecting...
                    </>
                  ) : plan.id === 'free' ? (
                    'Try Sound Demo »'
                  ) : (
                    `Apply for ${plan.name} »`
                  )}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
