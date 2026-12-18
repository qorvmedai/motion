import { useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Building2,
  CreditCard,
  ArrowUpRight,
  Crown,
} from 'lucide-react';
import { siteConfig, getWhatsAppPaymentUrl } from '../config/siteConfig';

const includedSummary = [
  { label: 'Complete Motion Design Course', tag: 'Core' },
  { label: 'Early Access to the Upcoming Mobile App', tag: 'Founding Exclusive' },
  { label: 'Instagram Optimisation & WhatsApp Integration', tag: 'First 30 Bonus' },
  { label: 'Professional Portfolio Development', tag: 'First 20 Bonus' },
  { label: 'Private Mentee Community & Shared Opportunities', tag: 'Core' },
];

export function PricingAndEnrolSection() {
  const [copied, setCopied] = useState(false);

  async function handleCopyAccount() {
    try {
      await navigator.clipboard.writeText(siteConfig.payment.accountNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  const whatsAppHref = getWhatsAppPaymentUrl();

  return (
    <section
      id="pricing"
      className="relative overflow-hidden border-b border-white/10 bg-[#07050F] py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7C3AED]/15 blur-[140px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#A8FF00] uppercase">
            Pricing &amp; Enrolment
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Start Your Motion Design Journey
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            Lock in the current founding cohort offer and complete your enrolment in two clear
            steps.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Pricing Card */}
          <div className="glass-panel-lime flex flex-col justify-between rounded-3xl p-7 sm:p-9 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A8FF00] px-3.5 py-1 text-xs font-bold tracking-wide text-[#07050F] uppercase">
                  <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                  {siteConfig.pricing.offerLabel}
                </span>
                <span className="font-mono text-xs text-zinc-400">ONE-TIME FEE</span>
              </div>

              <div className="mt-6 flex flex-wrap items-baseline gap-4">
                <span className="font-display text-5xl font-bold tracking-tight text-white sm:text-6xl">
                  {siteConfig.pricing.currentOffer}
                </span>
                <div className="flex flex-col">
                  <span className="text-xs font-medium tracking-wider text-zinc-400 uppercase">
                    Regular Course Price
                  </span>
                  <span className="font-display text-xl font-semibold text-zinc-500 line-through">
                    {siteConfig.pricing.regularPrice}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                Full access to the {siteConfig.brand.collabLabel} Motion Masterclass curriculum,
                mentee community, and eligible founding-member bonuses.
              </p>

              <div className="mt-7 border-t border-white/10 pt-6">
                <p className="font-mono text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                  Included Benefits &amp; Bonuses
                </p>
                <ul className="mt-4 space-y-3">
                  {includedSummary.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-center justify-between gap-3 text-sm text-zinc-200"
                    >
                      <span className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#A8FF00]"
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          item.tag.includes('Bonus')
                            ? 'bg-[#A8FF00]/15 text-[#A8FF00] border border-[#A8FF00]/35'
                            : item.tag.includes('Exclusive')
                              ? 'bg-[#7C3AED]/20 text-[#d8b4fe] border border-[#7C3AED]/40'
                              : 'bg-white/5 text-zinc-400 border border-white/10'
                        }`}
                      >
                        {item.tag}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {siteConfig.integrations.onlineCheckoutUrl && (
              <div className="mt-8 border-t border-white/10 pt-6">
                <a
                  href={siteConfig.integrations.onlineCheckoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#07050F] transition-colors hover:bg-zinc-200"
                >
                  Pay Online Instantly
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          {/* How to Enrol / Direct Bank Transfer + WhatsApp Confirmation */}
          <div
            id="enrol"
            className="glass-panel flex flex-col justify-between rounded-3xl p-7 sm:p-9 lg:col-span-6"
          >
            <div>
              <span className="font-mono text-xs font-semibold tracking-wider text-[#c4b5fd] uppercase">
                How to Enrol
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Complete Payment &amp; Confirm on WhatsApp
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                Transfer <strong className="text-white">{siteConfig.pricing.currentOffer}</strong>{' '}
                to the official corporate account below, then send your receipt via WhatsApp to
                receive instant onboarding.
              </p>

              {/* Step 1: Bank Details Box */}
              <div className="mt-6 rounded-2xl border border-white/15 bg-[#090614] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#A8FF00] uppercase">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  Step 1 — Official Bank Transfer Details
                </div>

                <dl className="mt-4 space-y-3">
                  <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-2.5">
                    <dt className="text-xs text-zinc-400">Bank Name</dt>
                    <dd className="font-display text-sm font-semibold text-white">
                      {siteConfig.payment.bankName}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-2.5">
                    <dt className="text-xs text-zinc-400">Account Name</dt>
                    <dd className="font-display text-sm font-semibold text-white">
                      {siteConfig.payment.accountName}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-1">
                    <dt className="text-xs text-zinc-400">Account Number</dt>
                    <dd className="flex items-center gap-2.5">
                      <span className="font-mono text-xl font-bold tracking-wider text-[#A8FF00]">
                        {siteConfig.payment.accountNumber}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyAccount}
                        aria-label="Copy Moniepoint account number"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-[#A8FF00]/50 hover:text-[#A8FF00] focus-visible:outline-2 focus-visible:outline-[#A8FF00]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#A8FF00]" aria-hidden="true" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            Copy
                          </>
                        )}
                      </button>
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Step 2: Pre-filled WhatsApp Confirmation */}
              <div className="mt-5 rounded-2xl border border-[#A8FF00]/25 bg-[#A8FF00]/[0.05] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#A8FF00] uppercase">
                  <CreditCard className="h-4 w-4" aria-hidden="true" />
                  Step 2 — Send Payment Proof
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                  Tap the button below to open WhatsApp (
                  <span className="font-mono text-white">
                    {siteConfig.payment.whatsappDisplay}
                  </span>
                  ) with a pre-filled confirmation message, then attach your transfer receipt.
                </p>

                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#A8FF00] px-6 py-3.5 text-sm font-bold text-[#07050F] shadow-[0_0_28px_rgba(168,255,0,0.3)] transition-transform hover:scale-[1.01] hover:bg-[#b8ff2e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8FF00]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Confirm Payment on WhatsApp ({siteConfig.payment.whatsappDisplay})
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
