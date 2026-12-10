import { ArrowUpRightIcon } from 'lucide-react';
import { LUKULU_LINKS } from '../data/academyData';

export function Footer() {
  return (
    <footer className="bg-obsidian text-[#d9d0c1] border-t border-white/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <img
                src="/lukulu-logo-light.png"
                alt="Lukulu Academy & Recordings"
                className="h-12 w-auto object-contain"
              />
              <div>
                <div className="font-heading font-bold text-xl tracking-tight text-white">
                  LUKULU <span className="font-normal text-sm tracking-widest">ACADEMY</span>
                </div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#a39a8c]">
                  Rooted in Rhythm · Ladysmith, South Africa · Est. 2012
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm text-[#a89f91] max-w-sm leading-relaxed">
              Remote Music Production and Music Business education connected directly to the
              Lukulu Recordings electronic &amp; Afro House ecosystem.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-3">
              Academy
            </h2>
            <a href="#courses" className="block text-[#bfb6a8] hover:text-white">
              Our Courses (14 Modules)
            </a>
            <a href="#how-it-works" className="block text-[#bfb6a8] hover:text-white">
              How Remote Study Works
            </a>
            <a href="#sound-demo" className="block text-[#bfb6a8] hover:text-white">
              Browser Sound Demo
            </a>
            <a href="#pricing" className="block text-[#bfb6a8] hover:text-white">
              Monthly Pricing
            </a>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-3">
              Connected Platforms
            </h2>
            <a
              href={LUKULU_LINKS.studentPortalGithub}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#ff8357] hover:underline font-medium"
            >
              Student Portal &amp; Curriculum (GitHub) <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </a>
            <a
              href={LUKULU_LINKS.dawSimulator}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#bfb6a8] hover:text-white"
            >
              Lukulu DAW Simulator <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </a>
            <a
              href={LUKULU_LINKS.recordingsLabel}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#bfb6a8] hover:text-white"
            >
              Lukulu Recordings Label <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </a>
            <div className="pt-2 flex items-center gap-4 text-xs text-[#9c9386]">
              <a href={LUKULU_LINKS.beatport} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Beatport ↗
              </a>
              <a href={LUKULU_LINKS.traxsource} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Traxsource ↗
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8f877b]">
          <p>© {new Date().getFullYear()} Lukulu Academy &amp; Recordings. All rights reserved.</p>
          <p>www.lukuluacademy.com · South Africa</p>
        </div>
      </div>
    </footer>
  );
}
