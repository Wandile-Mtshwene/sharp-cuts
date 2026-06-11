import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle } from 'lucide-react'
import Container from '@/components/ui/Container'
import { buttonVariants } from '@/components/ui/Button'
import { getWhatsAppLink } from '@/lib/whatsapp'

export default function CTABanner() {
  return (
    <section className="py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-3xl border border-gold-400/20 bg-charcoal-900 p-12 text-center sm:p-16"
        >
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gold-400/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-rust-500/10 blur-3xl" />

          <div className="relative">
            <h2 className="text-balance text-3xl text-white sm:text-4xl md:text-5xl">
              Ready For A Fresh Cut?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-balance text-gray-400">
              Book online in under a minute or message us directly on WhatsApp — walk-ins are
              always welcome too.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link to="/booking" className={buttonVariants({ size: 'lg' })}>
                Book Now <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={getWhatsAppLink("Hi Sharp Cuts! I'd like to book an appointment.")}
                target="_blank"
                rel="noreferrer"
                className={buttonVariants({ variant: 'secondary', size: 'lg' })}
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp Us
              </a>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
