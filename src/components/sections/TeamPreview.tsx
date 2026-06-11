import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import { buttonVariants } from '@/components/ui/Button'
import { team } from '@/data/team'

export default function TeamPreview() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          eyebrow="The Team"
          title="Meet The Barbers"
          description="Skilled hands, sharp eyes, and a genuine passion for the craft."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((barber, i) => (
            <motion.div
              key={barber.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
              className="group overflow-hidden rounded-2xl border border-charcoal-700 bg-charcoal-900"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={barber.image}
                  alt={barber.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg text-white">{barber.name}</h3>
                <p className="text-sm text-gold-400">{barber.role}</p>
                <p className="mt-2 text-xs text-gray-400">{barber.specialty}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/about" className={buttonVariants({ variant: 'secondary', size: 'lg' })}>
            Meet The Full Team <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  )
}
