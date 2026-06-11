import { motion } from 'framer-motion'
import { Scissors, Clock, Award, Sparkles } from 'lucide-react'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'

const features = [
  {
    icon: Scissors,
    title: 'Master Barbers',
    description:
      'Our team brings decades of combined experience and an obsession with clean, precise lines.',
  },
  {
    icon: Clock,
    title: 'Easy Online Booking',
    description:
      'Reserve your slot in seconds and get your confirmation straight to WhatsApp.',
  },
  {
    icon: Award,
    title: '9 Years Strong',
    description:
      'Trusted by Midrand locals since 2017, with a reputation built one cut at a time.',
  },
  {
    icon: Sparkles,
    title: 'Premium Experience',
    description:
      'Hot towels, quality products, and a shop atmosphere that feels like home.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          eyebrow="Why Sharp Cuts"
          title="Built On Craft, Consistency & Care"
          description="Every visit is about more than a haircut. It's about leaving sharper than you walked in."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
              className="rounded-2xl border border-charcoal-700 bg-charcoal-900 p-8"
            >
              <feature.icon className="h-8 w-8 text-gold-400" />
              <h3 className="mt-4 text-xl text-white">{feature.title}</h3>
              <p className="mt-2 text-sm text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
