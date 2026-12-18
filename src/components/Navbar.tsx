import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const navLinks = [
  { label: 'Why Motion', href: '#why-motion' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Enrol', href: '#enrol' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07050F]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-wider text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8FF00]"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#A8FF00]/40 bg-[#A8FF00]/10 font-mono text-xs font-bold text-[#A8FF00]">
            SQ
          </span>
          <span className="font-display tracking-tight">
            SAINT <span className="text-[#A8FF00]">×</span> QORV
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-300 transition-colors hover:text-[#A8FF00] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8FF00]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#enrol"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#A8FF00] px-4 py-2 text-sm font-semibold text-[#07050F] transition-transform hover:scale-[1.02] hover:bg-[#b8ff2e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8FF00]"
          >
            Enrol • {siteConfig.pricing.currentOffer}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white md:hidden focus-visible:outline-2 focus-visible:outline-[#A8FF00]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0B0817] px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-base font-medium text-zinc-200 transition-colors hover:bg-white/5 hover:text-[#A8FF00]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#enrol"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#A8FF00] px-5 py-3 text-sm font-semibold text-[#07050F]"
            >
              Enrol Now — {siteConfig.pricing.currentOffer}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
