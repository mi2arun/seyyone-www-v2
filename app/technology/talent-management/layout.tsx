import React from 'react'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Dedicated IT Staffing & Remote Engineering Teams | Seyyone',
  description: 'Scale your engineering velocity with pre-vetted full-stack developers, QA specialists, and cloud engineers integrated into your agile workflows.',
  path: '/technology/talent-management',
  keywords: 'dedicated software teams, it talent management, remote developer staffing',
})

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
