import SEO from '@/components/layout/SEO'
import Hero from '@/components/sections/Hero'
import TrustBar from '@/components/sections/TrustBar'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import ServicesPreview from '@/components/sections/ServicesPreview'
import TeamPreview from '@/components/sections/TeamPreview'
import GalleryPreview from '@/components/sections/GalleryPreview'
import Testimonials from '@/components/sections/Testimonials'
import CTABanner from '@/components/sections/CTABanner'

export default function HomePage() {
  return (
    <>
      <SEO
        title="Home"
        description="Premium barbershop in Kyalami, Midrand. Precision fades, beard sculpting, and hot towel shaves. Book online or via WhatsApp."
        path="/"
      />
      <Hero />
      <TrustBar />
      <WhyChooseUs />
      <ServicesPreview />
      <TeamPreview />
      <GalleryPreview />
      <Testimonials />
      <CTABanner />
    </>
  )
}
