import React from 'react'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Privacy Policy & Data Protection Standards | Seyyone',
  description: "Review Seyyone's privacy policy governing personal data collection, cookies, encryption practices, PHI confidentiality, and user privacy rights.",
  path: '/privacy-policy',
  keywords: 'seyyone privacy policy, data protection policy, healthcare confidentiality',
})

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
