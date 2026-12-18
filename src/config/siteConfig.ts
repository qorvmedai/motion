/**
 * Central configuration for SAINT x QORV Motion Masterclass.
 * Update integration placeholders here without touching UI components.
 */

export const siteConfig = {
  brand: {
    collabLabel: 'SAINT × QORV',
    programName: 'MOTION MASTERCLASS',
    tagline: 'Turn your creativity into income',
  },
  pricing: {
    currentOffer: '₦10,000',
    regularPrice: '₦45,000',
    offerLabel: 'Founding Member Offer',
    currency: 'NGN',
  },
  payment: {
    bankName: 'Moniepoint',
    accountNumber: '9134308318',
    accountName: 'QORV LTD',
    whatsappDisplay: '09134308318',
    whatsappIntl: '2349134308318',
    preFilledMessage:
      'Hello QORV LTD, I have just completed my ₦10,000 payment for the SAINT × QORV Motion Masterclass to Moniepoint (9134308318). Please find my payment receipt attached for confirmation.',
  },
  integrations: {
    // CONFIGURATION PLACEHOLDER:
    // Add a live Paystack / Flutterwave / Selar checkout URL when available.
    // Leave as empty string ('') to keep the direct Bank Transfer + WhatsApp flow active without dead links.
    onlineCheckoutUrl: '',

    // CONFIGURATION PLACEHOLDER:
    // Optional Instagram profile URL for the brand. Leave empty if not yet linked.
    instagramUrl: '',
  },
} as const;

export function getWhatsAppPaymentUrl(customMessage?: string): string {
  const message = encodeURIComponent(customMessage ?? siteConfig.payment.preFilledMessage);
  return `https://wa.me/${siteConfig.payment.whatsappIntl}?text=${message}`;
}
