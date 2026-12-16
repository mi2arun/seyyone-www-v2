import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Healthcare KPO & Tech Insights | Seyyone Blog & Case Studies',
  description:
    'Explore Seyyone articles, blogs, and case studies on medical transcription, virtual scribing, RCM medical billing, IME record summarization, EHR workflows, and HIPAA compliance.',
  alternates: {
    canonical: '/insights',
  },
  openGraph: {
    title: 'Healthcare KPO & Tech Insights | Seyyone',
    description:
      'Research-backed healthcare documentation, RCM billing, EHR optimization, and technology insights from Seyyone.',
    url: '/insights',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Healthcare KPO & Tech Insights | Seyyone',
    description:
      'Articles, case studies, and clinical documentation insights from Seyyone.',
  },
}

export default function InsightsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
