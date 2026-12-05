import { AboutSection } from '@/components/about-section'
import { ApproachToCare } from '@/components/approach-to-care'
import { AppointmentSection } from '@/components/appointment-section'
import { ClinicGallery } from '@/components/clinic-gallery'
import { ConditionsSection } from '@/components/conditions-section'
import { FaqSection } from '@/components/faq-section'
import { FinalCta } from '@/components/final-cta'
import { HealthInsights } from '@/components/health-insights'
import { HeroSection } from '@/components/hero-section'
import { LocationSection } from '@/components/location-section'
import { MeetPhysiotherapist } from '@/components/meet-physiotherapist'
import { PatientFeedback } from '@/components/patient-feedback'
import { RecoveryJourney } from '@/components/recovery-journey'
import { ServicesSection } from '@/components/services-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteMotion } from '@/components/site-motion'
import { SiteNavbar } from '@/components/site-navbar'
import { TrustHighlights } from '@/components/trust-highlights'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { WhyChooseUs } from '@/components/why-choose-us'
import { clinic } from '@/lib/clinic'

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'MedicalBusiness',
  name: clinic.name,
  description: clinic.description,
  telephone: clinic.phoneE164,
  address: {
    '@type': 'PostalAddress',
    streetAddress: clinic.address.line1,
    addressLocality: 'Adambakkam, Chennai',
    addressRegion: 'Tamil Nadu',
    postalCode: '600088',
    addressCountry: 'IN',
  },
  sameAs: [clinic.instagramUrl],
  hasMap: clinic.googleMapsUrl,
}

export default function HomePage() {
  return (
    <SiteMotion>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-card focus:px-4 focus:py-2 focus:text-foreground focus:shadow-lg"
      >
        Skip to content
      </a>
      <SiteNavbar />
      <main id="main">
        <HeroSection />
        <TrustHighlights />
        <AboutSection />
        <MeetPhysiotherapist />
        <ServicesSection />
        <ConditionsSection />
        <RecoveryJourney />
        <WhyChooseUs />
        <ApproachToCare />
        <ClinicGallery />
        <HealthInsights />
        <PatientFeedback />
        <FaqSection />
        <AppointmentSection />
        <LocationSection />
        <FinalCta />
      </main>
      <SiteFooter />
      <WhatsAppButton />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </SiteMotion>
  )
}
