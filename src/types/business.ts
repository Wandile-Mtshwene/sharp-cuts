export interface OpeningHours {
  day: string
  hours: string
}

export interface BusinessStats {
  yearsInBusiness: number
  happyClients: number
  averageRating: number
  totalReviews: number
}

export interface BusinessAddress {
  street: string
  suburb: string
  city: string
  province: string
  postalCode: string
  country: string
}

export interface BusinessSocial {
  instagram?: string
  facebook?: string
  tiktok?: string
}

export interface BusinessInfo {
  name: string
  shortName: string
  tagline: string
  description: string
  founded: number
  phone: string
  phoneClean: string
  whatsapp: string
  email: string
  address: BusinessAddress
  hours: OpeningHours[]
  social: BusinessSocial
  mapsEmbedUrl: string
  stats: BusinessStats
}
