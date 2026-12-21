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
      className="relative overflow-hidden border-b border-white/10 bg-[#07050F] py-12 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[580px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7C3AED]/15 blur-[140px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#A8FF00] uppercase">
            Pricing &amp; Enrolment
          </p>
          <h2 className="mt-2.5 font-display text-2xl font-bold text-white sm:mt-3 sm:text-4xl">
            Start Your Motion Design Journey
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:mt-4 sm:text-base">
            Instead of paying {siteConfig.pricing.regularPrice}, 25 people get full access to the
            mentorship for just 5% of the actual fee.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-12 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Pricing Card */}
          <div className="glass-panel-lime col-span-1 flex min-w-0 flex-col justify-between rounded-2xl p-5 sm:rounded-3xl sm:p-8 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A8FF00] px-3 py-1 text-xs font-bold tracking-wide text-[#07050F] uppercase">
                  <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                  {siteConfig.pricing.offerLabel}
                </span>
                <span className="font-mono text-xs text-zinc-400">ONE-TIME FEE</span>
              </div>

              <div className="mt-5 flex flex-wrap items-baseline gap-4 sm:mt-6">
                <span className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
                  {siteConfig.pricing.currentOffer}
                </span>
                <div className="flex flex-col">
                  <span className="text-[11px] font-medium tracking-wider text-zinc-400 uppercase sm:text-xs">
                    Regular Course Price
                  </span>
                  <span className="font-display text-lg font-semibold text-zinc-500 line-through sm:text-xl">
                    {siteConfig.pricing.regularPrice}
                  </span>
                </div>
              </div>

              <p className="mt-3.5 text-sm leading-relaxed text-zinc-300 sm:mt-4">
                Full access to the {siteConfig.brand.collabLabel} Motion Masterclass mentorship,
                curriculum, community, and eligible founding-member bonuses.
              </p>

              <div className="mt-5 rounded-2xl border border-[#7C3AED]/35 bg-[#7C3AED]/10 p-4">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[#d8b4fe] uppercase">
                  Why ₦10,550 Instead of ₦215,000?
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-200 sm:text-sm">
                  I want to give 25 people the opportunity to see what is possible. Test it for
                  yourself and see that money was never really the problem.
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5 sm:mt-7 sm:pt-6">
                <p className="font-mono text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                  Included Benefits &amp; Bonuses
                </p>
                <ul className="mt-4 space-y-3.5">
                  {includedSummary.map((item) => (
                    <li
                      key={item.label}
                      className="flex flex-col items-start gap-1.5 text-sm text-zinc-200 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                    >
                      <span className="flex min-w-0 items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#A8FF00]"
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </span>
                      <span
                        className={`ml-6 shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold sm:ml-0 ${
                          item.tag.includes('Bonus')
                            ? 'border border-[#A8FF00]/35 bg-[#A8FF00]/15 text-[#A8FF00]'
                            : item.tag.includes('Exclusive')
                              ? 'border border-[#7C3AED]/40 bg-[#7C3AED]/20 text-[#d8b4fe]'
                              : 'border border-white/10 bg-white/5 text-zinc-400'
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
              <div className="mt-6 border-t border-white/10 pt-5 sm:mt-8 sm:pt-6">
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
            className="glass-panel col-span-1 flex min-w-0 flex-col justify-between rounded-2xl p-5 sm:rounded-3xl sm:p-8 lg:col-span-6"
          >
            <div>
              <span className="font-mono text-xs font-semibold tracking-wider text-[#c4b5fd] uppercase">
                How to Enrol
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-white sm:text-3xl">
                Complete Payment &amp; Confirm on WhatsApp
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300 sm:mt-2.5">
                Transfer <strong className="text-white">{siteConfig.pricing.currentOffer}</strong>{' '}
                to the official corporate account below, then send your receipt via WhatsApp for
                immediate onboarding.
              </p>

              {/* Step 1: Bank Details Box */}
              <div className="mt-5 rounded-2xl border border-white/15 bg-[#090614] p-4 sm:mt-6 sm:p-5">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#A8FF00] uppercase">
                  <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Step 1: Official Bank Transfer Details
                </div>

                <dl className="mt-4 space-y-3">
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5">
                    <dt className="shrink-0 text-xs text-zinc-400">Bank Name</dt>
                    <dd className="text-right font-display text-sm font-semibold text-white">
                      {siteConfig.payment.bankName}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5">
                    <dt className="shrink-0 text-xs text-zinc-400">Account Name</dt>
                    <dd className="text-right font-display text-sm font-semibold text-white">
                      {siteConfig.payment.accountName}
                    </dd>
                  </div>

                  <div className="flex flex-col items-start gap-2 pt-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                    <dt className="text-xs text-zinc-400">Account Number</dt>
                    <dd className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end">
                      <span className="font-mono text-lg font-bold tracking-wider text-[#A8FF00] sm:text-xl">
                        {siteConfig.payment.accountNumber}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyAccount}
                        aria-label="Copy Moniepoint account number"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-[#A8FF00]/50 hover:text-[#A8FF00] focus-visible:outline-2 focus-visible:outline-[#A8FF00]"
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
              <div className="mt-4 rounded-2xl border border-[#A8FF00]/25 bg-[#A8FF00]/[0.05] p-4 sm:mt-5 sm:p-5">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#A8FF00] uppercase">
                  <CreditCard className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Step 2: Send Payment Proof
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                  Tap below to open WhatsApp (
                  <span className="font-mono text-white">
                    {siteConfig.payment.whatsappDisplay}
                  </span>
                  ) with a pre-filled confirmation message, then attach your transfer receipt.
                </p>

                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#A8FF00] px-4 py-3.5 text-center text-sm font-bold text-[#07050F] shadow-[0_0_24px_rgba(168,255,0,0.3)] transition-transform hover:scale-[1.01] hover:bg-[#b8ff2e] sm:rounded-full sm:px-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8FF00]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Confirm on WhatsApp ({siteConfig.payment.whatsappDisplay})</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
