import type { BusinessInfo } from '@/types/business'

export const business: BusinessInfo = {
  name: 'Sharp Cuts Barber Co.',
  shortName: 'Sharp Cuts',
  tagline: 'Premium Cuts. Sharp Lines. Real Craft.',
  description:
    "Sharp Cuts Barber Co. is a premium barbershop in Kyalami, Midrand — bringing precision fades, classic grooming, and modern style to Gauteng's northern suburbs. Walk-ins welcome, appointments preferred.",
  founded: 2017,
  phone: '+27 82 555 0142',
  phoneClean: '+27825550142',
  whatsapp: '27825550142',
  email: 'info@sharpcutsbarber.co.za',
  address: {
    street: '7 Kyalami Boulevard',
    suburb: 'Kyalami',
    city: 'Midrand',
    province: 'Gauteng',
    postalCode: '1684',
    country: 'South Africa',
  },
  hours: [
    { day: 'Monday', hours: '08:00 - 18:00' },
    { day: 'Tuesday', hours: '08:00 - 18:00' },
    { day: 'Wednesday', hours: '08:00 - 18:00' },
    { day: 'Thursday', hours: '08:00 - 18:00' },
    { day: 'Friday', hours: '08:00 - 19:00' },
    { day: 'Saturday', hours: '07:30 - 17:00' },
    { day: 'Sunday', hours: 'Closed' },
  ],
  social: {
    instagram: 'https://instagram.com/sharpcutsbarberco',
    facebook: 'https://facebook.com/sharpcutsbarberco',
  },
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Kyalami,Midrand,Gauteng,South+Africa&z=14&output=embed',
  stats: {
    yearsInBusiness: 9,
    happyClients: 6200,
    averageRating: 4.9,
    totalReviews: 348,
  },
}
