import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { curriculumModules, anonymousCapabilities } from '../data/masterclassData';

export function CurriculumSection() {
  return (
    <section id="curriculum" className="border-b border-white/10 bg-[#07050F] py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#A8FF00] uppercase">
            The Programme
          </p>
          <h2 className="mt-2.5 font-display text-2xl font-bold text-white sm:mt-3 sm:text-4xl">
            What This Programme Teaches
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:mt-4 sm:text-base">
            A structured, four-phase roadmap designed to take you from complete beginner to
            delivering commercial-grade motion videos with confidence.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2">
          {curriculumModules.map((mod) => (
            <article
              key={mod.phase}
              className="glass-panel flex min-w-0 flex-col justify-between rounded-2xl p-5 transition-colors hover:border-[#A8FF00]/35 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-md border border-[#7C3AED]/40 bg-[#7C3AED]/15 px-2.5 py-1 font-mono text-xs font-semibold text-[#c4b5fd]">
                    {mod.phase}
                  </span>
                </div>
                <h3 className="mt-3.5 font-display text-lg font-bold text-white sm:mt-4 sm:text-xl">
                  {mod.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">{mod.summary}</p>
              </div>

              <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 sm:mt-5 sm:space-y-2.5 sm:pt-5">
                {mod.topics.map((topic) => (
                  <li key={topic} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#A8FF00]"
                      aria-hidden="true"
                    />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Anonymous Commercial Deliverables Showcase */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-[#0D091A] p-5 sm:mt-12 sm:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#A8FF00] uppercase">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Confidentiality-First Training Examples
              </div>
              <h3 className="mt-1.5 font-display text-lg font-bold text-white sm:text-xl">
                Types of Deliverables You Will Master
              </h3>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-zinc-400">
              In respect of client non-disclosure agreements, real client identities, logos, and
              private project files remain strictly confidential. Lessons use anonymous studio
              briefs modelled on real commercial formats.
            </p>
          </div>

          <div className="mt-5 grid gap-3.5 sm:mt-6 sm:gap-4 md:grid-cols-3">
            {anonymousCapabilities.map((item) => (
              <div
                key={item.category}
                className="min-w-0 rounded-xl border border-white/10 bg-white/[0.03] p-4"
              >
                <p className="font-display text-base font-semibold text-white">{item.category}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
