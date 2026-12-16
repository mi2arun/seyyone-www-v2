import React from 'react'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Virtual Medical Scribe Services | Live EHR Documentation',
  description: 'Real-time virtual medical scribes handling HPI, ROS, physical exams, orders, and EHR charting so physicians focus fully on patient care.',
  path: '/medical/medical-scribe',
  keywords: 'virtual medical scribe, remote medical scribing, ehr live documentation',
})

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
