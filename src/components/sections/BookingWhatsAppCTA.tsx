import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import Container from '@/components/ui/Container'
import { buttonVariants } from '@/components/ui/Button'
import { getWhatsAppLink } from '@/lib/whatsapp'

const WHATSAPP_MESSAGE =
  "Hi Sharp Cuts! I'd like to book an appointment. My name is ___, I'd like a ___ on ___ at ___."

export default function BookingWhatsAppCTA() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col items-center gap-6 rounded-2xl border border-charcoal-700 bg-charcoal-900 p-8 text-center sm:p-12"
        >
          <h2 className="text-3xl text-white sm:text-4xl">
            Prefer WhatsApp Booking?
          </h2>
          <p className="max-w-xl text-balance text-gray-400">
            Skip the form and chat with us directly. Send us a message with your
            preferred service, barber, date, and time, and we&apos;ll confirm your
            slot personally.
          </p>
          <a
            href={getWhatsAppLink(WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: 'secondary', size: 'lg' })}
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Message Us on WhatsApp
          </a>
        </motion.div>
      </Container>
    </section>
  )
}
