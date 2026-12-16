import type { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import ContactInfo from '@/components/ContactInfo'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Seyyone | Healthcare KPO & Software Services Since 1999',
  description:
    'HIPAA-compliant healthcare back-office services and custom software solutions since 1999: medical transcription, virtual scribing, medical billing, IME summaries, AI/ML, and cloud engineering.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Seyyone | Healthcare KPO & Software Services Since 1999',
    description:
      'HIPAA-compliant medical transcription, scribing, billing, summarization, and healthcare software engineering trusted by clinics worldwide since 1999.',
    url: '/',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Seyyone | Healthcare KPO & Software Services',
    description:
      'Trusted HIPAA-compliant healthcare back-office and technology solutions partner since 1999.',
  },
}

const homeSchemaGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://seyyone.com/#organization',
      name: 'Seyyone',
      legalName: 'Seyyone Software Solutions Pvt. Ltd.',
      url: 'https://seyyone.com',
      logo: 'https://seyyone.com/logo-blue.png',
      foundingDate: '1999',
      email: 'business@seyyone.com',
      telephone: '+1-214-432-6657',
      sameAs: [
        'https://in.linkedin.com/company/seyyone-group-of-companies',
        'https://twitter.com/Seyyone',
        'https://www.facebook.com/SeyyoneGroupOfCompanies',
        'https://www.youtube.com/@seyyonegroupofcompanies',
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: '73 Anna Nagar, Ramanathapuram',
        addressLocality: 'Coimbatore',
        addressRegion: 'Tamil Nadu',
        addressCountry: 'IN',
      },
      areaServed: ['US', 'GB', 'CA', 'AU', 'IE', 'IL', 'DE'],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://seyyone.com/#website',
      url: 'https://seyyone.com',
      name: 'Seyyone',
      publisher: { '@id': 'https://seyyone.com/#organization' },
      potentialAction: {
        '@type': 'SearchAction',
        target: 'https://seyyone.com/search?q={search_term_string}',
        'query-input': 'required name=search_term_string',
      },
    },
  ],
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchemaGraph) }}
      />
      <Navigation />
      <main>
        <Hero />
        <ContactInfo />
      </main>
      <Footer />
    </>
  )
}
