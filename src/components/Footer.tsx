import { MessageCircle } from 'lucide-react';
import { siteConfig, getWhatsAppPaymentUrl } from '../config/siteConfig';

export function Footer() {
  return (
    <footer className="bg-[#05030B] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#A8FF00]/40 bg-[#A8FF00]/10 font-mono text-xs font-bold text-[#A8FF00]">
                SQ
              </span>
              <span className="font-display text-base font-bold text-white">
                {siteConfig.brand.collabLabel} — {siteConfig.brand.programName}
              </span>
            </div>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-zinc-400">
              Professional AI-assisted motion design training by SAINT × QORV. Client identities
              and private commercial project files remain strictly confidential.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-zinc-300">
            <a href="#why-motion" className="hover:text-[#A8FF00]">
              Why Motion
            </a>
            <a href="#curriculum" className="hover:text-[#A8FF00]">
              Curriculum
            </a>
            <a href="#benefits" className="hover:text-[#A8FF00]">
              Benefits
            </a>
            <a href="#pricing" className="hover:text-[#A8FF00]">
              Pricing
            </a>
            <a
              href={getWhatsAppPaymentUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#A8FF00] hover:underline"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Support
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} QORV LTD. All rights reserved.</p>
          <p className="font-mono">
            Official Account: {siteConfig.payment.accountNumber} ({siteConfig.payment.bankName})
          </p>
        </div>
      </div>
    </footer>
  );
}
