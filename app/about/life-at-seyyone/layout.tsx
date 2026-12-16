import React from 'react'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Life at Seyyone | Culture, Workspaces & Team Moments',
  description: "Explore Seyyone's workplace culture, HIPAA-secure training labs, employee wellness programs, and milestone celebrations at our Coimbatore headquarters.",
  path: '/about/life-at-seyyone',
  keywords: 'life at seyyone, seyyone workplace culture, coimbatore office culture, employee wellbeing',
})

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
