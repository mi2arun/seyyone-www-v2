import React from 'react'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Frequently Asked Questions | Seyyone Healthcare & IT FAQ',
  description: "Answers to common questions about Seyyone's virtual medical scribes, HIPAA safeguards, EHR integration, revenue cycle billing, turnaround SLAs, and IT services.",
  path: '/faq',
  keywords: 'seyyone faq, medical scribing questions, hipaa compliance faq, rcm outsourcing faq',
})

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
