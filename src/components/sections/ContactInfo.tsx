import { motion } from 'framer-motion'
import { MapPin, Phone, MessageCircle, Mail } from 'lucide-react'
import { cn } from '@/lib/utils'
import { business } from '@/data/business'
import { getWhatsAppLink } from '@/lib/whatsapp'

const cardStyles =
  'flex items-start gap-4 rounded-2xl border border-charcoal-700 bg-charcoal-900 p-6 transition-colors hover:border-gold-400/40'

const iconWrapStyles =
  'flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-400/10 text-gold-400'

const today = new Date().toLocaleDateString('en-ZA', { weekday: 'long' })

export default function ContactInfo() {
  const { address } = business

  const infoItems = [
    {
      icon: MapPin,
      label: 'Visit Us',
      content: (
        <address className="not-italic text-gray-400">
          {address.street}
          <br />
          {address.suburb}, {address.city}
          <br />
          {address.province}, {address.postalCode}
        </address>
      ),
    },
    {
      icon: Phone,
      label: 'Call Us',
      content: (
        <a
          href={`tel:${business.phoneClean}`}
          className="text-gray-400 transition-colors hover:text-gold-400"
        >
          {business.phone}
        </a>
      ),
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      content: (
        <a
          href={getWhatsAppLink('Hi Sharp Cuts! I have a question.')}
          target="_blank"
          rel="noreferrer"
          className="text-gray-400 transition-colors hover:text-gold-400"
        >
          Chat with us on WhatsApp
        </a>
      ),
    },
    {
      icon: Mail,
      label: 'Email Us',
      content: (
        <a
          href={`mailto:${business.email}`}
          className="text-gray-400 transition-colors hover:text-gold-400"
        >
          {business.email}
        </a>
      ),
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      {infoItems.map((item, i) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
          className={cardStyles}
        >
          <span className={iconWrapStyles} aria-hidden="true">
            <item.icon className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">
              {item.label}
            </h3>
            <div className="mt-2 text-sm leading-relaxed">{item.content}</div>
          </div>
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5, delay: infoItems.length * 0.1, ease: 'easeOut' }}
        className="rounded-2xl border border-charcoal-700 bg-charcoal-900 p-6"
      >
        <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">
          Opening Hours
        </h3>
        <dl className="mt-4 divide-y divide-charcoal-800">
          {business.hours.map((item) => {
            const isClosed = item.hours.toLowerCase() === 'closed'
            const isToday = item.day === today

            return (
              <div
                key={item.day}
                className={cn(
                  'flex items-center justify-between py-2.5 text-sm',
                  isToday && 'rounded-lg bg-charcoal-800/60 px-3',
                )}
              >
                <dt
                  className={cn(
                    'font-medium',
                    isToday ? 'text-gold-300' : 'text-gray-300',
                  )}
                >
                  {item.day}
                  {isToday && (
                    <span className="ml-2 text-xs uppercase tracking-wider text-gold-400">
                      Today
                    </span>
                  )}
                </dt>
                <dd className={cn(isClosed ? 'text-rust-400' : 'text-gray-400')}>
                  {item.hours}
                </dd>
              </div>
            )
          })}
        </dl>
      </motion.div>
    </div>
  )
}
