import SEO from '@/components/layout/SEO'
import PageHeader from '@/components/ui/PageHeader'
import Container from '@/components/ui/Container'
import BookingForm from '@/components/forms/BookingForm'
import BookingWhatsAppCTA from '@/components/sections/BookingWhatsAppCTA'

export default function BookingPage() {
  return (
    <>
      <SEO
        title="Book an Appointment"
        description="Reserve your chair at Sharp Cuts Barber Co. in under a minute. Choose your service, your barber, and a time that suits you."
        path="/booking"
      />

      <PageHeader
        eyebrow="Book Your Appointment"
        title="Reserve Your Chair"
        description="Premium fades, sharp lines, and classic grooming — booked in under a minute. Pick your service, your barber, and a time that works for you."
      />

      <section className="pb-16 sm:pb-20">
        <Container className="max-w-3xl">
          <BookingForm />
        </Container>
      </section>

      <BookingWhatsAppCTA />
    </>
  )
}
