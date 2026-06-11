import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'
import Container from '@/components/ui/Container'
import Badge from '@/components/ui/Badge'
import { services, serviceCategories } from '@/data/services'

export default function ServicesPricing() {
  return (
    <section className="bg-charcoal-900 py-24">
      <Container>
        <div className="space-y-16">
          {serviceCategories.map((category, categoryIndex) => {
            const categoryServices = services.filter((service) => service.category === category)

            return (
              <div key={category}>
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: categoryIndex * 0.1, ease: 'easeOut' }}
                  className="mb-8 flex items-center gap-4"
                >
                  <h2 className="text-2xl text-white sm:text-3xl">{category}</h2>
                  <div className="h-px flex-1 bg-charcoal-700" />
                </motion.div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {categoryServices.map((service, i) => (
                    <motion.div
                      key={service.id}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 0.5, delay: i * 0.08, ease: 'easeOut' }}
                      className="group flex flex-col rounded-2xl border border-charcoal-700 bg-charcoal-950 p-6 transition-colors duration-300 hover:border-gold-400/40"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg text-white">{service.name}</h3>
                          {service.popular && <Badge>Popular</Badge>}
                        </div>
                        <span className="shrink-0 font-display text-2xl text-gold-400">
                          R{service.price}
                        </span>
                      </div>
                      <p className="mt-2 flex-1 text-sm text-gray-400">{service.description}</p>
                      <div className="mt-5 flex items-center gap-1.5 border-t border-charcoal-700 pt-4 text-xs text-gray-500">
                        <Clock className="h-3.5 w-3.5 text-gold-400/80" />
                        {service.duration}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
