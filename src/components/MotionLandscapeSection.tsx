import { Sparkles, TrendingUp, AlertTriangle } from 'lucide-react';
import { whyBeginnersStruggle } from '../data/masterclassData';

export function MotionLandscapeSection() {
  return (
    <section id="why-motion" className="border-b border-white/10 bg-[#080612] py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#A8FF00] uppercase">
            The Opportunity
          </p>
          <h2 className="mt-2.5 font-display text-2xl font-bold text-white sm:mt-3 sm:text-4xl">
            Why Motion Design, and Why Now
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:mt-4 sm:text-base">
            Static graphics are easy to scroll past. Motion commands attention, explains products in
            seconds, and sits at the center of modern brand storytelling.
          </p>
        </div>

        {/* What Motion Design Is & Why Learning It Matters */}
        <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2">
          <article className="glass-panel min-w-0 rounded-2xl p-5 sm:p-8">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#7C3AED]/40 bg-[#7C3AED]/15 text-[#c4b5fd] sm:h-11 sm:w-11">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-white sm:mt-5 sm:text-xl">
              What Motion Design Actually Is
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 sm:mt-3 sm:text-base">
              Motion design combines graphic design, typography, 3D-inspired visuals, pacing, and
              sound into moving stories. With AI-assisted workflows, you no longer need a massive
              studio workstation to produce sleek product teasers, social ads, and brand visuals.
            </p>
          </article>

          <article className="glass-panel min-w-0 rounded-2xl p-5 sm:p-8">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#A8FF00]/40 bg-[#A8FF00]/10 text-[#A8FF00] sm:h-11 sm:w-11">
              <TrendingUp className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-white sm:mt-5 sm:text-xl">
              Why Learning It Matters Today
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 sm:mt-3 sm:text-base">
              Every startup, creator, and e-commerce brand competes for attention on short-form
              feeds. Brands actively hire motion designers who can turn a product idea or script
              into high-retention video assets, making it a durable, high-leverage creative income
              skill.
            </p>
          </article>
        </div>

        {/* Why Beginners Struggle */}
        <div className="mt-10 sm:mt-14">
          <div className="flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5A1F]/30 bg-[#FF5A1F]/10 px-3.5 py-1 text-xs font-semibold text-[#ff8b60]">
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              Why Most Beginners Struggle
            </span>
            <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-3xl">
              Watching random clips doesn&apos;t build a career
            </h3>
          </div>

          <div className="mt-6 grid gap-4 sm:mt-8 sm:gap-5 md:grid-cols-3">
            {whyBeginnersStruggle.map((item) => (
              <div
                key={item.title}
                className="min-w-0 rounded-2xl border border-white/10 bg-[#0F0B1E]/70 p-5 transition-colors hover:border-[#7C3AED]/40 sm:p-6"
              >
                <h4 className="font-display text-base font-semibold text-white sm:text-lg">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
