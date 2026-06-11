import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import { buttonVariants } from '@/components/ui/Button'
import { galleryImages } from '@/data/gallery'

const preview = galleryImages.slice(0, 6)

export default function GalleryPreview() {
  return (
    <section className="bg-charcoal-900 py-24">
      <Container>
        <SectionHeading
          eyebrow="Gallery"
          title="Fresh Cuts, Real Clients"
          description="A look inside the shop and the work we're proud of."
        />
        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-3">
          {preview.map((image, i) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1, ease: 'easeOut' }}
              className="aspect-square overflow-hidden rounded-2xl"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/gallery" className={buttonVariants({ variant: 'secondary', size: 'lg' })}>
            View Full Gallery <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  )
}
