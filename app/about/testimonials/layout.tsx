import React from 'react'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Client Testimonials | Trusted by Healthcare & Tech Leaders',
  description: 'Read verified testimonials from physicians, clinic administrators, and technology partners who trust Seyyone for 99.8% clinical accuracy and reliability.',
  path: '/about/testimonials',
  keywords: 'seyyone testimonials, healthcare kpo reviews, medical transcription client reviews',
})

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
