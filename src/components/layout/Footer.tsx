import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Scissors } from 'lucide-react'
import { InstagramIcon, FacebookIcon } from '@/components/icons/SocialIcons'
import { business } from '@/data/business'
import Container from '@/components/ui/Container'

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services & Pricing' },
  { to: '/booking', label: 'Book Appointment' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="border-t border-charcoal-700 bg-charcoal-900">
      <Container className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link
            to="/"
            className="flex items-center gap-2 font-display text-2xl tracking-widest text-white"
          >
            <Scissors className="h-6 w-6 text-gold-400" />
            {business.shortName.toUpperCase()}
          </Link>
          <p className="mt-4 text-sm text-gray-400">{business.description}</p>
          <div className="mt-6 flex gap-4">
            {business.social.instagram && (
              <a
                href={business.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="text-gray-400 transition-colors hover:text-gold-400"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
            )}
            {business.social.facebook && (
              <a
                href={business.social.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="text-gray-400 transition-colors hover:text-gold-400"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
            )}
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg tracking-wider text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {quickLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-gray-400 transition-colors hover:text-gold-400">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg tracking-wider text-white">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-gray-400">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
              <span>
                {business.address.street}, {business.address.suburb},{' '}
                {business.address.city}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-gold-400" />
              <a href={`tel:${business.phoneClean}`} className="hover:text-gold-400">
                {business.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-gold-400" />
              <a href={`mailto:${business.email}`} className="hover:text-gold-400">
                {business.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg tracking-wider text-white">Opening Hours</h3>
          <ul className="mt-4 space-y-1.5 text-sm text-gray-400">
            {business.hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-4">
                <span>{h.day}</span>
                <span className={h.hours === 'Closed' ? 'text-rust-400' : 'text-gray-300'}>
                  {h.hours}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-charcoal-700 py-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} {business.name}. All rights reserved.
      </div>
    </footer>
  )
}
