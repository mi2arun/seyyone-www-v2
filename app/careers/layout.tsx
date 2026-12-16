import React from 'react'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Careers at Seyyone | Current & Past Job Openings',
  description: 'Explore active Night Shift and Work from Office careers at Seyyone including AR Caller and Business Development Executive opportunities in Coimbatore.',
  path: '/careers',
  keywords: 'seyyone careers, ar caller jobs coimbatore, business development executive night shift',
})

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
