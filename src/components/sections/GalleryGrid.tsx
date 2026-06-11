import { useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { galleryImages } from '@/data/gallery'
import type { GalleryCategory } from '@/types/gallery'
import GalleryLightbox from '@/components/sections/GalleryLightbox'

const categories: Array<'All' | GalleryCategory> = [
  'All',
  'Haircuts',
  'Beards',
  'Shop',
  'Events',
]

export default function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryCategory>('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filteredImages =
    activeCategory === 'All'
      ? galleryImages
      : galleryImages.filter((image) => image.category === activeCategory)

  return (
    <section className="bg-charcoal-950 pb-24">
      <div className="mx-auto w-full max-w-7xl container-px">
        <div className="mb-12 flex flex-wrap items-center justify-center gap-3">
          {categories.map((category) => {
            const isActive = category === activeCategory
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActiveCategory(category)
                  setLightboxIndex(null)
                }}
                className={cn(
                  'rounded-full px-5 py-2 text-sm font-semibold uppercase tracking-wide transition-colors',
                  isActive
                    ? 'bg-gold-400 text-charcoal-950'
                    : 'text-gray-400 hover:text-white',
                )}
              >
                {category}
              </button>
            )
          })}
        </div>

        <div className="columns-2 gap-4 md:columns-3">
          {filteredImages.map((image, i) => (
            <motion.button
              key={image.id}
              type="button"
              onClick={() => setLightboxIndex(i)}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1, ease: 'easeOut' }}
              className="mb-4 block w-full break-inside-avoid"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="w-full cursor-zoom-in rounded-2xl object-cover"
              />
            </motion.button>
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <GalleryLightbox
          images={filteredImages}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={(newIndex) => setLightboxIndex(newIndex)}
        />
      )}
    </section>
  )
}
