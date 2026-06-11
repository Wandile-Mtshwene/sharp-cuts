import SEO from '@/components/layout/SEO'
import PageHeader from '@/components/ui/PageHeader'
import Container from '@/components/ui/Container'
import ContactInfo from '@/components/sections/ContactInfo'
import ContactForm from '@/components/forms/ContactForm'
import ContactMap from '@/components/sections/ContactMap'

export default function ContactPage() {
  return (
    <>
      <SEO
        title="Contact Us"
        description="Get in touch with Sharp Cuts Barber Co. in Kyalami, Midrand. Visit us, call, WhatsApp, or send us a message, and we'll usually reply within the hour."
        path="/contact"
      />
      <PageHeader
        eyebrow="Get In Touch"
        title="Let's Get You Booked In"
        description="Have a question, need directions, or want to plan a group visit? Reach out below. We usually reply within the hour."
      />
      <section className="pb-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <ContactInfo />
            <ContactForm />
          </div>
        </Container>
      </section>
      <ContactMap />
    </>
  )
}
