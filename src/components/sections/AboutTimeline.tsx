import { motion } from 'framer-motion'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import { business } from '@/data/business'

const currentYear = business.founded + business.stats.yearsInBusiness

const milestones = [
  {
    year: `${business.founded}`,
    title: 'Doors Open In Kyalami',
    description:
      'Sharp Cuts Barber Co. opens with a single chair in Kyalami, Midrand — built on precision fades and a personal touch.',
  },
  {
    year: `${business.founded + 2}`,
    title: 'The Team Grows',
    description:
      'Demand outgrows the one-chair setup. The shop expands to four chairs and brings on a growing team of skilled barbers.',
  },
  {
    year: `${business.founded + 4}`,
    title: 'Community Grooming Day Launches',
    description:
      'Sharp Cuts starts a monthly free grooming day for local youth, giving back to the community that built the shop.',
  },
  {
    year: `${business.founded + 6}`,
    title: 'A Premium Renovation',
    description:
      'The interior gets a full refresh — new chairs, finishes, and an atmosphere designed for the ultimate grooming experience.',
  },
  {
    year: `${currentYear}`,
    title: 'Nearly A Decade Of Sharp Cuts',
    description: `${business.stats.yearsInBusiness} years strong, over ${(
      business.stats.happyClients / 1000
    ).toLocaleString('en-ZA', { maximumFractionDigits: 1 })}k happy clients, and a ${business.stats.averageRating}-star reputation across ${business.stats.totalReviews} reviews.`,
  },
]

export default function AboutTimeline() {
  return (
    <section className="bg-charcoal-900 py-24">
      <Container>
        <SectionHeading
          eyebrow="Our Journey"
          title="Milestones Along The Way"
          description="From a single chair to a shop the neighbourhood is proud to call its own."
        />

        <div className="relative mt-16 max-w-3xl mx-auto">
          <div
            className="absolute left-4 top-2 bottom-2 w-px bg-gold-400/30 sm:left-1/2 sm:-translate-x-1/2"
            aria-hidden="true"
          />

          <ol className="space-y-12">
            {milestones.map((milestone, i) => {
              const alignRight = i % 2 === 1
              return (
                <motion.li
                  key={milestone.year}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
                  className="relative pl-12 sm:pl-0"
                >
                  <span
                    className="absolute left-4 top-1.5 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-gold-400 bg-charcoal-950 sm:left-1/2"
                    aria-hidden="true"
                  />

                  <div
                    className={`sm:flex ${
                      alignRight ? 'sm:justify-start' : 'sm:justify-end'
                    }`}
                  >
                    <div
                      className={`rounded-2xl border border-charcoal-700 bg-charcoal-950 p-6 sm:w-[calc(50%-2rem)] ${
                        alignRight ? 'sm:ml-8' : 'sm:mr-8'
                      }`}
                    >
                      <span className="font-display text-3xl text-gold-400">
                        {milestone.year}
                      </span>
                      <h3 className="mt-1 text-lg text-white">{milestone.title}</h3>
                      <p className="mt-2 text-sm text-gray-400">{milestone.description}</p>
                    </div>
                  </div>
                </motion.li>
              )
            })}
          </ol>
        </div>
      </Container>
    </section>
  )
}
