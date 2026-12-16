import React from 'react'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Healthcare KPO & Medical Back-Office Services | Seyyone',
  description: 'HIPAA-compliant medical transcription, virtual scribing, RCM medical billing, IME record summarization, peer review, APS summaries, and EHR/EMR support.',
  path: '/medical',
  keywords: 'healthcare kpo services, medical back office, hipaa compliant medical bpo',
})

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
