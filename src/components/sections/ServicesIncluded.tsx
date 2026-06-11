import { motion } from 'framer-motion'
import { Check, Droplet, Sparkles, Scissors, Wind, MessageSquare } from 'lucide-react'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'

const perks = [
  {
    icon: MessageSquare,
    title: 'Style Consultation',
    description: 'Every visit starts with a quick chat about what you want and what suits you.',
  },
  {
    icon: Scissors,
    title: 'Precision Cut & Finish',
    description: 'Sharp lines, clean blends, and a final check before you leave the chair.',
  },
  {
    icon: Wind,
    title: 'Hot Towel Finish',
    description: 'A warm towel finish to soothe the skin and close out your service.',
  },
  {
    icon: Droplet,
    title: 'Premium Grooming Products',
    description: 'Quality pomades, oils, and balms used and recommended by our barbers.',
  },
  {
    icon: Sparkles,
    title: 'Neckline Clean-Up',
    description: 'A clean, sharp neckline and edge-up included with every haircut.',
  },
  {
    icon: Check,
    title: 'Complimentary Styling',
    description: 'Walk out looking fresh, with final styling always on the house.',
  },
]

export default function ServicesIncluded() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          eyebrow="Every Visit"
          title="What's Included"
          description="No hidden extras: every service comes with these touches as standard."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {perks.map((perk, i) => {
            const Icon = perk.icon
            return (
              <motion.div
                key={perk.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
                className="rounded-2xl border border-charcoal-700 bg-charcoal-900 p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-400/10">
                  <Icon className="h-6 w-6 text-gold-400" />
                </div>
                <h3 className="mt-4 text-lg text-white">{perk.title}</h3>
                <p className="mt-2 text-sm text-gray-400">{perk.description}</p>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
