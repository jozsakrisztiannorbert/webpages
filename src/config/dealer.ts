export const dealerConfig = {
  dealerName: 'AutoVista Motors',
  logoUrl: '/logo.svg',
  primaryColor: '#0f766e',
  city: 'Cluj-Napoca',
  address: 'Str. Exemplu 10, Cluj-Napoca',
  phone: '+40 700 000 000',
  whatsapp: '+40 700 000 000',
  email: 'contact@autovista.example',
  hours: 'Mon-Fri 09:00-18:00, Sat 10:00-14:00',
  socialLinks: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    tiktok: 'https://tiktok.com'
  },
  googleReviewUrl: 'https://g.page/r/example/review',
  defaultSeoTitle: 'AutoVista Motors - Quality Used Cars',
  defaultSeoDescription: 'Discover verified used cars with warranty and transparent history.',
  languagesEnabled: ['RO', 'HU', 'EN'] as const
};

export type DealerConfig = typeof dealerConfig;
