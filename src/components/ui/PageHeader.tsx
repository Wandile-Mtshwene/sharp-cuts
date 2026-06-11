import type { ReactNode } from 'react'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'

interface PageHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  image?: string
  children?: ReactNode
}

export default function PageHeader({
  eyebrow,
  title,
  description,
  image,
  children,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden pt-40 pb-16 sm:pt-48 sm:pb-20">
      {image && (
        <div className="absolute inset-0 -z-10">
          <img
            src={image}
            alt=""
            className="h-full w-full object-cover opacity-25"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/40 via-charcoal-950/90 to-charcoal-950" />
        </div>
      )}
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} align="center" />
        {children}
      </Container>
    </section>
  )
}
