import { motion } from 'framer-motion'
import Container from '@/components/ui/Container'
import { galleryImages } from '@/data/gallery'

const storyImage = galleryImages.find((image) => image.id === 'g1')

export default function AboutStory() {
  return (
    <section className="py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="aspect-[4/5] overflow-hidden rounded-2xl lg:order-2"
          >
            {storyImage && (
              <img
                src={storyImage.src}
                alt={storyImage.alt}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="lg:order-1"
          >
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">
              From One Chair To A Crew
            </span>
            <h2 className="text-balance text-3xl text-white sm:text-4xl md:text-5xl">
              Built In Kyalami, One Cut At A Time
            </h2>
            <div className="mt-6 space-y-4 text-gray-400">
              <p>
                Sharp Cuts Barber Co. started in 2017 with a single chair, a
                worn-in clipper kit, and a barber who had spent the better
                part of a decade sharpening his craft in the busy chairs of
                Johannesburg. Themba Nkosi opened the doors in Kyalami,
                Midrand, with one simple goal: give every client the kind of
                cut you notice for weeks afterward.
              </p>
              <p>
                Word travelled fast. What began as a one-man operation grew
                into a tight-knit team of four barbers, each bringing their
                own specialty — from precision skin fades to classic hot
                towel shaves — while keeping the same standard Themba set on
                day one. Regulars became family, the shop became a fixture in
                the neighbourhood, and the chairs rarely sit empty.
              </p>
              <p>
                Nearly a decade later, Sharp Cuts is still independently run,
                still hands-on, and still obsessed with the details that
                separate a good cut from a great one — clean lines, sharp
                tools, and a shop that feels like it's yours the moment you
                sit down.
              </p>
            </div>

            <motion.blockquote
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
              className="mt-8 border-l-2 border-gold-400 pl-6"
            >
              <p className="font-display text-2xl text-balance text-white sm:text-3xl">
                "Every client leaves sharper than they walked in."
              </p>
              <p className="mt-2 text-sm uppercase tracking-[0.2em] text-gold-400">
                — The Sharp Cuts Philosophy
              </p>
            </motion.blockquote>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
