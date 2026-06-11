import SEO from '@/components/layout/SEO'
import PageHeader from '@/components/ui/PageHeader'
import GalleryGrid from '@/components/sections/GalleryGrid'

export default function GalleryPage() {
  return (
    <>
      <SEO
        title="Gallery"
        description="Browse the Sharp Cuts Barber Co. gallery, featuring precision fades, classic cuts, beard sculpting, our shop interior, and community events."
        path="/gallery"
      />
      <PageHeader
        eyebrow="Gallery"
        title="The Work, The Space, The Culture"
        description="A closer look at the cuts we're proud of, the shop we've built, and the community that gathers here. Filter by category or click any photo to take a closer look."
      />
      <GalleryGrid />
    </>
  )
}
