import React from 'react'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Peer Review Summary Services | Utilization & Case Review',
  description: 'Objective, defensible clinical peer review summaries supporting utilization management, insurance medical necessity determinations, and independent review.',
  path: '/medical/peer-review-summary',
  keywords: 'peer review summary, utilization review support, medical necessity review',
})

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
