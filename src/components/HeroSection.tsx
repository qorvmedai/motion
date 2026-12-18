import { ArrowRight, Play, Sparkles, Layers, Film } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 bg-[#07050F] bg-studio-grid pt-12 pb-16 sm:pt-16 sm:pb-24"
    >
      {/* Cinematic ambient radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-[#7C3AED]/25 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 h-[320px] w-[320px] rounded-full bg-[#A8FF00]/12 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Centered Header Copy */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#A8FF00]/30 bg-[#A8FF00]/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#A8FF00] uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {siteConfig.brand.collabLabel} • {siteConfig.brand.programName}
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.05]">
            Turn your creativity{' '}
            <span className="inline-flex items-center gap-2.5 align-middle">
              <span
                aria-hidden="true"
                className="hidden sm:inline-flex flex-col gap-1 rounded-lg border border-white/15 bg-white/5 p-1.5"
              >
                <span className="h-1.5 w-6 rounded-full bg-[#FF5A1F]" />
                <span className="ml-2 h-1.5 w-7 rounded-full bg-[#38BDF8]" />
                <span className="h-1.5 w-5 rounded-full bg-[#A8FF00]" />
              </span>
              <span className="bg-gradient-to-r from-[#A8FF00] via-[#d4ff7a] to-[#A8FF00] bg-clip-text text-transparent">
                into income
              </span>
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            A professional motion design training programme built for creators and beginners. Learn
            to direct, animate, and deliver stunning AI-powered motion videos—even if you are
            starting completely from scratch.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href="#enrol"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#A8FF00] px-7 py-3.5 text-base font-bold text-[#07050F] shadow-[0_0_32px_rgba(168,255,0,0.32)] transition-all hover:scale-[1.02] hover:bg-[#b8ff2e] sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8FF00]"
            >
              Enrol Now — {siteConfig.pricing.currentOffer}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#curriculum"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:border-[#7C3AED]/60 hover:bg-white/10 sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Play className="h-4 w-4 text-[#A8FF00]" aria-hidden="true" />
              See What You&apos;ll Learn
            </a>
          </div>

          <p className="mt-4 font-mono text-xs text-zinc-400">
            Founding Cohort Offer: <span className="text-[#A8FF00] font-semibold">{siteConfig.pricing.currentOffer}</span>{' '}
            <span className="text-zinc-500 line-through">{siteConfig.pricing.regularPrice}</span> • Beginner-Friendly • Direct Mentorship
          </p>
        </div>

        {/* Striking Visual Composition inspired by the flyer */}
        <div className="relative mx-auto mt-12 max-w-5xl">
          <div className="glass-panel relative overflow-hidden rounded-3xl p-2 sm:p-3 shadow-[0_30px_100px_-20px_rgba(124,58,237,0.45)]">
            <div className="relative overflow-hidden rounded-2xl bg-[#05030B]">
              <img
                src="/hero-visual.jpg"
                alt="Futuristic 3D motion design studio featuring a cybernetic creator at a workstation with holographic editing timelines and neon lighting"
                className="aspect-[16/10] w-full object-cover object-center sm:aspect-[16/9]"
                loading="eager"
                decoding="async"
              />

              {/* Subtle vignette for readable floating HUD overlays */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07050F] via-transparent to-[#07050F]/35"
              />

              {/* Floating Top-Left Studio Badge */}
              <div className="animate-float-slow absolute top-3 left-3 hidden rounded-xl border border-white/15 bg-[#0B0817]/85 px-3.5 py-2.5 backdrop-blur-md sm:flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#7C3AED]/25 text-[#c4b5fd]">
                  <Film className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    Studio Pipeline
                  </p>
                  <p className="text-xs font-semibold text-white">AI + Keyframe Motion</p>
                </div>
              </div>

              {/* Floating Top-Right Keyframe Pill */}
              <div className="animate-float-slow absolute top-3 right-3 hidden rounded-xl border border-[#A8FF00]/30 bg-[#0B0817]/85 px-3.5 py-2.5 backdrop-blur-md sm:flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#A8FF00]/15 text-[#A8FF00]">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    Output Standard
                  </p>
                  <p className="text-xs font-semibold text-[#A8FF00]">Client-Ready 60fps</p>
                </div>
              </div>

              {/* Bottom Editing Timeline Bar Overlay */}
              <div className="absolute right-3 bottom-3 left-3 rounded-xl border border-white/15 bg-[#0A0714]/90 p-3 backdrop-blur-md sm:right-5 sm:bottom-5 sm:left-5 sm:p-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#A8FF00]" />
                    <span className="font-mono text-[11px] font-medium text-zinc-200 sm:text-xs">
                      MASTERCLASS_TIMELINE.PRPROJ
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[#A8FF00]">00:00:24:12</span>
                </div>

                {/* Stylized Multi-Track Timeline */}
                <div className="mt-2.5 space-y-1.5" aria-hidden="true">
                  <div className="flex items-center gap-1.5">
                    <div className="h-2 w-1/4 rounded-full bg-[#7C3AED]/80" />
                    <div className="h-2 w-2/5 rounded-full bg-[#A8FF00]/85" />
                    <div className="h-2 w-1/3 rounded-full bg-[#7C3AED]/50" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="h-2 w-1/6 rounded-full bg-white/15" />
                    <div className="h-2 w-1/2 rounded-full bg-[#38BDF8]/65" />
                    <div className="h-2 w-1/4 rounded-full bg-[#FF5A1F]/70" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
