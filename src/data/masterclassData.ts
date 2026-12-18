export interface OfferCard {
  id: string;
  number: string;
  title: string;
  description: string;
  highlights: string[];
  isFoundingExclusive: boolean;
  bonusTier?: 'first-30' | 'first-20';
  bonusLabel?: string;
}

export interface CurriculumModule {
  phase: string;
  title: string;
  summary: string;
  topics: string[];
}

export const whyBeginnersStruggle = [
  {
    title: 'Tool Overwhelm Without Direction',
    detail:
      'Jumping between disconnected tutorials leaves beginners knowing buttons, not how to direct a cohesive motion piece from concept to export.',
  },
  {
    title: 'Weak Pacing, Lighting & Polish',
    detail:
      'Raw AI clips or basic templates look amateur without studio timing, camera movement, sound design, and color contrast.',
  },
  {
    title: 'No Portfolio or Client System',
    detail:
      'Even skilled editors stay unpaid when their Instagram profile, WhatsApp funnel, and portfolio fail to communicate commercial value.',
  },
];

export const curriculumModules: CurriculumModule[] = [
  {
    phase: 'Module 01',
    title: 'Motion Design Foundations & Visual Pacing',
    summary:
      'Understand composition, typography in motion, rhythm, and how professional motion designers think before touching a timeline.',
    topics: [
      'Core principles of timing, easing, and visual hierarchy',
      'Structuring hooks and retention-driven pacing',
      'Setting up a clean, fast production workflow',
    ],
  },
  {
    phase: 'Module 02',
    title: 'AI-Assisted Motion & Visual Generation',
    summary:
      'Use modern AI tools to generate cinematic scenes, 3D-inspired assets, and dynamic sequences without expensive hardware.',
    topics: [
      'Prompt engineering for consistent visual direction',
      'Generating high-contrast lighting and 3D-style elements',
      'Turning static concepts into fluid motion sequences',
    ],
  },
  {
    phase: 'Module 03',
    title: 'Studio Editing, Sound & Finishing',
    summary:
      'Bring every layer together on the timeline with sharp cuts, sound effects, motion graphics, and export settings built for social platforms.',
    topics: [
      'Multi-track timeline editing and keyframe control',
      'Audio layering, risers, and impact timing',
      'Color grading and crisp 1080p/4K social delivery',
    ],
  },
  {
    phase: 'Module 04',
    title: 'Portfolio Packaging & Client Acquisition',
    summary:
      'Position your skills as a commercial service so brands and founders can discover you, trust your work, and pay for deliverables.',
    topics: [
      'Curating showcase pieces that demonstrate range',
      'Structuring your Instagram bio, highlights, and WhatsApp funnel',
      'Pricing deliverables and handling client briefs professionally',
    ],
  },
];

export const offerCards: OfferCard[] = [
  {
    id: 'complete-course',
    number: '01',
    title: 'Complete Motion Design Course',
    description:
      'Step-by-step training taking you from zero experience to producing polished, AI-powered motion videos ready for real commercial briefs.',
    highlights: [
      'Beginner-friendly, structured video lessons',
      'AI motion workflows & timeline mastery',
      'Practical, repeatable production templates',
    ],
    isFoundingExclusive: false,
  },
  {
    id: 'mobile-app-access',
    number: '02',
    title: 'Early Access to the Upcoming Mobile App',
    description:
      'Be among the first to test and build with the upcoming mobile companion app designed to streamline your creative workflow on the go.',
    highlights: [
      'Priority onboarding before public release',
      'Direct feedback channel with the product team',
    ],
    isFoundingExclusive: true,
    bonusLabel: 'Founding Member Exclusive',
  },
  {
    id: 'ig-whatsapp-setup',
    number: '03',
    title: 'Instagram Optimisation and WhatsApp Integration',
    description:
      'Turn profile visits into paid inquiries. We help structure your Instagram positioning and connect a clean WhatsApp conversion flow.',
    highlights: [
      'Bio, visual grid & positioning audit',
      'Direct WhatsApp inquiry & funnel setup',
    ],
    isFoundingExclusive: true,
    bonusTier: 'first-30',
    bonusLabel: 'First 30 Founding Bonus',
  },
  {
    id: 'portfolio-dev',
    number: '04',
    title: 'Professional Portfolio Development',
    description:
      'Graduate with a structured, client-ready portfolio that showcases your motion design capability clearly without relying on guesswork.',
    highlights: [
      'Curated presentation of your best motion pieces',
      'Built to convert inbound brand & agency leads',
    ],
    isFoundingExclusive: true,
    bonusTier: 'first-20',
    bonusLabel: 'First 20 Founding Bonus',
  },
  {
    id: 'mentee-community',
    number: '05',
    title: 'Private Mentee Community',
    description:
      'Join a focused circle of fellow motion designers for constructive critiques, accountability, and access to shared projects & opportunities.',
    highlights: [
      'Peer & mentor feedback on your edits',
      'Access to shared projects & opportunities',
    ],
    isFoundingExclusive: false,
  },
];

export const anonymousCapabilities = [
  {
    category: 'Product Launch Teasers',
    description:
      'High-impact 15 to 30 second kinetic typography and 3D-inspired reveal reels built for digital brands.',
  },
  {
    category: 'Social Ad Creatives',
    description:
      'Conversion-focused vertical motion ads engineered with strong 3-second hooks and clean callouts.',
  },
  {
    category: 'Brand Identity Motion',
    description:
      'Atmospheric logo stings, UI mockups in motion, and sleek dark-mode brand explainers.',
  },
];
