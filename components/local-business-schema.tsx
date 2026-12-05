import { clinic } from '@/lib/clinic'

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'MedicalBusiness',
  name: clinic.name,
  description: clinic.description,
  telephone: clinic.phoneE164,
  sameAs: [clinic.instagramUrl, clinic.googleMapsUrl],
  address: {
    '@type': 'PostalAddress',
    streetAddress: clinic.address.line1,
    addressLocality: 'Adambakkam, Chennai',
    addressRegion: 'Tamil Nadu',
    postalCode: '600088',
    addressCountry: 'IN',
  },
  employee: {
    '@type': 'Person',
    name: clinic.doctor.name,
    jobTitle: 'Physiotherapist',
  },
}

export function LocalBusinessSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(localBusinessSchema).replace(/</g, '\\u003c'),
      }}
    />
  )
}
