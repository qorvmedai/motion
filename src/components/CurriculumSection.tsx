import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { curriculumModules, anonymousCapabilities } from '../data/masterclassData';

export function CurriculumSection() {
  return (
    <section id="curriculum" className="border-b border-white/10 bg-[#07050F] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#A8FF00] uppercase">
            The Programme
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            What This Programme Teaches
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            A structured, four-phase roadmap designed to take you from complete beginner to
            delivering commercial-grade motion videos with confidence.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {curriculumModules.map((mod) => (
            <article
              key={mod.phase}
              className="glass-panel flex flex-col justify-between rounded-2xl p-6 sm:p-7 transition-colors hover:border-[#A8FF00]/35"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-md border border-[#7C3AED]/40 bg-[#7C3AED]/15 px-2.5 py-1 font-mono text-xs font-semibold text-[#c4b5fd]">
                    {mod.phase}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-white">{mod.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">{mod.summary}</p>
              </div>

              <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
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

        {/* Anonymous Commercial Deliverables Showcase (strictly client-confidential) */}
        <div className="mt-12 rounded-2xl border border-white/10 bg-[#0D091A] p-6 sm:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#A8FF00] uppercase">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Confidentiality-First Training Examples
              </div>
              <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                Types of Deliverables You Will Master
              </h3>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-zinc-400">
              In respect of client non-disclosure agreements, real client identities, logos, and
              private project files remain strictly confidential. Lessons use anonymous studio
              briefs modelled on real commercial formats.
            </p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {anonymousCapabilities.map((item) => (
              <div
                key={item.category}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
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
