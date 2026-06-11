import ReactCountUp from 'react-countup'
import Container from '@/components/ui/Container'
import { business } from '@/data/business'

// Vite's CJS/ESM interop for react-countup can yield the module's
// `exports` object (with a nested `.default`) instead of the component
// itself, depending on the dep-optimizer version — handle both shapes.
const CountUp = (ReactCountUp as unknown as { default?: typeof ReactCountUp }).default ?? ReactCountUp

const stats: { label: string; value: number; suffix: string; decimals?: number }[] = [
  { label: 'Years In Business', value: business.stats.yearsInBusiness, suffix: '+' },
  { label: 'Happy Clients', value: business.stats.happyClients, suffix: '+' },
  { label: 'Average Rating', value: business.stats.averageRating, suffix: '/5', decimals: 1 },
  { label: 'Reviews', value: business.stats.totalReviews, suffix: '+' },
]

export default function TrustBar() {
  return (
    <section className="border-y border-charcoal-700 bg-charcoal-900">
      <Container className="grid grid-cols-2 gap-8 py-10 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-display text-3xl text-gold-400 sm:text-4xl">
              <CountUp
                end={stat.value}
                decimals={stat.decimals ?? 0}
                duration={2}
                enableScrollSpy
                scrollSpyOnce
              />
              {stat.suffix}
            </p>
            <p className="mt-1 text-xs uppercase tracking-wider text-gray-400 sm:text-sm">
              {stat.label}
            </p>
          </div>
        ))}
      </Container>
    </section>
  )
}
