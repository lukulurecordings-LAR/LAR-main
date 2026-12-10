import { useState } from 'react';
import { ArrowUpRightIcon, MenuIcon, XIcon } from 'lucide-react';
import { LUKULU_LINKS } from '../data/academyData';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 lukulu-header-surface shadow-[0_8px_28px_rgba(20,19,18,0.08)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Lockup with Official Lukulu Africa Map + Script Mark */}
        <a
          href="#top"
          className="flex items-center gap-3.5 group focus:outline-none"
          aria-label="Lukulu Academy & Recordings Home"
        >
          <img
            src="/lukulu-logo-dark.png"
            alt="Lukulu Academy Africa speaker and microphone mark"
            className="h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
          />
          <div className="leading-none">
            <div className="flex items-baseline gap-1.5">
              <span className="font-heading font-bold text-xl sm:text-2xl tracking-tight text-ink">
                LUKULU
              </span>
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-ink">
                ACADEMY
              </span>
            </div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-ink-muted mt-1">
              Music Education · South Africa
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-ink" aria-label="Primary">
          <a href="#courses" className="hover:text-terracotta transition-colors">
            Courses
          </a>
          <a href="#how-it-works" className="hover:text-terracotta transition-colors">
            How it works
          </a>
          <a href="#sound-demo" className="hover:text-terracotta transition-colors">
            Sound demo
          </a>
          <a href="#pricing" className="hover:text-terracotta transition-colors">
            Pricing
          </a>
          <a
            href={LUKULU_LINKS.studentPortalGithub}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-terracotta transition-colors"
          >
            Student portal
            <ArrowUpRightIcon className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </nav>

        {/* Apply CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#apply"
            className="hidden sm:inline-flex items-center gap-1.5 lukulu-btn-dark px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold"
          >
            Apply now <span aria-hidden="true">»</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg border border-ink/15 text-ink hover:bg-ink/5"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <XIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-ink/10 bg-cream px-6 py-5 space-y-3.5 text-sm font-medium text-ink">
          <a href="#courses" onClick={() => setMobileOpen(false)} className="block py-1 hover:text-terracotta">
            Courses
          </a>
          <a href="#how-it-works" onClick={() => setMobileOpen(false)} className="block py-1 hover:text-terracotta">
            How it works
          </a>
          <a href="#sound-demo" onClick={() => setMobileOpen(false)} className="block py-1 hover:text-terracotta">
            Sound demo
          </a>
          <a href="#pricing" onClick={() => setMobileOpen(false)} className="block py-1 hover:text-terracotta">
            Pricing
          </a>
          <a
            href={LUKULU_LINKS.studentPortalGithub}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 py-1 text-terracotta font-semibold"
          >
            Student portal (GitHub Hub) <ArrowUpRightIcon className="w-4 h-4" />
          </a>
          <a
            href="#apply"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center justify-center w-full lukulu-btn-dark px-5 py-3 rounded-full text-sm font-semibold mt-2"
          >
            Apply now »
          </a>
        </div>
      )}

      {/* Signature Woven Geometric Brand Border Strip */}
      <div className="lukulu-woven-border" aria-hidden="true" />
    </header>
  );
}
