import { motion } from 'framer-motion'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import Badge from '@/components/ui/Badge'
import { InstagramIcon } from '@/components/icons/SocialIcons'
import { team } from '@/data/team'

export default function AboutTeam() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          eyebrow="The Team"
          title="The Hands Behind The Cuts"
          description="Four barbers, one standard — every one of them sharpened their craft to earn a chair at Sharp Cuts."
        />

        <div className="mt-16 grid gap-8 sm:grid-cols-2">
          {team.map((barber, i) => (
            <motion.article
              key={barber.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
              className="overflow-hidden rounded-2xl border border-charcoal-700 bg-charcoal-900"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={barber.image}
                  alt={barber.name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-xl text-white">{barber.name}</h3>
                    <p className="text-sm text-gold-400">{barber.role}</p>
                  </div>
                  <Badge>{barber.experienceYears} Years Experience</Badge>
                </div>

                <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-gray-400">
                  {barber.specialty}
                </p>

                <p className="mt-3 text-gray-400">{barber.bio}</p>

                <div className="mt-5 flex items-center gap-2 text-sm text-gray-400">
                  <InstagramIcon className="h-4 w-4 text-gold-400" aria-hidden="true" />
                  <span>{barber.instagram}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  )
}
