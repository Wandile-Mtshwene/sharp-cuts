import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { GalleryImage } from '@/types/gallery'

interface GalleryLightboxProps {
  images: GalleryImage[]
  index: number
  onClose: () => void
  onNavigate: (newIndex: number) => void
}

export default function GalleryLightbox({
  images,
  index,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const total = images.length
  const goPrev = () => onNavigate((index - 1 + total) % total)
  const goNext = () => onNavigate((index + 1) % total)

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowLeft') {
        onNavigate((index - 1 + total) % total)
      } else if (event.key === 'ArrowRight') {
        onNavigate((index + 1) % total)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [index, total, onClose, onNavigate])

  const image = images[index]

  if (!image) return null

  return (
    <AnimatePresence>
      <motion.div
        key="gallery-lightbox"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal-950/95 backdrop-blur-sm"
        onClick={onClose}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 rounded-full p-2 text-gray-300 transition-colors hover:text-gold-400 sm:right-8 sm:top-8"
        >
          <X className="h-7 w-7" />
        </button>

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            goPrev()
          }}
          aria-label="Previous image"
          className="absolute left-2 z-10 rounded-full p-2 text-gray-300 transition-colors hover:text-gold-400 sm:left-6"
        >
          <ChevronLeft className="h-8 w-8 sm:h-10 sm:w-10" />
        </button>

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            goNext()
          }}
          aria-label="Next image"
          className="absolute right-2 z-10 rounded-full p-2 text-gray-300 transition-colors hover:text-gold-400 sm:right-6"
        >
          <ChevronRight className="h-8 w-8 sm:h-10 sm:w-10" />
        </button>

        <motion.img
          key={image.id}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          src={image.src}
          alt={image.alt}
          className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain"
          onClick={(event) => event.stopPropagation()}
        />
      </motion.div>
    </AnimatePresence>
  )
}
