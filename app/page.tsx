import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import TrustBar from '@/components/trust-bar'
import Services from '@/components/services'
import WhyChoose from '@/components/why-choose'
import Stats from '@/components/stats'
import About from '@/components/about'
import ContactForm from '@/components/contact-form'
import Locations from '@/components/locations'
import CTAFinal from '@/components/cta-final'
import Footer from '@/components/footer'
import FloatingButtons from '@/components/floating-buttons'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <TrustBar />
      <Services />
      <WhyChoose />
      <Stats />
      <About />
      <ContactForm />
      <Locations />
      <CTAFinal />
      <Footer />
      <FloatingButtons />
    </main>
  )
}
