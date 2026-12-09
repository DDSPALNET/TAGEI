export interface SocialChannel {
  id: 'linkedin' | 'x' | 'facebook' | 'instagram';
  label: string;
  handle: string;
  /** Paste verified official profile URL directly here when ready (e.g. 'https://x.com/TAGEI_NG') */
  url: string;
}

export const SITE_CONFIG = {
  shortName: 'TAGEI',
  fullName: 'TOWN AND GOWN ENGAGEMENT INITIATIVE',
  tagline: 'Bridging Research, Policy, and Community.',
  foundedYear: '2026',
  domain: 'www.tagei.org',
  canonicalBaseUrl: 'https://www.tagei.org',
  officialLogoUrl: '/assets/aistudio/IMG-20261119-WA0016_cd78949e.jpg',
  contact: {
    primaryEmail: 'info@tagei.org',
    secondaryEmail: 'info@kwaradevthesis.org',
    phone: '+234 8060687789',
    phoneHref: 'tel:+2348060687789',
    whatsappNumber: '2348060687789',
    whatsappDisplay: '+234 8060687789',
    whatsappHref: 'https://wa.me/2348060687789',
    address:
      '78B, Ahmed Googa Street, Reality Garden Estate, Lubcon Area, Ilorin, Kwara State, Nigeria.',
    mapQuery:
      '78B, Ahmed Googa Street, Reality Garden Estate, Lubcon Area, Ilorin, Kwara State, Nigeria',
    officeHours: 'Monday – Friday, 9:00 AM – 5:00 PM WAT',
  },
  /** Manually configured official social media URLs */
  socialChannels: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: '@TAGEI_NG',
      url: '',
    },
    {
      id: 'x',
      label: 'X',
      handle: '@TAGEI_NG',
      url: '',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: '@TAGEI_NG',
      url: '',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@TAGEI_NG',
      url: '',
    },
  ] as SocialChannel[],
  /** Manually configured bank transfer details for donations & institutional grants */
  donation: {
    bankName: '',
    accountName: '',
    accountNumber: '',
    instructions:
      'Please include your name or organization in the transfer reference and send confirmation to info@tagei.org or via WhatsApp.',
  },
} as const;
