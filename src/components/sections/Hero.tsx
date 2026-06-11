import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'
import Container from '@/components/ui/Container'
import { buttonVariants } from '@/components/ui/Button'
import StarRating from '@/components/ui/StarRating'
import { business } from '@/data/business'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2070&auto=format&fit=crop'

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt=""
          className="h-full w-full object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/85 to-charcoal-950/40" />
        <div className="absolute inset-0 bg-charcoal-950/30" />
      </div>

      <Container className="relative z-10 pt-24">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-charcoal-950/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300 backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5" /> Kyalami, Midrand
          </span>

          <h1 className="text-balance text-5xl leading-[1.05] text-white sm:text-6xl md:text-7xl">
            {business.tagline}
          </h1>

          <p className="mt-6 max-w-xl text-balance text-lg text-gray-300">
            {business.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/booking" className={buttonVariants({ size: 'lg' })}>
              Book Your Cut <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/services" className={buttonVariants({ variant: 'secondary', size: 'lg' })}>
              View Services
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-3">
            <StarRating rating={business.stats.averageRating} />
            <p className="text-sm text-gray-400">
              <span className="font-semibold text-white">{business.stats.averageRating}</span>{' '}
              from {business.stats.totalReviews}+ reviews
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
