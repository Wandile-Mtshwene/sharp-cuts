import SEO from '@/components/layout/SEO'
import PageHeader from '@/components/ui/PageHeader'
import AboutStory from '@/components/sections/AboutStory'
import AboutTimeline from '@/components/sections/AboutTimeline'
import AboutTeam from '@/components/sections/AboutTeam'
import AboutShopGallery from '@/components/sections/AboutShopGallery'
import { galleryImages } from '@/data/gallery'

const headerImage = galleryImages
  .find((image) => image.id === 'g7')
  ?.src.replace('w=1000', 'w=2000')

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn the story behind Sharp Cuts Barber Co. — Kyalami's home for precision fades, classic grooming, and a team that treats every client like family."
        path="/about"
      />
      <PageHeader
        eyebrow="Our Story"
        title="Nearly A Decade Of Sharp Lines"
        description="From a single chair in Kyalami to a team of four — this is the story, the people, and the philosophy behind Sharp Cuts."
        image={headerImage}
      />
      <AboutStory />
      <AboutTimeline />
      <AboutTeam />
      <AboutShopGallery />
    </>
  )
}
