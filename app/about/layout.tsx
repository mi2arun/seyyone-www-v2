import React from 'react'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'About Seyyone | Healthcare KPO & IT Leader Since 1999',
  description: "Learn about Seyyone's 25+ years delivering HIPAA-compliant healthcare KPO and enterprise software solutions for global clinics, law firms, and tech leaders.",
  path: '/about',
  keywords: 'about seyyone, healthcare kpo company, coimbatore healthcare bpo, hipaa compliant outsourcing',
})

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
