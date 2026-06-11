export type GalleryCategory = 'Haircuts' | 'Beards' | 'Shop' | 'Events'

export interface GalleryImage {
  id: string
  src: string
  alt: string
  category: GalleryCategory
}
