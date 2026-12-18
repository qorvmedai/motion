import {
  Video,
  Smartphone,
  Share2,
  Briefcase,
  Users,
  Crown,
  Sparkles,
  Check,
} from 'lucide-react';
import { offerCards, type OfferCard } from '../data/masterclassData';

const iconMap: Record<string, typeof Video> = {
  'complete-course': Video,
  'mobile-app-access': Smartphone,
  'ig-whatsapp-setup': Share2,
  'portfolio-dev': Briefcase,
  'mentee-community': Users,
};

function OfferBenefitCard({ card }: { card: OfferCard }) {
  const Icon = iconMap[card.id] ?? Sparkles;
  const isPriorityBonus = card.bonusTier === 'first-30' || card.bonusTier === 'first-20';

  return (
    <article
      className={`relative flex min-w-0 flex-col justify-between rounded-2xl p-5 sm:p-7 transition-transform duration-200 hover:-translate-y-0.5 ${
        isPriorityBonus
          ? 'glass-panel-lime ring-1 ring-[#A8FF00]/40'
          : card.isFoundingExclusive
            ? 'glass-panel border-[#7C3AED]/45'
            : 'glass-panel'
      }`}
    >
      <div>
        {/* Top Row: Exclusive / Bonus Pill */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          {card.bonusTier === 'first-30' && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A8FF00] px-3 py-1 text-[11px] font-bold tracking-wide text-[#07050F] uppercase shadow-[0_0_20px_rgba(168,255,0,0.35)]">
              <Crown className="h-3.5 w-3.5" aria-hidden="true" />
              First 30 Founding Bonus
            </span>
          )}

          {card.bonusTier === 'first-20' && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#A8FF00] to-[#d9ff80] px-3 py-1 text-[11px] font-bold tracking-wide text-[#07050F] uppercase shadow-[0_0_24px_rgba(168,255,0,0.4)]">
              <Crown className="h-3.5 w-3.5" aria-hidden="true" />
              First 20 Founding Bonus
            </span>
          )}

          {card.isFoundingExclusive && !card.bonusTier && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7C3AED]/50 bg-[#7C3AED]/20 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#d8b4fe] uppercase">
              <Crown className="h-3.5 w-3.5" aria-hidden="true" />
              Founding Members Only
            </span>
          )}

          {!card.isFoundingExclusive && (
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-zinc-300">
              Core Inclusion
            </span>
          )}
        </div>

        {/* Icon & Title */}
        <div className="mt-4 flex items-start gap-3.5 sm:mt-5">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border sm:h-11 sm:w-11 ${
              isPriorityBonus
                ? 'border-[#A8FF00]/50 bg-[#A8FF00]/15 text-[#A8FF00]'
                : card.isFoundingExclusive
                  ? 'border-[#7C3AED]/50 bg-[#7C3AED]/20 text-[#c4b5fd]'
                  : 'border-white/15 bg-white/5 text-white'
            }`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="font-display text-lg font-bold leading-snug text-white sm:text-xl">
            {card.title}
          </h3>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:mt-3.5">{card.description}</p>
      </div>

      {/* Highlights */}
      <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 sm:mt-5">
        {card.highlights.map((item) => (
          <li key={item} className="flex items-start gap-2 text-xs text-zinc-300 sm:text-sm">
            <Check
              className={`mt-0.5 h-4 w-4 shrink-0 ${
                isPriorityBonus ? 'text-[#A8FF00]' : 'text-[#c4b5fd]'
              }`}
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function OfferSection() {
  return (
    <section id="benefits" className="border-b border-white/10 bg-[#080612] py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#A8FF00] uppercase">
            What You Receive
          </p>
          <h2 className="mt-2.5 font-display text-2xl font-bold text-white sm:mt-3 sm:text-4xl">
            Everything Inside the Masterclass
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:mt-4 sm:text-base">
            Five structured pillars combining full motion design training, tools, client-ready
            positioning, and community access, with dedicated bonuses for early founding members.
          </p>
        </div>

        {/* Highlight Banner for Limited Founding Bonuses */}
        <div className="mt-8 grid gap-4 rounded-2xl border border-[#A8FF00]/30 bg-[#A8FF00]/[0.06] p-4 sm:mt-10 sm:grid-cols-2 sm:p-6">
          <div className="flex min-w-0 items-start gap-3">
            <span className="inline-flex shrink-0 items-center rounded-lg bg-[#A8FF00] px-2.5 py-1 font-mono text-xs font-bold text-[#07050F]">
              FIRST 30
            </span>
            <div className="min-w-0">
              <p className="font-display text-sm font-bold text-white sm:text-base">
                Instagram Optimisation &amp; WhatsApp Integration Bonus
              </p>
              <p className="mt-0.5 text-xs text-zinc-300 sm:text-sm">
                Reserved exclusively for the first 30 founding members who enrol.
              </p>
            </div>
          </div>

          <div className="flex min-w-0 items-start gap-3">
            <span className="inline-flex shrink-0 items-center rounded-lg bg-[#A8FF00] px-2.5 py-1 font-mono text-xs font-bold text-[#07050F]">
              FIRST 20
            </span>
            <div className="min-w-0">
              <p className="font-display text-sm font-bold text-white sm:text-base">
                Professional Portfolio Development Bonus
              </p>
              <p className="mt-0.5 text-xs text-zinc-300 sm:text-sm">
                Hands-on portfolio structuring reserved exclusively for the first 20 enrollees.
              </p>
            </div>
          </div>
        </div>

        {/* 5 Individual Premium Offer Cards */}
        <div className="mt-6 grid gap-4 sm:mt-8 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {offerCards.map((card) => (
            <OfferBenefitCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
