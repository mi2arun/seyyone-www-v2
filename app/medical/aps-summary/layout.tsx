import React from 'react'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Attending Physician Statement (APS) Summary Services | Seyyone',
  description: 'Structured APS summaries for life, disability, and long-term care insurance underwriters highlighting labs, diagnoses, medications, and timeline risks.',
  path: '/medical/aps-summary',
  keywords: 'aps summary services, attending physician statement underwriting, insurance medical summaries',
})

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
