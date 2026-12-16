import React from 'react'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Contact Seyyone | Request Healthcare & IT Consultation',
  description: "Connect with Seyyone's US (+1 214-432-6657) and India (+91 422-2310240) offices for HIPAA-compliant medical KPO and custom software consultations.",
  path: '/contact',
  keywords: 'contact seyyone, healthcare kpo consultation, medical transcription quote, call seyyone',
})

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
