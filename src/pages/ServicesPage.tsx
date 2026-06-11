import SEO from '@/components/layout/SEO'
import PageHeader from '@/components/ui/PageHeader'
import ServicesPricing from '@/components/sections/ServicesPricing'
import ServicesIncluded from '@/components/sections/ServicesIncluded'
import ServicesFAQ from '@/components/sections/ServicesFAQ'
import CTABanner from '@/components/sections/CTABanner'

export default function ServicesPage() {
  return (
    <>
      <SEO
        title="Services & Pricing"
        description="Transparent pricing for every cut, fade, beard trim, and combo at Sharp Cuts Barber Co. in Kyalami, Midrand. View our full menu and book online."
        path="/services"
      />
      <PageHeader
        eyebrow="Services & Pricing"
        title="A Full Menu Of Cuts, Combos & Grooming"
        description="From precision fades to traditional hot towel shaves, every service is priced upfront, with no surprises at the till. Browse the full menu below and book the chair that's right for you."
        image="https://images.unsplash.com/photo-1559599101-f09722fb4948?q=80&w=2000&auto=format&fit=crop"
      />
      <ServicesPricing />
      <ServicesIncluded />
      <ServicesFAQ />
      <CTABanner />
    </>
  )
}
