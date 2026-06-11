import { motion } from 'framer-motion'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import Accordion from '@/components/ui/Accordion'

const faqItems = [
  {
    question: 'Do I need an appointment, or can I just walk in?',
    answer:
      'Walk-ins are always welcome, but appointments are preferred, especially on Friday afternoons and Saturdays when we tend to be busiest. Booking online or via WhatsApp guarantees you a chair at your preferred time.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We accept cash, all major debit and credit cards, EFT, and SnapScan. No need to worry about card machine downtime: we keep multiple options on hand at the till.',
  },
  {
    question: 'How do I book, cancel, or reschedule an appointment?',
    answer:
      'You can book directly through our online booking page or message us on WhatsApp. To cancel or reschedule, just let us know at least a few hours in advance via WhatsApp or a quick call so we can offer the slot to another client.',
  },
  {
    question: 'What products do you use on hair and beards?',
    answer:
      'We use premium, barber-grade pomades, clay, oils, and balms suited to a range of hair types, including products formulated specifically for afro and curly textures. Ask your barber for a recommendation to take home.',
  },
  {
    question: 'Do you cater for kids and family bookings?',
    answer:
      'Absolutely. Our barbers are patient with younger clients, and we offer a Father & Son Combo if you want to book back-to-back chairs for the whole crew. Kids under 12 get our dedicated Kids Cut pricing.',
  },
  {
    question: "What happens if I'm running late?",
    answer:
      "Please give us a call or WhatsApp as soon as you know you'll be late. We'll always try to fit you in, but if you're more than 15 minutes behind, we may need to shorten your service or offer the next available slot to keep the rest of the day on schedule.",
  },
]

export default function ServicesFAQ() {
  return (
    <section className="bg-charcoal-900 py-24">
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Common Questions"
          description="Everything you need to know before your visit. Can't find what you're looking for? Reach out on WhatsApp."
        />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mx-auto mt-16 max-w-3xl"
        >
          <Accordion items={faqItems} />
        </motion.div>
      </Container>
    </section>
  )
}
