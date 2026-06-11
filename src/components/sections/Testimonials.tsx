import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import StarRating from '@/components/ui/StarRating'
import { testimonials } from '@/data/testimonials'

export default function Testimonials() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="What Our Clients Say"
          description="Real reviews from real clients across Midrand and beyond."
        />
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.slice(0, 6).map((testimonial, i) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1, ease: 'easeOut' }}
              className="flex flex-col rounded-2xl border border-charcoal-700 bg-charcoal-900 p-6"
            >
              <Quote className="h-6 w-6 text-gold-400/40" />
              <p className="mt-4 flex-1 text-sm text-gray-300">&ldquo;{testimonial.text}&rdquo;</p>
              <div className="mt-6 flex items-center justify-between border-t border-charcoal-700 pt-4">
                <div>
                  <p className="text-sm font-semibold text-white">{testimonial.name}</p>
                  <p className="text-xs text-gray-500">
                    {testimonial.service} · {testimonial.date}
                  </p>
                </div>
                <StarRating rating={testimonial.rating} />
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
