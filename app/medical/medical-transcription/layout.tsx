import React from 'react'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Medical Transcription Services | 99.8% Accurate Clinical Notes',
  description: 'Fast, specialty-trained medical transcription services with 24-hour and STAT turnaround, multi-tier QA editing, and direct EHR delivery.',
  path: '/medical/medical-transcription',
  keywords: 'medical transcription services, hipaa medical transcription, specialty transcription',
})

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
