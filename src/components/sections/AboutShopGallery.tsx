import { motion } from 'framer-motion'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import { galleryImages } from '@/data/gallery'

const shopImages = galleryImages.filter((image) => image.category === 'Shop')

export default function AboutShopGallery() {
  return (
    <section className="bg-charcoal-900 py-24">
      <Container>
        <SectionHeading
          eyebrow="The Shop"
          title="A Space Built For The Experience"
          description="Every detail is designed to make you feel at home from the moment you sit down."
        />
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {shopImages.map((image, i) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
              className="aspect-[4/3] overflow-hidden rounded-2xl"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
